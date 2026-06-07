const jwt = require('jsonwebtoken')
const JWT_SECRET = 'rahasia123'

const verifyToken = (req, res, next) => {
    const token = req.headers.authorization
    if (token && token.startsWith ('Bearer')) {
        token = token.split('')[1]
    }
    if (!token) {
        return res.json({ message: 'Token tidak ada ditemukan'})
    }
    try {
        const decoded = jwt.verify(token, JWT_SECRET)
        req.user = decoded
        return next()
    } catch (error) {
        res.json({message: 'Token tidak valid'})
    }
}

module.exports = verifyToken