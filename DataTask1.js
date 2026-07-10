const products = [
    { title: 'Мышь', price: 1000, category: 'Периферия' },
    { title: 'Монитор', price: 15000, category: 'Техника' }
];

let productsContainer = document.getElementById('products-container');

let preparedProducts = products.map(function (product) {
    return {
        title: product.title,
        price: product.price,
        category: product.category,
        priceText: product.price + ' ₽',
        categoryText: 'Категория: ' + product.category,
        cardText: product.title + ' из категории ' + product.category
    };
});

function createProductCard(product) {
    let card = document.createElement('article');
    let title = document.createElement('h2');
    let price = document.createElement('p');
    let category = document.createElement('p');
    let text = document.createElement('p');

    card.classList.add('product-card');
    price.classList.add('price');
    category.classList.add('category');

    title.textContent = product.title;
    price.textContent = product.priceText;
    category.textContent = product.categoryText;
    text.textContent = product.cardText;

    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(category);
    card.appendChild(text);

    return card;
}

for (let i = 0; i < preparedProducts.length; i++) {
    let productCard = createProductCard(preparedProducts[i]);
    productsContainer.appendChild(productCard);
}

console.log(products);
console.log(preparedProducts);
