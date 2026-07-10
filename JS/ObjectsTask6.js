const order = {
    number: 'A-1001',
    date: '2026-05-31',
    client: {
        name: 'Иван Петров',
        email: 'ivan@example.com'
    },
    items: [
        { title: 'Мышь', price: 1000, count: 2 },
        { title: 'Клавиатура', price: 3000, count: 1 }
    ]
};

let orderContainer = document.getElementById('order-container');

function getOrderTotal(items) {
    let total = 0;

    for (let i = 0; i < items.length; i++) {
        total = total + items[i].price * items[i].count;
    }

    return total;
}

function createTableRows(items) {
    let rows = '';

    for (let i = 0; i < items.length; i++) {
        let itemTotal = items[i].price * items[i].count;

        rows += `
            <tr>
                <td>${items[i].title}</td>
                <td>${items[i].price} ₽</td>
                <td>${items[i].count}</td>
                <td>${itemTotal} ₽</td>
            </tr>
        `;
    }

    return rows;
}

let orderHtml = `
    <section class="order-card">
        <h2>Заказ ${order.number}</h2>
        <p>Дата: ${order.date}</p>
        <p>Клиент: ${order.client.name}</p>
        <p>Email: ${order.client.email}</p>

        <table>
            <tr>
                <th>Товар</th>
                <th>Цена</th>
                <th>Количество</th>
                <th>Сумма</th>
            </tr>
            ${createTableRows(order.items)}
        </table>

        <p class="total">Итоговая сумма: ${getOrderTotal(order.items)} ₽</p>
    </section>
`;

orderContainer.innerHTML = orderHtml;
