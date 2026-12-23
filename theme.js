const themeSwitch = document.querySelector('#theme');
const scheme = window.matchMedia('(prefers-color-scheme: dark)');
function setTheme(value) {
  document.documentElement.dataset.theme = value;
  themeSwitch.value = value;
  document.documentElement.classList.toggle('dark',value === 'dark' || (value === 'auto' && scheme.matches));
}
let preferred = 'auto';
try { preferred = localStorage.getItem('delight.theme') || preferred; } catch {}
setTheme(preferred);
themeSwitch.parentElement.hidden = false;
themeSwitch.onchange = () => {
  setTheme(themeSwitch.value);
  try { localStorage.setItem('delight.theme', themeSwitch.value); } catch {}
};
scheme.addEventListener('change', () => setTheme(themeSwitch.value));
