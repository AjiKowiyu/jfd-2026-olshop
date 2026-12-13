const mysql = require('mysql2')
let configdb = require('../config/database')
let eksekusi = configdb.eksekusi


module.exports = 
{
    getAll: function() {
        let syntaxSQL = mysql.format(
            `SELECT * FROM master_produk_kategori`
        )
        return eksekusi(syntaxSQL)
    },
}