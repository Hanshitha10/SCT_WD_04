let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskDateTime = document.getElementById("taskDateTime");

  const taskText = taskInput.value.trim();
  const dateTime = taskDateTime.value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const task = {
    id: Date.now(),
    text: taskText,
    completed: false,
    dateTime: dateTime
  };

  tasks.push(task);

  saveTasks();
  displayTasks();

  taskInput.value = "";
  taskDateTime.value = "";
}

function displayTasks() {
  const taskList = document.getElementById("taskList");

  taskList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <div class="task-top">
        <span class="${task.completed ? 'completed' : ''}">
          ${task.text}
        </span>
      </div>

      <div class="date-time">
        ${task.dateTime ? `Due: ${formatDate(task.dateTime)}` : ""}
      </div>

      <div class="task-buttons">
        <button onclick="toggleComplete(${task.id})">
          ${task.completed ? "Undo" : "Complete"}
        </button>

        <button onclick="editTask(${task.id})">
          Edit
        </button>

        <button onclick="deleteTask(${task.id})">
          Delete
        </button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function toggleComplete(id) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      task.completed = !task.completed;
    }
    return task;
  });

  saveTasks();
  displayTasks();
}

function editTask(id) {
  const task = tasks.find(task => task.id === id);

  const newText = prompt("Edit task:", task.text);

  if (newText !== null && newText.trim() !== "") {
    task.text = newText.trim();

    saveTasks();
    displayTasks();
  }
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);

  saveTasks();
  displayTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function formatDate(dateString) {
  const options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };

  return new Date(dateString).toLocaleString(undefined, options);
}