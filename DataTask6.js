const products = [
    { title: 'Мышь', price: 1000, category: 'Периферия' },
    { title: 'Клавиатура', price: 3000, category: 'Периферия' },
    { title: 'Монитор', price: 15000, category: 'Техника' },
    { title: 'Ноутбук', price: 70000, category: 'Техника' }
];

let resultContainer = document.getElementById('result-container');

function filterByCategory(productsArray, category) {
    let result = productsArray.filter(function (product) {
        return product.category === category;
    });

    return result;
}

function searchProducts(productsArray, query) {
    let result = productsArray.filter(function (product) {
        return product.title.toLowerCase().includes(query.toLowerCase());
    });

    return result;
}

function sortByPrice(productsArray, direction) {
    let result = productsArray.slice();

    if (direction === 'asc') {
        result.sort(function (a, b) {
            return a.price - b.price;
        });
    } else if (direction === 'desc') {
        result.sort(function (a, b) {
            return b.price - a.price;
        });
    }

    return result;
}

function formatProducts(productsArray) {
    let result = productsArray.map(function (product) {
        return {
            title: product.title,
            price: product.price + ' ₽',
            category: 'Категория: ' + product.category
        };
    });

    return result;
}

function createBlock(titleText, productsArray) {
    let block = document.createElement('section');
    let title = document.createElement('h2');
    let list = document.createElement('ul');

    block.classList.add('result-block');
    title.textContent = titleText;

    for (let i = 0; i < productsArray.length; i++) {
        let item = document.createElement('li');
        item.textContent = productsArray[i].title + ' - ' + productsArray[i].price + ' - ' + productsArray[i].category;
        list.appendChild(item);
    }

    block.appendChild(title);
    block.appendChild(list);

    return block;
}

let periferiaProducts = filterByCategory(products, 'Периферия');
let searchedProducts = searchProducts(products, 'но');
let sortedProducts = sortByPrice(products, 'asc');
let formattedProducts = formatProducts(products);

resultContainer.appendChild(createBlock('Фильтр по категории', formatProducts(periferiaProducts)));
resultContainer.appendChild(createBlock('Поиск по названию', formatProducts(searchedProducts)));
resultContainer.appendChild(createBlock('Сортировка по цене', formatProducts(sortedProducts)));
resultContainer.appendChild(createBlock('Форматированные товары', formattedProducts));

console.log(products);
console.log(filterByCategory(products, 'Техника'));
console.log(searchProducts(products, 'мыш'));
console.log(sortByPrice(products, 'desc'));
console.log(formatProducts(products));
