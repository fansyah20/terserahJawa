const express = require('express')
const router = express.Router()
const {getAllSiswa, getSiswaById, createSiswa, updateSiswa, deleteSiswa} = require('../controllers/siswaController')

router.get('/', getAllSiswa)
router.get('/:id', getSiswaById)
router.post('/', createSiswa)
router.put('/:id', updateSiswa)
router.delete('/:id', deleteSiswa)

module.exports = router