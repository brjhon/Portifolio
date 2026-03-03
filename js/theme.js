// Seletores
const switchBtn = document.getElementById('themeSwitch');
const body = document.body;
const icon = switchBtn?.querySelector('i');

// Funcao de toggle
function toggleTheme() {
  if (!icon) return;
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');
  icon.classList.toggle('bx-sun', !isDark);
  icon.classList.toggle('bx-moon', isDark);
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Click no icone
if (switchBtn) {
  switchBtn.addEventListener('click', toggleTheme);
}

// Inicializa conforme preferencia salva ou sistema
(function initTheme() {
  if (!icon) return;
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (saved === 'dark' || (!saved && prefersDark)) {
    body.classList.add('dark');
    icon.classList.replace('bx-sun', 'bx-moon');
  }
})();
