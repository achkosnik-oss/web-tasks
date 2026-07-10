let form = document.querySelector('#registration-form');
let nameInput = document.querySelector('#user-name');
let emailInput = document.querySelector('#user-email');
let passwordInput = document.querySelector('#user-password');
let resultBlock = document.querySelector('#result');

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
        resultBlock.textContent = 'Имя: ' + userName + ', email: ' + userEmail;
    }
});
