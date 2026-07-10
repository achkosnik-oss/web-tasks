let taskInput = document.querySelector('#task-input');
let addButton = document.querySelector('#add-button');
let tasksList = document.querySelector('#tasks-list');
let allCount = document.querySelector('#all-count');
let completedCount = document.querySelector('#completed-count');

let tasks = [];
let nextId = 1;

function renderTasks() {
    tasksList.innerHTML = '';

    for (let i = 0; i < tasks.length; i++) {
        let item = document.createElement('li');
        let text = document.createElement('span');
        let doneButton = document.createElement('button');
        let deleteButton = document.createElement('button');

        text.textContent = tasks[i].title + ' ';
        doneButton.textContent = 'Готово';
        deleteButton.textContent = 'Удалить';

        if (tasks[i].completed === true) {
            text.classList.add('completed');
        }

        doneButton.addEventListener('click', function () {
            tasks[i].completed = !tasks[i].completed;
            renderTasks();
        });

        deleteButton.addEventListener('click', function () {
            tasks.splice(i, 1);
            renderTasks();
        });

        item.appendChild(text);
        item.appendChild(doneButton);
        item.appendChild(deleteButton);
        tasksList.appendChild(item);
    }

    updateCounts();
}

function updateCounts() {
    let completed = 0;

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].completed === true) {
            completed = completed + 1;
        }
    }

    allCount.textContent = 'Всего задач: ' + tasks.length;
    completedCount.textContent = 'Выполнено: ' + completed;
}

addButton.addEventListener('click', function () {
    if (taskInput.value !== '') {
        tasks.push({
            id: nextId,
            title: taskInput.value,
            completed: false
        });

        nextId = nextId + 1;
        taskInput.value = '';
        renderTasks();
    }
});

renderTasks();
