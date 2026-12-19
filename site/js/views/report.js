// Screen 5: Reports (FR5) - WhatsApp status text (no emojis) + Excel export.
window.App = window.App || {};
App.views = App.views || {};

App.views.report = function () {
  const { icon, esc, button, section } = App.ui;
  const s = App.store;
  const c = s.counts();
  const row = (label, n, dot) => `<div class="flex items-center justify-between py-2.5">
      <span class="flex items-center gap-2 text-slate-700"><span class="w-2.5 h-2.5 rounded-full ${dot}"></span>${label}</span>
      <b class="text-slate-900">${n}</b></div>`;

  return `
    <h1 class="text-2xl font-bold text-slate-900">דוחות וייצוא</h1>
    <p class="text-slate-500 text-sm mb-4">סיכום מוכן להדבקה בקבוצת הוואטסאפ של צוות המעבדה</p>

    <div class="rounded-2xl bg-white px-4 shadow-sm divide-y divide-slate-100">
      ${row('ציוד תקין', c.ready, 'bg-emerald-500')}
      ${row('ציוד בעייתי (חסר חלקים או תקול)', c.partial + c.faulty, 'bg-amber-500')}
      ${row('ציוד חסר', c.missing, 'bg-red-500')}
    </div>

    ${section('תצוגה מקדימה', `
      <pre id="report-text" dir="rtl" class="whitespace-pre-wrap rounded-2xl bg-[#e7ffdb] ring-1 ring-emerald-200 p-4 text-sm leading-relaxed text-slate-800 font-sans">${esc(s.whatsappReport())}</pre>`)}

    <div class="grid gap-3 mt-4">
      ${button('העתקת הדוח', { iconName: 'copy', attrs: 'id="copy"' })}
      ${s.can('export') ? button('ייצוא מלאי לאקסל', { kind: 'secondary', iconName: 'download', attrs: 'id="export"' }) : ''}
    </div>
  `;
};

App.views.report.bind = function (root) {
  const { toast } = App.ui;
  root.querySelector('#copy').addEventListener('click', async () => {
    const text = App.store.whatsappReport();
    try { await navigator.clipboard.writeText(text); toast('הדוח הועתק. אפשר להדביק בוואטסאפ'); }
    catch (e) { toast('לא ניתן להעתיק אוטומטית. סמנו את הטקסט והעתיקו ידנית'); }
  });
  const exp = root.querySelector('#export');
  if (exp) exp.addEventListener('click', () => {
    const blob = new Blob([App.store.inventoryCsv()], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'vr-lab-inventory.csv';
    a.click();
    toast('קובץ המלאי ירד (נפתח באקסל)');
  });
};
