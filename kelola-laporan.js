const transaksi = [
    {
        id: "#TRX001",
        tanggal: "2026-09-19",
        kasir: "Yuna",
        total: 85000,
        pembayaran: "Debit",
        status: "Selesai"
    },
    {
        id: "#TRX002",
        tanggal: "2026-09-19",
        kasir: "Yuna",
        total: 79000,
        pembayaran: "Debit",
        status: "Selesai"
    },
    {
        id: "#TRX003",
        tanggal: "2026-09-19",
        kasir: "Yuna",
        total: 50000,
        pembayaran: "Tunai",
        status: "Selesai"
    },
    {
        id: "#TRX004",
        tanggal: "2026-09-18",
        kasir: "Sean",
        total: 115000,
        pembayaran: "QRIS",
        status: "Selesai"
    },
    {
        id: "#TRX005",
        tanggal: "2026-09-18",
        kasir: "Sean",
        total: 96000,
        pembayaran: "Tunai",
        status: "Selesai"
    },
    {
        id: "#TRX006",
        tanggal: "2026-09-17",
        kasir: "Yuna",
        total: 125000,
        pembayaran: "Debit",
        status: "Selesai"
    },
    {
        id: "#TRX007",
        tanggal: "2026-09-17",
        kasir: "Sean",
        total: 65000,
        pembayaran: "QRIS",
        status: "Selesai"
    },
    {
        id: "#TRX008",
        tanggal: "2026-09-16",
        kasir: "Yuna",
        total: 72000,
        pembayaran: "Tunai",
        status: "Selesai"
    },
    {
        id: "#TRX009",
        tanggal: "2026-09-16",
        kasir: "Sean",
        total: 98000,
        pembayaran: "Debit",
        status: "Selesai"
    },
    {
        id: "#TRX010",
        tanggal: "2026-09-15",
        kasir: "Yuna",
        total: 110000,
        pembayaran: "QRIS",
        status: "Selesai"
    }
];

let dataFilter = [...transaksi];
let halamanAktif = 1;
const jumlahPerHalaman = 5;

function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

function formatTanggal(tanggal) {
    const bagian = tanggal.split("-");
    return `${bagian[2]}/${bagian[1]}/${bagian[0]}`;
}

function tampilkanTransaksi() {
    const tbody = document.getElementById("dataTransaksi");
    const pagination = document.getElementById("pagination");

    const totalHalaman = Math.max(
        1,
        Math.ceil(dataFilter.length / jumlahPerHalaman)
    );

    if (halamanAktif > totalHalaman) {
        halamanAktif = totalHalaman;
    }

    const awal = (halamanAktif - 1) * jumlahPerHalaman;
    const dataHalaman = dataFilter.slice(awal, awal + jumlahPerHalaman);

    tbody.innerHTML = "";

    if (dataHalaman.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center;padding:20px">
                    Data transaksi tidak ditemukan
                </td>
            </tr>
        `;
    }

    dataHalaman.forEach((item, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${awal + index + 1}</td>
                <td>${item.id}</td>
                <td>${formatTanggal(item.tanggal)}</td>
                <td>${item.kasir}</td>
                <td>${formatRupiah(item.total)}</td>
                <td>
                    <span class="pembayaran ${item.pembayaran.toLowerCase()}">
                        ${item.pembayaran}
                    </span>
                </td>
                <td><span class="status">${item.status}</span></td>
            </tr>
        `;
    });

    pagination.innerHTML = `
        <button onclick="ubahHalaman(${halamanAktif - 1})"
            ${halamanAktif === 1 ? "disabled" : ""}>
            Sebelumnya
        </button>

        ${Array.from({ length: totalHalaman }, (_, i) => `
            <button class="${halamanAktif === i + 1 ? "active" : ""}"
                onclick="ubahHalaman(${i + 1})">
                ${i + 1}
            </button>
        `).join("")}

        <button onclick="ubahHalaman(${halamanAktif + 1})"
            ${halamanAktif === totalHalaman ? "disabled" : ""}>
            Selanjutnya
        </button>
    `;
}

function ubahHalaman(nomor) {
    const totalHalaman = Math.max(
        1,
        Math.ceil(dataFilter.length / jumlahPerHalaman)
    );

    if (nomor < 1 || nomor > totalHalaman) return;

    halamanAktif = nomor;
    tampilkanTransaksi();
}

function filterLaporan() {
    const mulai = document.getElementById("tanggalMulai").value;
    const akhir = document.getElementById("tanggalAkhir").value;
    const metode = document.getElementById("metode").value;

    if (mulai && akhir && mulai > akhir) {
        alert("Tanggal mulai tidak boleh melebihi tanggal akhir.");
        return;
    }

    dataFilter = transaksi.filter(item => {
        const cocokTanggal =
            (!mulai || item.tanggal >= mulai) &&
            (!akhir || item.tanggal <= akhir);

        const cocokMetode =
            metode === "Semua" || item.pembayaran === metode;

        return cocokTanggal && cocokMetode;
    });

    halamanAktif = 1;
    tampilkanTransaksi();
}

tampilkanTransaksi();
