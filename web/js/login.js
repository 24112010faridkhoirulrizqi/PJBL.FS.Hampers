const akunBawaan = [
            { username: "farid", password: "fkr123", nama: "Farid", email: "farid@fshampers.co.id" },
            { username: "syafaq", password: "syafaq321", nama: "Syafaq", email: "syafaq@fshampers.co.id" }
        ];
        const akunTersimpan = JSON.parse(localStorage.getItem("daftarAkunUser")) || [];
        const semuaAkun = [...akunBawaan, ...akunTersimpan];

        
        const togglePassword = document.getElementById("togglePassword");
        const inputPassword = document.getElementById("password");

        togglePassword.addEventListener("click", function () {
            const tipe = inputPassword.getAttribute("type") === "password" ? "text" : "password";
            inputPassword.setAttribute("type", tipe);
        });

        
        document.getElementById("formLogin").addEventListener("submit", function (e) {
            e.preventDefault();

            const usernameInput = document.getElementById("username").value.trim();
            const passwordInput = document.getElementById("password").value;

            const akunCocok = semuaAkun.find(function (akun) {
                return (akun.username === usernameInput || akun.email === usernameInput) && akun.password === passwordInput;
            });

            if (akunCocok) {
                
                localStorage.setItem("isLoggedIn", "true");
                localStorage.setItem("namaUser", akunCocok.nama || akunCocok.username);
                localStorage.setItem("emailUser", akunCocok.email || akunCocok.username + "@fshampers.co.id");
                if (akunCocok.whatsapp) {
                    localStorage.setItem("teleponUser", akunCocok.whatsapp);
                }

                alert("Login berhasil! Selamat datang, " + (akunCocok.nama || akunCocok.username) + ".");
                window.location.href = "index.html";
            } else {
                alert("Username atau kata sandi salah!");
            }
        });