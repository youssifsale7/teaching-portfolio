// ===== 1. Get the page elements =====
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const message = document.getElementById("message");
const list = document.getElementById("task-list");
const emptyText = document.getElementById("empty");
const counter = document.getElementById("counter");
const clearDoneBtn = document.getElementById("clear-done");
const filterButtons = document.querySelectorAll(".filter");

// ===== 2. The data: an array of task objects =====
// Each task looks like: { id: 1712345, text: "Study Python", done: false }
let tasks = loadTasks();
let currentFilter = "all";

// ===== 3. Save and load with localStorage =====
function saveTasks() {
  try {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  } catch (error) {
    // Storage is not available: the list still works until the page closes
  }
}

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  } catch (error) {
    return [];
  }
}

// ===== 4. Draw the list on the page =====
function render() {
  list.innerHTML = "";

  const visibleTasks = tasks.filter(function (task) {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  visibleTasks.forEach(function (task) {
    const li = document.createElement("li");
    li.className = task.done ? "task done" : "task";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", function () {
      toggleTask(task.id);
    });

    const text = document.createElement("span");
    text.textContent = task.text; // textContent is safe: it never runs HTML

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "×";
    deleteBtn.title = "Delete task";
    deleteBtn.addEventListener("click", function () {
      deleteTask(task.id);
    });

    li.append(checkbox, text, deleteBtn);
    list.appendChild(li);
  });

  emptyText.style.display = visibleTasks.length === 0 ? "block" : "none";

  const left = tasks.filter(function (task) { return !task.done; }).length;
  counter.textContent = left + (left === 1 ? " task left" : " tasks left");
}

// ===== 5. Actions =====
function addTask(text) {
  tasks.push({ id: Date.now(), text: text, done: false });
  saveTasks();
  render();
}

function toggleTask(id) {
  tasks = tasks.map(function (task) {
    if (task.id === id) task.done = !task.done;
    return task;
  });
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(function (task) { return task.id !== id; });
  saveTasks();
  render();
}

// ===== 6. Events =====
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  const text = input.value.trim();

  // Input check: do not accept an empty task
  if (text === "") {
    message.textContent = "Please write a task first.";
    return;
  }

  message.textContent = "";
  addTask(text);
  input.value = "";
  input.focus();
});

clearDoneBtn.addEventListener("click", function () {
  tasks = tasks.filter(function (task) { return !task.done; });
  saveTasks();
  render();
});

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    render();
  });
});

// ===== 7. Start =====
render();
