let ageInput = document.getElementById('age');
let checkButton = document.getElementById('check-button');
let resultBlock = document.getElementById('result');

checkButton.addEventListener('click', function () {
    let age = Number(ageInput.value);

    if (ageInput.value === '') {
        resultBlock.textContent = 'Введите возраст';
    } else if (age < 0) {
        resultBlock.textContent = 'Возраст не может быть отрицательным';
    } else if (age < 18) {
        resultBlock.textContent = 'Доступ запрещён';
    } else if (age <= 59) {
        resultBlock.textContent = 'Доступ разрешён';
    } else {
        resultBlock.textContent = 'Льготная категория';
    }
});
