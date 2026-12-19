// Store: the only module that reads or changes the data.
// Views call these functions and never touch App.data directly (low coupling).
window.App = window.App || {};

App.store = (function () {
  const d = App.data;
  const state = {
    role: 'admin',
    filters: { q: '', category: '', status: '', maker: '' }
  };

  function items() { return d.items; }
  function item(id) { return d.items.find(i => i.id === id); }
  function user() { return d.roles[state.role].user; }
  function can(action) {
    // Simple RBAC for the layout: viewers can only browse and report a fault.
    if (state.role === 'viewer') return action === 'view' || action === 'report-fault';
    if (state.role === 'staff') return action !== 'edit-item';
    return true;
  }

  function counts() {
    const c = { total: d.items.length, ready: 0, partial: 0, faulty: 0, missing: 0 };
    d.items.forEach(i => { c[i.status]++; });
    return c;
  }

  // Lab Readiness Index (PRD 6.2): (ready + 0.5 * partial) / total * 100
  function readiness() {
    const c = counts();
    return c.total ? ((c.ready + 0.5 * c.partial) / c.total) * 100 : 0;
  }

  function makers() { return [...new Set(d.items.map(i => i.maker))].sort(); }

  function filtered() {
    const f = state.filters;
    const q = f.q.trim().toLowerCase();
    return d.items.filter(i =>
      (!q || (i.name + ' ' + i.model + ' ' + i.serial).toLowerCase().includes(q)) &&
      (!f.category || i.category === f.category) &&
      (!f.status || i.status === f.status || (f.status === 'problem' && (i.status === 'partial' || i.status === 'faulty'))) &&
      (!f.maker || i.maker === f.maker)
    );
  }

  function urgent() { return d.items.filter(i => i.status !== 'ready'); }

  function log(itemId) {
    const all = d.auditLog.slice().sort((a, b) => b.at.localeCompare(a.at));
    return itemId ? all.filter(e => e.itemId === itemId) : all;
  }

  function now() {
    const t = new Date();
    const p = n => String(n).padStart(2, '0');
    return `${t.getFullYear()}-${p(t.getMonth() + 1)}-${p(t.getDate())} ${p(t.getHours())}:${p(t.getMinutes())}`;
  }

  function addLog(itemId, action, note) {
    d.auditLog.push({ itemId, user: user(), at: now(), action, note: note || '' });
  }

  function setStatus(id, status, note) {
    const i = item(id);
    if (!i || i.status === status) return;
    i.status = status;
    addLog(id, `שינוי סטטוס ל"${d.statuses[status].label}"`, note);
  }

  function togglePart(id, idx) {
    const i = item(id);
    i.bom[idx].present = !i.bom[idx].present;
    addLog(id, 'עדכון הרכב ערכה', `${i.bom[idx].part}: ${i.bom[idx].present ? 'קיים' : 'חסר'}`);
  }

  function saveTest(id, results) {
    const passed = results.filter(r => r === 'pass').length;
    const i = item(id);
    i.lastTest = now().slice(0, 10);
    addLog(id, `בדיקת תקינות: ${passed}/${results.length} עבר`, '');
  }

  // WhatsApp status text (PRD 4.5): grouped by category, plain text, no emojis.
  function whatsappReport() {
    const c = counts();
    const lines = [];
    lines.push('דוח סטטוס מעבדת VR - בראודה');
    lines.push('תאריך: ' + now().slice(0, 10));
    lines.push(`מדד מוכנות: ${readiness().toFixed(2)}%`);
    lines.push('');
    const group = (title, list, withNote) => {
      lines.push(`${title} (${list.length}):`);
      list.forEach(i => lines.push(`- ${i.name}` + (withNote && i.urgent ? ` - ${i.urgent}` : '')));
      lines.push('');
    };
    group('ציוד תקין', d.items.filter(i => i.status === 'ready'), false);
    group('ציוד בעייתי', d.items.filter(i => i.status === 'partial' || i.status === 'faulty'), true);
    group('ציוד חסר', d.items.filter(i => i.status === 'missing'), true);
    lines.push('יעדים: איתור הציוד החסר והשלמת רכיבים עד סוף החודש.');
    lines.push(`סה"כ פריטים: ${c.total}`);
    return lines.join('\n');
  }

  // Excel-compatible CSV (UTF-8 with BOM so Hebrew opens correctly).
  function inventoryCsv() {
    const head = ['שם', 'דגם', 'יצרן', 'מספר סידורי', 'קטגוריה', 'סטטוס', 'מיקום', 'רכיבים חסרים'];
    const rows = d.items.map(i => [
      i.name, i.model, i.maker, i.serial, i.category, d.statuses[i.status].label,
      `ארון ${i.location.cabinet} מדף ${i.location.shelf}`,
      i.bom.filter(b => !b.present).map(b => b.part).join('; ')
    ]);
    return '﻿' + [head, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\r\n');
  }

  return { state, items, item, can, user, counts, readiness, makers, filtered, urgent, log,
           setStatus, togglePart, saveTest, addLog, whatsappReport, inventoryCsv };
})();
