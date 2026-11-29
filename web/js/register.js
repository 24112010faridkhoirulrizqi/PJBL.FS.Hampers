const toggleReg = document.getElementById("toggleRegPassword");
        const inputRegPass = document.getElementById("reg-password");
        toggleReg.addEventListener("click", function () {
            const tipe = inputRegPass.getAttribute("type") === "password" ? "text" : "password";
            inputRegPass.setAttribute("type", tipe);
        });

        
        document.getElementById("formRegister").addEventListener("submit", function (e) {
            e.preventDefault();

            const nama = document.getElementById("reg-nama").value.trim();
            const email = document.getElementById("reg-email").value.trim();
            const whatsapp = document.getElementById("reg-wa").value.trim();
            const password = document.getElementById("reg-password").value;
            const username = email.split("@")[0]; 

            
            const akunTersimpan = JSON.parse(localStorage.getItem("daftarAkunUser")) || [];
            akunTersimpan.push({ username, nama, email, whatsapp, password });
            localStorage.setItem("daftarAkunUser", JSON.stringify(akunTersimpan));

            
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("namaUser", nama);
            localStorage.setItem("emailUser", email);
            localStorage.setItem("teleponUser", whatsapp);

            alert("Pendaftaran berhasil! Username login Anda: " + username);
            window.location.href = "index.html";
        });