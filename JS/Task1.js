let nameInput = document.getElementById('user-name');
let helloButton = document.getElementById('hello-button');
let resultBlock = document.getElementById('result');

helloButton.addEventListener('click', function () {
    let userName = nameInput.value;

    if (userName === '') {
        resultBlock.textContent = 'Введите имя';
    } else {
        resultBlock.textContent = 'Привет, ' + userName + '!';
    }
});
