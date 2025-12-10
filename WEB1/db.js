const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '@AnGgA123',
    database: 'nexventory'
});

db.connect((err) => {
    if (err) {
        console.log('Koneksi database gagal:', err);
    } else {
        console.log('Database terkoneksi');
        console.log('cek di 127.0.0.1:3000')
    }
});

module.exports = db;
