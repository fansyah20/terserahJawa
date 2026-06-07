require('dotenv').config()
const express = require('express')
const cors = require('cors')
const app = express()
const port = 5000
const siswaRoutes = require('./src/routes/siswaRoutes')
const authRoutes = require('./src/routes/authRoutes')
const absensiRoutes = require('./src/routes/absensiRoutes')

app.use(cors())
app.use(express.json())
app.use('/siswa', siswaRoutes)
app.use('/auth', authRoutes)
app.use('/absensi', absensiRoutes)


app.listen(port, () => {
    console.log(`Server berjalan di port ${port}`)
})

module.exports = app
