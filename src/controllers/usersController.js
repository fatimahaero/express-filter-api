const pool = require("../../db");
const bcrypt = require("bcryptjs");

const SALT_ROUNDS = Number(process.env.BCRYPT_SALT_ROUNDS) || 10;

// helper: ambil user id dari token
const getUserId = (req) => {
  if (!req.user || !req.user.id) {
    throw new Error("Unauthorized");
  }
  return req.user.id;
};

/**
 * PUT /api/users/profile
 * Update username (user login)
 */
exports.updateProfile = async (req, res) => {
  try {
    const userId = getUserId(req);
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({ error: "Username is required" });
    }

    const result = await pool.query(
      "UPDATE users SET username = $1 WHERE id = $2 RETURNING id, username",
      [username, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({
      message: "Profile updated successfully",
      user: result.rows[0],
    });
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({
        error: "Username already exists",
      });
    }

    res.status(500).json({
      error: "Internal server error",
    });
  }
};

/**
 * PUT /api/users/profile/password
 * Update password (user login)
 */
exports.updatePassword = async (req, res) => {
  try {
    const userId = getUserId(req);
    const { oldPassword, newPassword, confirmPassword } = req.body;

    if (!oldPassword || !newPassword || !confirmPassword) {
      return res
        .status(400)
        .json({ error: "All password fields are required" });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ error: "Passwords do not match" });
    }

    const userResult = await pool.query(
      "SELECT password FROM users WHERE id = $1",
      [userId]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    const isMatch = await bcrypt.compare(
      oldPassword,
      userResult.rows[0].password
    );

    if (!isMatch) {
      return res.status(400).json({ error: "Old password is incorrect" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, SALT_ROUNDS);

    await pool.query(
      "UPDATE users SET password = $1 WHERE id = $2",
      [hashedPassword, userId]
    );

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * DELETE /api/users/delete
 * Delete own account
 */
exports.deleteUser = async (req, res) => {
  try {
    const userId = getUserId(req);

    const result = await pool.query(
      "DELETE FROM users WHERE id = $1 RETURNING id",
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({
      message: "Account deleted successfully",
      action: "logout",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
