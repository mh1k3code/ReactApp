const express = require ('express');
const mysql = require('mysql2');
const cors = require ('cors');
const bcrypt = require('bcrypt');
const router = express.Router();
const app = express();
app.use(cors());
app.use(express.json());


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

// Test connection
db.connect((err) => {
  if (err) {
    console.error('❌ MySQL connection failed:', err.message);
  } else {
    console.log('✅ Connected to MySQL database');
  }
});

// Simple route to test Express
app.get('/', (req, res) => {
  res.send('Express is working and MySQL is connected!');
});


app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const query = 'SELECT * FROM users WHERE username = ? AND password = ?';
  db.query(query, [username, password], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ success: false, message: 'Server error' });
    }

    if (results.length > 0) {
      res.json({ success: true });
    } else {
      res.json({ success: false });
    }
  });
});



app.get('/react', (req , res)=>{
    const sql = "SELECT * FROM react";
    db.query(sql , (err, data)=> {
        if(err) return res.json(err);
        return res.json(data);
    })
})

app.post('/create' , (req , res)=>{
    const sql = "INSERT INTO react (`name` , `phone` , `email`) VALUES (?)";
    const values = [
        req.body.name,
        req.body.phone,
        req.body.email,
    ]
db.query(sql, [values], (err, data) => {
    if(err) return res.json(err);
    return res.json("created");
})
})

app.put('/update/:id' , (req , res)=>{
    const sql = "UPDATE react set `name` = ? , `phone` = ? , `email` = ? WHERE id=? ";
    const id = req.params.id;
    const values = [
        req.body.name,
        req.body.phone,
        req.body.email,
    ]
db.query(sql, [...values , id], (err, data) => {
    if(err) return res.json(err);
    return res.json("updated");
})
})

app.delete('/delete/:id' , (req , res)=>{
    const sql = "DELETE FROM react WHERE id=? ";
    const id = req.params.id;
db.query(sql, [id], (err, data) => {
    if(err) return res.json(err);
    return res.json("deleted");
})
})


app.post('/users', (req , res)=>{
    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
    const values =[
        req.body.email,
        req.body.password,
    ]
    db.query(sql , [req.body.email ,req.body.password ] , (err, data) =>{
        if(err) return res.json("Login Failed");
        return res.json(data);
    })
})

app.listen(8081 , ()=>{
    console.log("Listen....");
});