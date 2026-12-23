# SalonBook — Salon Appointment Software

## Website kholna
`index.html` par double click karo, software browser mein khul jayega. GitHub Pages par bhi chalega: repo mein ye folder upload karke Pages on kar do.

## Features
- Dashboard: aaj ki appointments, aaj ki revenue (done wali), pending bookings, total appointments
- Appointments add, edit, delete; status Booked / Done / Cancelled, ek click se Mark Done ya Cancel
- Search (customer, phone, service, stylist) aur date + status filter
- Services aur prices ki list; nayi service add aur delete bhi ho sakti hai, price appointment form mein khud aa jata hai
- Har appointment par WhatsApp Reminder button — customer ka number diya ho to usi par, warna owner number 0301-2481127 par message khulta hai
- Data localStorage mein save hota hai (sirf is browser mein), Reset Demo Data se sample data wapas aa jata hai

## Data badalna
Sample services aur appointments `data.js` mein hain. Wahan naam, price aur stylist badal do, phir Reset Demo Data dabao ya page refresh karo (purana saved data ho to reset zaroor karo).

## WhatsApp number
Footer aur reminder fallback mein number **0301-2481127** (923012481127) aur email **aibcsuleman2105@gmail.com** laga hai. Badalna ho to `app.js` ki pehli line mein `WHATSAPP_NUMBER` aur `index.html` ke footer mein number/email badal do.

## Sachi baat
Ye bina backend wala software hai. Add ki gayi appointments sirf usi browser mein save hoti hain (localStorage) — doosre mobile/computer par nazar nahi aayengi. Asal login, online booking aur sab staff ke liye ek data chahiye to backend/hosting lagega.
