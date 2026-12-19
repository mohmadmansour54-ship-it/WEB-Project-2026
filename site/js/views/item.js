// Screen 3: Item card (FR3) - identity, location, status, BOM, specs, photos, audit log.
window.App = window.App || {};
App.views = App.views || {};

App.views.item = function (params) {
  const { icon, esc, ltr, badge, section, button } = App.ui;
  const s = App.store;
  const i = s.item(params.id);
  if (!i) return `<p class="text-slate-500">הפריט לא נמצא.</p>`;
  const canEdit = s.can('update-status');
  const missing = i.bom.filter(b => !b.present).length;

  const bom = i.bom.map((b, idx) => `
    <li><label class="flex items-center gap-3 py-3 ${canEdit ? 'cursor-pointer' : ''}">
      <input type="checkbox" data-part="${idx}" ${b.present ? 'checked' : ''} ${canEdit ? '' : 'disabled'}
        class="w-5 h-5 rounded accent-emerald-600">
      <span class="flex-1 ${b.present ? 'text-slate-800' : 'text-red-700 font-medium'}">${esc(b.part)}</span>
      ${b.note ? `<span class="text-xs text-amber-700">${esc(b.note)}</span>` : ''}
      <span class="text-xs ${b.present ? 'text-emerald-700' : 'text-red-700'}">${b.present ? 'קיים' : 'חסר'}</span>
    </label></li>`).join('');

  const spec = (k, v) => `<div class="flex justify-between gap-4 py-2.5"><dt class="text-slate-500 shrink-0">${k}</dt><dd class="text-slate-900 text-left">${v}</dd></div>`;

  const log = s.log(i.id).map(e => `
    <li class="py-3"><div class="text-sm text-slate-800 font-medium">${esc(e.action)}</div>
      ${e.note ? `<div class="text-sm text-slate-600">${esc(e.note)}</div>` : ''}
      <div class="text-xs text-slate-500 mt-0.5">${esc(e.user)} · <bdi dir="ltr">${esc(e.at)}</bdi></div></li>`).join('')
    || '<li class="py-3 text-sm text-slate-500">אין רשומות עדיין</li>';

  const actions = canEdit
    ? `<div class="grid grid-cols-2 gap-3 mt-4">
        <a href="#/test/${i.id}" class="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl min-h-12 bg-indigo-600 text-white font-semibold">${icon('clipboard')}הרצת בדיקת תקינות</a>
        ${button('שינוי סטטוס', { kind: 'secondary', attrs: 'id="btn-status"' })}
        ${button('צילום תמונה', { kind: 'secondary', iconName: 'camera', attrs: 'id="btn-photo"' })}
      </div>`
    : `<div class="mt-4">${button('דיווח על תקלה', { kind: 'danger', iconName: 'alert', attrs: 'id="btn-fault"' })}</div>`;

  return `
    <a href="#/catalog" class="inline-flex items-center gap-1 text-sm text-indigo-700 mb-3">${icon('back', 'w-4 h-4')}חזרה לקטלוג</a>
    <div class="rounded-2xl bg-white p-5 shadow-sm">
      <div class="flex items-start gap-4">
        <div class="grid place-items-center w-16 h-16 shrink-0 rounded-2xl bg-indigo-50 text-indigo-600">${icon('box', 'w-8 h-8')}</div>
        <div class="min-w-0">
          <h1 class="text-xl font-bold text-slate-900 leading-tight">${ltr(i.name)}</h1>
          <div class="text-sm text-slate-500 mt-1">${ltr(i.model)} · ${esc(i.category)}</div>
          <div class="mt-2">${badge(i.status)}</div>
        </div>
      </div>
      <div class="mt-4 flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
        <span class="text-indigo-600">${icon('pin')}</span>
        <span>ארון <b>${esc(i.location.cabinet)}</b> · מדף <b>${i.location.shelf}</b> · ${esc(i.location.note)}</span>
      </div>
      ${actions}
    </div>

    ${section('הרכב ערכה', `<ul class="rounded-2xl bg-white px-4 shadow-sm divide-y divide-slate-100">${bom}</ul>`,
      `<span class="text-xs font-semibold ${missing ? 'text-red-700' : 'text-emerald-700'}">${missing ? `חסרים ${missing} רכיבים` : 'הערכה שלמה'}</span>`)}

    ${section('פרטים ודרישות מערכת', `<dl class="rounded-2xl bg-white px-4 shadow-sm divide-y divide-slate-100 text-sm">
      ${spec('יצרן', ltr(i.maker))}
      ${spec('מספר סידורי', ltr(i.serial))}
      ${spec('אופן עבודה', esc(i.mode))}
      ${spec('תוכנות ודרייברים', i.software.length ? ltr(i.software.join(', ')) : 'אין')}
      ${spec('דרישות מחשב מארח', esc(i.host))}
      ${spec('בדיקה אחרונה', `<bdi dir="ltr">${esc(i.lastTest)}</bdi>`)}
    </dl>`)}

    ${section('יעדים ומגבלות', `<div class="rounded-2xl bg-white p-4 shadow-sm text-sm space-y-2">
      <p><b class="text-slate-800">שימושים מומלצים:</b> ${esc(i.purpose)}</p>
      ${i.limits ? `<p class="text-amber-800"><b>מגבלות ידועות:</b> ${esc(i.limits)}</p>` : ''}
    </div>`)}

    ${section('תמונות', `<div id="photos" class="grid grid-cols-3 gap-2">
      <div class="aspect-square rounded-xl bg-slate-200 grid place-items-center text-slate-400">${icon('camera', 'w-7 h-7')}</div>
      <div class="aspect-square rounded-xl bg-slate-200 grid place-items-center text-slate-400">${icon('box', 'w-7 h-7')}</div>
    </div><input id="photo-input" type="file" accept="image/*" capture="environment" class="hidden">`)}

    ${section('יומן היסטוריה', `<ul class="rounded-2xl bg-white px-4 shadow-sm divide-y divide-slate-100">${log}</ul>`)}
  `;
};

App.views.item.bind = function (root, params) {
  const s = App.store;
  const id = params.id;
  const { modal, closeModal, toast, button, esc } = App.ui;

  root.querySelectorAll('[data-part]').forEach(cb => cb.addEventListener('change', () => {
    s.togglePart(id, +cb.dataset.part);
    toast('הרכב הערכה עודכן ונרשם ביומן');
    App.router.render();
  }));

  const statusBtn = root.querySelector('#btn-status');
  if (statusBtn) statusBtn.addEventListener('click', () => {
    const cur = s.item(id).status;
    const opts = Object.entries(App.data.statuses).map(([k, v]) => `
      <label class="flex items-center gap-3 rounded-xl ring-1 ring-slate-200 p-3 has-[:checked]:ring-2 has-[:checked]:ring-indigo-500">
        <input type="radio" name="st" value="${k}" ${k === cur ? 'checked' : ''} class="w-5 h-5 accent-indigo-600">
        ${App.ui.badge(k)}</label>`).join('');
    const m = modal(`<h2 class="text-lg font-bold mb-3">שינוי סטטוס</h2>
      <div class="space-y-2">${opts}</div>
      <textarea id="st-note" rows="2" placeholder="הערה (לא חובה)" class="mt-3 w-full rounded-xl ring-1 ring-slate-200 p-3"></textarea>
      <div class="grid grid-cols-2 gap-3 mt-4">${button('שמירה', { attrs: 'id="st-save"' })}${button('ביטול', { kind: 'secondary', attrs: 'data-close' })}</div>`);
    m.querySelector('#st-save').addEventListener('click', () => {
      s.setStatus(id, m.querySelector('input[name=st]:checked').value, m.querySelector('#st-note').value);
      closeModal(); toast('הסטטוס עודכן ונרשם ביומן'); App.router.render();
    });
  });

  const photoBtn = root.querySelector('#btn-photo');
  const input = root.querySelector('#photo-input');
  if (photoBtn) photoBtn.addEventListener('click', () => input.click());
  input.addEventListener('change', () => {
    const file = input.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    root.querySelector('#photos').insertAdjacentHTML('afterbegin',
      `<img src="${url}" alt="תמונה שצולמה" class="aspect-square w-full object-cover rounded-xl">`);
    s.addLog(id, 'העלאת תמונה', esc(file.name));
    toast('התמונה צורפה לכרטיס');
  });

  const faultBtn = root.querySelector('#btn-fault');
  if (faultBtn) faultBtn.addEventListener('click', () => {
    const m = modal(`<h2 class="text-lg font-bold mb-3">דיווח על תקלה</h2>
      <textarea id="f-note" rows="3" placeholder="מה קרה? (למשל: הבקר לא נטען)" class="w-full rounded-xl ring-1 ring-slate-200 p-3"></textarea>
      <div class="grid grid-cols-2 gap-3 mt-4">${button('שליחה', { kind: 'danger', attrs: 'id="f-send"' })}${button('ביטול', { kind: 'secondary', attrs: 'data-close' })}</div>`);
    m.querySelector('#f-send').addEventListener('click', () => {
      s.addLog(id, 'דיווח תקלה', m.querySelector('#f-note').value);
      closeModal(); toast('הדיווח נשלח למנהל המעבדה'); App.router.render();
    });
  });
};
