let passwordInput = document.getElementById('password');
let checkButton = document.getElementById('check-button');
let resultBlock = document.getElementById('result');

function checkPassword(password) {
    let hasNumber = false;
    let hasLetter = false;

    if (password.length < 8) {
        return 'Пароль слабый: минимум 8 символов';
    }

    for (let i = 0; i < password.length; i++) {
        let symbol = password[i];

        if (symbol >= '0' && symbol <= '9') {
            hasNumber = true;
        }

        if ((symbol >= 'a' && symbol <= 'z') || (symbol >= 'A' && symbol <= 'Z') || (symbol >= 'а' && symbol <= 'я') || (symbol >= 'А' && symbol <= 'Я')) {
            hasLetter = true;
        }
    }

    if (hasNumber === false) {
        return 'Пароль слабый: добавьте хотя бы одну цифру';
    }

    if (hasLetter === false) {
        return 'Пароль слабый: добавьте хотя бы одну букву';
    }

    return 'Пароль нормальный';
}

checkButton.addEventListener('click', function () {
    let password = passwordInput.value;
    let result = checkPassword(password);

    resultBlock.textContent = result;
});
