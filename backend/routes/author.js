// routes/authors.js
const express = require('express');
const router = express.Router();
const db = require('../db'); // adjust path if needed

router.get('/', (req, res) => {
  db.query('SELECT authorid, name FROM author', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

module.exports = router;