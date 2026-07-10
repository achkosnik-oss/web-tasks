const products = [
    { title: 'Мышь', price: 1000, category: 'Периферия' },
    { title: 'Клавиатура', price: 3000, category: 'Периферия' },
    { title: 'Монитор', price: 15000, category: 'Техника' },
    { title: 'Ноутбук', price: 70000, category: 'Техника' }
];

let searchInput = document.querySelector('#search-input');
let categorySelect = document.querySelector('#category-select');
let sortSelect = document.querySelector('#sort-select');
let productsContainer = document.querySelector('#products-container');

function getFilteredProducts() {
    let searchText = searchInput.value.toLowerCase();
    let category = categorySelect.value;

    let filteredProducts = products.filter(function (product) {
        let titleOk = product.title.toLowerCase().includes(searchText);
        let categoryOk = category === 'all' || product.category === category;

        return titleOk && categoryOk;
    });

    return filteredProducts;
}

function getSortedProducts(productsArray) {
    let sortType = sortSelect.value;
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

function renderProducts(productsArray) {
    productsContainer.innerHTML = '';

    if (productsArray.length === 0) {
        productsContainer.textContent = 'Товары не найдены';
    }

    for (let i = 0; i < productsArray.length; i++) {
        let card = document.createElement('article');
        let title = document.createElement('h2');
        let price = document.createElement('p');
        let category = document.createElement('p');

        card.classList.add('product-card');
        title.textContent = productsArray[i].title;
        price.textContent = 'Цена: ' + productsArray[i].price + ' ₽';
        category.textContent = 'Категория: ' + productsArray[i].category;

        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(category);
        productsContainer.appendChild(card);
    }
}

function updateCatalog() {
    let filteredProducts = getFilteredProducts();
    let sortedProducts = getSortedProducts(filteredProducts);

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
