let firstNumberInput = document.getElementById('first-number');
let secondNumberInput = document.getElementById('second-number');
let operationSelect = document.getElementById('operation');
let calculateButton = document.getElementById('calculate-button');
let resultBlock = document.getElementById('result');

function plus(a, b) {
    return a + b;
}

function minus(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return 'Ошибка: делить на ноль нельзя';
    }

    return a / b;
}

function calculate(a, b, operation) {
    if (operation === 'plus') {
        return plus(a, b);
    } else if (operation === 'minus') {
        return minus(a, b);
    } else if (operation === 'multiply') {
        return multiply(a, b);
    } else if (operation === 'divide') {
        return divide(a, b);
    }
}

calculateButton.addEventListener('click', function () {
    let firstNumber = Number(firstNumberInput.value);
    let secondNumber = Number(secondNumberInput.value);
    let operation = operationSelect.value;

    if (firstNumberInput.value === '' || secondNumberInput.value === '') {
        resultBlock.textContent = 'Введите оба числа';
    } else {
        let result = calculate(firstNumber, secondNumber, operation);
        resultBlock.textContent = 'Результат: ' + result;
    }
});
