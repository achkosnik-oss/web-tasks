const orders = [
    {
        number: 'A-1001',
        client: 'Иван Петров',
        status: 'Новый',
        items: [
            { title: 'Мышь', price: 1000, count: 2 },
            { title: 'Клавиатура', price: 3000, count: 1 }
        ]
    },
    {
        number: 'A-1002',
        client: 'Анна Иванова',
        status: 'Оплачен',
        items: [
            { title: 'Монитор', price: 15000, count: 1 },
            { title: 'Кабель', price: 500, count: 2 }
        ]
    },
    {
        number: 'A-1003',
        client: 'Олег Сидоров',
        status: 'Доставлен',
        items: [
            { title: 'Наушники', price: 2500, count: 1 }
        ]
    }
];

let tableBody = document.getElementById('orders-table-body');

function getProductsCount(items) {
    let count = 0;

    for (let i = 0; i < items.length; i++) {
        count = count + items[i].count;
    }

    return count;
}

function getOrderSum(items) {
    let sum = 0;

    for (let i = 0; i < items.length; i++) {
        sum = sum + items[i].price * items[i].count;
    }

    return sum;
}

function createOrderRow(order) {
    let row = document.createElement('tr');

    let numberCell = document.createElement('td');
    let clientCell = document.createElement('td');
    let countCell = document.createElement('td');
    let sumCell = document.createElement('td');
    let statusCell = document.createElement('td');

    numberCell.textContent = order.number;
    clientCell.textContent = order.client;
    countCell.textContent = getProductsCount(order.items);
    sumCell.textContent = getOrderSum(order.items) + ' ₽';
    statusCell.textContent = order.status;

    row.appendChild(numberCell);
    row.appendChild(clientCell);
    row.appendChild(countCell);
    row.appendChild(sumCell);
    row.appendChild(statusCell);

    return row;
}

for (let i = 0; i < orders.length; i++) {
    let orderRow = createOrderRow(orders[i]);
    tableBody.appendChild(orderRow);
}
