let menus = [
    {
        name: "Nasi Goreng Spesial",
        category: "Makanan",
        price: 25000,
        image: "nasi-goreng.jpg"
    },
    {
        name: "Sop Iga",
        category: "Makanan",
        price: 30000,
        image: "sop-iga.jpg"
    },
    {
        name: "Es Teh",
        category: "Minuman",
        price: 8000,
        image: "esteh.jpg"
    },
    {
        name: "Tiramisu",
        category: "Dessert",
        price: 35000,
        image: "tiramisu.jpg"
    },
    {
        name: "Fuyunghai",
        category: "Makanan",
        price: 28000,
        image: "fuyunghai.jpg"
    },
    {
        name: "Matcha Latte",
        category: "Minuman",
        price: 20000,
        image: "matcha-latte.jpg"
    },
    {
        name: "Mix Plater",
        category: "Snack",
        price: 18000,
        image: "mix-plater.jpg"
    },
    {
        name: "Onion Ring",
        category: "Snack",
        price: 18000,
        image: "onion-ring.jpg"
    },
    {
        name: "Steak Wagyu",
        category: "Makanan",
        price: 199000,
        image: "steak.jpg"
    },
    {
        name: "Burn Cheesecake",
        category: "Dessert",
        price: 36000,
        image: "burn-cheesecake.jpg"
    },
    {
        name: "Pizza",
        category: "Makanan",
        price: 130000,
        image: "pizza.jpg"
    },
    {
        name: "Air Mineral",
        category: "Minuman",
        price: 8000,
        image: "air-mineral.jpg"
    }
];

let activeCategory = "Semua";
let currentPage = 1;
let itemsPerPage = 5;

const table = document.getElementById("menuTable");
const search = document.getElementById("search");

function rupiah(number) {
    return "Rp " + number.toLocaleString("id-ID");
}

function showTable() {
    const keyword = search.value.toLowerCase();

    const filtered = menus.filter(menu => {
        return menu.name.toLowerCase().includes(keyword) &&
            (activeCategory === "Semua" ||
             menu.category === activeCategory);
    });

    const totalPages = Math.ceil(filtered.length / itemsPerPage);

    if (currentPage > totalPages) {
        currentPage = Math.max(1, totalPages);
    }

    const start = (currentPage - 1) * itemsPerPage;
    const paginatedMenus = filtered.slice(start, start + itemsPerPage);

    table.innerHTML = "";

    if (paginatedMenus.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;padding:25px;">
                    Menu tidak ditemukan
                </td>
            </tr>
        `;
    }

    paginatedMenus.forEach(menu => {
        const index = menus.indexOf(menu);

        table.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>
                    <img class="menu-image"
                        src="${menu.image}"
                        alt="${menu.name}"
                        onerror="this.style.display='none'">
                </td>
                <td>${menu.name}</td>
                <td>${menu.category}</td>
                <td>${rupiah(menu.price)}</td>
                <td>
                    <div class="action">
                        <button class="edit-btn" onclick="editMenu(${index})">
                            Edit
                        </button>
                        <button class="delete-btn" onclick="deleteMenu(${index})">
                            Hapus
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });

    document.getElementById("totalMenu").innerText = menus.length;
    document.getElementById("availableMenu").innerText = menus.length;

    showPagination(totalPages);
}

function showPagination(totalPages) {
    const pagination = document.getElementById("pagination");

    pagination.innerHTML = "";

    const previous = document.createElement("button");
    previous.innerText = "Sebelumnya";
    previous.disabled = currentPage === 1;

    previous.onclick = function() {
        currentPage--;
        showTable();
    };

    pagination.appendChild(previous);

    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement("button");

        button.innerText = i;

        if (i === currentPage) {
            button.classList.add("active");
        }

        button.onclick = function() {
            currentPage = i;
            showTable();
        };

        pagination.appendChild(button);
    }

    const next = document.createElement("button");
    next.innerText = "Selanjutnya";
    next.disabled = currentPage === totalPages || totalPages === 0;

    next.onclick = function() {
        currentPage++;
        showTable();
    };

    pagination.appendChild(next);
}

search.addEventListener("input", function() {
    currentPage = 1;
    showTable();
});

document.querySelectorAll(".categories button").forEach(button => {
    button.addEventListener("click", function() {
        document.querySelectorAll(".categories button")
            .forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");
        activeCategory = this.dataset.category;

        currentPage = 1;
        showTable();
    });
});

function addMenu() {
    const name = prompt("Masukkan nama menu:");
    if (!name || !name.trim()) return;

    const category = prompt(
        "Masukkan kategori (Makanan, Minuman, Snack, Dessert):"
    );

    if (!["Makanan", "Minuman", "Snack", "Dessert"].includes(category)) {
        alert("Kategori tidak sesuai!");
        return;
    }

    const price = Number(prompt("Masukkan harga menu:"));

    if (!Number.isFinite(price) || price <= 0) {
        alert("Harga tidak valid!");
        return;
    }

    const image = prompt("Masukkan nama file gambar menu:");

    if (!image || !image.trim()) return;

    menus.push({
        name: name.trim(),
        category,
        price,
        image: image.trim()
    });

    currentPage = Math.ceil(menus.length / itemsPerPage);
    showTable();
}

function editMenu(index) {
    const menu = menus[index];

    const name = prompt("Edit nama menu:", menu.name);
    if (name === null || !name.trim()) return;

    const category = prompt("Edit kategori:", menu.category);

    if (!["Makanan", "Minuman", "Snack", "Dessert"].includes(category)) {
        alert("Kategori tidak sesuai!");
        return;
    }

    const price = Number(prompt("Edit harga:", menu.price));

    if (!Number.isFinite(price) || price <= 0) {
        alert("Harga tidak valid!");
        return;
    }

    const image = prompt("Edit nama file gambar:", menu.image);
    if (!image || !image.trim()) return;

    menus[index] = {
        name: name.trim(),
        category,
        price,
        image: image.trim()
    };

    showTable();
}

function deleteMenu(index) {
    const yakin = confirm("Apakah kamu yakin ingin menghapus menu ini?");

    if (yakin) {
        menus.splice(index, 1);
        showTable();
    }
}

showTable();
