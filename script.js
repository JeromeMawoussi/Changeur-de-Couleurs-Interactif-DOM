// Attendre que le DOM soit prêt
window.addEventListener('DOMContentLoaded', () => {
  const colorBox = document.getElementById('color-box');
  const changeBtn = document.getElementById('change-color-btn');
  const colorValueEl = document.getElementById('color-value');

  // Génère une couleur hexadécimale aléatoire, ex: #A1B2C3
  function getRandomColor() {
    const n = Math.floor(Math.random() * 0xFFFFFF); // 0 → 16777215
    return '#' + n.toString(16).padStart(6, '0').toUpperCase();
  }

  // Au clic, on change la couleur de la boîte
  changeBtn.addEventListener('click', () => {
    const newColor = getRandomColor();
    colorBox.style.backgroundColor = newColor;
    if (colorValueEl) colorValueEl.textContent = newColor;
  });
});