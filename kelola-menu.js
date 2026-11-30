const menu = [
    {
        nama: "Nasi Goreng Spesial",
        kategori: "Makanan",
        harga: 25000,
        gambar: "nasi-goreng.jpg"
    },
    {
        nama: "Es Teh Manis",
        kategori: "Minuman",
        harga: 8000,
        gambar: "esteh.jpg"
    },
    {
        nama: "Fuyunghai",
        kategori: "Makanan",
        harga: 28000,
        gambar: "fuyunghai.jpg"
    },
    {
        nama: "Onion Ring",
        kategori: "Snack",
        harga: 18000,
        gambar: "onion-ring.jpg"
    },
    {
        nama: "Matcha Latte",
        kategori: "Minuman",
        harga: 20000,
        gambar: "matcha-latte.jpg"
    },
    {
        nama: "Burn Cheesecake",
        kategori: "Dessert",
        harga: 36000,
        gambar: "cheesecake.jpg"
    },
    {
        nama: "Sop Iga",
        kategori: "Makanan",
        harga: 30000,
        gambar: "sop-iga.jpg"
    },
    {
        nama: "Tiramisu",
        kategori: "Dessert",
        harga: 35000,
        gambar: "tiramisu.jpg"
    },
    {
        nama: "Mix Plater",
        kategori: "Snack",
        harga: 18000,
        gambar: "mix-plater.jpg"
    },
    {
        nama: "Jus Alpukat",
        kategori: "Minuman",
        harga: 18000,
        gambar: "jus-alpukat.jpg"
    },
    {
        nama: "Air Mineral",
        kategori: "Minuman",
        harga: 8000,
        gambar: "air-mineral,jpg"
    },
    {
        nama: "Pizza",
        kategori: "Makanan",
        harga: 130000,
        gambar: "pizza.jpg"
    },
    {
        nama: "Steak Wagyu",
        kategori: "Makanan",
        harga: 199000,
        gambar: "steak.jpg"
    }
];

let kategoriAktif = "Semua";
let halamanAktif = 1;
const jumlahPerHalaman = 5;

const tabelMenu = document.getElementById("tabelMenu");
const pagination = document.getElementById("pagination");
const cariMenu = document.getElementById("cariMenu");

function rupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

function dataTerfilter() {
    const kataKunci = cariMenu.value.toLowerCase();

    return menu.filter(item => {
        const cocokNama = item.nama.toLowerCase().includes(kataKunci);
        const cocokKategori =
            kategoriAktif === "Semua" ||
            item.kategori === kategoriAktif;

        return cocokNama && cocokKategori;
    });
}

function tampilkanMenu() {
    const hasil = dataTerfilter();
    const totalHalaman = Math.max(
        1,
        Math.ceil(hasil.length / jumlahPerHalaman)
    );

    if (halamanAktif > totalHalaman) {
        halamanAktif = totalHalaman;
    }

    const awal = (halamanAktif - 1) * jumlahPerHalaman;
    const menuHalaman = hasil.slice(awal, awal + jumlahPerHalaman);

    tabelMenu.innerHTML = "";

    if (menuHalaman.length === 0) {
        tabelMenu.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;padding:20px">
                    Menu tidak ditemukan
                </td>
            </tr>
        `;
    }

    menuHalaman.forEach((item, index) => {
        const nomor = awal + index + 1;

        tabelMenu.innerHTML += `
            <tr>
                <td>${nomor}</td>
                <td>
                    <img class="menu-gambar"
                    src="${item.gambar}"
                    alt="${item.nama}"
                    onerror="this.src='gambar/default.jpg'">
                </td>
                <td>${item.nama}</td>
                <td>${item.kategori}</td>
                <td>${rupiah(item.harga)}</td>
                <td>
                    <button class="edit-btn"
                    onclick="editMenu(${menu.indexOf(item)})">
                        Edit
                    </button>
                    <button class="hapus-btn"
                    onclick="hapusMenu(${menu.indexOf(item)})">
                        Hapus
                    </button>
                </td>
            </tr>
        `;
    });

    tampilkanPagination(totalHalaman);
}

function tampilkanPagination(totalHalaman) {
    pagination.innerHTML = "";

    const sebelumnya = document.createElement("button");
    sebelumnya.textContent = "Sebelumnya";
    sebelumnya.disabled = halamanAktif === 1;
    sebelumnya.onclick = () => {
        halamanAktif--;
        tampilkanMenu();
    };
    pagination.appendChild(sebelumnya);

    for (let i = 1; i <= totalHalaman; i++) {
        const tombol = document.createElement("button");
        tombol.textContent = i;

        if (i === halamanAktif) {
            tombol.classList.add("active");
        }

        tombol.onclick = () => {
            halamanAktif = i;
            tampilkanMenu();
        };

        pagination.appendChild(tombol);
    }

    const selanjutnya = document.createElement("button");
    selanjutnya.textContent = "Selanjutnya";
    selanjutnya.disabled = halamanAktif === totalHalaman;
    selanjutnya.onclick = () => {
        halamanAktif++;
        tampilkanMenu();
    };
    pagination.appendChild(selanjutnya);
}

function editMenu(index) {
    const item = menu[index];

    const nama = prompt("Masukkan nama menu:", item.nama);
    if (nama === null || nama.trim() === "") return;

    const kategori = prompt(
        "Masukkan kategori (Makanan, Minuman, Snack, Dessert):",
        item.kategori
    );

    if (kategori === null) return;

    const daftarKategori = ["Makanan", "Minuman", "Snack", "Dessert"];
    const kategoriDipilih = daftarKategori.find(
        k => k.toLowerCase() === kategori.trim().toLowerCase()
    );

    if (!kategoriDipilih) {
        alert("Kategori tidak sesuai.");
        return;
    }

    const harga = prompt("Masukkan harga menu:", item.harga);
    if (harga === null || harga.trim() === "") return;

    if (isNaN(harga) || Number(harga) < 0) {
        alert("Harga harus berupa angka.");
        return;
    }

    item.nama = nama.trim();
    item.kategori = kategoriDipilih;
    item.harga = Number(harga);

    tampilkanMenu();
}

function hapusMenu(index) {
    const yakin = confirm("Yakin ingin menghapus menu ini?");

    if (yakin) {
        menu.splice(index, 1);
        tampilkanMenu();
    }
}

cariMenu.addEventListener("input", () => {
    halamanAktif = 1;
    tampilkanMenu();
});

document.querySelectorAll(".filter-btn").forEach(tombol => {
    tombol.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        tombol.classList.add("active");
        kategoriAktif = tombol.dataset.kategori;
        halamanAktif = 1;
        tampilkanMenu();
    });
});

tampilkanMenu();
