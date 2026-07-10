const cart = [
    { title: 'Мышь', price: 1000, count: 2 },
    { title: 'Клавиатура', price: 3000, count: 1 },
    { title: 'Монитор', price: 15000, count: 1 }
];

let cartList = document.getElementById('cart-list');
let resultBlock = document.getElementById('result');

function getTotalPrice(cartArray) {
    let sum = 0;

    for (let i = 0; i < cartArray.length; i++) {
        sum = sum + cartArray[i].price * cartArray[i].count;
    }

    return sum;
}

function getTotalCount(cartArray) {
    let count = 0;

    for (let i = 0; i < cartArray.length; i++) {
        count = count + cartArray[i].count;
    }

    return count;
}

function getExpensiveProduct(cartArray) {
    let expensiveProduct = cartArray[0];

    for (let i = 1; i < cartArray.length; i++) {
        if (cartArray[i].price > expensiveProduct.price) {
            expensiveProduct = cartArray[i];
        }
    }

    return expensiveProduct;
}

function renderCart(cartArray) {
    cartList.innerHTML = '';

    for (let i = 0; i < cartArray.length; i++) {
        let item = document.createElement('li');
        item.textContent = cartArray[i].title + ', цена: ' + cartArray[i].price + ' ₽, количество: ' + cartArray[i].count;
        cartList.appendChild(item);
    }
}

function renderResult() {
    let totalPrice = getTotalPrice(cart);
    let totalCount = getTotalCount(cart);
    let expensiveProduct = getExpensiveProduct(cart);

    resultBlock.innerHTML = '';
    resultBlock.innerHTML += '<p>Общая сумма: ' + totalPrice + ' ₽</p>';
    resultBlock.innerHTML += '<p>Общее количество товаров: ' + totalCount + '</p>';
    resultBlock.innerHTML += '<p>Самый дорогой товар: ' + expensiveProduct.title + '</p>';
}

renderCart(cart);
renderResult();
