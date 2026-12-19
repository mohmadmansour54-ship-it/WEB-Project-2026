// Screen 4: Step-by-step test protocol (FR4). Fail -> suggest status change + fault note.
window.App = window.App || {};
App.views = App.views || {};

App.views.test = function (params) {
  const { icon, esc, ltr, button } = App.ui;
  const i = App.store.item(params.id);
  if (!i) return `<p class="text-slate-500">הפריט לא נמצא.</p>`;
  const st = App.views.test.state;
  if (st.id !== i.id) { st.id = i.id; st.results = App.data.protocolTemplate.map(() => null); }
  const done = st.results.filter(Boolean).length;
  const total = st.results.length;

  const steps = App.data.protocolTemplate.map((p, n) => {
    const r = st.results[n];
    const ring = r === 'pass' ? 'ring-emerald-300 bg-emerald-50/50' : r === 'fail' ? 'ring-red-300 bg-red-50/50' : 'ring-slate-200 bg-white';
    const num = r === 'pass' ? `<span class="grid place-items-center w-8 h-8 rounded-full bg-emerald-600 text-white">${icon('check', 'w-4 h-4')}</span>`
      : r === 'fail' ? `<span class="grid place-items-center w-8 h-8 rounded-full bg-red-600 text-white">${icon('x', 'w-4 h-4')}</span>`
      : `<span class="grid place-items-center w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold">${n + 1}</span>`;
    return `<li class="rounded-2xl p-4 ring-1 ${ring}">
      <div class="flex items-center gap-3">${num}<h3 class="font-bold text-slate-900">${esc(p.title)}</h3></div>
      <p class="text-sm text-slate-700 mt-3"><b>מה בודקים:</b> ${esc(p.how)}</p>
      <p class="text-sm text-slate-700 mt-1"><b>קריטריון הצלחה:</b> ${esc(p.criterion)}</p>
      <div class="grid grid-cols-2 gap-3 mt-4">
        <button type="button" data-step="${n}" data-r="pass" class="inline-flex items-center justify-center gap-2 rounded-xl min-h-12 font-semibold ring-1
          ${r === 'pass' ? 'bg-emerald-600 text-white ring-emerald-600' : 'bg-white text-emerald-700 ring-emerald-300'}">${icon('check')}עבר</button>
        <button type="button" data-step="${n}" data-r="fail" class="inline-flex items-center justify-center gap-2 rounded-xl min-h-12 font-semibold ring-1
          ${r === 'fail' ? 'bg-red-600 text-white ring-red-600' : 'bg-white text-red-700 ring-red-300'}">${icon('x')}נכשל</button>
      </div></li>`;
  }).join('');

  return `
    <a href="#/item/${i.id}" class="inline-flex items-center gap-1 text-sm text-indigo-700 mb-3">${icon('back', 'w-4 h-4')}חזרה לכרטיס</a>
    <h1 class="text-2xl font-bold text-slate-900">בדיקת תקינות</h1>
    <div class="text-slate-600 mt-1">${ltr(i.name)}</div>
    <div class="mt-4 rounded-2xl bg-white p-4 shadow-sm">
      <div class="flex justify-between text-sm text-slate-600 mb-2"><span>התקדמות</span><span>${done} מתוך ${total} שלבים</span></div>
      <div class="h-2.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-indigo-600 rounded-full transition-all" style="width:${(done / total) * 100}%"></div></div>
    </div>
    <ol class="mt-4 space-y-3">${steps}</ol>
    <div class="mt-5 grid">${button('סיום ושמירת הבדיקה', { kind: 'success', attrs: `id="save-test" ${done < total ? 'disabled' : ''}` })}</div>
  `;
};
App.views.test.state = { id: null, results: [] };

App.views.test.bind = function (root, params) {
  const st = App.views.test.state;
  const { modal, closeModal, toast, button, esc } = App.ui;
  const s = App.store;

  root.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => {
    const n = +b.dataset.step;
    st.results[n] = b.dataset.r;
    App.router.render();
    if (b.dataset.r === 'fail') {
      // PRD 4.3: on failure, suggest a status update and open a fault note.
      const title = App.data.protocolTemplate[n].title;
      const m = modal(`
        <div class="flex items-center gap-2 text-red-700 mb-2">${App.ui.icon('alert')}<h2 class="text-lg font-bold">השלב "${esc(title)}" נכשל</h2></div>
        <p class="text-sm text-slate-600">מומלץ לעדכן את סטטוס הפריט ולפתוח הערת תקלה.</p>
        <select id="fail-status" class="mt-3 w-full rounded-xl ring-1 ring-slate-200 px-3 min-h-12">
          <option value="faulty">תקול או פגום</option><option value="partial">תקין אך חסר חלקים</option></select>
        <textarea id="fail-note" rows="3" class="mt-3 w-full rounded-xl ring-1 ring-slate-200 p-3" placeholder="תיאור התקלה">${esc(title)}: </textarea>
        <div class="grid grid-cols-2 gap-3 mt-4">${button('עדכון ופתיחת תקלה', { kind: 'danger', attrs: 'id="fail-ok"' })}${button('לא עכשיו', { kind: 'secondary', attrs: 'data-close' })}</div>`);
      m.querySelector('#fail-ok').addEventListener('click', () => {
        s.setStatus(params.id, m.querySelector('#fail-status').value, m.querySelector('#fail-note').value);
        closeModal(); toast('הסטטוס עודכן ונפתחה הערת תקלה');
      });
    }
  }));

  const save = root.querySelector('#save-test');
  save.addEventListener('click', () => {
    s.saveTest(params.id, st.results);
    st.id = null;
    toast('הבדיקה נשמרה ביומן');
    location.hash = '#/item/' + params.id;
  });
};
