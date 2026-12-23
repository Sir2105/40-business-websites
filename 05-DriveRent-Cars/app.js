const WHATSAPP_NUMBER="923012481127"; // <-- apna asal number yahan lagao
const $=id=>document.getElementById(id), money=n=>"Rs. "+n.toLocaleString();
function render(){let q=$("search").value.toLowerCase(),t=$("type").value,s=$("sort").value;
let items=CARS.filter(x=>(t==="all"||x.type===t)&&x.name.toLowerCase().includes(q));
if(s==="low")items.sort((a,b)=>a.price-b.price); if(s==="high")items.sort((a,b)=>b.price-a.price);
$("grid").innerHTML=items.map(x=>`<article class="card"><div class="art">${x.emoji}</div>
<span class="badge">${x.type} · ${x.seats} seats · ${x.gear}</span><h3>${x.name}</h3>
<div class="row"><span class="price">${money(x.price)}<small class="muted">/day</small></span>
<button onclick="pick(${x.id})">Book</button></div></article>`).join("");
$("empty").hidden=items.length>0;}
function pick(id){$("bCar").value=id;summary();document.getElementById("book").scrollIntoView({behavior:"smooth"});}
function calc(){let car=CARS.find(c=>c.id==$("bCar").value);
let d1=new Date($("bFrom").value),d2=new Date($("bTo").value);
let days=Math.max(1,Math.round((d2-d1)/86400000)||1);
let total=(car.price+ +$("bDriver").value)*days;return{car,days,total};}
function summary(){if(!$("bFrom").value||!$("bTo").value)return;
let c=calc();$("summary").textContent=`${c.car.name} — ${c.days} din — Total: ${money(c.total)}`;}
$("bCar").innerHTML=CARS.map(x=>`<option value="${x.id}">${x.name} — ${money(x.price)}/day</option>`).join("");
let today=new Date().toISOString().slice(0,10);$("bFrom").min=today;$("bTo").min=today;
$("search").oninput=render;$("type").onchange=render;$("sort").onchange=render;
["bCar","bFrom","bTo","bDriver"].forEach(id=>$(id).onchange=summary);
$("bookForm").onsubmit=e=>{e.preventDefault();let c=calc();
let msg=`Assalamualaikum! DriveRent booking:\nCar: ${c.car.name}\nPickup: ${$("bFrom").value}\nReturn: ${$("bTo").value} (${c.days} din)\nDriver: ${$("bDriver").value==="0"?"Self Drive":"With Driver"}\nTotal: ${money(c.total)}\nName: ${$("bName").value}\nPhone: ${$("bPhone").value}`;
window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg),"_blank");};
render();
