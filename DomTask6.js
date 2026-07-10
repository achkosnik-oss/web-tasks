let openButton = document.querySelector('.open-modal');
let closeButton = document.querySelector('.close-modal');
let overlay = document.querySelector('.overlay');

function openModal() {
    overlay.classList.add('show');
}

function closeModal() {
    overlay.classList.remove('show');
}

openButton.addEventListener('click', function () {
    openModal();
});

closeButton.addEventListener('click', function () {
    closeModal();
});

overlay.addEventListener('click', function (event) {
    if (event.target === overlay) {
        closeModal();
    }
});
