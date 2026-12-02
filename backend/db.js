
require("dotenv").config();

const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");
const dns = require("dns");
const net = require("net");

const host = process.env.DB_HOST;
const port = Number(process.env.DB_PORT);

console.log("Checking TiDB connection...");
console.log("Database host configured:", Boolean(host));
console.log("Database port:", port);

// Test DNS from Render
dns.lookup(host, { all: true }, (err, addresses) => {
    if (err) {
        console.log("DNS ERROR:", err.code);
    } else {
        console.log("DNS SUCCESS:", addresses);
    }
});

// Test TCP connection from Render
const socket = net.createConnection({ host, port });

socket.setTimeout(10000);

socket.on("connect", () => {
    console.log("RENDER TCP CONNECTION SUCCESS");
    socket.end();
});

socket.on("timeout", () => {
    console.log("RENDER TCP TIMEOUT");
    socket.destroy();
});

socket.on("error", (err) => {
    console.log("RENDER TCP ERROR:", err.code);
});

// MySQL connection
const db = mysql.createConnection({
    host,
    port,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectTimeout: 15000,
    ssl: {
        ca: fs.readFileSync(
            path.join(__dirname, "certs", "isrgrootx1.pem")
        )
    }
});

db.connect((err) => {
    if (err) {
        console.log("MYSQL ERROR:", err.code, err.message);
        return;
    }

    console.log("TiDB Cloud Database Connected Successfully!");
});

module.exports = db;
