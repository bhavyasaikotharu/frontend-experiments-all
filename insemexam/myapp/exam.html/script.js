let tasks = [];

document.getElementById("addBtn").addEventListener("click", addTask);

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText !== "") {
    tasks.push({ text: taskText, completed: false });
    input.value = "";
    renderTasks();
  }
}

function renderTasks() {
  const list = document.getElementById("taskList");

  // Using map() to dynamically render tasks
  list.innerHTML = tasks
    .map(
      (task, index) => `
      <li>
        <span class="task-text ${task.completed ? "done" : ""}" onclick="toggleTask(${index})">
          ${task.text}
        </span>
        <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
      </li>
    `
    )
    .join("");
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}
