let toggleButton = document.getElementById('toggle-button');
let statusBlock = document.getElementById('status-block');
let isOn = false;

toggleButton.addEventListener('click', function () {
    if (isOn === false) {
        isOn = true;
        statusBlock.textContent = 'Включено';
        statusBlock.classList.remove('status-off');
        statusBlock.classList.add('status-on');
    } else {
        isOn = false;
        statusBlock.textContent = 'Выключено';
        statusBlock.classList.remove('status-on');
        statusBlock.classList.add('status-off');
    }
});
