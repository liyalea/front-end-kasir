const menus = [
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

let cart = [];
let categoryActive = "Semua";
let paymentMethod = "Tunai";
let orderNumber = 124;

const productList = document.getElementById("productList");
const cartList = document.getElementById("cartList");
const search = document.getElementById("search");

function rupiah(number) {
    return "Rp " + number.toLocaleString("id-ID");
}

function showMenu() {
    const keyword = search.value.toLowerCase();

    const filtered = menus.filter(menu => {
        const cocokNama = menu.name.toLowerCase().includes(keyword);
        const cocokKategori =
            categoryActive === "Semua" ||
            menu.category === categoryActive;

        return cocokNama && cocokKategori;
    });

    productList.innerHTML = "";

    filtered.forEach(menu => {
        const index = menus.indexOf(menu);

        productList.innerHTML += `
            <div class="product-card">
                <img src="${menu.image}" alt="${menu.name}"
                     onerror="this.src='https://placehold.co/400x300?text=Menu'">

                <h3>${menu.name}</h3>
                <p class="category">${menu.category}</p>
                <p class="available">~Tersedia</p>

                <div class="product-bottom">
                    <span class="product-price">
                        ${rupiah(menu.price)}
                    </span>

                    <button class="add-button"
                        onclick="addCart(${index})">+</button>
                </div>
            </div>
        `;
    });
}

search.addEventListener("input", showMenu);

document.querySelectorAll(".categories button").forEach(button => {
    button.addEventListener("click", function() {
        document.querySelectorAll(".categories button")
            .forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");
        categoryActive = this.dataset.category;

        showMenu();
    });
});

function addCart(index) {
    const menu = menus[index];
    const existing = cart.find(item => item.name === menu.name);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({
            name: menu.name,
            price: menu.price,
            qty: 1
        });
    }

    showCart();
}

function showCart() {
    cartList.innerHTML = "";

    if (cart.length === 0) {
        cartList.innerHTML = `
            <div class="empty">
                Belum ada menu.<br>
                Pilih menu untuk membuat pesanan.
            </div>
        `;
    }

    cart.forEach((item, index) => {
        cartList.innerHTML += `
            <div class="cart-item">
                <div>
                    <b>${item.name}</b>
                    <p>${rupiah(item.price)}</p>

                    <div class="quantity">
                        <button onclick="changeQty(${index}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button onclick="changeQty(${index}, 1)">+</button>
                        <button onclick="removeItem(${index})">×</button>
                    </div>
                </div>

                <b>${rupiah(item.price * item.qty)}</b>
            </div>
        `;
    });

    calculateTotal();
}

function changeQty(index, amount) {
    cart[index].qty += amount;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    showCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    showCart();
}


function calculateTotal() {
    const subtotal = cart.reduce((sum, item) => {
        return sum + item.price * item.qty;
    }, 0);

    const tax = subtotal * 0.10;
    const total = subtotal + tax;

    document.getElementById("subtotal").innerText = rupiah(subtotal);
    document.getElementById("tax").innerText = rupiah(tax);
    document.getElementById("total").innerText = rupiah(total);

    return { subtotal, tax, total };
}

document.querySelectorAll(".payment-method button").forEach(button => {
    button.addEventListener("click", function() {
        document.querySelectorAll(".payment-method button")
            .forEach(btn => btn.classList.remove("selected"));

        this.classList.add("selected");
        paymentMethod = this.dataset.method;
    });
});

document.getElementById("payButton").addEventListener("click", function() {
    const customer = document.getElementById("customer").value.trim();

    if (cart.length === 0) {
        alert("Pilih menu terlebih dahulu!");
        return;
    }

    if (customer === "") {
        alert("Masukkan nama pelanggan!");
        return;
    }

    const result = calculateTotal();

    const confirmPay = confirm(
        "Nama: " + customer +
        "\nTotal: " + rupiah(result.total) +
        "\nPembayaran: " + paymentMethod +
        "\n\nSelesaikan transaksi?"
    );

    if (confirmPay) {
        alert("Transaksi berhasil!");

        cart = [];
        orderNumber++;

        document.getElementById("customer").value = "";
        document.getElementById("orderNumber").innerText =
            "#RS-" + String(orderNumber).padStart(5, "0");

        showCart();
    }
});


document.getElementById("receiptButton").addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Belum ada pesanan!");
        return;
    }

    const customer = document.getElementById("customer").value || "-";
    const result = calculateTotal();

    const detail = cart.map(item => `
        <p>${item.name} x${item.qty}
        <span>${rupiah(item.price * item.qty)}</span></p>
    `).join("");

    const nota = window.open("", "", "width=400,height=600");

    nota.document.write(`
        <html>
        <head>
            <title>Nota RestoryKasir</title>
            <style>
                body {
                    font-family: Arial;
                    padding: 20px;
                }
                h2, .center {
                    text-align: center;
                }
                p {
                    display: flex;
                    justify-content: space-between;
                }
            </style>
        </head>
        <body>
            <h2>RestoryKasir</h2>
            <p class="center">Sistem Kasir Restoran</p>
            <hr>
            <p>Nomor Pesanan: ${document.getElementById("orderNumber").innerText}</p>
            <p>Nama Pelanggan: ${customer}</p>
            <p>Metode: ${paymentMethod}</p>
            <hr>
            ${detail}
            <hr>
            <p>Subtotal: ${rupiah(result.subtotal)}</p>
            <p>Pajak: ${rupiah(result.tax)}</p>
            <h3>Total: ${rupiah(result.total)}</h3>
            <p class="center">Terima kasih!</p>
        </body>
        </html>
    `);

    nota.document.close();
    nota.print();
});

showMenu();
showCart();
