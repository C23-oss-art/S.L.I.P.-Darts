import { loadData, saveData } from './storage.js';

const data = loadData();
data.players = data.players || [];
data.stats = data.stats || { games: 0 };

function showTab(name) {
  document.querySelectorAll('.tab').forEach(t =>
    t.classList.toggle('active', t.id === `tab-${name}`));
  document.querySelectorAll('nav button').forEach(b =>
    b.classList.toggle('active', b.dataset.tab === name));
  saveData({ ...data, lastTab: name });
}

document.querySelectorAll('nav button').forEach(btn =>
  btn.addEventListener('click', () => showTab(btn.dataset.tab)));

function renderPlayers() {
  const list = document.getElementById('player-list');
  list.innerHTML = '';
  data.players.forEach(p => {
    const li = document.createElement('li');
    li.textContent = p;
    list.appendChild(li);
  });
}

document.getElementById('add-player').addEventListener('click', () => {
  const input = document.getElementById('new-player');
  const name = input.value.trim();
  if (!name) return;
  data.players.push(name);
  saveData(data);
  input.value = '';
  renderPlayers();
});

document.getElementById('start-501').addEventListener('click', () => {
  if (data.players.length === 0) {
    document.getElementById('game').textContent = 'Ajoutez d\'abord des joueurs.';
    return;
  }
  const scores = {};
  data.players.forEach(p => scores[p] = 501);
  document.getElementById('game').textContent =
    'Partie lancée : ' + Object.entries(scores).map(([n, s]) => n + ' ' + s).join(' | ');
  data.stats.games++;
  saveData(data);
  document.getElementById('stats-text').textContent =
    'Parties jouées : ' + data.stats.games;
});

renderPlayers();
showTab(data.lastTab || 'jouer');