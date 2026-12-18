<div dir="rtl">

## ה. דרישות פונקציונליות ולא פונקציונליות

הסיווג לפי Wikipedia - Non-functional requirement: דרישה
פונקציונלית מגדירה מה המערכת עושה ("system shall do"), ודרישה לא
פונקציונלית מגדירה איך המערכת צריכה להיות ("system shall be"). הדרישות
הלא פונקציונליות מחולקות ל-Execution qualities (נצפות בזמן ריצה)
ול-Evolution qualities (במבנה המערכת).

**Functional Requirements**

**FR1 Dashboard:** The system shall display KPI cards (total items,
ready, faulty/limited, missing/empty boxes), the Lab Readiness Index R =
(N_ready + 0.5·N_partial) / N_total × 100%, and a list of urgent items.

**FR2 Search & Filter:** The system shall let the user search items by
model name or serial number and filter them by category, status and
manufacturer.

**FR3 Item Card:** The system shall show for each item its name,
manufacturer, model, S/N, physical location (cabinet/shelf), one of four
statuses (Ready, Partial, Faulty, Missing), and a Bill of Materials
comparing expected vs. present parts.

**FR4 Test Protocol:** The system shall run a step-by-step checklist
(physical/optical, power/charging, hardware/driver detection,
function/calibration) with Pass/Fail per step. On any Fail it shall
suggest a status change and open a fault note. Every test and status
change shall be recorded in an audit log (user, timestamp, findings).

**FR5 Reports:** The system shall generate a plain-text status report
grouped by Ready / Problematic / Missing, without emojis, ready to paste
into WhatsApp, and export the full inventory to Excel (XLSX).

**Non-Functional Requirements**

| **\#** | **Category (Wikipedia)**              | **Class** | **Requirement**                                                                                                                                                           |
|--------|---------------------------------------|-----------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| NFR1   | Performance / Response time           | Execution | Inventory API responses shall be ≤ 250 ms at p95, and a 5 MB photo upload shall complete in ≤ 2.0 s, based on actual measurement.                                         |
| NFR2   | Security                              | Execution | Role-based access (Admin, Staff, Viewer) shall be enforced on the server using JWT. A Viewer shall not be able to modify inventory data.                                  |
| NFR3   | Usability                             | Execution | The UI shall be mobile-first and usable with one hand: touch targets ≥ 44×44 px, bottom navigation, core tasks in ≤ 3 taps.                                               |
| NFR4   | Internationalization and localization | Execution | The UI shall be fully Hebrew RTL, keep English terms and model numbers in correct LTR order, with no text clipping and no emojis.                                         |
| NFR5   | Maintainability                       | Evolution | The client shall be split into modules (data, services, components, views) so a new equipment category or test protocol can be added as data, without changing view code. |

</div>
