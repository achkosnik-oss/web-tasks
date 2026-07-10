let numberInput = document.getElementById('number');
let addButton = document.getElementById('add-button');
let numbersList = document.getElementById('numbers-list');
let sumResult = document.getElementById('sum-result');
let averageResult = document.getElementById('average-result');
let errorBlock = document.getElementById('error');

let numbers = [];

function getSum(array) {
    let sum = 0;

    for (let i = 0; i < array.length; i++) {
        sum = sum + array[i];
    }

    return sum;
}

function getAverage(array) {
    if (array.length === 0) {
        return 0;
    }

    return getSum(array) / array.length;
}

function updatePage() {
    numbersList.innerHTML = '';

    for (let i = 0; i < numbers.length; i++) {
        let item = document.createElement('li');
        item.textContent = numbers[i];
        numbersList.appendChild(item);
    }

    sumResult.textContent = 'Сумма: ' + getSum(numbers);
    averageResult.textContent = 'Среднее значение: ' + getAverage(numbers);
}

addButton.addEventListener('click', function () {
    if (numberInput.value === '') {
        errorBlock.textContent = 'Введите число';
    } else {
        let number = Number(numberInput.value);

        numbers.push(number);
        numberInput.value = '';
        errorBlock.textContent = '';
        updatePage();
    }
});
