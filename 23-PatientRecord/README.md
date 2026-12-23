# PatientRecord — Clinic Patient Records

## Website kholna
`index.html` par double click karo, software browser mein khul jayega. GitHub Pages par bhi chalega: repo mein ye folder upload karke Pages on kar do.

## Features
- Dashboard: total patients, aaj ki visits, pending fees, collected fees
- Patients add, edit, delete — naam, umar, gender, phone, bemari/notes, last visit, fee paid aur fee pending
- Search (naam, phone, bemari) aur filter: fee pending/clear aur gender
- Add Visit: patient chuno, date, notes, fee aur paid likho — last visit, visit count aur fees khud update ho jati hain, jo hissa na diya ho wo pending mein chala jata hai; recent visits ki list bhi dikhti hai
- Pending fee par WhatsApp Fee Reminder button (patient ke number par, number na ho to owner number 0301-2481127 par) aur ek click se Mark Fee Paid
- Data localStorage mein save hota hai (sirf is browser mein), Reset Demo Data se sample data wapas aa jata hai

## Data badalna
Sample patients aur visits `data.js` mein hain. Wahan naam, bemari aur fees badal do, phir Reset Demo Data dabao (purana saved data ho to reset zaroor karo).

## WhatsApp number
Footer aur reminder fallback mein number **0301-2481127** (923012481127) aur email **aibcsuleman2105@gmail.com** laga hai. Badalna ho to `app.js` ki pehli line mein `WHATSAPP_NUMBER` aur `index.html` ke footer mein number/email badal do.

## Sachi baat
Ye bina backend wala software hai. Patient records sirf usi browser mein save hote hain (localStorage) — doosre mobile/computer par nazar nahi aayenge, aur browser data clear ho to records bhi ja sakte hain. Asal login, backup aur sab staff ke liye ek data chahiye to backend/hosting lagega.
