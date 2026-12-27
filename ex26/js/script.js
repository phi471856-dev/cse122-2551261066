const frmClb = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");

frmClb.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!frmClb.checkValidity()) {
    frmClb.reportValidity();
    return;
  }

});
