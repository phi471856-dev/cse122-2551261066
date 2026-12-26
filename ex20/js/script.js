const imageEl = document.getElementById("anh-mau");
const buttons = document.querySelectorAll(".nut");
const toolbarEl = document.querySelector(".thanh-nut");

toolbarEl.addEventListener("click", (event) => {
  const btn = event.target.closest(".nut");
  if (!btn) return;

  buttons.forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  imageEl.className = btn.dataset.fx;
});
