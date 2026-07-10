const products = ['Ноутбук', 'Мышь', 'Клавиатура', 'Монитор', 'Наушники', 'Микрофон'];

let searchInput = document.getElementById('search');
let searchButton = document.getElementById('search-button');
let resultBlock = document.getElementById('result');

function createProductCard(productName) {
    let card = document.createElement('div');
    let title = document.createElement('h2');

    card.classList.add('product-card');
    title.textContent = productName;

    card.appendChild(title);

    return card;
}

function renderProducts(productsList) {
    resultBlock.innerHTML = '';

    if (productsList.length === 0) {
        resultBlock.textContent = 'Ничего не найдено';
    } else {
        for (let i = 0; i < productsList.length; i++) {
            let card = createProductCard(productsList[i]);
            resultBlock.appendChild(card);
        }
    }
}

searchButton.addEventListener('click', function () {
    let searchText = searchInput.value.toLowerCase();

    let filteredProducts = products.filter(function (product) {
        return product.toLowerCase().includes(searchText);
    });

    renderProducts(filteredProducts);
});
