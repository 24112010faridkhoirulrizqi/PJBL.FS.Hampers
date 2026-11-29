 function pilihAkunGoogle(namaLengkap, alamatEmail) {
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("namaUser", namaLengkap);
            localStorage.setItem("emailUser", alamatEmail);

            alert("Berhasil masuk menggunakan akun Google: " + namaLengkap);
            window.location.href = "index.html";
        }

        
        function gunakanAkunLain() {
            const emailBaru = prompt("Masukkan alamat email Google Anda:");
            if (emailBaru && emailBaru.trim() !== "") {
                const namaDariEmail = emailBaru.split("@")[0];
                localStorage.setItem("isLoggedIn", "true");
                localStorage.setItem("namaUser", namaDariEmail);
                localStorage.setItem("emailUser", emailBaru.trim());

                alert("Berhasil masuk dengan email: " + emailBaru.trim());
                window.location.href = "index.html";
            }
        }