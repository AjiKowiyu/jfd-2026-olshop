let m_master_produk = require('../models/m_master_produk')
let m_produk_kategori = require('../models/m_master_produk_kategori')

module.exports =
{

    halaman_utama: async (req, res) => {
        res.render('produk/index', {
            req: req,
            produk: await m_master_produk.getAll(),
        })
    },



    form_tambah:  async (req, res) => {
        res.render('produk/form-tambah', {
            req: req,
            kategori: await m_produk_kategori.getAll(),
        })
    },



    proses_insert: async (req, res) => {
        try {
            let simpan = await m_master_produk.insert(req)
            if (simpan.affectedRows > 0) {
                let isiPesan = 'Berhasil input produk baru'
                let isiAlert = 'success'
                res.redirect(`/produk?notif=${isiPesan}&alert=${isiAlert}`)
            }
        } catch (error) {
            let isiPesan = error
            let isiAlert = 'danger'
            res.redirect(`/produk?notif=${isiPesan}&alert=${isiAlert}`)
        }
    },

}