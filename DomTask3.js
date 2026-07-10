let textInput = document.querySelector('#text-input');
let addButton = document.querySelector('#add-button');
let itemsList = document.querySelector('#items-list');

addButton.addEventListener('click', function () {
    let text = textInput.value;

    if (text !== '') {
        let item = document.createElement('li');
        item.textContent = text;
        itemsList.appendChild(item);
        textInput.value = '';
    }
});
