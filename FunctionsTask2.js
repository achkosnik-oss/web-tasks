let numberInput = document.getElementById('number');
let showButton = document.getElementById('show-button');
let resultBlock = document.getElementById('result');

function createRow(number, index) {
    return number + ' × ' + index + ' = ' + number * index;
}

showButton.addEventListener('click', function () {
    let number = Number(numberInput.value);

    resultBlock.innerHTML = '';

    if (numberInput.value === '') {
        resultBlock.textContent = 'Введите число';
    } else {
        for (let i = 1; i <= 10; i++) {
            let row = document.createElement('p');
            row.textContent = createRow(number, i);
            resultBlock.appendChild(row);
        }
    }
});
