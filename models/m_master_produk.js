const moment = require('moment')
moment.locale('id')

const mysql = require('mysql2')
let configdb = require('../config/database')
let eksekusi = configdb.eksekusi
let table = 'master_produk'

module.exports = 
{
    getAll: function() {
        let syntaxSQL = mysql.format(
            `SELECT
                p.*, k.nama as kategori_nama 
            FROM ${table} as p
            LEFT JOIN master_produk_kategori as k ON k.id = p.kategori_id;`
        )
        return eksekusi(syntaxSQL)
    },


    insert: function(req) {
        let sqlData = {
            nama            : req.body.form_nama,
            harga           : req.body.form_harga,
            stok            : req.body.form_stok,
            kategori_id     : req.body.form_kategori,
            foto1           : req.body.form_foto1,
            foto2           : req.body.form_foto2,
            foto3           : req.body.form_foto3,
            video           : req.body.form_video,
            deskripsi       : req.body.form_deskripsi,
            spesifikasi     : req.body.form_spesifikasi,
            info_penting    : req.body.form_info_penting,
            created_at      : moment().format('YYYY-MM-DD HH:mm:ss'),
            created_by      : req.session.user[0].id,
        }

        let syntaxSQL = mysql.format(
            `INSERT INTO ${table} SET ?;`,
            [sqlData]
        )
        return eksekusi(syntaxSQL)
    },
}