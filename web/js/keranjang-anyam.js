 const daftarKartu = document.querySelectorAll('.kartu-opsi');
        const gambarPreview = document.getElementById('preview-hamper');
        const teksHarga = document.getElementById('harga-total');
        const tombolLanjut = document.getElementById('tombol-lanjut');

        const dataSebelumnya = JSON.parse(localStorage.getItem('fsHampersPesanan')) || {};
        const isBuket = window.location.pathname.toLowerCase().includes('buket');
        const hargaWadahDefault = isBuket ? 15000 : 25000;
        const hargaWadah = Number(dataSebelumnya.wadahHarga ?? hargaWadahDefault);

        function pilihDanSimpanIsi(kartu) {
            const namaIsi = kartu.querySelector('.nama-opsi').textContent.trim();
            const totalBawaan = parseInt(kartu.getAttribute('data-harga').replace(/[^0-9]/g, ''), 10);
            const hargaIsi = totalBawaan - hargaWadahDefault;
            const totalBaru = hargaWadah + hargaIsi;
            const gambar = kartu.getAttribute('data-preview');

            gambarPreview.src = gambar;
            teksHarga.innerHTML = '<b>Rp ' + totalBaru.toLocaleString('id-ID') + '</b>';
            tombolLanjut.setAttribute('href', kartu.getAttribute('data-file'));

            const data = JSON.parse(localStorage.getItem('fsHampersPesanan')) || {};
            data.wadahNama = data.wadahNama || (isBuket ? 'Kertas Buket' : 'Keranjang Anyam');
            data.wadahHarga = hargaWadah;
            data.isiNama = namaIsi;
            data.isiHarga = hargaIsi;
            data.previewGambar = gambar;
            localStorage.setItem('fsHampersPesanan', JSON.stringify(data));
        }

        const kartuAwal = document.querySelector('.kartu-opsi.aktif');
        if (kartuAwal) {
            pilihDanSimpanIsi(kartuAwal);
        }

        daftarKartu.forEach(function(kartu) {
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

                pilihDanSimpanIsi(this);
            });
        });