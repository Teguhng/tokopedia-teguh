const API_URL = "https://fakestoreapi.com/products";
const KURS_USD_IDR = 18000;

async function loadProducts() {
    const productElektronik = document.getElementById("product-list-elektronik");
    const productPerhiasan = document.getElementById("product-list-perhiasan");
    const productPakaian = document.getElementById("product-list-pakaian");

    const containers = [
        productElektronik,
        productPerhiasan,
        productPakaian
    ];

    if (containers.some(container => !container)) {
        console.error("Tidak ditemukan");
        return;
    }

    containers.forEach(container => {
        container.textContent = "Memuat produk...";
    });

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error ("Gagal mengambil data produk.");
        }

        const products = await response.json();

        const elektronik = products.filter(product =>
            product.category === "electronics"
        );

        const perhiasan = products.filter(product =>
            product.category === "jewelery"
        );

        const pakaian = products.filter(product =>
            product.category === "men's clothing" ||
            product.category === "women's clothing", 
        );

        setStartingPrice(elektronik, "start-price-elektronik");
        setStartingPrice(perhiasan, "start-price-perhiasan");
        setStartingPrice(pakaian, "start-price-pakaian");

        renderProducts(elektronik, productElektronik);
        renderProducts(perhiasan, productPerhiasan);
        renderProducts(pakaian, productPakaian);
    } catch (error) {
        console.error("Terjadi kesalahan:", error);

        containers.forEach(container => {
            container.textContent = "Produk gagal dimuat. Silahkan coba lagi";
        });
    }

}
function setStartingPrice(products, elementId) {
    const element = document.getElementById(elementId);

    if (!element || products.length === 0) {
        return;
    }

    const minimumPrice = Math.min(
        ...products.map(products => Number(products.price))
    );

    element.textContent = `Mulai dari ${formatPrice(minimumPrice)}`;
}

function renderProducts(products, container) {
    container.replaceChildren();

    if (products.length === 0) {
        container.textContent = "Produk tidak tersedia.";
        return;
    }

    const fragment = document.createDocumentFragment();

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.title;
        image.className = "product-image";
        image.loading = "lazy";

        const title = document.createElement("h3");
        title.className = "product-title";
        title.textContent = product.title;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = formatPrice(product.price);

        const rating = document.createElement("p");
        rating.className = "product-rating";

        const rate = product.rating?.rate ?? "_";
        const count = product.rating?.count ?? 0;

        rating.textContent = `★ ${rate} (${count} ulasan)`;

        card.append(image,title,price,rating);

        fragment.appendChild(card);
    });

    container.appendChild(fragment);
}

function formatPrice(price) {
    const hargaRupiah = price * KURS_USD_IDR;

    return new Intl.NumberFormat("id-ID",{
        style: "currency",
        currency: "IDR",
        maximumFractionDigits:0
    }).format(hargaRupiah);
}

loadProducts();