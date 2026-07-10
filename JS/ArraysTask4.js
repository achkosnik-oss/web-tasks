const prices = [500, 1200, 3000, 700];

let showButton = document.getElementById('show-button');
let resultList = document.getElementById('result');

showButton.addEventListener('click', function () {
    resultList.innerHTML = '';

    let discountPrices = prices.map(function (price) {
        return price - price * 0.1;
    });

    let priceTexts = discountPrices.map(function (price) {
        return 'Цена товара: ' + price + ' ₽';
    });

    for (let i = 0; i < priceTexts.length; i++) {
        let item = document.createElement('li');
        item.textContent = priceTexts[i];
        resultList.appendChild(item);
    }
});
