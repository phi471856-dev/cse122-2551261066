const els = { h1: document.querySelector('#h1'), h2: document.querySelector('#h2'), m1: document.querySelector('#m1'), m2: document.querySelector('#m2'), s1: document.querySelector('#s1'), s2: document.querySelector('#s2'), chao: document.querySelector('#loi-chao') };
function tachChuSo(n) { return [`images/0${Math.floor(n / 10)}.gif`, `images/0${n % 10}.gif`]; }
function layLoiChao(gio) { return gio >= 5 && gio < 12 ? 'Chào buổi sáng' : gio >= 12 && gio < 18 ? 'Chào buổi chiều' : 'Chào buổi tối'; }
function datAnhNeuDoi(el, src) { if (el && el.getAttribute('src') !== src) el.setAttribute('src', src); }
function capNhat() {
  const now = new Date(), gio = now.getHours();
  const [h1, h2] = tachChuSo(gio), [m1, m2] = tachChuSo(now.getMinutes()), [s1, s2] = tachChuSo(now.getSeconds());
  datAnhNeuDoi(els.h1, h1); datAnhNeuDoi(els.h2, h2); datAnhNeuDoi(els.m1, m1); datAnhNeuDoi(els.m2, m2); datAnhNeuDoi(els.s1, s1); datAnhNeuDoi(els.s2, s2);
  if (els.chao) els.chao.textContent = layLoiChao(gio);
}
capNhat(); setInterval(capNhat, 1000);
