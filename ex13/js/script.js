function digits(n) {
  return [Math.floor(n / 10), n % 10]
    .map(d => `<img src="images/0${d}.gif" alt="${d}">`).join('');
}
function update() {
  const now = new Date(), h = now.getHours();
  const colon = '<img src="images/haicham.gif" alt=":">';
  document.getElementById('clock').innerHTML =
    [h, now.getMinutes(), now.getSeconds()].map(digits).join(colon);
  document.getElementById('greeting').textContent =
    h < 11 ? 'Chào buổi sáng' : h < 13 ? 'Chào buổi trưa' :
    h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
}
update();
setInterval(update, 1000);
