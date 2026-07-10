let textInput = document.querySelector('#text-input');
let textResult = document.querySelector('#text-result');

textInput.addEventListener('input', function () {
    if (textInput.value === '') {
        textResult.textContent = 'Здесь будет ваш текст';
    } else {
        textResult.textContent = textInput.value;
    }
});
