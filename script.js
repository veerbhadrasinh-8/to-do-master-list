const categories = ['office', 'home', 'personal', 'banking'];
const masterList = document.getElementById('master-list');

function addTask(category) {
    const taskInput = document.getElementById(`${category}-task-input`);
    const taskText = taskInput.value.trim();
    if (taskText === '') return;

    const categoryElement = document.getElementById(`${category}-tasks`);
    const li = document.createElement('li');
    li.textContent = taskText;
    li.className = 'clickable';
    li.onclick = function() {
        markComplete(li);
    };

    categoryElement.appendChild(li);

    // Add to master list
    addTaskToMasterList(taskText, category);

    taskInput.value = '';
}

function markComplete(task) {
    if (task.classList.contains('completed')) {
        task.classList.remove('completed');
    } else {
        task.classList.add('completed');
    }
}

function addTaskToMasterList(taskText, category) {
    const li = document.createElement('li');
    li.textContent = `${category.charAt(0).toUpperCase() + category.slice(1)} - ${taskText}`;
    masterList.appendChild(li);
}
