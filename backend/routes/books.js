const express = require('express');
const router = express.Router();
const db = require('../db'); // adjust path if needed

router.get('/books', (req, res) => {
  const sql = `
    SELECT b.bookid, b.booktitle, b.genre, b.year, a.name AS author
    FROM books b
    JOIN authors a ON b.authorid = a.authorid
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

module.exports = router;