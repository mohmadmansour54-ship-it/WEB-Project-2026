// Screen 2: Catalog - free search + filters by category, status, manufacturer (FR2).
window.App = window.App || {};
App.views = App.views || {};

App.views.catalog = function (params) {
  const { icon, esc, itemRow } = App.ui;
  const s = App.store;
  const f = s.state.filters;
  if (params && params.status !== undefined) f.status = params.status;

  const chip = (group, value, label) => {
    const on = f[group] === value;
    return `<button type="button" data-filter="${group}" data-value="${esc(value)}"
      class="shrink-0 rounded-full px-3.5 min-h-10 text-sm font-medium ring-1 transition
      ${on ? 'bg-indigo-600 text-white ring-indigo-600' : 'bg-white text-slate-700 ring-slate-200'}">${esc(label)}</button>`;
  };
  const statusChips = [['', 'הכול'], ['ready', 'תקין'], ['partial', 'חסר חלקים'], ['faulty', 'תקול'], ['missing', 'חסר לחלוטין']]
    .map(([v, l]) => chip('status', v, l)).join('');
  const catChips = [chip('category', '', 'כל הקטגוריות'), ...App.data.categories.map(c => chip('category', c, c))].join('');
  const makerOpts = ['<option value="">כל היצרנים</option>',
    ...s.makers().map(m => `<option ${f.maker === m ? 'selected' : ''} value="${esc(m)}">${esc(m)}</option>`)].join('');

  const list = s.filtered();

  return `
    <h1 class="text-2xl font-bold text-slate-900 mb-4">קטלוג ציוד</h1>
    <label class="relative block">
      <span class="absolute inset-y-0 start-3 grid place-items-center text-slate-400">${icon('search')}</span>
      <input id="q" type="search" value="${esc(f.q)}" placeholder="חיפוש לפי דגם או מספר סידורי"
        class="w-full rounded-xl bg-white ps-10 pe-3 min-h-12 ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none">
    </label>
    <div class="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">${statusChips}</div>
    <div class="mt-2 flex gap-2 overflow-x-auto pb-1 no-scrollbar">${catChips}</div>
    <select id="maker" class="mt-2 w-full rounded-xl bg-white px-3 min-h-12 ring-1 ring-slate-200">${makerOpts}</select>
    <div class="mt-4 mb-2 text-sm text-slate-500">${list.length} פריטים נמצאו</div>
    <div id="list" class="space-y-3">
      ${list.length ? list.map(itemRow).join('') :
        `<div class="rounded-2xl bg-white p-8 text-center text-slate-500">לא נמצאו פריטים. נסו לשנות את הסינון.</div>`}
    </div>`;
};

App.views.catalog.bind = function (root) {
  const f = App.store.state.filters;
  const rerender = () => App.router.render();
  root.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => {
    f[b.dataset.filter] = b.dataset.value;
    history.replaceState(null, '', '#/catalog');
    rerender();
  }));
  root.querySelector('#maker').addEventListener('change', e => { f.maker = e.target.value; rerender(); });
  const q = root.querySelector('#q');
  q.addEventListener('input', e => {
    f.q = e.target.value;
    // Update only the list so the input keeps focus while typing.
    const list = App.store.filtered();
    root.querySelector('#list').innerHTML = list.length ? list.map(App.ui.itemRow).join('')
      : `<div class="rounded-2xl bg-white p-8 text-center text-slate-500">לא נמצאו פריטים. נסו לשנות את הסינון.</div>`;
    root.querySelector('#list').previousElementSibling.textContent = `${list.length} פריטים נמצאו`;
  });
};
