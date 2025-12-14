# REST API – User Authentication & Data Filter

This project is a RESTful API built with **Node.js (Express)** and **PostgreSQL**.
It provides user authentication (register & login), user profile management, and data filtering from an external data source.

---

## 🚀 Tech Stack

* Node.js
* Express.js
* PostgreSQL
* JWT (JSON Web Token)
* bcrypt
* Axios
* Nodemon (development)

---

## 📁 Project Structure

```
src/
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   └── filterController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── filterRoutes.js
│   └── index.js        
│
├── db.js
└── app.js
```

---

## ⚙️ Environment Configuration

Create a `.env` file in the root directory:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=your_postgres_username
DB_PASS=your_postgres_password
DB_NAME=your_database_name
DB_PORT=5432

# Application Configuration
PORT=3000

# JWT Secret
JWT_SECRET=your_jwt_secret_key

# Bcrypt Configuration
BCRYPT_SALT_ROUNDS=10
```

---

## 🗄️ Database Setup

Example `users` table:

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## ▶️ Running the Project

Install dependencies:

```bash
npm install
```

Run the project (development mode):

```bash
npm run dev
```

Server will run on:

```
http://localhost:3000
```

---
# Postman Setup

1. Import the Postman collection file.
2. Create a new environment.
3. Add variables:
   - baseURL = http://localhost:3000
   - token = (leave empty)
4. Login to generate token automatically.

---

## 🔐 Authentication Endpoints

### Register User

```
POST /api/auth/register
```

Body:

```json
{
  "username": "fatimah",
  "password": "12345"
}
```

---

### Login User

```
POST /api/auth/login
```

Body:

```json
{
  "username": "fatimah",
  "password": "12345"
}
```

Response:

```json
{
  "message": "Login successful",
  "token": "JWT_TOKEN"
}
```

---

## 👤 User Endpoints (Protected)

> All endpoints below require **Authorization Header**
> `Bearer <JWT_TOKEN>`

### Update Profile (Username)

```
PUT /api/users/profile
```

Body:

```json
{
  "username": "newusername"
}
```

---

### Update Password

```
PUT /api/users/password
```

Body:

```json
{
  "oldPassword": "oldpass",
  "newPassword": "newpass",
  "confirmPassword": "newpass"
}
```

---

### Delete User Account

```
DELETE /api/users/delete
```

---

## 🔎 Filter Data Endpoints (External API)

Data source:

```
https://ogienurdiana.com/career/ecc694ce4e7f6e45a5a7912cde9fe131
```

### Filter Data (Name, NIM, or YMD)

```
GET /api/filter?name=Turner Mia&nim=9352078461&ymd=20220713
GET /api/filter?name=Turner
GET /api/filter?nim=9352078461
GET /api/filter?ymd=20220713
```

Notes:
- Each query parameter is optional
- The request must include at least one query parameter
- Requests without query parameters will be rejected

---

## 🧪 Testing

All endpoints can be tested using **Postman**.

Steps:

1. Register user
2. Login to get JWT token
3. Use token in Authorization header for protected endpoints

---

## 📝 Notes

* Passwords are stored securely using bcrypt hashing.
* JWT is used for authentication and authorization.
* External data is fetched and parsed dynamically without storing it in the database.
* Nodemon is used to automatically restart the server during development.
* Bcryptjs is used instead of bcrypt to avoid native dependency issues.

---

## 👤 Author

**Fatimah Aeroneta**
Backend Developer
