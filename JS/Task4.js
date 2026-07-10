let form = document.getElementById('registration-form');
let nameInput = document.getElementById('user-name');
let emailInput = document.getElementById('user-email');
let passwordInput = document.getElementById('user-password');
let resultBlock = document.getElementById('result');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    let userName = nameInput.value;
    let userEmail = emailInput.value;
    let userPassword = passwordInput.value;

    if (userName === '') {
        resultBlock.textContent = 'Ошибка: введите имя';
    } else if (userEmail === '') {
        resultBlock.textContent = 'Ошибка: введите email';
    } else if (userPassword === '') {
        resultBlock.textContent = 'Ошибка: введите пароль';
    } else {
        resultBlock.textContent = 'Форма успешно проверена';
    }
});
