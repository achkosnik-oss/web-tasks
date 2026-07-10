const categories = ['Периферия', 'Техника', 'Аксессуары'];

const products = [
    { title: 'Мышь', price: 1000, category: 'Периферия' },
    { title: 'Клавиатура', price: 3000, category: 'Периферия' },
    { title: 'Монитор', price: 15000, category: 'Техника' }
];

let catalogContainer = document.getElementById('catalog-container');

function createProductItem(product) {
    let item = document.createElement('li');

    item.classList.add('product-item');
    item.textContent = product.title + ' - ' + product.price + ' ₽';

    return item;
}

function createCategoryBlock(categoryName) {
    let categoryBlock = document.createElement('section');
    let title = document.createElement('h2');
    let productsList = document.createElement('ul');

    categoryBlock.classList.add('category-block');
    title.textContent = categoryName;

    let categoryProducts = products.filter(function (product) {
        return product.category === categoryName;
    });

    if (categoryProducts.length === 0) {
        let emptyText = document.createElement('p');
        emptyText.classList.add('empty-text');
        emptyText.textContent = 'Товаров в этой категории пока нет';
        categoryBlock.appendChild(title);
        categoryBlock.appendChild(emptyText);
    } else {
        for (let i = 0; i < categoryProducts.length; i++) {
            let productItem = createProductItem(categoryProducts[i]);
            productsList.appendChild(productItem);
        }

        categoryBlock.appendChild(title);
        categoryBlock.appendChild(productsList);
    }

    return categoryBlock;
}

for (let i = 0; i < categories.length; i++) {
    let categoryBlock = createCategoryBlock(categories[i]);
    catalogContainer.appendChild(categoryBlock);
}
