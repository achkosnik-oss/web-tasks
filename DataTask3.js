const users = [
    { id: 1, name: 'Анна', email: 'anna@example.com', role: 'admin', active: true },
    { id: 2, name: 'Иван', email: 'ivan@example.com', role: 'student', active: false },
    { id: 3, name: 'Олег', email: 'oleg@example.com', role: 'student', active: true },
    { id: 4, name: 'Мария', email: 'maria@example.com', role: 'admin', active: false }
];

let usersContainer = document.getElementById('users-container');

let activeUsers = users.filter(function (user) {
    return user.active === true;
});

let adminUsers = users.filter(function (user) {
    return user.role === 'admin';
});

let userEmails = users.map(function (user) {
    return user.email;
});

let inactiveUsers = users.filter(function (user) {
    return user.active === false;
});

function createListBlock(titleText, itemsArray) {
    let block = document.createElement('section');
    let title = document.createElement('h2');
    let list = document.createElement('ul');

    block.classList.add('result-block');
    title.textContent = titleText;

    for (let i = 0; i < itemsArray.length; i++) {
        let item = document.createElement('li');
        item.textContent = itemsArray[i];
        list.appendChild(item);
    }

    block.appendChild(title);
    block.appendChild(list);

    return block;
}

let activeUserNames = activeUsers.map(function (user) {
    return user.name + ' - ' + user.email;
});

let adminUserNames = adminUsers.map(function (user) {
    return user.name + ' - ' + user.email;
});

let activeBlock = createListBlock('Активные пользователи', activeUserNames);
let adminBlock = createListBlock('Администраторы', adminUserNames);
let emailsBlock = createListBlock('Email адреса', userEmails);

let inactiveBlock = document.createElement('section');
let inactiveTitle = document.createElement('h2');
let inactiveText = document.createElement('p');

inactiveBlock.classList.add('result-block');
inactiveText.classList.add('result-text');
inactiveTitle.textContent = 'Неактивные пользователи';
inactiveText.textContent = 'Количество: ' + inactiveUsers.length;

inactiveBlock.appendChild(inactiveTitle);
inactiveBlock.appendChild(inactiveText);

usersContainer.appendChild(activeBlock);
usersContainer.appendChild(adminBlock);
usersContainer.appendChild(emailsBlock);
usersContainer.appendChild(inactiveBlock);
