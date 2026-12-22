const expr = document.getElementById('expr');
const result = document.getElementById('result');
let input = '';
const classes = { C: 'clear', '=': 'equal', 0: 'zero' };
['C','( )','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','='].forEach(k => {
  const b = document.createElement('button');
  b.textContent = k;
  b.className = classes[k] || (['( )','%','÷','×','−','+'].includes(k) ? 'op' : '');
  b.onclick = () => press(k);
  document.getElementById('keys').appendChild(b);
});
function calculate(s) {
  const t = s.match(/\d*\.?\d+\.?|\S/g) || [];
  let i = 0;
  function factor() {
    const x = t[i++];
    if (x === '−') return -factor();
    let v;
    if (x === '(') { v = sum(); if (t[i++] !== ')') throw Error(); }
    else v = Number(x);
    while (t[i] === '%') { v /= 100; i++; }
    return v;
  }
  function product() {
    let v = factor();
    while (t[i] === '×' || t[i] === '÷') v = t[i++] === '×' ? v * factor() : v / factor();
    return v;
  }
  function sum() {
    let v = product();
    while (t[i] === '+' || t[i] === '−') v = t[i++] === '+' ? v + product() : v - product();
    return v;
  }
  const v = sum();
  if (i < t.length || !Number.isFinite(v)) throw Error();
  return +v.toPrecision(12);
}
function press(k) {
  if (k === 'C') { input = ''; result.textContent = '0'; }
  else if (k === '=') {
    try { result.textContent = calculate(input); }
    catch { result.textContent = 'Lỗi'; }
  } else if (k === '( )') {
    const open = input.split('(').length - input.split(')').length;
    input += open > 0 && /[\d.)%]$/.test(input) ? ')' : '(';
  } else input += k;
  expr.textContent = input;
}
document.addEventListener('keydown', e => {
  const map = { '*': '×', '/': '÷', '-': '−', Enter: '=', Escape: 'C', '(': '( )', ')': '( )' };
  const k = map[e.key] || e.key;
  if (/^[\d.+%×÷−=C]$|^\( \)$/.test(k)) { e.preventDefault(); press(k); }
});
