const express = require('express');
const mysql = require('mysql2');
require('dotenv').config();

const app = express();
const pool = mysql.createPool({
    host: process.env.HOST,
    database: process.env.DATABASE,
    user: process.env.USER,
    password: process.env.PASSWORD,
    connectionLimit: 10
});

app.get('/all', (req, res) => {
    pool.query('SELECT * FROM ticket', (error, results) => {
        if (error) {
            console.error(error);
            res.send(error);
            return;
        }

        res.send(results);
    });
});

app.get('/ticket/:id', (req, res) => {
    const id = req.params.id;
    pool.query('SELECT * FROM ticket where id = ?', [id], (error, results) => {
        if (error) {
            console.error(error);
            res.send(error);
            return;
        }

        res.send(results);
    });
});

app.listen(3000, () => {
    console.log('Server started on port 3000');
});