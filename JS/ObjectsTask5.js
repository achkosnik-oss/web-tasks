const product = {
    title: 'Ноутбук',
    price: 70000,
    category: 'Электроника',
    description: 'Ноутбук для учёбы, работы и простых проектов.'
};

let productContainer = document.getElementById('product-container');

let productCard = `
    <article class="product-card">
        <h2>${product.title}</h2>
        <p>Цена: ${product.price} ₽</p>
        <p>Категория: ${product.category}</p>
        <p>${product.description}</p>
        <button type="button">Подробнее</button>
    </article>
`;

productContainer.innerHTML = productCard;
