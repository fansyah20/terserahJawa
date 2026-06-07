const db = require('../config/db')

const getAllSiswa = (req, res) => {
    const query = 'SELECT * FROM siswa'
    db.query(query, (err, hasil) => {
        if (err) {
            res.json({ message: 'Gagal ambil data: ' + err.message})
        } else {
            res.json(hasil)
    
        }
    })
} 

const getSiswaById = (req, res) => {
    const id = req.params.id
    const query = 'SELECT * FROM siswa WHERE id = ?'
    db.query(query, [id], (err, hasil) => {
        if (err) {
            res.json({ message: 'Gagal ambil data'})
        } else {
            res.json(hasil[0])
        }
    })
}

const createSiswa = (req, res) => {
    const {nama, kelas, alamat} = req.body
    const query ='INSERT INTO siswa (nama, kelas, alamat) VALUES (?, ?, ?)'
    db.query(query, [nama, kelas, alamat], (err, hasil) => {
        if (err) {
            res.json({message: 'Gagal tambah data'})
        } else {
            res.json({message: 'Berhasil tambah data'})
        }
    })

}

const updateSiswa = (req, res) => {
    const id = req.params.id
    const {nama, kelas, alamat} = req.body
    const query = 'UPDATE siswa SET nama = ?, kelas = ?, alamat = ? WHERE id = ?'
    db.query(query, [nama, kelas, alamat, id], (err, hasil) => {
        if (err) {
            res.json({message: 'Gagal update data'})
        } else {
            res.json({message: 'Berhasil update data'})
        }
    
    })
}

const deleteSiswa = (req, res) => {
    const id = req.params.id
    const query = 'DELETE FROM siswa WHERE id = ?'
    db.query(query, [id], (err, hasil) => {
        if (err) {
            res.json({message: 'Gagal hapus data'})
        } else {
            res.json({message: 'Berhasil hapus data'})
        }
    
    })
}

module.exports = {
    getAllSiswa,
    getSiswaById,
    createSiswa,
    updateSiswa,
    deleteSiswa
}