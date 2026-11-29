const tombolKembali = document.getElementById('tombol-kembali');

        if (document.referrer) {
            tombolKembali.setAttribute('href', document.referrer);
        }

        tombolKembali.addEventListener('click', function(e) {
            if (window.history.length > 1 && document.referrer) {
                e.preventDefault();
                window.history.back();
            }
        });