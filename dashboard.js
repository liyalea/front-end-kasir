const halamanAktif = window.location.pathname.split("/").pop();

const menuNavigasi = document.querySelectorAll("nav a");

menuNavigasi.forEach(function(menu) {
    const linkHalaman = menu.getAttribute("href");

    if (linkHalaman === halamanAktif) {
        menu.classList.add("active");
    } else {
        menu.classList.remove("active");
    }
});
