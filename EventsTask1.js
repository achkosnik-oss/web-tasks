let counterButton = document.querySelector('#counter-button');
let counterBlock = document.querySelector('#counter');
let count = 0;

counterButton.addEventListener('click', function () {
    count = count + 1;
    counterBlock.textContent = count;
});
