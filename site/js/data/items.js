// Fake data (seed) for the VR-Lab Manager layout.
// Based on the 8 items mapped in the PRD (chapter 3). Serial numbers, locations
// and log entries are invented for the demo.
window.App = window.App || {};

App.data = {
  statuses: {
    ready:   { label: 'תקין ושלם',            color: 'green'  },
    partial: { label: 'תקין אך חסר חלקים',     color: 'orange' },
    faulty:  { label: 'תקול או פגום',          color: 'red'    },
    missing: { label: 'חסר לחלוטין (קופסה ריקה)', color: 'red' }
  },

  categories: ['קסדות VR', 'מעקב עיניים', 'ביומטריה', 'סנכרון ומדידה', 'אביזרים מכניים', 'תקשורת'],

  roles: {
    admin:  { label: 'מנהל מעבדה', user: 'ד"ר נועה לוי' },
    staff:  { label: 'סגל',        user: 'ד"ר אבי כהן' },
    viewer: { label: 'סטודנט',     user: 'יעל מזרחי' }
  },

  items: [
    {
      id: 'quest2', name: 'Oculus Quest 2', model: '256GB, VR-LABS 5', maker: 'Meta',
      serial: '1WMHH8A3K21542', category: 'קסדות VR', status: 'ready',
      location: { cabinet: 'A', shelf: 2, note: 'ארון קסדות' },
      purpose: 'פלטפורמה מרכזית לפיתוח פרויקטים מתקדמים ב-Unity וב-Unreal.',
      limits: 'דורש חשבון Meta פעיל. עדכוני קושחה אוטומטיים.',
      mode: 'Standalone + PCVR', software: ['Meta Quest Link', 'SteamVR', 'OpenXR'],
      host: 'GPU: GTX 1070 ומעלה, USB 3.0',
      bom: [
        { part: 'קסדה', present: true }, { part: 'בקר Touch ימני', present: true },
        { part: 'בקר Touch שמאלי', present: true }, { part: 'מטען', present: true },
        { part: 'מתאם משקפיים', present: true }, { part: 'כבל Link', present: true }
      ],
      lastTest: '2026-11-28'
    },
    {
      id: 'quest1', name: 'Oculus Quest', model: 'דור ראשון', maker: 'Meta',
      serial: '1PASH9B0T81103', category: 'קסדות VR', status: 'faulty',
      location: { cabinet: 'A', shelf: 3, note: 'ארון קסדות' },
      purpose: 'פיתוח בסיסי או מצב PCVR.',
      limits: 'טבעת הבקר הימני סדוקה, דורש בדיקת מעקב IR. המכשיר בסוף חיי מוצר (EOL).',
      mode: 'Standalone + PCVR', software: ['Meta Quest Link', 'SteamVR'],
      host: 'GPU: GTX 970 ומעלה, USB 3.0',
      bom: [
        { part: 'קסדה', present: true }, { part: 'בקר ימני', present: true, note: 'טבעת סדוקה' },
        { part: 'בקר שמאלי', present: true }, { part: 'כבל Link ארוך', present: true },
        { part: 'מטען', present: true }, { part: 'מתאם משקפיים', present: true }
      ],
      lastTest: '2026-11-12', urgent: 'טבעת הבקר הימני סדוקה, נדרשת בדיקת מעקב IR'
    },
    {
      id: 'tobii5', name: 'Tobii Eye Tracker 5', model: 'ET5', maker: 'Tobii',
      serial: 'TET5-0042-7731', category: 'מעקב עיניים', status: 'ready',
      location: { cabinet: 'B', shelf: 1, note: 'ארון חיישנים' },
      purpose: 'פיתוח ממשקי משתמש מבוססי מבט מול מסך ב-Unity וב-Python.',
      limits: 'Windows בלבד.',
      mode: 'שולחני (USB)', software: ['Tobii Experience', 'Tobii Unity SDK'],
      host: 'Windows 10/11, USB 2.0',
      bom: [
        { part: 'חיישן שולחני', present: true }, { part: 'כבל מאריך', present: true },
        { part: 'תושבת Flex Mount', present: true }, { part: 'תושבות מגנטיות', present: true }
      ],
      lastTest: '2026-11-20'
    },
    {
      id: 'tobiiglasses', name: 'Tobii Pro Glasses 3', model: 'TPG3', maker: 'Tobii',
      serial: 'TG03B-080200345', category: 'מעקב עיניים', status: 'missing',
      location: { cabinet: 'B', shelf: 3, note: 'ארון חיישנים' },
      purpose: 'מעקב עיניים נייד למחקרי שטח.',
      limits: 'נדרש רישיון Tobii Pro Lab.',
      mode: 'נייד (יחידת הקלטה)', software: ['Tobii Pro Lab', 'Glasses 3 Controller'],
      host: 'Windows 10/11, Wi-Fi',
      bom: [
        { part: 'קופסת קרטון חיצונית', present: true }, { part: 'משקפיים', present: false },
        { part: 'יחידת הקלטה', present: false }, { part: 'סוללות', present: false },
        { part: 'נרתיק קשיח', present: false }
      ],
      lastTest: '2026-11-23', urgent: 'נמצאה קופסה ריקה. נדרש איתור במעבדה'
    },
    {
      id: 'mindware', name: 'MindWare BioNex 8-Slot Chassis', model: '50-3711-08', maker: 'MindWare',
      serial: 'MW-BNX8-11920', category: 'ביומטריה', status: 'partial',
      location: { cabinet: 'C', shelf: 1, note: 'עמדת ביומטריה' },
      purpose: 'מחקר פסיכופיזיולוגי: ECG, EDA ונשימה.',
      limits: 'כל 7 חריצי ההרחבה ריקים. לא שמיש למדידה עד השלמת מודולים.',
      mode: 'שולחני (USB)', software: ['BioLab'],
      host: 'Windows 10, USB 2.0',
      bom: [
        { part: 'מארז ראשי', present: true }, { part: 'כבל חשמל', present: true },
        { part: 'כבל C2G USB 5M', present: true }, { part: 'מודולי הגברה', present: false },
        { part: 'אלקטרודות', present: false }, { part: 'דונגל BioLab', present: false }
      ],
      lastTest: '2026-11-18', urgent: 'חסרים מודולי הגברה, אלקטרודות ודונגל BioLab'
    },
    {
      id: 'blackbox', name: 'Black Box ToolKit USB TTL Module', model: 'USBTTLv1', maker: 'The Black Box ToolKit',
      serial: 'BBTK-TTL-3381', category: 'סנכרון ומדידה', status: 'ready',
      location: { cabinet: 'C', shelf: 2, note: 'עמדת ביומטריה' },
      purpose: 'סנכרון חומרתי (Event Markers) בין אפליקציות VR למערכות מדידה פיזיולוגיות.',
      limits: 'דרישת השהיה: Δt total ≤ 1.0 ms.',
      mode: 'USB', software: ['FTDI VCP Driver'],
      host: 'USB 2.0',
      bom: [
        { part: 'מודול USB TTL', present: true }, { part: 'מתאם Mini Gender Changer צהוב', present: true }
      ],
      lastTest: '2026-11-25'
    },
    {
      id: 'brace', name: 'ROM Elbow Brace + Domyos 1kg', model: 'סד מפרק טלסקופי', maker: 'Domyos',
      serial: 'ללא', category: 'אביזרים מכניים', status: 'ready',
      location: { cabinet: 'D', shelf: 1, note: 'מדף שיקום' },
      purpose: 'מחקרי שיקום מוטורי, פיזיותרפיה ודימוי אילוצים ביומכניים.',
      limits: 'לזרוע שמאל בלבד.',
      mode: 'מכני', software: [],
      host: 'לא רלוונטי',
      bom: [
        { part: 'סד לזרוע שמאל', present: true }, { part: 'משקולת 1 ק"ג', present: true }
      ],
      lastTest: '2026-11-10'
    },
    {
      id: 'edimax', name: 'Edimax Gemini RG21S', model: 'AC2600', maker: 'Edimax',
      serial: 'EDX-RG21S-55210', category: 'תקשורת', status: 'missing',
      location: { cabinet: 'E', shelf: 2, note: 'ארון תקשורת' },
      purpose: 'רשת Wi-Fi 5GHz פרטית לחיבור Air Link וניסויי ריבוי משתתפים.',
      limits: '',
      mode: 'נתב', software: [],
      host: 'לא רלוונטי',
      bom: [
        { part: 'אריזה', present: true }, { part: 'נתב', present: false }, { part: 'שנאי', present: false }
      ],
      lastTest: '2026-11-23', urgent: 'אריזה ריקה ללא הנתב והשנאי'
    }
  ],

  // The four standard test stages from PRD 4.3. Text is per category.
  protocolTemplate: [
    { title: 'בדיקה פיזית ואופטית', how: 'בדקו שלמות מארז, עדשות, רצועות וכבלים.', criterion: 'אין סדקים, שריטות עמוקות או כבלים קרועים.' },
    { title: 'בדיקת מתח וטעינה', how: 'חברו למטען ובדקו נורית טעינה והדלקה.', criterion: 'המכשיר נדלק והסוללה נטענת מעל 20%.' },
    { title: 'זיהוי חומרה ודרייברים', how: 'חברו למחשב המעבדה ופתחו את התוכנה הייעודית.', criterion: 'המכשיר מזוהה ללא שגיאות דרייבר.' },
    { title: 'בדיקת תפקוד וכיול', how: 'הריצו את סצנת הבדיקה ובצעו כיול.', criterion: 'מעקב יציב, ללא קפיצות, כיול הושלם.' }
  ],

  auditLog: [
    { itemId: 'tobiiglasses', user: 'ד"ר אבי כהן', at: '2026-11-23 10:42', action: 'שינוי סטטוס ל"חסר לחלוטין"', note: 'נמצאה קופסה ריקה בארון B' },
    { itemId: 'edimax', user: 'ד"ר נועה לוי', at: '2026-11-23 10:15', action: 'שינוי סטטוס ל"חסר לחלוטין"', note: 'אריזה ללא נתב' },
    { itemId: 'quest2', user: 'ד"ר נועה לוי', at: '2026-11-28 14:05', action: 'בדיקת תקינות: 4/4 עבר', note: '' },
    { itemId: 'blackbox', user: 'ד"ר נועה לוי', at: '2026-11-25 09:30', action: 'בדיקת תקינות: 4/4 עבר', note: 'השהיה נמדדה 0.6 ms' },
    { itemId: 'mindware', user: 'ד"ר אבי כהן', at: '2026-11-18 12:20', action: 'עדכון הרכב ערכה', note: 'חסרים 3 רכיבים' },
    { itemId: 'quest1', user: 'יעל מזרחי', at: '2026-11-12 16:48', action: 'דיווח תקלה', note: 'טבעת בקר ימני סדוקה' }
  ]
};
