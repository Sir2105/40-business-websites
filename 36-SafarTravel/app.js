const WHATSAPP_NUMBER="923012481127"; // asal WhatsApp number
const $=id=>document.getElementById(id), money=n=>"Rs. "+Number(n).toLocaleString();
const initials=n=>n.split(" ").slice(0,2).map(w=>w[0]).join("").toUpperCase();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function waLink(msg){return "https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg);}
function load(key){try{return JSON.parse(localStorage.getItem(key)||"[]");}catch(e){return[];}}
function store(key,v){localStorage.setItem(key,JSON.stringify(v));}

let bookings=load("36-SafarTravel-bookings");
function calcTotal(packageId,persons){let p=PACKAGES.find(x=>x.id==packageId);
return p?p.price*Math.max(1,Number(persons)||1):0;}
function updateTotal(){let p=PACKAGES.find(x=>x.id==$("bPackage").value);
let t=calcTotal($("bPackage").value,$("bPersons").value);
$("bTotal").textContent=money(t);
$("bPer").textContent=p?`(${money(p.price)} per person, ${p.days} days)`:"";return t;}
function render(){let q=$("search").value.toLowerCase(),c=$("category").value,s=$("sort").value;
let items=PACKAGES.filter(x=>(c==="all"||x.cat===c)&&x.name.toLowerCase().includes(q));
if(s==="low")items.sort((a,b)=>a.price-b.price);if(s==="high")items.sort((a,b)=>b.price-a.price);
$("grid").innerHTML=items.map(x=>`<article class="card"><div class="art">${initials(x.name)}</div><span class="badge">${x.cat} · ${x.days} Days</span>
<h3>${x.name}</h3><p class="muted">${x.desc}</p><p class="price">${money(x.price)} <span class="muted" style="font-size:14px">/ person</span></p>
<button onclick="pick(${x.id})">Book Trip</button></article>`).join("");
$("empty").hidden=items.length>0;renderBookings();}
function pick(id){$("bPackage").value=id;updateTotal();
document.getElementById("book").scrollIntoView({behavior:"smooth"});}
function renderBookings(){$("bookings").innerHTML=bookings.length?bookings.map(b=>
`<div class="booking"><span><b>${esc(b.package)}</b> — ${b.persons} persons — ${esc(b.date)} — ${money(b.total)}</span>
<button class="ghost" onclick="cancelBooking(${b.id})">Cancel</button></div>`).join(""):"<p class='muted'>No bookings yet.</p>";}
function cancelBooking(id){bookings=bookings.filter(b=>b.id!==id);store("36-SafarTravel-bookings",bookings);renderBookings();}
function init(){$("bPackage").innerHTML=PACKAGES.map(p=>`<option value="${p.id}">${p.name} (${p.days} days) — ${money(p.price)}/person</option>`).join("");
$("search").oninput=render;$("category").onchange=render;$("sort").onchange=render;
$("bPackage").onchange=updateTotal;$("bPersons").oninput=updateTotal;
$("bookForm").onsubmit=e=>{e.preventDefault();let p=PACKAGES.find(x=>x.id==$("bPackage").value);
let b={id:Date.now(),name:$("bName").value.trim(),phone:$("bPhone").value.trim(),package:p.name,
persons:Number($("bPersons").value)||1,date:$("bDate").value,total:updateTotal()};
bookings.push(b);store("36-SafarTravel-bookings",bookings);renderBookings();
let msg=`Assalamualaikum! SafarTravel booking:\nName: ${b.name}\nPhone: ${b.phone}\nPackage: ${b.package} (${p.days} days)\nPersons: ${b.persons}\nTravel Date: ${b.date}\nTotal: ${money(b.total)}`;
window.open(waLink(msg),"_blank");};
render();updateTotal();}
if(typeof document!=="undefined"&&document.getElementById("grid"))init();
