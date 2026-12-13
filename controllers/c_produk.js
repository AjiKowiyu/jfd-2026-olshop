const path = require('path')
const moment = require('moment')
moment.locale('id')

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
            // 1. Validasi foto utama (form_foto1 wajib ada)
            if (!req.files || !req.files.form_foto1) {
                return res.redirect('/produk/tambah?notif=' + encodeURIComponent('Foto 1 wajib diupload') + '&alert=warning');
            }

            const fieldNames = ['form_foto1', 'form_foto2', 'form_foto3'];
            const username = (req.session?.user?.[0]?.username || 'user').replaceAll('.', '-');
            const datetime = moment().format('YYYYMMDD_HHmmss');
            const uploadDir = path.join(__dirname, '../public/upload/produk-foto');

            // Menyimpan hasil nama file: { form_foto1: '...', form_foto2: null, form_foto3: null }
            const uploadedFiles = {
                form_foto1: null,
                form_foto2: null,
                form_foto3: null
            };

            // 2. Looping mv() dari form_foto1 sampai form_foto3
            for (let i = 0; i < fieldNames.length; i++) {
                const fieldName = fieldNames[i];
                const file = req.files[fieldName];

                // Lewati jika field foto ke-2 atau ke-3 tidak diupload
                if (!file) continue;

                const safeName = file.name.replace(/\s+/g, '_');
                const filename = `${username}_${datetime}_foto${i + 1}_${safeName}`;
                const folderSimpan = path.join(uploadDir, filename);

                await new Promise((resolve, reject) => {
                    file.mv(folderSimpan, (err) => {
                        if (err) reject(err);
                        else resolve();
                    });
                });

                uploadedFiles[fieldName] = filename;
            }

            // 3. Simpan ke database (kirimkan req dan objek/array nama file)
            let simpan = await m_master_produk.insert(req, uploadedFiles);

            if (simpan && simpan.affectedRows > 0) {
                let isiPesan = encodeURIComponent('Berhasil input produk baru');
                let isiAlert = 'success';
                return res.redirect(`/produk?notif=${isiPesan}&alert=${isiAlert}`);
            } else {
                let isiPesan = encodeURIComponent('Gagal menyimpan data produk');
                let isiAlert = 'warning';
                return res.redirect(`/produk/tambah?notif=${isiPesan}&alert=${isiAlert}`);
            }
        } catch (error) {
            console.error(error);
            let isiPesan = encodeURIComponent(error.message || error);
            let isiAlert = 'danger';
            return res.redirect(`/produk?notif=${isiPesan}&alert=${isiAlert}`);
        }
    },



    halaman_detail: async (req, res) => {
        res.render('produk/detail', {
            req: req,
            produk: await m_master_produk.getOne(req),
            moment: moment,
        })
    },

}