        const daftarKartu = document.querySelectorAll('.kartu-opsi');
        const gambarPreview = document.getElementById('preview-hamper');
        const teksHarga = document.getElementById('harga-total');
        const tombolLanjut = document.getElementById('tombol-lanjut');

        function simpanPilihanWadah(kartu) {
            const namaWadah = kartu.querySelector('.nama-opsi').textContent.trim();
            const hargaTeks = kartu.getAttribute('data-harga');
            const hargaAngka = parseInt(hargaTeks.replace(/[^0-9]/g, ''), 10);
            const gambar = kartu.getAttribute('data-preview');

            const data = JSON.parse(localStorage.getItem('fsHampersPesanan')) || {};
            data.wadahNama = namaWadah;
            data.wadahHarga = hargaAngka;
            data.wadahGambar = gambar;
            data.previewGambar = gambar;
            localStorage.setItem('fsHampersPesanan', JSON.stringify(data));
        }

        const kartuAwal = document.querySelector('.kartu-opsi.aktif');
        if (kartuAwal) {
            simpanPilihanWadah(kartuAwal);
        }

        daftarKartu.forEach(function(kartu) {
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

                gambarPreview.src = this.getAttribute('data-preview');
                teksHarga.innerHTML = '<b>' + this.getAttribute('data-harga') + '</b>';
                tombolLanjut.setAttribute('href', this.getAttribute('data-file'));

                simpanPilihanWadah(this);
            });
        });