const products = [
    { id: 1, title: 'Мышь', price: 1000 },
    { id: 2, title: 'Клавиатура', price: 3000 },
    { id: 3, title: 'Монитор', price: 15000 }
];

let catalogContainer = document.querySelector('#catalog-container');
let cartList = document.querySelector('#cart-list');
let totalPriceBlock = document.querySelector('#total-price');

let cart = [];

function renderCatalog() {
    catalogContainer.innerHTML = '';

    for (let i = 0; i < products.length; i++) {
        let card = document.createElement('article');
        let title = document.createElement('h3');
        let price = document.createElement('p');
        let button = document.createElement('button');

        card.classList.add('product-card');
        title.textContent = products[i].title;
        price.textContent = 'Цена: ' + products[i].price + ' ₽';
        button.textContent = 'Добавить в корзину';
        button.dataset.id = products[i].id;

        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(button);
        catalogContainer.appendChild(card);
    }
}

function addToCart(productId) {
    let product = products.find(function (item) {
        return item.id === productId;
    });

    let cartProduct = cart.find(function (item) {
        return item.id === productId;
    });

    if (cartProduct) {
        cartProduct.count = cartProduct.count + 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            count: 1
        });
    }

    renderCart();
}

function removeFromCart(productId) {
    cart = cart.filter(function (item) {
        return item.id !== productId;
    });

    renderCart();
}

function getTotalPrice() {
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].price * cart[i].count;
    }

    return total;
}

function renderCart() {
    cartList.innerHTML = '';

    for (let i = 0; i < cart.length; i++) {
        let item = document.createElement('li');
        let text = document.createElement('span');
        let deleteButton = document.createElement('button');

        text.textContent = cart[i].title + ' - ' + cart[i].count + ' шт. - ' + cart[i].price * cart[i].count + ' ₽ ';
        deleteButton.textContent = 'Удалить';
        deleteButton.dataset.id = cart[i].id;

        item.appendChild(text);
        item.appendChild(deleteButton);
        cartList.appendChild(item);
    }

    totalPriceBlock.textContent = 'Общая сумма: ' + getTotalPrice() + ' ₽';
}

catalogContainer.addEventListener('click', function (event) {
    if (event.target.tagName === 'BUTTON') {
        let productId = Number(event.target.dataset.id);
        addToCart(productId);
    }
});

cartList.addEventListener('click', function (event) {
    if (event.target.tagName === 'BUTTON') {
        let productId = Number(event.target.dataset.id);
        removeFromCart(productId);
    }
});

renderCatalog();
renderCart();
