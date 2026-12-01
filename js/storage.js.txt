const KEY = 'slip-darts-data';

export function loadData() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

export function saveData(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}