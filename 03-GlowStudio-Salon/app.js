const WHATSAPP_NUMBER="923012481127"; // <-- apna asal number yahan lagao
const $=id=>document.getElementById(id), money=n=>"Rs. "+n.toLocaleString();
function render(){let q=$("search").value.toLowerCase(),c=$("category").value,s=$("sort").value;
let items=SERVICES.filter(x=>(c==="all"||x.cat===c)&&x.name.toLowerCase().includes(q));
if(s==="low")items.sort((a,b)=>a.price-b.price); if(s==="high")items.sort((a,b)=>b.price-a.price);
$("grid").innerHTML=items.map(x=>`<article class="card"><div class="art">${x.emoji}</div><span class="badge">${x.cat} · ${x.mins} min</span>
<h3>${x.name}</h3><div class="row"><span class="price">${money(x.price)}</span>
<button onclick="pick(${x.id})">Book</button></div></article>`).join("");
$("empty").hidden=items.length>0;}
function pick(id){$("bService").value=id;summary();document.getElementById("book").scrollIntoView({behavior:"smooth"});}
function summary(){let x=SERVICES.find(s=>s.id==$("bService").value);
$("summary").textContent=x?`${x.name} — ${money(x.price)} — ${x.mins} minutes`:"";}
function bookings(){let b=JSON.parse(localStorage.getItem("glow_bookings")||"[]");
$("myBookings").innerHTML=b.length?b.map((x,i)=>`<div class="row card"><span>${x.service} · ${x.date} ${x.time} · ${x.stylist}</span>
<button class="ghost" onclick="cancelB(${i})">Cancel</button></div>`).join(""):"<p class='muted'>Abhi koi booking nahi.</p>";}
function cancelB(i){let b=JSON.parse(localStorage.getItem("glow_bookings")||"[]");b.splice(i,1);
localStorage.setItem("glow_bookings",JSON.stringify(b));bookings();}
$("bService").innerHTML=SERVICES.map(x=>`<option value="${x.id}">${x.name} — ${money(x.price)}</option>`).join("");
$("bStylist").innerHTML=STYLISTS.map(x=>`<option>${x}</option>`).join("");
$("bTime").innerHTML=SLOTS.map(x=>`<option>${x}</option>`).join("");
$("bDate").min=new Date().toISOString().slice(0,10);
$("search").oninput=render;$("category").onchange=render;$("sort").onchange=render;$("bService").onchange=summary;
$("bookForm").onsubmit=e=>{e.preventDefault();let x=SERVICES.find(s=>s.id==$("bService").value);
let b={service:x.name,price:x.price,stylist:$("bStylist").value,date:$("bDate").value,time:$("bTime").value,name:$("bName").value,phone:$("bPhone").value};
let all=JSON.parse(localStorage.getItem("glow_bookings")||"[]");all.push(b);localStorage.setItem("glow_bookings",JSON.stringify(all));bookings();
let msg=`Assalamualaikum! GlowStudio appointment:\nService: ${b.service} (${money(b.price)})\nStylist: ${b.stylist}\nDate: ${b.date} ${b.time}\nName: ${b.name}\nPhone: ${b.phone}`;
window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg),"_blank");};
render();summary();bookings();
