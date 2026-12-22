const els = { h1: document.querySelector('#h1'), h2: document.querySelector('#h2'), m1: document.querySelector('#m1'), m2: document.querySelector('#m2'), s1: document.querySelector('#s1'), s2: document.querySelector('#s2'), chao: document.querySelector('#loi-chao') };
function tachChuSo(n) { return [`images/0${Math.floor(n / 10)}.gif`, `images/0${n % 10}.gif`]; }
function layLoiChao(gio) { return gio >= 5 && gio < 12 ? 'Chào buổi sáng' : gio >= 12 && gio < 18 ? 'Chào buổi chiều' : 'Chào buổi tối'; }
