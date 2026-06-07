const mysql = require('mysql2')

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'alfan123',
    database: 'db_ujk'
})

db.connect((err) => {
    if (err) {
        console.log('Koneksi database gagal ' + err.message)
    } else {
        console.log('Database berhasil terkoneksi')
    }
})

module.exports = db