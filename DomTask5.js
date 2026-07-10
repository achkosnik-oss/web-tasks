const products = [
    { title: 'Мышь', price: 1000 },
    { title: 'Клавиатура', price: 3000 },
    { title: 'Монитор', price: 15000 }
];

let catalogContainer = document.querySelector('#catalog-container');
let renderButton = document.querySelector('#render-button');

function createProductCard(product) {
    let card = document.createElement('article');
    let title = document.createElement('h2');
    let price = document.createElement('p');

    card.classList.add('product-card');
    title.textContent = product.title;
    price.textContent = 'Цена: ' + product.price + ' ₽';

    card.appendChild(title);
    card.appendChild(price);

    return card;
}

function renderCatalog() {
    catalogContainer.innerHTML = '';

    for (let i = 0; i < products.length; i++) {
        let productCard = createProductCard(products[i]);
        catalogContainer.appendChild(productCard);
    }
}

renderButton.addEventListener('click', function () {
    renderCatalog();
});
