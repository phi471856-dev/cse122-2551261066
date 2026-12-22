const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("input-ngay");
const inputThang = document.getElementById("input-thang");
const inputNam = document.getElementById("input-nam");

const namEl = document.getElementById("nam-lich");
const thangEl = document.getElementById("thang-lich");
const ngayEl = document.getElementById("ngay-lich");
const thuEl = document.getElementById("thu-lich");
const chaoEl = document.getElementById("loi-chao");
const thongBaoEl = document.getElementById("thong-bao");

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function layLoiChao(gio) {
  if (gio < 12) return "Chào buổi sáng!";
  if (gio <= 17) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

function laNgayHopLe(nam, thang, ngay) {
  if (!Number.isInteger(nam) || !Number.isInteger(thang) || !Number.isInteger(ngay)) {
    return false;
  }
  if (thang < 1 || thang > 12 || ngay < 1 || ngay > 31) {
    return false;
  }
  const date = new Date(nam, thang - 1, ngay);
  return (
    date.getFullYear() === nam &&
    date.getMonth() === thang - 1 &&
    date.getDate() === ngay
  );
}

function capNhatLich(ngay, thang, nam) {
  if (!laNgayHopLe(nam, thang, ngay)) {
    thongBaoEl.textContent = "Ngày/Tháng/Năm không hợp lệ (ví dụ: không có ngày 30/02).";
    return;
  }

  thongBaoEl.textContent = "";
  const date = new Date(nam, thang - 1, ngay);
  const tenThu = weekdayFormatter.format(date);
  const thuVietHoa = tenThu.charAt(0).toUpperCase() + tenThu.slice(1);

  namEl.textContent = String(nam);
  thangEl.textContent = `Tháng ${thang}`;
  ngayEl.textContent = String(ngay);
  thuEl.textContent = thuVietHoa;
  chaoEl.textContent = layLoiChao(new Date().getHours());
}

formLich.addEventListener("submit", (event) => {
  event.preventDefault();

  const ngay = Number(inputNgay.value);
  const thang = Number(inputThang.value);
  const nam = Number(inputNam.value);

  capNhatLich(ngay, thang, nam);
});

capNhatLich(
  Number(inputNgay.value),
  Number(inputThang.value),
  Number(inputNam.value)
);
