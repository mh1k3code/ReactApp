const express = require ('express');
const mysql = require('mysql2');
const cors = require ('cors');
const bcrypt = require('bcrypt');
const router = express.Router();
const app = express();
app.use(cors());
app.use(express.json());
const routes = require('./routes/author');
const db = require('./db'); //
app.use('/books', require('./routes/books'));
app.use('/author', require('./routes/author'));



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



app.get('/author', (req , res)=>{
    const sql = "SELECT * FROM author";
    db.query(sql , (err, data)=> {
        if(err) return res.json(err);
        return res.json(data);
    })
})

app.post('/create' , (req , res)=>{
    const sql = "INSERT INTO author (`name` , `phone` , `email`) VALUES (?)";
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

app.put('/update/:authorid' , (req , res)=>{
    const sql = "UPDATE author set `name` = ? , `phone` = ? , `email` = ?  WHERE authorid=? ";
    const id = req.params.authorid;
    const values = [
        req.body.name,
        req.body.phone,
        req.body.email,
    ]
db.query(sql, [...values , authorid], (err, data) => {
    if(err) return res.json(err);
    return res.json("updated");
})
})

app.delete('/delete/:authorid' , (req , res)=>{
    const sql = "DELETE FROM react WHERE authorid=? ";
    const id = req.params.authorid;
db.query(sql, [id], (err, data) => {
    if(err) return res.json(err);
    return res.json("deleted");
})
})

app.delete('/author/:id', (req, res) => {
  const sql = "DELETE FROM author WHERE authorid = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    return res.json({ message: "Author and related books deleted" });
  });
});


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

app.post('/users', (req, res) => {
  const sql = "INSERT INTO users (`username`, `password`) VALUES (?, ?)";
  const values = [req.body.username, req.body.password];

  db.query(sql, values, (err, data) => {
    if (err) return res.json(err);
    return res.json("created");
  });
});


app.post('/books' , (req , res)=>{
    const sql = "INSERT INTO books (`authorid` , `booktitle` , `year` ,`genre`) VALUES (?)";
    const values = [
        req.body.authorid,
        req.body.booktitle,
        req.body.year,
        req.body.genre,
    ]
db.query(sql, [values], (err, data) => {
    if(err) return res.json(err);
    return res.json("created");
})
})

app.get('/books', (req , res)=>{
    const sql = "SELECT * FROM books";
    db.query(sql , (err, data)=> {
        if(err) return res.json(err);
        return res.json(data);
    })
})



app.use('/author', require('./routes/author'));
router.get('/', (req, res) => {
  db.query('SELECT authorid, name FROM author', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.get('/books/details', (req, res) => {
  const sql = `
    SELECT 
      books.book_id,
      books.year,
      authors.authorid,
      authors.booktitle,
      users.userid,
      users.username
    FROM books
    JOIN author ON books.authorid = author.authorid
    JOIN users ON books.userid = users.userid
  `;

  db.query(sql, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.status(200).json(data);
  });
});

app.post('/books', (req, res) => {
  const { authorid, booktitle, year, genre } = req.body;

  // Step 1: Check if author exists
  db.query('SELECT * FROM author WHERE authorid = ?', [authorid], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(400).json({ error: 'Author not found' });

    // Step 2: Insert book
    const sql = 'INSERT INTO books (authorid, booktitle, year, genre) VALUES (?, ?, ?, ?)';
    db.query(sql, [authorid, booktitle, year, genre], (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ book_id: result.insertId });
    });
  });
});


app.listen(8081 , ()=>{
    console.log("Listen....");
});