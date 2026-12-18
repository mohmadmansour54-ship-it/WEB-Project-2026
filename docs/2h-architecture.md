<div dir="rtl">

## ח. ארכיטקטורת צד לקוח

הארכיטקטורה תוכננה לפי שלבי התכנון מהרצאה 3
(Architecture Design Steps): (1) הגדרת תרחישי השימוש, (2) זיהוי פונקציות
צד לקוח וצד שרת לכל תרחיש, (3) חלוקה לחבילות לוגיות בצד הלקוח, ולכל
פונקציה מרכזית קומפוננטה.

**שלבים 1 ו-2: תרחישי שימוש ופונקציות**

| **Use Case**                  | **Client Side**                                       | **Server Side**                         | **API**               |
|------------------------------------------------------|------------------------------------------------------------------------------|----------------------------------------------------------------|----------------------------------------------|
| התחברות / התנתקות             | login, logout                                         | getUser                                 | JWT                   |
| צפייה בלוח בקרה               | viewDashboard, calcReadiness                          | getItems                                |                                              |
| צפייה בקטלוג וחיפוש           | viewCatalog, search, filterItems                      | getItems                                |                                              |
| צפייה בכרטיס פריט             | viewItem, viewLog                                     | getItem, getItemLog                     |                                              |
| דיווח על תקלה                 | reportFault                                           | addFaultReport, addLogEntry             |                                              |
| הרצת בדיקת תקינות             | viewProtocol, markStep, suggestStatusChange, saveTest | getProtocol, addTestResult, addLogEntry |                                              |
| עדכון סטטוס והרכב ערכה        | changeStatus, toggleBomPart                           | updateItem, addLogEntry                 |                                              |
| צילום והעלאת תמונה            | capturePhoto, compressImage                           | uploadPhoto                             | Camera, Cloudinary/S3 |
| הפקת דוח לוואטסאפ             | generateReport, copyReport                            | getItems                                | Clipboard API         |
| ייצוא לאקסל                   | exportExcel                                           | exportInventory                         |                                              |
| ניהול כרטיסי ציוד (Admin)     | addItem, editItem                                     | addItem, updateItem                     |                                              |
| הגדרת פרוטוקולי בדיקה (Admin) | editProtocol                                          | updateProtocol                          |                                              |
| ניהול משתמשים והרשאות (Admin) | viewUsers, editRole                                   | getUsers, updateUserRole                |                                              |

**שלב 3: חבילות לוגיות וקומפוננטות**

<img src="img/architecture.png"
style="width:9.84252in;height:4.41652in" />

ארכיטקטורת צד לקוח: APP, Header, חבילות לוגיות, שכבת
נתונים ו-API

- **ניהול משתמשים (User management):** Login, Logout,
  ManageUsers

- **ניהול מלאי (Inventory management):** Dashboard,
  Catalog, ItemCard, ManageItems

- **ניהול בדיקות (Testing management):** TestProtocol,
  FailDialog, AuditLog, ProtocolEditor

- **ניהול דוחות (Reports management):** StatusReport,
  ExportExcel

- **ניהול ממשק (GUI management):** StatusBadge, KpiCard,
  ItemRow, Button/Icon, Modal/Toast

- **שכבת שירות ונתונים (store / model):** הממשק הציבורי
  היחיד לנתונים (getItems, setStatus, saveTest, readiness,
  whatsappReport ועוד)

**Coupling ו-Cohesion**

**Coupling נמוך (בין תיקיות):** חבילה אף פעם לא פונה
לחבילה אחרת. כולן פונות רק לממשק הציבורי של ה-store, בדומה לעקרון
ה-Loose coupling של SOA. קומפוננטות ה-GUI מקבלות נתונים כפרמטר ומחזירות
HTML, בלי לדעת מאיפה הנתונים הגיעו, וה-Router מכיר מסכים רק לפי השם
שלהם. כשיתווסף שרת, נחליף רק את ה-store בקריאות REST, ושאר החבילות לא
ישתנו.

**Cohesion גבוה (בתוך תיקייה):** כל חבילה אחראית על מטרה
אחת מוגדרת. כל מה שקשור לבדיקות נמצא בחבילת הבדיקות, ה-GUI אחראי רק על
תצוגה גנרית, והנתונים והחישובים (מדד מוכנות, הרשאות, דוח) נמצאים רק
ב-store.

</div>
