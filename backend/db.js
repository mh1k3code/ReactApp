const mysql = require('mysql2');

const db = mysql.createConnection({
    host: "93.127.139.93",
    user: "developer",
    password: "Ed@@2025",
    database: "reactnodecrud",
     port: 3306,                        // default MySQL port
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
})

db.connect(err => {
  if (err) throw err;
  console.log('Connected to MySQL');
});


// Test connection
db.connect((err) => {
  if (err) {
    console.error('❌ MySQL connection failed:', err.message);
  } else {
    console.log('✅ Connected to MySQL database');
  }
});

module.exports = db;