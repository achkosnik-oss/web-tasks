const products = [
    { id: 1, title: 'Мышь', price: 1000 },
    { id: 2, title: 'Клавиатура', price: 3000 },
    { id: 3, title: 'Монитор', price: 15000 }
];

let productsContainer = document.querySelector('#products-container');
let resultBlock = document.querySelector('#result');

function renderProducts() {
    productsContainer.innerHTML = '';

    for (let i = 0; i < products.length; i++) {
        let card = document.createElement('article');
        let title = document.createElement('h2');
        let price = document.createElement('p');
        let cartButton = document.createElement('button');
        let deleteButton = document.createElement('button');

        card.classList.add('product-card');
        card.dataset.title = products[i].title;

        title.textContent = products[i].title;
        price.textContent = 'Цена: ' + products[i].price + ' ₽';
        cartButton.textContent = 'В корзину';
        deleteButton.textContent = 'Удалить';

        cartButton.classList.add('cart-button');
        deleteButton.classList.add('delete-button');

        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(cartButton);
        card.appendChild(deleteButton);
        productsContainer.appendChild(card);
    }
}

productsContainer.addEventListener('click', function (event) {
    let card = event.target.closest('.product-card');

    if (card) {
        if (event.target.classList.contains('delete-button')) {
            card.remove();
        }

        if (event.target.classList.contains('cart-button')) {
            resultBlock.textContent = 'В корзину добавлен товар: ' + card.dataset.title;
        }
    }
});

renderProducts();
