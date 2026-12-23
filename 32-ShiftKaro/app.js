const WHATSAPP_NUMBER="923012481127"; // asal WhatsApp number
const $=id=>document.getElementById(id), money=n=>"Rs. "+Number(n).toLocaleString();
const initials=n=>n.split(" ").slice(0,2).map(w=>w[0]).join("").toUpperCase();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function waLink(msg){return "https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg);}
function load(key){try{return JSON.parse(localStorage.getItem(key)||"[]");}catch(e){return[];}}
function store(key,v){localStorage.setItem(key,JSON.stringify(v));}

let bookings=load("32-ShiftKaro-bookings");
function calcQuote(size,from,to,addons){let base=SIZE_PRICES[size]||30000;
let inter=(from&&to&&from.trim().toLowerCase()!==to.trim().toLowerCase())?25000:0;
let extra=(addons||[]).reduce((t,a)=>t+(ADDONS[a]||0),0);
return{base,inter,extra,total:base+inter+extra};}
function pickedAddons(){let a=[];if($("qPacking").checked)a.push("packing");
if($("qUnpacking").checked)a.push("unpacking");if($("qStorage").checked)a.push("storage");return a;}
function updateEstimate(){let q=calcQuote($("qSize").value,$("qFrom").value,$("qTo").value,pickedAddons());
$("qEstimate").textContent=money(q.total);return q;}
function render(){let q=$("search").value.toLowerCase(),c=$("category").value,s=$("sort").value;
let items=PACKAGES.filter(x=>(c==="all"||x.cat===c)&&x.name.toLowerCase().includes(q));
if(s==="low")items.sort((a,b)=>a.price-b.price);if(s==="high")items.sort((a,b)=>b.price-a.price);
$("grid").innerHTML=items.map(x=>`<article class="card"><div class="art">${initials(x.name)}</div><span class="badge">${x.cat}</span>
<h3>${x.name}</h3><p class="muted">${x.desc}</p><p class="price">${money(x.price)}</p>
<button onclick="pickSize('${x.name}')">Get Quote</button></article>`).join("");
$("empty").hidden=items.length>0;renderBookings();}
function pickSize(name){let map={"Studio":"Studio","1 BHK":"1 BHK","2 BHK":"2 BHK","3 BHK":"3 BHK","4 BHK+":"4 BHK+","Office":"Office"};
for(let k in map)if(name.includes(k))$("qSize").value=map[k];updateEstimate();
document.getElementById("quote").scrollIntoView({behavior:"smooth"});}
function renderBookings(){$("bookings").innerHTML=bookings.length?bookings.map(b=>
`<div class="booking"><span><b>${esc(b.size)}</b> ${esc(b.from)} to ${esc(b.to)} — ${esc(b.date)} — ${money(b.total)}</span>
<button class="ghost" onclick="cancelBooking(${b.id})">Cancel</button></div>`).join(""):"<p class='muted'>No bookings yet.</p>";}
function cancelBooking(id){bookings=bookings.filter(b=>b.id!==id);store("32-ShiftKaro-bookings",bookings);renderBookings();}
function init(){$("search").oninput=render;$("category").onchange=render;$("sort").onchange=render;
["qSize","qFrom","qTo","qPacking","qUnpacking","qStorage"].forEach(id=>$(id).onchange=updateEstimate);
["qFrom","qTo"].forEach(id=>$(id).oninput=updateEstimate);
$("quoteForm").onsubmit=e=>{e.preventDefault();let q=updateEstimate();
let b={id:Date.now(),name:$("qName").value.trim(),phone:$("qPhone").value.trim(),from:$("qFrom").value.trim(),
to:$("qTo").value.trim(),size:$("qSize").value,date:$("qDate").value,addons:pickedAddons(),total:q.total};
bookings.push(b);store("32-ShiftKaro-bookings",bookings);renderBookings();
let msg=`Assalamualaikum! ShiftKaro shifting quote:\nName: ${b.name}\nPhone: ${b.phone}\nFrom: ${b.from}\nTo: ${b.to}\nHome Size: ${b.size}\nDate: ${b.date}\nAdd-ons: ${b.addons.join(", ")||"None"}\nEstimated Price: ${money(b.total)}`;
window.open(waLink(msg),"_blank");};
render();updateEstimate();}
if(typeof document!=="undefined"&&document.getElementById("grid"))init();
