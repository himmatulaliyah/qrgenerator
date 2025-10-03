const tabs = document.querySelectorAll(".steps li");
const contents = document.querySelectorAll(".content");
const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");

function showTab(tabId) {
  tabs.forEach(li => li.classList.remove("active"));
  contents.forEach(c => c.classList.remove("active"));
  document.querySelector(`.steps li[data-tab="${tabId}"]`).classList.add("active");
  document.getElementById(tabId).classList.add("active");
  localStorage.setItem("activeTab", tabId);
}

window.onload = () => {
  let activeTab = localStorage.getItem("activeTab") || "generator";
  showTab(activeTab);
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => showTab(tab.dataset.tab));
});

generateBtn.addEventListener("click", () => {
  const container = document.getElementById("qrcode");
  container.innerHTML = `
    <div class="corner tl"></div>
    <div class="corner tr"></div>
    <div class="corner bl"></div>
    <div class="corner br"></div>
  `;
  const text = document.getElementById("text").value.trim();
  if (!text) { alert("Masukkan teks atau tautan terlebih dahulu!"); return; }

  new QRCode(container, {
    text: text,
    width: 140,
    height: 140,
    colorDark: "#000000",
    colorLight: "#ffffff"
  });

  downloadBtn.style.display = "inline-block";
});

downloadBtn.addEventListener("click", () => {
  const qrCanvas = document.querySelector("#qrcode canvas");
  if (!qrCanvas) { alert("Buat QR terlebih dahulu!"); return; }
  const link = document.createElement("a");
  link.download = "qrcode.png";
  link.href = qrCanvas.toDataURL("image/png");
  link.click();
});
