const users = [
    { id: 1, name: 'Анна' },
    { id: 2, name: 'Иван' },
    { id: 3, name: 'Олег' }
];

let userIdInput = document.getElementById('user-id');
let searchButton = document.getElementById('search-button');
let resultBlock = document.getElementById('result');

searchButton.addEventListener('click', function () {
    let userId = Number(userIdInput.value);

    if (userIdInput.value === '') {
        resultBlock.textContent = 'Введите id пользователя';
    } else {
        let user = users.find(function (item) {
            return item.id === userId;
        });

        if (user) {
            resultBlock.textContent = 'Пользователь найден: ' + user.name;
        } else {
            resultBlock.textContent = 'Ошибка: пользователь не найден';
        }
    }
});
