const db = require('../config/db')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const JWT_SECRET = 'rahasia123'

const register = (req, res) => {
    const { nama, email, password } = req.body
    const cekEmail = 'SELECT * FROM users WHERE email = ?'
    db.query(cekEmail, [email], (err, hasil) => {
        if (err) {
            res.json({ message: 'Gagal cek email'})
        } 
        if (hasil.length > 0) {
            return res.json({message: 'Email sudah terdaftar'})
            
        }
        bcrypt.hash(password, 10, (err, hashedPassword) => {
            if (err) {
                return res.json({ message: 'Gagal hash password'})
            }
            const query = 'INSERT INTO users (nama, email, password) VALUES (?, ?, ?)'
            db.query(query, [nama, email, hashedPassword], (err, hasil) => {
                if (err) {
                    res.json({ message: 'Gagal register'})
                } 
                res.json({ message: 'Berhasil register'})
            })
        
                
        })
    })
}

const login = (req, res) => {
    const { email, password } = req.body
    const query = 'SELECT * FROM users WHERE email = ?'
    db.query(query, [email], (err, hasil) => {
        if (err) {
            res.json({ message: 'Gagal login'})
        }
        if (hasil.length === 0) {
            return res.json({ message: 'Email tidak ditemukan'})
        }
        const user = hasil[0]
        bcrypt.compare(password, user.password, (err, result) => {
            if (err) {
                return res.json({ message: 'Gagal cek password'})
            }
            if (!result) {
                return res.json({ message: 'Password salah'})
            }
            const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' })
            res.json({ message: 'Berhasil login', token })
        })
    })
}

module.exports = {
    register,
    login
}