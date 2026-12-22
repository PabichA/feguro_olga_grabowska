// Strona działa też bez skryptu: tu są tylko menu mobilne, przewijanie cennika i podgląd vouchera.
const menu = document.querySelector('.menu');
menu.addEventListener('click', (e) => {
  if (e.target.closest('a')) menu.open = false;
});
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) menu.open = false;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

// Otwarcie kategorii zwija poprzednią (details name="cennik"). Kliknięty nagłówek zostaje w tym samym miejscu ekranu.
document.querySelector('.pricing').addEventListener('click', (e) => {
  const summary = e.target.closest('summary');
  if (!summary) return;
  e.preventDefault();
  const before = summary.getBoundingClientRect().top;
  summary.parentElement.open = !summary.parentElement.open;
  window.scrollBy({ top: summary.getBoundingClientRect().top - before, behavior: 'instant' });
});

const nameField = document.getElementById('v-name');
const whatField = document.getElementById('v-what');
const mail = document.getElementById('v-mail');

function updateVoucher() {
  const name = nameField.value.trim();
  const what = whatField.value;
  document.getElementById('p-name').textContent = name || 'dla Ciebie';
  document.getElementById('p-what').textContent = what;
  const body = [
    'Dzień dobry, chcę zamówić voucher prezentowy.',
    name && `Dla kogo: ${name}`,
    `Na co: ${what}`,
  ].filter(Boolean).join('\r\n');
  mail.href = `mailto:kontakt@feguro.pl?subject=${encodeURIComponent('Voucher prezentowy FEGURO')}&body=${encodeURIComponent(body)}`;
}

document.querySelector('.fields').hidden = false;
nameField.addEventListener('input', updateVoucher);
whatField.addEventListener('change', updateVoucher);
updateVoucher();
