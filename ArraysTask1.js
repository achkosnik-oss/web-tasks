const products = ['Ноутбук', 'Мышь', 'Клавиатура', 'Монитор'];

let showButton = document.getElementById('show-button');
let productsContainer = document.getElementById('products-container');

function createProductCard(productName) {
    let card = document.createElement('div');
    let title = document.createElement('h2');
    let text = document.createElement('p');

    card.classList.add('product-card');
    title.textContent = productName;
    text.textContent = 'Товар из массива';

    card.appendChild(title);
    card.appendChild(text);

    return card;
}

function renderProducts() {
    productsContainer.innerHTML = '';

    for (let i = 0; i < products.length; i++) {
        let card = createProductCard(products[i]);
        productsContainer.appendChild(card);
    }
}

showButton.addEventListener('click', function () {
    renderProducts();
});
