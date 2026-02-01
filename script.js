
const inputValue = document.querySelector(".input-group input");
const btnGerar = document.querySelector(".input-group button");
const imgQrCode = document.querySelector(".container img");

btnGerar.addEventListener("click", () => {
  if (!inputValue.value) {
    alert("Digite o texto que deseja transformar em qrCode")
    return;
  }
  const urlSrc = encodeURI(inputValue.value);
  
  imgQrCode.src = `https://quickchart.io/qr?text=${urlSrc}&light=2b7efa&dark=ffffff&size=400`;
});
