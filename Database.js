const mysql = require("mysql");

const db = mysql.createConnection({
  host: "localhost/dbuser",
  user: "root",
  password: "Admin",
  database: "userdb"
});

db.connect(err => {
  if (err) console.error("❌ MySQL connection failed:", err);
  else console.log("✅ Connected to MySQL database!");
});

module.exports = db;
