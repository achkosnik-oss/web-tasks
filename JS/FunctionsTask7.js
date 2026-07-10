let globalText = 'Я глобальная переменная';
let resultBlock = document.getElementById('result');

function showScope() {
    let localText = 'Я локальная переменная';

    console.log(globalText);
    console.log(localText);

    resultBlock.textContent = 'Глобальная переменная видна в функции, локальная переменная видна только внутри функции';
}

showScope();

console.log(globalText);

// Эта строка сломала бы страницу, потому что localText создана внутри функции:
// console.log(localText);
