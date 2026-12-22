const form = document.querySelector('.signup');
const inputs = [...form.querySelectorAll('input')];
const password = document.getElementById('password');
const rules = {
  name: v => v.trim().length >= 2 ? '' : 'Họ và tên phải có ít nhất 2 ký tự',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Email không hợp lệ',
  password: v => v.length >= 6 ? '' : 'Mật khẩu phải có ít nhất 6 ký tự',
  confirm: v => v && v === password.value ? '' : 'Mật khẩu xác nhận không khớp'
};
function check(input) {
  const error = rules[input.id](input.value);
  const state = error ? 'error' : 'ok';
  input.className = state;
  input.nextElementSibling.className = 'msg ' + state;
  input.nextElementSibling.textContent = error ? '✗ ' + error : '✓ Hợp lệ';
  return !error;
}
inputs.forEach(input => input.addEventListener('input', () => {
  check(input);
  const confirm = inputs[3];
  if (input === password && confirm.value) check(confirm);
}));
form.addEventListener('submit', e => {
  e.preventDefault();
  if (inputs.map(check).every(Boolean)) alert('Đăng ký thành công!');
});
