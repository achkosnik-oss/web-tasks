const product = {
    title: 'Ноутбук',
    price: 70000,
    specs: {
        cpu: 'Intel Core i5',
        ram: '16 GB',
        storage: '512 GB SSD'
    }
};

let productContainer = document.getElementById('product-container');

let productCard = `
    <article class="product-card">
        <h2>${product.title}</h2>
        <p class="price">Цена: ${product.price} ₽</p>
        <h3>Характеристики</h3>
        <ul>
            <li>Процессор: ${product.specs.cpu}</li>
            <li>Оперативная память: ${product.specs.ram}</li>
            <li>Накопитель: ${product.specs.storage}</li>
        </ul>
    </article>
`;

productContainer.innerHTML = productCard;
