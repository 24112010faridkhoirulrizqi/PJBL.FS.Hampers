document.addEventListener("DOMContentLoaded", function () {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const namaUser = localStorage.getItem("namaUser") || "Profil";
  const tombolAuth = document.getElementById("btn-auth");
  const modalBelumLogin = document.getElementById("modal-belum-login");
  const tombolTutupModal = document.getElementById("tutup-modal-login");
  if (isLoggedIn) {
    if (tombolAuth) {
      tombolAuth.textContent = namaUser;
      tombolAuth.href = "profil.html";
      tombolAuth.title = "Lihat Profil Saya";
    }
    return;
  }
  document.addEventListener("click", function (event) {
    const elemenKlik = event.target.closest("a, button, .kartu-kategori");
    if (!elemenKlik) return;
    if (elemenKlik.hasAttribute("data-public")) {
      return;
    }
    if (elemenKlik.id === "btn-auth") {
      return;
    }
    event.preventDefault();
    if (modalBelumLogin) {
      modalBelumLogin.style.display = "flex";
    }
  });
  if (tombolTutupModal && modalBelumLogin) {
    tombolTutupModal.addEventListener("click", function () {
      modalBelumLogin.style.display = "none";
    });
  }
  if (modalBelumLogin) {
    modalBelumLogin.addEventListener("click", function (event) {
      if (event.target === modalBelumLogin) {
        modalBelumLogin.style.display = "none";
      }
    });
  }
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modalBelumLogin && modalBelumLogin.style.display === "flex") {
      modalBelumLogin.style.display = "none";
    }
  });
});