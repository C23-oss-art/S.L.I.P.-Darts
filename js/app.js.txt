import { loadData, saveData } from './storage.js';
import { initRouter } from './router.js';

const data = loadData();

function showTab(name) {
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.id === `tab-${name}`));
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  saveData({ ...data, lastTab: name });
}

document.querySelectorAll('nav button').forEach(btn => {
  btn.addEventListener('click', () => showTab(btn.dataset.tab));
});

initRouter(showTab);
showTab(data.lastTab || 'jouer');