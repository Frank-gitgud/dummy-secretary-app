let tasks = [];

async function fetchTasks() {
  const res = await fetch('/api/tasks');
  tasks = await res.json();
  renderTasks();
  suggestOrder();
}

async function addTask() {
  const name = document.getElementById('newTask').value;
  const duration = parseInt(document.getElementById('newTaskDuration').value);
  const priority = document.getElementById('newTaskPriority').value;

  if (!name || !duration) {
    alert('Please enter task name and duration');
    return;
  }

  const res = await fetch('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, duration, priority })
  });

  const newTask = await res.json();
  tasks.push(newTask);
  document.getElementById('newTask').value = '';
  document.getElementById('newTaskDuration').value = '';
  renderTasks();
  suggestOrder();
}

function renderTasks() {
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.innerHTML = `${task.name} (${task.duration}m) <span class="priority-badge ${task.priority.toLowerCase()}">${task.priority}</span>`;
    taskList.appendChild(li);
  });
}

function suggestOrder() {
  const suggestedList = document.getElementById('suggestedList');
  suggestedList.innerHTML = '';
  const priorityMap = { Critical: 1, High: 2, Medium: 3, Low: 4 };
  const sorted = [...tasks].sort((a, b) => {
    if (priorityMap[a.priority] !== priorityMap[b.priority]) {
      return priorityMap[a.priority] - priorityMap[b.priority];
    } else {
      return a.duration - b.duration;
    }
  });

  sorted.forEach(task => {
    const li = document.createElement('li');
    li.innerHTML = `${task.name} (${task.duration}m) <span class="priority-badge ${task.priority.toLowerCase()}">${task.priority}</span>`;
    suggestedList.appendChild(li);
  });
}

fetchTasks();
