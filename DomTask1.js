let changeButton = document.querySelector('#change-button');
let title = document.querySelector('.title');

changeButton.addEventListener('click', function () {
    if (title) {
        title.textContent = 'Новый заголовок';
    }
});
