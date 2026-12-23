const WHATSAPP_NUMBER="923012481127"; // asal WhatsApp number
const $=id=>document.getElementById(id), money=n=>"Rs. "+Number(n).toLocaleString();
const initials=n=>n.split(" ").slice(0,2).map(w=>w[0]).join("").toUpperCase();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function waLink(msg){return "https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg);}
function load(key){try{return JSON.parse(localStorage.getItem(key)||"[]");}catch(e){return[];}}
function store(key,v){localStorage.setItem(key,JSON.stringify(v));}

let bookings=load("33-ThandaAC-bookings");
function bookingTotal(serviceId){let s=SERVICES.find(x=>x.id==serviceId);return s?s.price:0;}
function render(){let q=$("search").value.toLowerCase(),c=$("category").value,s=$("sort").value;
let items=SERVICES.filter(x=>(c==="all"||x.cat===c)&&x.name.toLowerCase().includes(q));
if(s==="low")items.sort((a,b)=>a.price-b.price);if(s==="high")items.sort((a,b)=>b.price-a.price);
$("grid").innerHTML=items.map(x=>`<article class="card"><div class="art">${initials(x.name)}</div><span class="badge">${x.cat}</span>
<h3>${x.name}</h3><p class="muted">${x.desc}</p><p class="price">${money(x.price)}</p>
<button onclick="pick(${x.id})">Book Now</button></article>`).join("");
$("empty").hidden=items.length>0;renderBookings();}
function pick(id){$("bService").value=id;updatePrice();
document.getElementById("book").scrollIntoView({behavior:"smooth"});}
function updatePrice(){$("bPrice").textContent=money(bookingTotal($("bService").value));}
function renderBookings(){$("bookings").innerHTML=bookings.length?bookings.map(b=>
`<div class="booking"><span><b>${esc(b.service)}</b> — ${esc(b.date)} ${esc(b.time)} — ${money(b.price)}</span>
<button class="ghost" onclick="cancelBooking(${b.id})">Cancel</button></div>`).join(""):"<p class='muted'>No bookings yet.</p>";}
function cancelBooking(id){bookings=bookings.filter(b=>b.id!==id);store("33-ThandaAC-bookings",bookings);renderBookings();}
function init(){$("bService").innerHTML=SERVICES.map(s=>`<option value="${s.id}">${s.name} — ${money(s.price)}</option>`).join("");
$("search").oninput=render;$("category").onchange=render;$("sort").onchange=render;$("bService").onchange=updatePrice;
$("bookForm").onsubmit=e=>{e.preventDefault();let s=SERVICES.find(x=>x.id==$("bService").value);
let b={id:Date.now(),name:$("bName").value.trim(),phone:$("bPhone").value.trim(),service:s.name,price:s.price,
date:$("bDate").value,time:$("bTime").value,address:$("bAddr").value.trim()};
bookings.push(b);store("33-ThandaAC-bookings",bookings);renderBookings();
let msg=`Assalamualaikum! ThandaAC booking:\nName: ${b.name}\nPhone: ${b.phone}\nService: ${b.service} (${money(b.price)})\nDate: ${b.date}\nTime: ${b.time}\nAddress: ${b.address}`;
window.open(waLink(msg),"_blank");};
render();updatePrice();}
if(typeof document!=="undefined"&&document.getElementById("grid"))init();
