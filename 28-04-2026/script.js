let currentDate = new Date();
let selectedDate = new Date();
let count = 0;

/* Calendar */
function renderCalendar() {
  const daysContainer = document.getElementById("calendarDays");
  daysContainer.innerHTML = "";

  document.getElementById("monthYear").innerText =
    currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const lastDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    daysContainer.innerHTML += `<div></div>`;
  }

  for (let i = 1; i <= lastDate; i++) {
    const day = document.createElement("div");
    day.className = "day";
    day.innerText = i;

    day.onclick = () => {
      selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
      document.querySelectorAll(".day").forEach(d => d.classList.remove("selected"));
      day.classList.add("selected");
    };

    daysContainer.appendChild(day);
  }
}

function prevMonth() {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
}

function nextMonth() {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
}

/* Tasks */
function addTask() {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();
  if (!task) return alert("Enter task");

  count++;

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${count}</td>
    <td>${task}</td>
    <td><input type="checkbox"></td>
    <td><button class="delete-btn" onclick="deleteTask(this)">Delete</button></td>
  `;

  document.getElementById("taskTable").appendChild(row);
  input.value = "";
}

function deleteTask(btn) {
  btn.parentElement.parentElement.remove();
  updateSerial();
}

function updateSerial() {
  const rows = document.querySelectorAll("#taskTable tr");
  count = 0;
  rows.forEach(r => {
    count++;
    r.children[0].innerText = count;
  });
}

/* Save */
function saveTasks() {
  const rows = document.querySelectorAll("#taskTable tr");
  if (!rows.length) return alert("No tasks");

  const key = selectedDate.toDateString();
  let tasks = [];

  rows.forEach(r => {
    tasks.push({
      task: r.children[1].innerText,
      done: r.children[2].children[0].checked
    });
  });

  let data = JSON.parse(localStorage.getItem("tasks")) || {};
  data[key] = tasks;

  localStorage.setItem("tasks", JSON.stringify(data));

  document.getElementById("taskTable").innerHTML = "";
  count = 0;

  loadHistory();
}

/* Reset All */
function resetAll() {
  if (!confirm("Delete all tasks and history?")) return;

  localStorage.removeItem("tasks");
  document.getElementById("taskTable").innerHTML = "";
  document.getElementById("historyContainer").innerHTML = "";
  count = 0;
}

/* History */
function loadHistory() {
  const container = document.getElementById("historyContainer");
  container.innerHTML = "";

  const data = JSON.parse(localStorage.getItem("tasks")) || {};

  for (let date in data) {
    let div = document.createElement("div");
    div.className = "day-block";

    let html = `<strong>${date}</strong><ul>`;
    data[date].forEach(t => {
      html += `<li>${t.task} ${t.done ? "✅" : "❌"}</li>`;
    });
    html += "</ul>";

    div.innerHTML = html;
    container.appendChild(div);
  }
}

/* Init */
renderCalendar();
loadHistory();