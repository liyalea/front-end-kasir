const profileForm = document.getElementById("profileForm");
const passwordForm = document.getElementById("passwordForm");

const profilAwal = {
    nama: "",
    username: "",
    email: "",
    telepon: ""
};

profileForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const telepon = document.getElementById("telepon").value;

    if (!nama || !username) {
        alert("Nama dan username harus diisi!");
        return;
    }

    alert("Perubahan profil berhasil disimpan!");
});

function resetProfil() {
    document.getElementById("nama").value = profilAwal.nama;
    document.getElementById("username").value = profilAwal.username;
    document.getElementById("email").value = profilAwal.email;
    document.getElementById("telepon").value = profilAwal.telepon;
}

passwordForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const lama = document.getElementById("passwordLama").value;
    const baru = document.getElementById("passwordBaru").value;
    const konfirmasi = document.getElementById("konfirmasi").value;

    if (lama === "" || baru === "" || konfirmasi === "") {
        alert("Semua password harus diisi!");
        return;
    }

    if (baru.length < 6) {
        alert("Password baru minimal 6 karakter!");
        return;
    }

    if (baru !== konfirmasi) {
        alert("Konfirmasi password tidak cocok!");
        return;
    }

    alert("Password berhasil diubah!");

    passwordForm.reset();
});
