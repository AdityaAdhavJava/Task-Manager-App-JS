let tasks = [];

// Load tasks on page load
window.onload = function () {
  loadTasks();
  renderTasks();
};

// Add Task
function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();

  if (text === "") {
    alert("Please enter a task");
    return;
  }

  let task = {
    id: Date.now(),
    text: text,
    completed: false
  };

  tasks.push(task);

  saveTasks();
  renderTasks();

  input.value = "";
}

// Render Tasks
function renderTasks(filteredTasks = tasks) {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  filteredTasks.forEach(task => {
    let li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <span onclick="toggleTask(${task.id})">${task.text}</span>
      <div class="actions">
        <button onclick="editTask(${task.id})">✏️</button>
        <button onclick="deleteTask(${task.id})">❌</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// Delete Task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

// Toggle Complete
function toggleTask(id) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });

  saveTasks();
  renderTasks();
}

// Edit Task
function editTask(id) {
  let newText = prompt("Edit your task:");

  if (newText === null || newText.trim() === "") return;

  tasks = tasks.map(task => {
    if (task.id === id) {
      return { ...task, text: newText };
    }
    return task;
  });

  saveTasks();
  renderTasks();
}

// Save to LocalStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load from LocalStorage
function loadTasks() {
  let data = localStorage.getItem("tasks");
  tasks = data ? JSON.parse(data) : [];
}

// Search
function handleSearch() {
  let keyword = document.getElementById("searchInput").value.toLowerCase();

  let filtered = tasks.filter(task =>
    task.text.toLowerCase().includes(keyword)
  );

  renderTasks(filtered);
}