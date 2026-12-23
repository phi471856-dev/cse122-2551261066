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

function validateFullName() {
  const value = fullNameEl.value.trim();
  const msgEl = document.getElementById("tb-ho-ten");
  if (!value) {
    return setFieldState(fullNameEl, msgEl, false, "Họ và tên không được để trống");
  }
  if (value.length < 2) {
    return setFieldState(fullNameEl, msgEl, false, "Họ và tên phải có tối thiểu 2 ký tự");
  }
  return setFieldState(fullNameEl, msgEl, true);
}

function validateEmail() {
  const value = emailEl.value.trim();
  const msgEl = document.getElementById("tb-email");
  if (!value) {
    return setFieldState(emailEl, msgEl, false, "Email không được để trống");
  }
  if (!EMAIL_REGEX.test(value)) {
    return setFieldState(emailEl, msgEl, false, "Email không hợp lệ (ví dụ: an.nv@tlu.edu.vn)");
  }
  return setFieldState(emailEl, msgEl, true);
}

function validatePassword() {
  const value = passwordEl.value;
  const msgEl = document.getElementById("tb-mat-khau");
  if (value.length < 6) {
    return setFieldState(passwordEl, msgEl, false, "Mật khẩu phải có ít nhất 6 ký tự");
  }
  return setFieldState(passwordEl, msgEl, true);
}

function validateConfirm() {
  const value = confirmEl.value;
  const msgEl = document.getElementById("tb-xac-nhan");
  if (!value) {
    return setFieldState(confirmEl, msgEl, false, "Vui lòng xác nhận mật khẩu");
  }
  if (value !== passwordEl.value) {
    return setFieldState(confirmEl, msgEl, false, "Mật khẩu xác nhận không khớp");
  }
  return setFieldState(confirmEl, msgEl, true);
}

fullNameEl.addEventListener("input", validateFullName);
emailEl.addEventListener("input", validateEmail);
passwordEl.addEventListener("input", () => {
  validatePassword();
  if (confirmEl.value !== "") {
    validateConfirm();
  }
});
confirmEl.addEventListener("input", validateConfirm);

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const isNameOk = validateFullName();
  const isEmailOk = validateEmail();
  const isPasswordOk = validatePassword();
  const isConfirmOk = validateConfirm();

  if (isNameOk && isEmailOk && isPasswordOk && isConfirmOk) {
    alert("Đăng ký tài khoản thành công!");
  }
});
