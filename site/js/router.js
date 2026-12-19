// Hash router: maps #/path to a view. Views return HTML and may expose bind() for events.
window.App = window.App || {};

App.router = (function () {
  const routes = [
    { re: /^#\/?$/,               view: 'dashboard', tab: 'home' },
    { re: /^#\/dashboard$/,       view: 'dashboard', tab: 'home' },
    { re: /^#\/catalog(\?.*)?$/,  view: 'catalog',   tab: 'catalog' },
    { re: /^#\/item\/([\w-]+)$/,  view: 'item',      tab: 'catalog', key: 'id' },
    { re: /^#\/test\/([\w-]+)$/,  view: 'test',      tab: 'catalog', key: 'id' },
    { re: /^#\/report$/,          view: 'report',    tab: 'report' }
  ];

  function match(hash) {
    for (const r of routes) {
      const m = hash.match(r.re);
      if (!m) continue;
      const params = {};
      if (r.key) params[r.key] = m[1];
      const q = hash.split('?')[1];
      if (q) new URLSearchParams(q).forEach((v, k) => { params[k] = v; });
      return { ...r, params };
    }
    return { view: 'dashboard', tab: 'home', params: {} };
  }

  function render() {
    const route = match(location.hash || '#/');
    const root = document.getElementById('view');
    const view = App.views[route.view];
    root.innerHTML = view(route.params);
    if (view.bind) view.bind(root, route.params);
    App.app.setActiveTab(route.tab);
  }

  function start() {
    window.addEventListener('hashchange', () => { App.ui.closeModal(); render(); window.scrollTo(0, 0); });
    render();
  }

  return { start, render };
})();
