let priceInput = document.getElementById('price');
let checkButton = document.getElementById('check-button');
let resultBlock = document.getElementById('result');

checkButton.addEventListener('click', function () {
    let price = Number(priceInput.value);

    if (priceInput.value === '') {
        resultBlock.textContent = 'Введите цену';
    } else if (price < 0) {
        resultBlock.textContent = 'Ошибка: цена не может быть меньше 0';
    } else if (price === 0) {
        resultBlock.textContent = 'Бесплатно';
    } else if (price > 0 && price < 1000) {
        resultBlock.textContent = 'Дешёвый товар';
    } else if (price >= 1000 && price <= 10000) {
        resultBlock.textContent = 'Обычный товар';
    } else {
        resultBlock.textContent = 'Дорогой товар';
    }
});
