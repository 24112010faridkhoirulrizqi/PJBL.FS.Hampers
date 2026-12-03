function formatRupiah(angka) {
            return 'Rp ' + Number(angka).toLocaleString('id-ID');
        }

        const dataTersimpan = JSON.parse(localStorage.getItem('fsHampersPesanan')) || {};

        const pesanan = {
            wadahNama: dataTersimpan.wadahNama || 'Keranjang Anyam',
            wadahHarga: Number(dataTersimpan.wadahHarga ?? 25000),
            isiNama: dataTersimpan.isiNama || 'Paket Tea Time & Bakery (Manis & Hangat)',
            isiHarga: Number(dataTersimpan.isiHarga ?? 165000),
            pitaNama: dataTersimpan.pitaNama || 'Krem / Off-White (Satin atau Katun Blend)',
            pitaHarga: Number(dataTersimpan.pitaHarga ?? 0),
            previewGambar: dataTersimpan.previewGambar || '../bahan/tea putih.jpg'
        };

        let ongkirSaatIni = 25000;
        let metodeSaatIni = 'Kurir Instan';
        let pembayaranSaatIni = 'Virtual Account Bank';
        let bankVaTerpilih = 'BCA Virtual Account';
        let ewalletTerpilih = 'GoPay';
        let sudahMembayar = false;

        function tampilkanRingkasanPesanan() {
            const labelPita = pesanan.pitaHarga === 0
                ? 'Pita: ' + pesanan.pitaNama + ' & Wrapping (Free)'
                : 'Pita: ' + pesanan.pitaNama + ' & Wrapping';

            document.getElementById('checkout-gambar-produk').src = pesanan.previewGambar;

            document.getElementById('checkout-daftar-komponen').innerHTML =
                '<li>Wadah: ' + pesanan.wadahNama + '</li>' +
                '<li>' + pesanan.isiNama + '</li>' +
                '<li>' + labelPita + '</li>' +
                '<li>Premium Greeting Card (Free)</li>';

            document.getElementById('rincian-nama-wadah').textContent = pesanan.wadahNama;
            document.getElementById('rincian-harga-wadah').textContent = formatRupiah(pesanan.wadahHarga);

            document.getElementById('rincian-nama-isi').textContent = pesanan.isiNama;
            document.getElementById('rincian-harga-isi').textContent = formatRupiah(pesanan.isiHarga);

            document.getElementById('rincian-nama-pita').textContent = labelPita;
            document.getElementById('rincian-harga-pita').textContent = formatRupiah(pesanan.pitaHarga);

            const subtotal = pesanan.wadahHarga + pesanan.isiHarga + pesanan.pitaHarga;
            const totalBayar = subtotal + ongkirSaatIni;

            document.getElementById('rincian-subtotal').textContent = formatRupiah(subtotal);
            document.getElementById('rincian-label-ongkir').textContent = 'Biaya Pengiriman (' + metodeSaatIni + ')';
            document.getElementById('rincian-harga-ongkir').textContent = formatRupiah(ongkirSaatIni);
            document.getElementById('rincian-total-bayar').textContent = formatRupiah(totalBayar);
        }

        tampilkanRingkasanPesanan();

        const inputUcapan = document.getElementById('isi-ucapan');
        const teksKarakter = document.getElementById('hitung-karakter');

        function perbaruiHitungKarakter() {
            teksKarakter.textContent = inputUcapan.value.length + '/200 karakter';
        }
        perbaruiHitungKarakter();
        inputUcapan.addEventListener('input', perbaruiHitungKarakter);

        const daftarMetode = document.querySelectorAll('.kartu-metode');
        const grupAlamatKirim = document.getElementById('grup-alamat-kirim');
        const inputAlamat = document.getElementById('alamat-lengkap');
        const infoAmbilToko = document.getElementById('info-ambil-toko');
        const labelTanggal = document.getElementById('label-tanggal');
        const teksKeteranganCod = document.getElementById('teks-keterangan-cod');

        daftarMetode.forEach(function(kartu) {
            kartu.addEventListener('click', function() {
                daftarMetode.forEach(function(item) {
                    item.classList.remove('aktif');
                });
                this.classList.add('aktif');

                metodeSaatIni = this.getAttribute('data-metode');
                ongkirSaatIni = Number(this.getAttribute('data-ongkir'));

                if (metodeSaatIni === 'Ambil di Toko') {
                    grupAlamatKirim.style.display = 'none';
                    inputAlamat.removeAttribute('required');
                    infoAmbilToko.style.display = 'block';
                    labelTanggal.innerHTML = '<b>Tanggal Pengambilan di Toko</b>';
                    teksKeteranganCod.textContent = 'Pembayaran tunai dapat dilakukan langsung di kasir toko saat pengambilan pesanan.';
                } else {
                    grupAlamatKirim.style.display = 'block';
                    inputAlamat.setAttribute('required', 'required');
                    infoAmbilToko.style.display = 'none';
                    labelTanggal.innerHTML = '<b>Tanggal Pengiriman</b>';
                    teksKeteranganCod.textContent = 'Siapkan uang tunai sesuai total tagihan saat kurir tiba di alamat tujuan Anda.';
                }

                tampilkanRingkasanPesanan();

                if (sudahMembayar) {
                    tampilkanStatusPembayaranDanQR();
                }
            });
        });

        const daftarPembayaran = document.querySelectorAll('.opsi-pembayaran');
        const subVaBank = document.getElementById('sub-va-bank');
        const subQris = document.getElementById('sub-qris');
        const subEwallet = document.getElementById('sub-ewallet');
        const subCod = document.getElementById('sub-cod');

        daftarPembayaran.forEach(function(opsi) {
            opsi.addEventListener('click', function() {
                daftarPembayaran.forEach(function(item) {
                    item.classList.remove('aktif');
                });
                this.classList.add('aktif');
                pembayaranSaatIni = this.getAttribute('data-pembayaran');

                subVaBank.style.display = 'none';
                subQris.style.display = 'none';
                subEwallet.style.display = 'none';
                subCod.style.display = 'none';

                if (pembayaranSaatIni === 'Virtual Account Bank') {
                    subVaBank.style.display = 'block';
                } else if (pembayaranSaatIni === 'Instan QRIS') {
                    subQris.style.display = 'block';
                } else if (pembayaranSaatIni === 'E-wallet') {
                    subEwallet.style.display = 'block';
                } else if (pembayaranSaatIni === 'Cash on Delivery') {
                    subCod.style.display = 'block';
                }
            });
        });

        const daftarBank = document.querySelectorAll('#sub-va-bank .kartu-bank');
        daftarBank.forEach(function(kartuBank) {
            kartuBank.addEventListener('click', function() {
                daftarBank.forEach(function(b) {
                    b.classList.remove('aktif');
                });
                this.classList.add('aktif');

                bankVaTerpilih = this.getAttribute('data-bank');
                const nomorVa = this.getAttribute('data-va');

                document.getElementById('nama-bank-terpilih').textContent = bankVaTerpilih;
                document.getElementById('nomor-va-terpilih').textContent = nomorVa;
            });
        });

        document.getElementById('tombol-salin-va').addEventListener('click', function() {
            const nomorVa = document.getElementById('nomor-va-terpilih').textContent;
            if (navigator.clipboard) {
                navigator.clipboard.writeText(nomorVa);
            }
            const tombol = this;
            tombol.textContent = 'Tersalin!';
            setTimeout(function() {
                tombol.textContent = 'Salin No. VA';
            }, 1800);
        });

        const daftarEwallet = document.querySelectorAll('#sub-ewallet .kartu-bank');
        daftarEwallet.forEach(function(kartuEw) {
            kartuEw.addEventListener('click', function() {
                daftarEwallet.forEach(function(ew) {
                    ew.classList.remove('aktif');
                });
                this.classList.add('aktif');

                ewalletTerpilih = this.getAttribute('data-ewallet');
                document.getElementById('nama-ewallet-terpilih').textContent = ewalletTerpilih;
            });
        });

        document.getElementById('form-checkout').addEventListener('submit', function(e) {
            e.preventDefault();
            document.getElementById('bagian-metode-pembayaran').scrollIntoView({ behavior: 'smooth' });
        });

        function tampilkanStatusPembayaranDanQR() {
            const namaPenerima = document.getElementById('nama-penerima').value.trim();
            const tanggalKirim = document.getElementById('tanggal-kirim').value;
            const totalAkhir = document.getElementById('rincian-total-bayar').textContent;

            let detailMetodeBayar = pembayaranSaatIni;
            if (pembayaranSaatIni === 'Virtual Account Bank') {
                detailMetodeBayar += ' (' + bankVaTerpilih + ')';
            } else if (pembayaranSaatIni === 'E-wallet') {
                detailMetodeBayar += ' (' + ewalletTerpilih + ')';
            }

            const kartuHasil = document.getElementById('kartu-hasil-pembayaran');
            const areaQrAmbilToko = document.getElementById('area-qr-ambil-toko');
            const rincianKonfirmasiAkhir = document.getElementById('rincian-konfirmasi-akhir');

            if (metodeSaatIni === 'Ambil di Toko') {
                areaQrAmbilToko.style.display = 'block';
                const kodeUnik = 'FSH-PKP-' + Math.floor(100000 + Math.random() * 900000);
                document.getElementById('kode-booking-pickup').textContent = 'ID Pengambilan: ' + kodeUnik;
            } else {
                areaQrAmbilToko.style.display = 'none';
            }

            rincianKonfirmasiAkhir.innerHTML =
                '<p><b>Nama Penerima:</b> ' + namaPenerima + '</p>' +
                '<p><b>Metode Penerimaan:</b> ' + metodeSaatIni + '</p>' +
                '<p><b>Jadwal ' + (metodeSaatIni === 'Ambil di Toko' ? 'Pengambilan' : 'Pengiriman') + ':</b> ' + tanggalKirim + '</p>' +
                '<p><b>Metode Pembayaran:</b> ' + detailMetodeBayar + '</p>' +
                '<p><b>Total Dibayar:</b> <span style="color:#cf9687; font-weight:bold;">' + totalAkhir + '</span></p>';

            kartuHasil.style.display = 'block';
            kartuHasil.scrollIntoView({ behavior: 'smooth' });
        }

        document.getElementById('tombol-konfirmasi-pembayaran').addEventListener('click', function() {
            const formCheckout = document.getElementById('form-checkout');
            if (!formCheckout.reportValidity()) {
                return;
            }

            sudahMembayar = true;
            this.innerHTML = '<b>&#10003; Pembayaran Sudah Dikonfirmasi</b>';
            this.style.backgroundColor = '#5c524b';

            tampilkanStatusPembayaranDanQR();
        });