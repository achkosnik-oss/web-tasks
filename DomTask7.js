const users = [
    { name: 'Анна', email: 'anna@example.com', role: 'admin' },
    { name: 'Иван', email: 'ivan@example.com', role: 'student' },
    { name: 'Олег', email: 'oleg@example.com', role: 'teacher' }
];

let tableBody = document.querySelector('#users-table-body');

function createUserRow(user) {
    let row = document.createElement('tr');
    let nameCell = document.createElement('td');
    let emailCell = document.createElement('td');
    let roleCell = document.createElement('td');

    nameCell.textContent = user.name;
    emailCell.textContent = user.email;
    roleCell.textContent = user.role;

    row.appendChild(nameCell);
    row.appendChild(emailCell);
    row.appendChild(roleCell);

    return row;
}

function renderUsers() {
    tableBody.innerHTML = '';

    for (let i = 0; i < users.length; i++) {
        let userRow = createUserRow(users[i]);
        tableBody.appendChild(userRow);
    }
}

renderUsers();
