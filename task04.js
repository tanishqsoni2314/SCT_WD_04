const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span onclick="toggleComplete(this)">${taskText}</span>
    <button onclick="removeTask(this)">✖</button>
  `;
  taskList.appendChild(li);
  taskInput.value = "";
}

function toggleComplete(element) {
  element.parentElement.classList.toggle("completed");
}

function removeTask(button) {
  const li = button.parentElement;
  taskList.removeChild(li);
}