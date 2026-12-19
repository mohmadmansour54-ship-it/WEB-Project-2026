// Screen 1: Dashboard (FR1) - KPIs, Lab Readiness Index, urgent items, recent activity.
window.App = window.App || {};
App.views = App.views || {};

App.views.dashboard = function () {
  const { kpi, section, icon, esc, ltr } = App.ui;
  const s = App.store;
  const c = s.counts();
  const r = s.readiness();

  const ring = `
    <div class="rounded-2xl bg-gradient-to-l from-indigo-600 to-indigo-500 p-5 text-white shadow-sm flex items-center gap-5">
      <div class="relative w-24 h-24 shrink-0">
        <svg viewBox="0 0 36 36" class="w-24 h-24 -rotate-90">
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="3.5"/>
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"
                  stroke-dasharray="${r.toFixed(2)} 100"/>
        </svg>
        <div class="absolute inset-0 grid place-items-center text-xl font-bold"><bdi dir="ltr">${r.toFixed(2)}%</bdi></div>
      </div>
      <div>
        <div class="text-sm opacity-90">מדד מוכנות המעבדה</div>
        <div class="text-lg font-bold mt-1">${c.ready} תקינים, ${c.partial} חלקיים מתוך ${c.total}</div>
        <div class="text-xs opacity-80 mt-1">(תקינים + 0.5 × חלקיים) / סה"כ</div>
      </div>
    </div>`;

  const kpis = `<div class="grid grid-cols-2 gap-3 mt-4">
      ${kpi('סך הפריטים', c.total, 'slate', '#/catalog')}
      ${kpi('תקינים ומוכנים', c.ready, 'green', '#/catalog?status=ready')}
      ${kpi('תקלה או מגבלה', c.partial + c.faulty, 'orange', '#/catalog?status=problem')}
      ${kpi('חסרים / קופסה ריקה', c.missing, 'red', '#/catalog?status=missing')}
    </div>`;

  const urgent = s.urgent().map(i => `
    <a href="#/item/${i.id}" class="flex gap-3 items-start rounded-2xl bg-white p-4 shadow-sm border border-red-100 active:bg-red-50">
      <span class="mt-0.5 text-red-600">${icon('alert')}</span>
      <div class="min-w-0 flex-1">
        <div class="font-semibold text-slate-900">${ltr(i.name)}</div>
        <div class="text-sm text-slate-600 mt-0.5">${esc(i.urgent || '')}</div>
        <div class="mt-2">${App.ui.badge(i.status)}</div>
      </div></a>`).join('');

  const recent = s.log().slice(0, 4).map(e => {
    const it = s.item(e.itemId);
    return `<li class="flex gap-3 py-3">
      <span class="text-slate-400 mt-0.5">${icon('clock', 'w-4 h-4')}</span>
      <div class="text-sm"><div class="text-slate-800"><b>${esc(e.action)}</b> · ${ltr(it.name)}</div>
      <div class="text-slate-500 text-xs mt-0.5">${esc(e.user)} · <bdi dir="ltr">${esc(e.at)}</bdi></div></div></li>`;
  }).join('');

  return `
    <h1 class="text-2xl font-bold text-slate-900">שלום, ${esc(s.user())}</h1>
    <p class="text-slate-500 text-sm mb-4">זו תמונת המצב של המעבדה כרגע</p>
    ${ring}
    ${kpis}
    ${section('התראות דחופות', `<div class="space-y-3">${urgent}</div>`,
      `<span class="text-xs rounded-full bg-red-100 text-red-700 px-2 py-0.5 font-semibold">${s.urgent().length}</span>`)}
    ${section('פעילות אחרונה', `<ul class="rounded-2xl bg-white px-4 shadow-sm divide-y divide-slate-100">${recent}</ul>`)}
  `;
};
