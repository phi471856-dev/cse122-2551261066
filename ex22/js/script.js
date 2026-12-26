const toggleBtn = document.getElementById("cong-gat");
const statusEl = document.getElementById("trang-thai");

toggleBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("toi");
  toggleBtn.setAttribute("aria-checked", String(isDark));
  statusEl.textContent = isDark
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang bật).";
});
