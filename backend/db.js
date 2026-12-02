require("dotenv").config();

const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 4000,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "sys",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 15000,
  ssl: {
    minVersion: "TLSv1.2",
    ca: fs.readFileSync(path.join(__dirname, "certs", "isrgrootx1.pem")),
    rejectUnauthorized: true,
  },
});

db.getConnection((err, connection) => {
  if (err) {
    console.error("MYSQL ERROR:", err.code, err.message);
    return;
  }
  console.log("TiDB Cloud Database Connected Successfully!");
  connection.release();
});

module.exports = db;