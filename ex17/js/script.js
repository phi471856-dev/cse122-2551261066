const formEl = document.getElementById("form-dang-ky");
const fullNameEl = document.getElementById("ho-ten");
const emailEl = document.getElementById("email");
const passwordEl = document.getElementById("mat-khau");
const confirmEl = document.getElementById("xac-nhan");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldState(inputEl, messageEl, isValid, message) {
  inputEl.classList.remove("ok", "loi");
  messageEl.classList.remove("ok", "loi");

  if (isValid) {
    inputEl.classList.add("ok");
    messageEl.classList.add("ok");
    messageEl.textContent = "✓ Hợp lệ";
  } else {
    inputEl.classList.add("loi");
    messageEl.classList.add("loi");
    messageEl.textContent = `✗ ${message}`;
  }

  return isValid;
}
