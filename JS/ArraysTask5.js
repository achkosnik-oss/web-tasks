const tasks = [
    { id: 1, title: 'Сделать HTML', completed: true },
    { id: 2, title: 'Сделать CSS', completed: false },
    { id: 3, title: 'Сделать JS', completed: false }
];

let allButton = document.getElementById('all-button');
let completedButton = document.getElementById('completed-button');
let notCompletedButton = document.getElementById('not-completed-button');
let tasksList = document.getElementById('tasks-list');

function renderTasks(tasksArray) {
    tasksList.innerHTML = '';

    for (let i = 0; i < tasksArray.length; i++) {
        let item = document.createElement('li');

        if (tasksArray[i].completed === true) {
            item.textContent = tasksArray[i].title + ' - выполнено';
        } else {
            item.textContent = tasksArray[i].title + ' - не выполнено';
        }

        tasksList.appendChild(item);
    }
}

allButton.addEventListener('click', function () {
    renderTasks(tasks);
});

completedButton.addEventListener('click', function () {
    let completedTasks = tasks.filter(function (task) {
        return task.completed === true;
    });

    renderTasks(completedTasks);
});

notCompletedButton.addEventListener('click', function () {
    let notCompletedTasks = tasks.filter(function (task) {
        return task.completed === false;
    });

    renderTasks(notCompletedTasks);
});

renderTasks(tasks);
