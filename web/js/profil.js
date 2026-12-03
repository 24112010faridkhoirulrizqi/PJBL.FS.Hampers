 document.addEventListener("DOMContentLoaded", function () {
            const nama = localStorage.getItem("namaUser") || "Pelanggan FS Hampers";
            const email = localStorage.getItem("emailUser") || "pelanggan@fshampers.co.id";
            const telepon = localStorage.getItem("teleponUser") || "";
            const alamat = localStorage.getItem("alamatUser") || "";

            perbaruiTampilanProfil(nama, email);

            document.getElementById("input-nama").value = nama;
            document.getElementById("input-email").value = email;
            document.getElementById("input-telepon").value = telepon;
            document.getElementById("input-alamat").value = alamat;
        });

        function perbaruiTampilanProfil(nama, email) {
            document.getElementById("tampil-nama").textContent = nama;
            document.getElementById("tampil-email").textContent = email;
            document.getElementById("avatar-inisial").textContent = nama.charAt(0).toUpperCase();

            const tombolHeader = document.getElementById("btn-auth");
            if (tombolHeader) {
                tombolHeader.textContent = nama;
            }
        }

        
        function simpanProfil(event) {
            event.preventDefault();

            const namaBaru = document.getElementById("input-nama").value.trim();
            const emailBaru = document.getElementById("input-email").value.trim();
            const teleponBaru = document.getElementById("input-telepon").value.trim();
            const alamatBaru = document.getElementById("input-alamat").value.trim();

            localStorage.setItem("namaUser", namaBaru);
            localStorage.setItem("emailUser", emailBaru);
            localStorage.setItem("teleponUser", teleponBaru);
            localStorage.setItem("alamatUser", alamatBaru);

            perbaruiTampilanProfil(namaBaru, emailBaru);

            const notif = document.getElementById("pesan-simpan");
            notif.style.display = "block";
            setTimeout(() => {
                notif.style.display = "none";
            }, 3000);
        }

        
        function bukaTab(idTab, tombolAktif) {
            document.querySelectorAll(".tab-konten").forEach(tab => tab.classList.remove("aktif"));
            document.querySelectorAll(".menu-profil button").forEach(btn => btn.classList.remove("aktif-tab"));

            document.getElementById(idTab).classList.add("aktif");
            tombolAktif.classList.add("aktif-tab");
        }

        
        function logoutUser() {
            localStorage.removeItem("isLoggedIn");
            localStorage.removeItem("namaUser");
            localStorage.removeItem("emailUser");
            localStorage.removeItem("teleponUser");
            localStorage.removeItem("alamatUser");
            window.location.href = "index.html";
        }