const db = require('../config/db')

const getAllAbsensi = (req, res) => {
    const query = 'SELECT absensi.*, users.nama, users.jabatan FROM absensi JOIN users ON absensi.user_id = users.id'
    db.query(query, (err, hasil) => {
        if (err) {
            res.json({ message: 'Gagal ambil data: ' + err.message})
        } else {
            res.json(hasil)
        }
    })
}

const getAbsensiById = (req, res) => {
    const id = req.params.id
    const query = 'SELECT absensi.*, users.nama, users.jabatan FROM absensi JOIN users ON absensi.user_id = users.id WHERE absensi.id = ?'
    db.query(query, [id], (err, hasil) => {
        if (err) {
            res.json({message: 'Gagal tambah data'})
        } else {
            res.json(hasil[0])
        
        }
    })
}

const createAbsensi = (req, res) => {
    const { user_id, tanggal, jam_masuk, jam_keluar, status} = req.body
    const query = 'INSERT INTO absensi (user_id, tanggal, jam_masuk, jam_keluar, status) VALUES (?, ?, ?, ?, ?)'
    db.query(query, [user_id, tanggal, jam_masuk, jam_keluar, status], (err, hasil) => {
        if (err) {
            res.json({message: 'Gagal tambah data: ' + err.message})
        } else {
            res.json({message: 'Berhasil tambah data'})
        }
    })
}

const updateAbsensi = (req, res) => {
    const id = req.params.id
    const { tanggal, jam_masuk, jam_keluar, status } = req.body
    const query = 'UPDATE absensi SET tanggal = ?, jam_masuk = ?, jam_keluar = ?, status = ? WHERE id = ?'
    db.query(query, [tanggal, jam_masuk, jam_keluar, status, id], (err, hasil) => {
        if (err) {
            res.json({message: 'Gagal update data'})
        } else {
            res.json({message: 'Berhasil update data'})
        }
    })
}

const deleteAbsensi = (req, res) => {
    const id = req.params.id
    const query = 'DELETE FROM absensi WHERE id = ?'
    db.query(query, [id], (err, hasil) => {
        if (err) {
            res.json({message: 'Gagal hapus data'})
        } else {
            res.json({message: 'Berhasil hapus data'})
        }
    })
}


module.exports = {
    getAllAbsensi,
    createAbsensi,
    getAbsensiById,
    updateAbsensi,
    deleteAbsensi
}