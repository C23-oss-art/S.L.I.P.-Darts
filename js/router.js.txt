export function initRouter(showTab) {
  window.addEventListener('hashchange', () => {
    const name = location.hash.replace('#', '');
    if (name) showTab(name);
  });

  const initial = location.hash.replace('#', '');
  if (initial) showTab(initial);
}