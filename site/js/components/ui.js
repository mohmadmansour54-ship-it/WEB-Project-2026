// Shared UI components. Every view builds its screen from these, so the
// design language (colors, badges, cards, icons) stays the same everywhere.
window.App = window.App || {};

App.ui = (function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Uniform vector icons (no emojis in the UI, per PRD 5).
  const paths = {
    home: 'M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z',
    list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
    report: 'M9 17v-6m4 6V7m4 10v-3M4 4h16v16H4z',
    search: 'M21 21l-4.3-4.3M10.5 18a7.5 7.5 0 110-15 7.5 7.5 0 010 15z',
    check: 'M5 13l4 4L19 7',
    x: 'M6 6l12 12M18 6L6 18',
    alert: 'M12 9v4m0 4h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
    box: 'M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',
    pin: 'M12 21s-7-6.1-7-11a7 7 0 0114 0c0 4.9-7 11-7 11zm0-8.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
    camera: 'M4 7h3l2-3h6l2 3h3a1 1 0 011 1v11a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1zm8 10a4 4 0 100-8 4 4 0 000 8z',
    clipboard: 'M9 4h6v3H9zM7 5H5v16h14V5h-2',
    copy: 'M8 8h12v12H8zM4 16V4h12',
    download: 'M12 3v12m0 0l-4-4m4 4l4-4M4 21h16',
    chevron: 'M15 6l-6 6 6 6',
    back: 'M9 6l6 6-6 6',
    clock: 'M12 7v5l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z',
    user: 'M12 12a4 4 0 100-8 4 4 0 000 8zm-8 9a8 8 0 0116 0'
  };
  function icon(name, cls = 'w-5 h-5') {
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
  }

  const tone = {
    green:  'bg-emerald-100 text-emerald-800 ring-emerald-600/20',
    orange: 'bg-amber-100 text-amber-800 ring-amber-600/20',
    red:    'bg-red-100 text-red-800 ring-red-600/20'
  };
  function badge(status) {
    const s = App.data.statuses[status];
    return `<span class="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${tone[s.color]}">${esc(s.label)}</span>`;
  }

  // Latin text (model numbers, serials) is isolated so it keeps LTR order inside RTL.
  const ltr = s => `<bdi dir="ltr">${esc(s)}</bdi>`;

  function kpi(label, value, color, href) {
    const bar = { slate: 'border-slate-400', green: 'border-emerald-500', orange: 'border-amber-500', red: 'border-red-500' }[color];
    return `<a href="${href}" class="block rounded-2xl bg-white p-4 shadow-sm border-s-4 ${bar} active:scale-[.98] transition">
      <div class="text-3xl font-bold text-slate-900">${value}</div>
      <div class="text-sm text-slate-500 mt-1">${esc(label)}</div></a>`;
  }

  function itemRow(i) {
    return `<a href="#/item/${i.id}" class="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm active:bg-slate-50">
      <div class="grid place-items-center w-11 h-11 shrink-0 rounded-xl bg-indigo-50 text-indigo-600">${icon('box', 'w-6 h-6')}</div>
      <div class="min-w-0 flex-1">
        <div class="font-semibold text-slate-900 leading-snug">${ltr(i.name)}</div>
        <div class="text-xs text-slate-500 mt-0.5">${esc(i.category)} · ארון ${esc(i.location.cabinet)} מדף ${i.location.shelf}</div>
        <div class="mt-1.5">${badge(i.status)}</div>
      </div>
      <span class="text-slate-300">${icon('chevron')}</span></a>`;
  }

  function section(title, body, extra = '') {
    return `<section class="mt-6"><div class="flex items-center justify-between mb-2">
      <h2 class="text-base font-bold text-slate-800">${esc(title)}</h2>${extra}</div>${body}</section>`;
  }

  function button(label, { kind = 'primary', iconName = '', attrs = '' } = {}) {
    const k = {
      primary: 'bg-indigo-600 text-white hover:bg-indigo-700',
      secondary: 'bg-white text-slate-800 ring-1 ring-slate-200 hover:bg-slate-50',
      danger: 'bg-red-600 text-white hover:bg-red-700',
      success: 'bg-emerald-600 text-white hover:bg-emerald-700'
    }[kind];
    return `<button type="button" ${attrs} class="inline-flex items-center justify-center gap-2 rounded-xl px-4 min-h-12 font-semibold ${k} disabled:opacity-40">${iconName ? icon(iconName) : ''}${esc(label)}</button>`;
  }

  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.remove('opacity-0', 'translate-y-4');
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.add('opacity-0', 'translate-y-4'), 2200);
  }

  function modal(html) {
    const m = document.getElementById('modal');
    m.innerHTML = `<div class="absolute inset-0 bg-slate-900/40" data-close></div>
      <div class="relative w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-white p-5 shadow-xl">${html}</div>`;
    m.classList.remove('hidden');
    m.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeModal));
    return m;
  }
  function closeModal() { document.getElementById('modal').classList.add('hidden'); }

  return { esc, icon, badge, ltr, kpi, itemRow, section, button, toast, modal, closeModal };
})();
