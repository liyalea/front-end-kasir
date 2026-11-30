const transaksi = [
    {
        id: "TRX001",
        tanggal: "2026-09-19",
        kasir: "Yuna",
        total: 85000,
        pembayaran: "Debit",
        status: "Selesai"
    },
    {
        id: "TRX002",
        tanggal: "2026-09-19",
        kasir: "Yuna",
        total: 79000,
        pembayaran: "Debit",
        status: "Selesai"
    },
    {
        id: "TRX003",
        tanggal: "2026-09-19",
        kasir: "Yuna",
        total: 50000,
        pembayaran: "Tunai",
        status: "Selesai"
    },
    {
        id: "TRX004",
        tanggal: "2026-09-18",
        kasir: "Sean",
        total: 115000,
        pembayaran: "QRIS",
        status: "Selesai"
    },
    {
        id: "TRX005",
        tanggal: "2026-09-18",
        kasir: "Sean",
        total: 96000,
        pembayaran: "Tunai",
        status: "Selesai"
    }
];

function rupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

function formatTanggal(tanggal) {
    const bagian = tanggal.split("-");
    return bagian[2] + "/" + bagian[1] + "/" + bagian[0];
}

function tampilkanData(data) {
    const tabel = document.getElementById("dataTransaksi");
    const pesan = document.getElementById("emptyMessage");

    tabel.innerHTML = "";

    if (data.length === 0) {
        pesan.style.display = "block";
        return;
    }

    pesan.style.display = "none";

    data.forEach((item, index) => {
        let warna = "";

        if (item.pembayaran === "Tunai") {
            warna = "payment-tunai";
        } else if (item.pembayaran === "QRIS") {
            warna = "payment-qris";
        } else {
            warna = "payment-debit";
        }

        tabel.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>#${item.id}</td>
                <td>${formatTanggal(item.tanggal)}</td>
                <td>${item.kasir}</td>
                <td>${rupiah(item.total)}</td>
                <td class="${warna}">${item.pembayaran}</td>
                <td>
                    <span class="status">${item.status}</span>
                </td>
            </tr>
        `;
    });
}

function filterLaporan() {
    const mulai = document.getElementById("tanggalMulai").value;
    const akhir = document.getElementById("tanggalAkhir").value;
    const metode = document.getElementById("metode").value;

    if (mulai && akhir && mulai > akhir) {
        alert("Tanggal mulai tidak boleh melebihi tanggal akhir!");
        return;
    }

    const hasil = transaksi.filter(item => {
        const cocokMulai = !mulai || item.tanggal >= mulai;
        const cocokAkhir = !akhir || item.tanggal <= akhir;
        const cocokMetode =
            metode === "Semua" || item.pembayaran === metode;

        return cocokMulai && cocokAkhir && cocokMetode;
    });

    tampilkanData(hasil);
}

function cetakLaporan() {
    window.print();
}

tampilkanData(transaksi);
