const WHATSAPP_NUMBER="923012481127"; // asal WhatsApp number
const $=id=>document.getElementById(id), money=n=>"Rs. "+Number(n).toLocaleString();
const initials=n=>n.split(" ").slice(0,2).map(w=>w[0]).join("").toUpperCase();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function waLink(msg){return "https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg);}
function load(key){try{return JSON.parse(localStorage.getItem(key)||"[]");}catch(e){return[];}}
function store(key,v){localStorage.setItem(key,JSON.stringify(v));}

let orders=load("35-DarziBoutique-orders");
function calcEstimate(serviceId,qty,urgent){let s=SERVICES.find(x=>x.id==serviceId);
let base=s?s.price*Math.max(1,Number(qty)||1):0;
return urgent?Math.round(base*1.5):base;}
function updateEstimate(){let t=calcEstimate($("oService").value,$("oQty").value,$("oUrgent").value==="yes");
$("oEstimate").textContent=money(t);return t;}
function render(){let q=$("search").value.toLowerCase(),c=$("category").value,s=$("sort").value;
let items=SERVICES.filter(x=>(c==="all"||x.cat===c)&&x.name.toLowerCase().includes(q));
if(s==="low")items.sort((a,b)=>a.price-b.price);if(s==="high")items.sort((a,b)=>b.price-a.price);
$("grid").innerHTML=items.map(x=>`<article class="card"><div class="art">${initials(x.name)}</div><span class="badge">${x.cat}</span>
<h3>${x.name}</h3><p class="muted">${x.desc}</p><p class="price">${money(x.price)}</p>
<button onclick="pick(${x.id})">Order This</button></article>`).join("");
$("empty").hidden=items.length>0;renderOrders();}
function pick(id){$("oService").value=id;updateEstimate();
document.getElementById("order").scrollIntoView({behavior:"smooth"});}
function renderOrders(){$("orders").innerHTML=orders.length?orders.map(o=>
`<div class="booking"><span><b>${esc(o.service)}</b> x${o.qty} — delivery ${esc(o.date)} — ${money(o.total)}</span>
<button class="ghost" onclick="cancelOrder(${o.id})">Cancel</button></div>`).join(""):"<p class='muted'>No orders yet.</p>";}
function cancelOrder(id){orders=orders.filter(o=>o.id!==id);store("35-DarziBoutique-orders",orders);renderOrders();}
function init(){$("oService").innerHTML=SERVICES.map(s=>`<option value="${s.id}">${s.name} — ${money(s.price)}</option>`).join("");
$("search").oninput=render;$("category").onchange=render;$("sort").onchange=render;
["oService","oQty","oUrgent"].forEach(id=>$(id).onchange=updateEstimate);$("oQty").oninput=updateEstimate;
$("orderForm").onsubmit=e=>{e.preventDefault();let s=SERVICES.find(x=>x.id==$("oService").value);
let m={chest:$("mChest").value,waist:$("mWaist").value,shoulder:$("mShoulder").value,
length:$("mLength").value,sleeve:$("mSleeve").value,neck:$("mNeck").value};
let o={id:Date.now(),name:$("oName").value.trim(),phone:$("oPhone").value.trim(),service:s.name,
qty:Number($("oQty").value)||1,date:$("oDate").value,urgent:$("oUrgent").value,measurements:m,total:updateEstimate()};
orders.push(o);store("35-DarziBoutique-orders",orders);renderOrders();
let msg=`Assalamualaikum! DarziBoutique order:\nName: ${o.name}\nPhone: ${o.phone}\nService: ${o.service} x${o.qty}\nUrgent: ${o.urgent}\nDelivery Date: ${o.date}\nMeasurements (inches): Chest ${m.chest||"-"}, Waist ${m.waist||"-"}, Shoulder ${m.shoulder||"-"}, Length ${m.length||"-"}, Sleeve ${m.sleeve||"-"}, Neck ${m.neck||"-"}\nEstimated Price: ${money(o.total)}`;
window.open(waLink(msg),"_blank");};
render();updateEstimate();}
if(typeof document!=="undefined"&&document.getElementById("grid"))init();
