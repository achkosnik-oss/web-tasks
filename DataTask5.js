const products = [
    { title: 'Мышь', price: 1000, category: 'Периферия' },
    { title: 'Клавиатура', price: 3000, category: 'Периферия' },
    { title: 'Монитор', price: 15000, category: 'Техника' },
    { title: 'Ноутбук', price: 70000, category: 'Техника' },
    { title: 'Кабель', price: 500, category: 'Аксессуары' }
];

let searchInput = document.getElementById('search-input');
let categorySelect = document.getElementById('category-select');
let sortSelect = document.getElementById('sort-select');
let productsContainer = document.getElementById('products-container');

function filterProducts(productsArray, searchText, category) {
    let filteredProducts = productsArray.filter(function (product) {
        let title = product.title.toLowerCase();
        let search = searchText.toLowerCase();
        let isTitleOk = title.includes(search);
        let isCategoryOk = category === 'all' || product.category === category;

        return isTitleOk && isCategoryOk;
    });

    return filteredProducts;
}

function sortProducts(productsArray, sortType) {
    let sortedProducts = productsArray.slice();

    if (sortType === 'asc') {
        sortedProducts.sort(function (a, b) {
            return a.price - b.price;
        });
    } else if (sortType === 'desc') {
        sortedProducts.sort(function (a, b) {
            return b.price - a.price;
        });
    }

    return sortedProducts;
}

function createProductCard(product) {
    let card = document.createElement('article');
    let title = document.createElement('h2');
    let price = document.createElement('p');
    let category = document.createElement('p');

    card.classList.add('product-card');

    title.textContent = product.title;
    price.textContent = 'Цена: ' + product.price + ' ₽';
    category.textContent = 'Категория: ' + product.category;

    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(category);

    return card;
}

function renderProducts(productsArray) {
    productsContainer.innerHTML = '';

    if (productsArray.length === 0) {
        productsContainer.textContent = 'Товары не найдены';
    } else {
        for (let i = 0; i < productsArray.length; i++) {
            let productCard = createProductCard(productsArray[i]);
            productsContainer.appendChild(productCard);
        }
    }
}

function updateCatalog() {
    let searchText = searchInput.value;
    let category = categorySelect.value;
    let sortType = sortSelect.value;

    let filteredProducts = filterProducts(products, searchText, category);
    let sortedProducts = sortProducts(filteredProducts, sortType);

    renderProducts(sortedProducts);
}

searchInput.addEventListener('input', function () {
    updateCatalog();
});

categorySelect.addEventListener('change', function () {
    updateCatalog();
});

sortSelect.addEventListener('change', function () {
    updateCatalog();
});

updateCatalog();
