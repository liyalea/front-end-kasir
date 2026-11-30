let menus = [
    {
        name: "Nasi Goreng Spesial",
        category: "Makanan",
        price: 25000,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200"
    },
    {
        name: "Sop Iga",
        category: "Makanan",
        price: 30000,
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=200"
    },
    {
        name: "Es Teh",
        category: "Minuman",
        price: 8000,
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200"
    },
    {
        name: "Tiramisu",
        category: "Dessert",
        price: 35000,
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=200"
    },
    {
        name: "Fuyunghai",
        category: "Makanan",
        price: 28000,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200"
    },
    {
        name: "Matcha Latte",
        category: "Minuman",
        price: 20000,
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=200"
    },
    {
        name: "Mix Plater",
        category: "Snack",
        price: 18000,
        image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=200"
    },
    {
        name: "Onion Ring",
        category: "Snack",
        price: 18000,
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=200"
    },
    {
        name: "Steak Wagyu",
        category: "Makanan",
        price: 199000,
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=200"
    },
    {
        name: "Burn Cheesecake",
        category: "Dessert",
        price: 36000,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=200"
    },
    {
        name: "Pizza",
        category: "Makanan",
        price: 130000,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200"
    },
    {
        name: "Air Mineral",
        category: "Minuman",
        price: 8000,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=200"
    }
];

let activeCategory = "Semua";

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

    table.innerHTML = "";

    filtered.forEach(menu => {
        const index = menus.indexOf(menu);

        table.innerHTML += `
            <tr>
                <td>${index + 1}</td>

                <td>
                    <img class="menu-image"
                        src="${menu.image}"
                        alt="${menu.name}"
                        onerror="this.src='https://placehold.co/100x80?text=Menu'">
                </td>

                <td>${menu.name}</td>
                <td>${menu.category}</td>
                <td>${rupiah(menu.price)}</td>

                <td>
                    <div class="action">
                        <button class="edit-btn"
                            onclick="editMenu(${index})">
                            Edit
                        </button>

                        <button class="delete-btn"
                            onclick="deleteMenu(${index})">
                            Hapus
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });

    document.getElementById("totalMenu").innerText = menus.length;
    document.getElementById("availableMenu").innerText = menus.length;
}

search.addEventListener("input", showTable);

document.querySelectorAll(".categories button").forEach(button => {
    button.addEventListener("click", function() {
        document.querySelectorAll(".categories button")
            .forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");
        activeCategory = this.dataset.category;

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

    const image = prompt("Masukkan URL gambar menu:");

    if (!image || !image.trim()) {
        alert("URL gambar harus diisi!");
        return;
    }

    menus.push({
        name: name.trim(),
        category,
        price,
        image: image.trim()
    });

    showTable();
}

function editMenu(index) {
    const menu = menus[index];

    const name = prompt("Edit nama menu:", menu.name);
    if (name === null || !name.trim()) return;

    const category = prompt(
        "Edit kategori:", menu.category
    );

    if (!["Makanan", "Minuman", "Snack", "Dessert"].includes(category)) {
        alert("Kategori tidak sesuai!");
        return;
    }

    const price = Number(prompt("Edit harga:", menu.price));

    if (!Number.isFinite(price) || price <= 0) {
        alert("Harga tidak valid!");
        return;
    }

    const image = prompt("Edit URL gambar:", menu.image);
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
    const yakin = confirm(
        "Apakah kamu yakin ingin menghapus menu ini?"
    );

    if (yakin) {
        menus.splice(index, 1);
        showTable();
    }
}

showTable();
