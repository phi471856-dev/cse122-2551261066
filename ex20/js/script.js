const photo = document.getElementById('photo');
document.querySelectorAll('button').forEach(b => b.onclick = () => {
  document.querySelector('.active').classList.remove('active');
  b.classList.add('active');
  photo.className = b.dataset.fx;
});
