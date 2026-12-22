const wonders = [
  {
    name: 'Vịnh Hạ Long',
    img: 'images/1-vinh-ha-long.jpg',
    desc: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.'
  },
  {
    name: 'Hang Sơn Đoòng',
    img: 'images/2-son-doong.jpg',
    desc: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.'
  },
  {
    name: 'Thác Bản Giốc',
    img: 'images/3-thac-ban-gioc.jpg',
    desc: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.'
  },
  {
    name: 'Fansipan',
    img: 'images/4-fansipan.jpg',
    desc: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.'
  },
  {
    name: 'Đồng bằng sông Cửu Long',
    img: 'images/5-mekong.jpg',
    desc: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.'
  },
  {
    name: 'Động Phong Nha',
    img: 'images/6-phong-nha.jpg',
    desc: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.'
  }
];

const grid = document.querySelector('#wonder-grid');

function taoTheKyQuan(item, index) {
  const article = document.createElement('article');
  article.className = 'card';

  const img = document.createElement('img');
  img.src = item.img;
  img.alt = item.name;
  img.loading = 'lazy';

  const body = document.createElement('div');
  body.className = 'card-body';

  const title = document.createElement('h2');
  title.className = 'card-title';
  title.textContent = `${index + 1}. ${item.name}`;

  const desc = document.createElement('p');
  desc.className = 'card-desc';
  desc.textContent = item.desc;

  body.append(title, desc);
  article.append(img, body);
  return article;
}

function hienThiKyQuan() {
  wonders.forEach((item, index) => {
    grid.appendChild(taoTheKyQuan(item, index));
  });
}

hienThiKyQuan();
