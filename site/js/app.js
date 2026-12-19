// App shell: role switcher (demo of RBAC), bottom navigation, start the router.
window.App = window.App || {};

App.app = (function () {
  function setActiveTab(tab) {
    document.querySelectorAll('[data-tab]').forEach(a => {
      const on = a.dataset.tab === tab;
      a.classList.toggle('text-indigo-600', on);
      a.classList.toggle('text-slate-500', !on);
      a.setAttribute('aria-current', on ? 'page' : 'false');
    });
  }

  function initRole() {
    const sel = document.getElementById('role');
    sel.innerHTML = Object.entries(App.data.roles)
      .map(([k, r]) => `<option value="${k}">${r.label}</option>`).join('');
    sel.value = App.store.state.role;
    sel.addEventListener('change', () => {
      App.store.state.role = sel.value;
      App.ui.toast('מחובר/ת כעת כ' + App.data.roles[sel.value].label);
      App.router.render();
    });
  }

  function initIcons() {
    document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = App.ui.icon(el.dataset.icon, 'w-6 h-6'); });
  }

  function start() { initIcons(); initRole(); App.router.start(); }

  return { start, setActiveTab };
})();

document.addEventListener('DOMContentLoaded', App.app.start);
