const places = [
  ['Vịnh Hạ Long', '1-vinh-ha-long', 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.'],
  ['Hang Sơn Đoòng', '2-son-doong', 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.'],
  ['Thác Bản Giốc', '3-thac-ban-gioc', 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.'],
  ['Fansipan', '4-fansipan', '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.'],
  ['Đồng bằng sông Cửu Long', '5-mekong', 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.'],
  ['Động Phong Nha', '6-phong-nha', 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.']
];
document.getElementById('grid').innerHTML = places.map(([name, img, text], i) => `
  <article class="card">
    <img src="images/${img}.jpg" alt="${name}">
    <h2>${i + 1}. ${name}</h2>
    <p>${text}</p>
  </article>`).join('');
