# TableBook — Restaurant Table Booking

## Website kholna
`index.html` par double click karo, software browser mein khul jayega. GitHub Pages par bhi chalega: repo mein ye folder upload karke Pages on kar do.

## Features
- Dashboard: total tables, free, booked, occupied, aaj ki bookings aur aaj ke guests
- Tables ki grid — har table ka number, seats aur status (Free / Booked / Occupied) rang ke saath; ek click se Mark Occupied, Mark Free ya Mark Booked
- Nayi table add aur delete (active booking wali table delete nahi hoti)
- Bookings add, edit, delete, Complete aur Cancel; search (customer, phone, table) aur date + status filter
- Hifazat: guests seats se zyada hon ya wohi table usi date/time par pehle se booked ho to booking nahi banti, wajah screen par likhi aati hai; aaj ki booking banne se table khud Booked aur cancel/complete hone se Free ho jati hai
- Har booking par WhatsApp Confirm button — customer ke number par, number na ho to owner number 0301-2481127 par confirmation message khulta hai
- Data localStorage mein save hota hai (sirf is browser mein), Reset Demo Data se sample data wapas aa jata hai

## Data badalna
Sample tables aur bookings `data.js` mein hain. Wahan table number, seats aur status badal do, phir Reset Demo Data dabao (purana saved data ho to reset zaroor karo).

## WhatsApp number
Footer aur confirmation fallback mein number **0301-2481127** (923012481127) aur email **aibcsuleman2105@gmail.com** laga hai. Badalna ho to `app.js` ki pehli line mein `WHATSAPP_NUMBER` aur `index.html` ke footer mein number/email badal do.

## Sachi baat
Ye bina backend wala software hai. Bookings sirf usi browser mein save hoti hain (localStorage) — doosre mobile/computer par nazar nahi aayengi. Asal login, online reservation aur sab staff ke liye ek data chahiye to backend/hosting lagega.
