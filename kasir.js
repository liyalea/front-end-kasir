const menus = [
    {
        name: "Nasi Goreng Spesial",
        category: "Makanan",
        price: 25000,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500"
    },
    {
        name: "Sop Iga",
        category: "Makanan",
        price: 30000,
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500"
    },
    {
        name: "Es Teh",
        category: "Minuman",
        price: 8000,
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500"
    },
    {
        name: "Tiramisu",
        category: "Dessert",
        price: 35000,
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500"
    },
    {
        name: "Fuyunghai",
        category: "Makanan",
        price: 28000,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500"
    },
    {
        name: "Matcha Latte",
        category: "Minuman",
        price: 20000,
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=500"
    },
    {
        name: "Mix Plater",
        category: "Snack",
        price: 18000,
        image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=500"
    },
    {
        name: "Onion Ring",
        category: "Snack",
        price: 18000,
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=500"
    },
    {
        name: "Steak Wagyu",
        category: "Makanan",
        price: 199000,
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500"
    },
    {
        name: "Burn Cheesecake",
        category: "Dessert",
        price: 36000,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500"
    },
    {
        name: "Pizza",
        category: "Makanan",
        price: 130000,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        name: "Air Mineral",
        category: "Minuman",
        price: 8000,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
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
