const express = require('express')
const router = express.Router()
const {getAllAbsensi, createAbsensi, getAbsensiById, updateAbsensi, deleteAbsensi} = require('../controllers/absensiController')
const verifyToken = require('../middleware/authMiddleware')

router.get('/', verifyToken, getAllAbsensi)
router.get('/:id', verifyToken, getAbsensiById)
router.post('/', verifyToken, createAbsensi)
router.put('/:id', verifyToken, updateAbsensi)
router.delete('/:id', verifyToken, deleteAbsensi)

module.exports = router