const users = [
    { id: 1, name: 'Анна', email: 'anna@example.com', role: 'admin', active: true },
    { id: 2, name: 'Иван', email: 'ivan@example.com', role: 'student', active: false },
    { id: 3, name: 'Олег', email: 'oleg@example.com', role: 'student', active: true },
    { id: 4, name: 'Мария', email: 'maria@example.com', role: 'teacher', active: false }
];

let usersContainer = document.getElementById('users-container');

for (let i = 0; i < users.length; i++) {
    let statusText = 'Не активен';
    let cardClass = 'user-card';

    if (users[i].active === true) {
        statusText = 'Активен';
        cardClass = 'user-card active-user';
    }

    let userCard = `
        <article class="${cardClass}">
            <h2>${users[i].name}</h2>
            <p>ID: ${users[i].id}</p>
            <p>Email: ${users[i].email}</p>
            <p>Роль: ${users[i].role}</p>
            <p class="status">${statusText}</p>
        </article>
    `;

    usersContainer.innerHTML += userCard;
}
