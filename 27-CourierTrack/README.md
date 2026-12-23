# CourierTrack — Delivery Tracking Software

## Website kholna
`index.html` par double click karo, website browser mein khul jayegi. GitHub Pages par bhi chalegi: repo mein ye folder upload karke Pages on kar do.

## Features
- Public tracking: tracking ID (maslan CT-1001) likho, status timeline nazar aati hai
  (Booked → In Transit → Out for Delivery → Delivered, dates ke saath)
- Dashboard: total parcels, in-transit/out, delivered, collect karne wala COD
- Parcels ka add / edit / delete, tracking ID khud banti hai, "Next Status" se status aage barhta hai
- Receiver ke number par WhatsApp status update (COD amount ke saath)
- Search / filter, add / edit / delete (CRUD)
- Data localStorage mein save hota hai (sirf is browser mein), "Reset Demo Data" se sample data wapas aa jata hai
- Footer mein contact: WhatsApp 0301-2481127, email aibcsuleman2105@gmail.com

## Data badalna
Sample data `data.js` mein hai. Wahan naam aur details badal do, phir page par "Reset Demo Data" dabao.

## WhatsApp update
Update receiver ke apne phone number par jata hai jo form mein likha ho (0300 wala number khud 92 mein badal jata hai).

## Sachi baat
Ye bina backend wali website hai. Add ki gayi cheezein sirf usi browser mein save hoti hain
(localStorage). Asal login, sab users ke liye ek data aur online payment chahiye to backend/hosting lagega.
