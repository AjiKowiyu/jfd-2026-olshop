module.exports =
{

    halaman_login: (req, res) => {
        res.render('auth/login')
    },



    proses_login: async (req, res) => {
        let username = req.body.form_username
        let password = req.body.form_password

        // ambil data dari db, table user
        // cek ke database table user apakah username ini exist
        // jika username tidak exist, maka kembalikan ke login & kirim responnya
        // jika username exist, maka cek password benar atau salah
            // jika password salah, maka kembalikan ke login & kirim responnya
            // jika password benar, maka arahkan ke halaman dashboard
    },


}