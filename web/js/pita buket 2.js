 const daftarKartu = document.querySelectorAll('.kartu-opsi');
        const gambarPreview = document.querySelector('.gambar-preview');
        const teksHarga = document.querySelector('.nominal-harga');
        const tombolLanjut = document.querySelector('.tombol-lanjut');

        if (tombolLanjut) {
            tombolLanjut.setAttribute('href', 'checkout.html');
        }

        const dataSebelumnya = JSON.parse(localStorage.getItem('fsHampersPesanan')) || {};
        const subtotalSebelumPita =
            Number(dataSebelumnya.wadahHarga ?? 25000) +
            Number(dataSebelumnya.isiHarga ?? 165000);

        const daftarHargaPita = [0, 5000, 10000];

        function pilihDanSimpanPita(kartu, indeks) {
            const namaPita = kartu.querySelector('.nama-opsi').textContent.trim();
            const hargaPita = daftarHargaPita[indeks] ?? 0;
            const totalAkhir = subtotalSebelumPita + hargaPita;
            const gambarKartu = kartu.querySelector('.gambar-opsi').getAttribute('src');

            gambarPreview.setAttribute('src', gambarKartu);
            teksHarga.innerHTML = '<b>Rp ' + totalAkhir.toLocaleString('id-ID') + '</b>';

            const data = JSON.parse(localStorage.getItem('fsHampersPesanan')) || {};
            data.pitaNama = namaPita;
            data.pitaHarga = hargaPita;
            data.previewGambar = gambarKartu;
            localStorage.setItem('fsHampersPesanan', JSON.stringify(data));
        }

        daftarKartu.forEach(function(kartu, indeks) {
            if (kartu.classList.contains('aktif')) {
                pilihDanSimpanPita(kartu, indeks);
            }

            kartu.style.cursor = 'pointer';
            kartu.addEventListener('click', function() {
                daftarKartu.forEach(function(item) {
                    item.classList.remove('aktif');
                    const centangLama = item.querySelector('.ikon-centang');
                    if (centangLama) {
                        centangLama.remove();
                    }
                });

                this.classList.add('aktif');
                const wadahFoto = this.querySelector('.wadah-foto-opsi');
                const centangBaru = document.createElement('span');
                centangBaru.className = 'ikon-centang';
                centangBaru.innerHTML = '&#10003;';
                wadahFoto.appendChild(centangBaru);

                pilihDanSimpanPita(this, indeks);
            });
        });