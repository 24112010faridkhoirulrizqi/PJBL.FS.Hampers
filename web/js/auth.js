document.addEventListener("DOMContentLoaded", function () {
  const sudahLogin = localStorage.getItem("isLoggedIn") === "true";
  const tombolAuth = document.getElementById("btn-auth");
  if (!tombolAuth || !sudahLogin) return;

  const namaUser = localStorage.getItem("namaUser") || "Profil";
  tombolAuth.textContent = namaUser;
  tombolAuth.href = "profil.html";
  tombolAuth.title = "Lihat Profil Saya";
});