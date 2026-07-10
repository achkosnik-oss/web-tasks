let priceInput = document.getElementById('price');
let discountInput = document.getElementById('discount');
let calculateButton = document.getElementById('calculate-button');
let resultBlock = document.getElementById('result');

calculateButton.addEventListener('click', function () {
    let price = Number(priceInput.value);
    let discount = Number(discountInput.value);

    if (priceInput.value === '' || discountInput.value === '' || price <= 0 || discount < 0 || discount > 100) {
        resultBlock.textContent = 'Ошибка: введите корректные данные';
    } else {
        let finalPrice = price - price * discount / 100;
        resultBlock.textContent = 'Итоговая цена: ' + finalPrice + ' ₽';
    }
});
