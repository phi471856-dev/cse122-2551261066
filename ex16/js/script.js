const formEl = document.getElementById("thanh-nhap");
const inputEl = document.getElementById("nhap-viec");
const listEl = document.getElementById("danh-sach");
const footerEl = document.getElementById("chan-trang");

let tasks = [
  { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, text: "Làm bài tập CSS Grid", done: false },
  { id: 3, text: "Quay video OBS nộp bài", done: false },
];

let nextId = 4;

function renderTasks() {
  listEl.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.dataset.id = String(task.id);
    if (task.done) {
      li.classList.add("done");
    }

    const checkbox = document.createElement("span");
    checkbox.className = "o-kiem";
    checkbox.setAttribute("aria-hidden", "true");

    const title = document.createElement("span");
    title.className = "ten-viec";
    title.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "nut-xoa";
    deleteBtn.textContent = "Xoá";

    li.append(checkbox, title, deleteBtn);
    listEl.appendChild(li);
  });

  updateRemainingCount();
}

function updateRemainingCount() {
  const remaining = tasks.filter((task) => !task.done).length;
  footerEl.textContent = `Còn ${remaining} việc chưa hoàn thành`;
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task
  );
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  renderTasks();
}

listEl.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) return;

  const id = Number(li.dataset.id);
  if (event.target.closest(".nut-xoa")) {
    deleteTask(id);
  } else {
    toggleTask(id);
  }
});

renderTasks();

function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  tasks.push({ id: nextId++, text: trimmed, done: false });
  renderTasks();
}

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(inputEl.value);
  inputEl.value = "";
  inputEl.focus();
});
