# FeesRecord — School Fees Record Software

## Website kholna
`index.html` par double click karo, website browser mein khul jayegi. GitHub Pages par bhi chalegi: repo mein ye folder upload karke Pages on kar do.

## Features
- Dashboard: total students, collected fees, pending fees, defaulters ki tadaad
- Students ka add / edit / delete (naam, class, roll no, parent phone, monthly fee)
- Paid months se pending amount khud calculate hota hai, "Mark 1 Month Paid" se fee jama karo
- Class aur Paid Up / Defaulter filter, parent ke number par WhatsApp fees reminder
- Search / filter, add / edit / delete (CRUD)
- Data localStorage mein save hota hai (sirf is browser mein), "Reset Demo Data" se sample data wapas aa jata hai
- Footer mein contact: WhatsApp 0301-2481127, email aibcsuleman2105@gmail.com

## Data badalna
Sample data `data.js` mein hai. Wahan naam aur details badal do, phir page par "Reset Demo Data" dabao.

## WhatsApp reminder
Reminder parent ke apne phone number par jata hai jo form mein likha ho (0300 wala number khud 92 mein badal jata hai).

## Sachi baat
Ye bina backend wali website hai. Add ki gayi cheezein sirf usi browser mein save hoti hain
(localStorage). Asal login, sab users ke liye ek data aur online payment chahiye to backend/hosting lagega.
