function cetakLaporan() {
    window.print();
}

const halamanSekarang = window.location.pathname.split("/").pop();

document.querySelectorAll(".menu a").forEach(function(link) {
    if (link.getAttribute("href") === halamanSekarang) {
        link.classList.add("active");
    }
});
