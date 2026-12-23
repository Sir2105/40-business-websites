# GymMember — Gym Membership Software

## Website kholna
`index.html` par double click karo, website browser mein khul jayegi. GitHub Pages par bhi chalegi: repo mein ye folder upload karke Pages on kar do.

## Features
- Dashboard: total members, 7 din mein expire honay walay, pending fees, revenue
- Members ka add / edit / delete, plan (monthly / quarterly / yearly)
- Join date se expiry date khud calculate hoti hai, Renew button se membership barh jati hai
- Fee Paid/Pending mark karo, member ke apne number par WhatsApp expiry reminder bhejo
- Search / filter, add / edit / delete (CRUD)
- Data localStorage mein save hota hai (sirf is browser mein), "Reset Demo Data" se sample data wapas aa jata hai
- Footer mein contact: WhatsApp 0301-2481127, email aibcsuleman2105@gmail.com

## Data badalna
Sample data `data.js` mein hai. Wahan naam aur details badal do, phir page par "Reset Demo Data" dabao.

## WhatsApp reminder
Reminder member ke apne phone number par jata hai jo form mein likha ho (0300 wala number khud 92 mein badal jata hai).

## Sachi baat
Ye bina backend wali website hai. Add ki gayi cheezein sirf usi browser mein save hoti hain
(localStorage). Asal login, sab users ke liye ek data aur online payment chahiye to backend/hosting lagega.
