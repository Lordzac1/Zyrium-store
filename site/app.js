const IP = 'zyriummc.bed.net.br';
const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}
async function copyServerIp() {
  try {
    await navigator.clipboard.writeText(IP);
    document.getElementById('copyIcon').textContent = '✓';
    document.getElementById('copyIp').childNodes[0].textContent = 'COPIADO ';
    document.querySelectorAll('.copy-inline').forEach(button => button.textContent = 'IP copiado ✓');
    showToast('Endereço do servidor copiado!');
    setTimeout(() => {
      document.getElementById('copyIcon').textContent = '▣';
      document.getElementById('copyIp').childNodes[0].textContent = 'COPIAR ';
      document.querySelectorAll('.copy-inline').forEach(button => button.textContent = 'Copiar IP');
    }, 2200);
  } catch {
    showToast('Copie o endereço: ' + IP);
  }
}
document.getElementById('copyIp').addEventListener('click', copyServerIp);
document.querySelectorAll('.copy-inline').forEach(button => button.addEventListener('click', copyServerIp));
document.getElementById('year').textContent = new Date().getFullYear();
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
