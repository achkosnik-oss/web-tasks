let card = document.querySelector('.card');
let toggleButton = document.querySelector('#toggle-button');

toggleButton.addEventListener('click', function () {
    card.classList.toggle('active');
});
