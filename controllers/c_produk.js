module.exports =
{

    halaman_utama: (req, res) => {
        res.render('produk/index', {
            req: req,
        })
    },



    form_tambah: (req, res) => {
        res.render('produk/form-tambah', {
            req: req,
        })
    },

}