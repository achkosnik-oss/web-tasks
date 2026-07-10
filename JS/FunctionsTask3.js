const products = ['Ноутбук', 'Мышь', 'Клавиатура', 'Монитор'];

let productsContainer = document.getElementById('products-container');

function createProductCard(productName) {
    let card = document.createElement('article');
    let title = document.createElement('h2');
    let text = document.createElement('p');
    let button = document.createElement('button');

    card.classList.add('product-card');
    title.textContent = productName;
    text.textContent = 'Карточка товара: ' + productName;
    button.textContent = 'Подробнее';

    card.appendChild(title);
    card.appendChild(text);
    card.appendChild(button);

    return card;
}

for (let i = 0; i < products.length; i++) {
    let productCard = createProductCard(products[i]);
    productsContainer.appendChild(productCard);
}
