const rawProducts = [
    { name: 'mouse', price: 1000, available: true },
    { name: 'keyboard', price: 3000, available: false },
    { name: 'monitor', price: 15000, available: true }
];

let cardsContainer = document.getElementById('cards-container');

let productsForUi = rawProducts.map(function (product) {
    let firstLetter = product.name[0].toUpperCase();
    let otherLetters = product.name.slice(1);
    let readyName = firstLetter + otherLetters;
    let availableText;
    let availableClass;

    if (product.available === true) {
        availableText = 'В наличии';
        availableClass = 'available';
    } else {
        availableText = 'Нет в наличии';
        availableClass = 'not-available';
    }

    return {
        title: readyName,
        priceText: product.price + ' ₽',
        availableText: availableText,
        availableClass: availableClass
    };
});

function createProductCard(product) {
    let card = document.createElement('article');
    let title = document.createElement('h2');
    let price = document.createElement('p');
    let available = document.createElement('p');

    card.classList.add('product-card');
    available.classList.add(product.availableClass);

    title.textContent = product.title;
    price.textContent = 'Цена: ' + product.priceText;
    available.textContent = product.availableText;

    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(available);

    return card;
}

for (let i = 0; i < productsForUi.length; i++) {
    let productCard = createProductCard(productsForUi[i]);
    cardsContainer.appendChild(productCard);
}

console.log(rawProducts);
console.log(productsForUi);
