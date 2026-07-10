const products = [
    { title: 'Мышь', price: 1000 },
    { title: 'Клавиатура', price: 3000 },
    { title: 'Монитор', price: 15000 },
    { title: 'Наушники', price: 2500 }
];

let originalButton = document.getElementById('original-button');
let ascButton = document.getElementById('asc-button');
let descButton = document.getElementById('desc-button');
let productsList = document.getElementById('products-list');

function renderProducts(productsArray) {
    productsList.innerHTML = '';

    for (let i = 0; i < productsArray.length; i++) {
        let item = document.createElement('li');
        item.textContent = productsArray[i].title + ' - ' + productsArray[i].price + ' ₽';
        productsList.appendChild(item);
    }
}

originalButton.addEventListener('click', function () {
    renderProducts(products);
});

ascButton.addEventListener('click', function () {
    let sortedProducts = products.slice().sort(function (a, b) {
        return a.price - b.price;
    });

    renderProducts(sortedProducts);
});

descButton.addEventListener('click', function () {
    let sortedProducts = products.slice().sort(function (a, b) {
        return b.price - a.price;
    });

    renderProducts(sortedProducts);
});

renderProducts(products);
