const axios = require("axios");

const EXTERNAL_API_URL =
  "https://ogienurdiana.com/career/ecc694ce4e7f6e45a5a7912cde9fe131";

const fetchData = async () => {
  try {
    const response = await axios.get(EXTERNAL_API_URL);
    const raw = response.data.DATA;

    const lines = raw.trim().split("\n");
    const headers = lines.shift().split("|");

    const index = {
      nim: headers.indexOf("NIM"),
      ymd: headers.indexOf("YMD"),
      nama: headers.indexOf("NAMA"),
    };

    return lines
      .filter(Boolean)
      .map((line) => {
        const cols = line.split("|");
        return {
          nama: cols[index.nama],
          ymd: cols[index.ymd],
          nim: cols[index.nim]
        };
      });
  } catch (err) {
    throw new Error("Failed to fetch external data");
  }
};

/**
 * GET /api/filter
 *
 * Query Parameters:
 * - name (string) : filter based on nama
 * - nim  (string) : filter based on NIM
 * - ymd  (string) : filter based on tanggal (YYYYMMDD)
 *
 * Examples:
 * GET /api/filter?name=Turner Mia
 * GET /api/filter?nim=9352078461
 * GET /api/filter?ymd=20220803
 */

exports.filter = async (req, res) => {
  try {
    const { name, nim, ymd } = req.query;

    if (!name && !nim && !ymd) {
      return res.status(400).json({
        error: "At least one query parameter is required (name, nim, ymd)",
      });
    }

    const data = await fetchData();

    const result = data.filter((item) => {
      if (name && !item.nama.toLowerCase().includes(name.toLowerCase())) {
        return false;
      }
      if (nim && item.nim !== nim) {
        return false;
      }
      if (ymd && item.ymd !== ymd) {
        return false;
      }
      return true;
    });

    res.status(200).json({
      total: result.length,
      data: result,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};