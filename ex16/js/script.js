const list = document.getElementById('list');
const task = document.getElementById('task');
let tasks = [
  { name: 'Đọc chương HTML5 cơ bản', done: true },
  { name: 'Làm bài tập CSS Grid', done: false },
  { name: 'Quay video OBS nộp bài', done: false }
];
function render() {
  list.innerHTML = '';
  tasks.forEach((t, i) => {
    const li = document.createElement('li');
    li.className = t.done ? 'done' : '';
    li.innerHTML = '<span class="box"></span><span class="name"></span><button class="delete">Xoá</button>';
    li.querySelector('.name').textContent = t.name;
    li.onclick = () => { t.done = !t.done; render(); };
    li.querySelector('button').onclick = e => { e.stopPropagation(); tasks.splice(i, 1); render(); };
    list.appendChild(li);
  });
  document.getElementById('count').textContent = `Còn ${tasks.filter(t => !t.done).length} việc chưa hoàn thành`;
}
document.getElementById('form').onsubmit = e => {
  e.preventDefault();
  const name = task.value.trim();
  if (name) { tasks.push({ name, done: false }); task.value = ''; render(); }
};
render();
