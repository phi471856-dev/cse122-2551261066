const toggle = document.querySelector('.toggle');
toggle.onclick = () => {
  const dark = document.body.classList.toggle('toi');
  toggle.setAttribute('aria-pressed', dark);
  document.getElementById('status').textContent =
    `Đây là giao diện ở chế độ ${dark ? 'TỐI' : 'SÁNG'}.`;
};
