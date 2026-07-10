const tasks = ['Сделать HTML', 'Сделать CSS', 'Сделать JS'];

let tasksList = document.querySelector('#tasks-list');

function createTaskItem(taskText) {
    let item = document.createElement('li');
    let text = document.createElement('span');
    let deleteButton = document.createElement('button');

    text.textContent = taskText + ' ';
    deleteButton.textContent = 'Удалить';

    deleteButton.addEventListener('click', function () {
        item.remove();
    });

    item.appendChild(text);
    item.appendChild(deleteButton);

    return item;
}

for (let i = 0; i < tasks.length; i++) {
    let taskItem = createTaskItem(tasks[i]);
    tasksList.appendChild(taskItem);
}
