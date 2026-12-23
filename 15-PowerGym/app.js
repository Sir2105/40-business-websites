const WHATSAPP_NUMBER="923012481127"; // PLACEHOLDER: asal WhatsApp number yahan lagao
let bookings=JSON.parse(localStorage.getItem(SITE.key)||"[]");
const $=id=>document.getElementById(id);const money=n=>"Rs. "+n.toLocaleString();
function cats(){const s=$("cat");[...new Set(SERVICES.map(p=>p.cat))].forEach(c=>{let o=document.createElement("option");o.value=o.textContent=c;s.appendChild(o)});
$("service").innerHTML=SERVICES.map(s=>`<option value="${s.id}">${s.name} — ${money(s.price)}</option>`).join("");
$("person").innerHTML=PEOPLE.map(p=>`<option>${p}</option>`).join("")}
function render(){let q=$("q").value.toLowerCase(),c=$("cat").value,sort=$("sort").value;
let list=SERVICES.filter(p=>(!c||p.cat===c)&&p.name.toLowerCase().includes(q));
if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
$("grid").innerHTML=list.map(p=>`<div class="card"><div class="emoji">${SITE.emoji}</div><div class="cat">${p.cat}</div><h3>${p.name}</h3><p>${p.desc}</p><span class="price">${money(p.price)}</span><p><button onclick="pick('${p.id}')">${SITE.cta}</button></p></div>`).join("");renderBookings()}
function pick(id){$("service").value=id;document.getElementById("book").scrollIntoView({behavior:"smooth"})}
function book(){let s=SERVICES.find(x=>x.id===$("service").value);let name=$("bname").value.trim(),phone=$("bphone").value.trim(),date=$("bdate").value,time=$("btime").value,person=$("person").value;
if(!name||!phone||!date)return alert("Name, phone aur date lazmi hai");
let b={id:Date.now(),service:s.name,price:s.price,name,phone,date,time,person};bookings.push(b);localStorage.setItem(SITE.key,JSON.stringify(bookings));renderBookings();
let msg=`Assalamualaikum! ${SITE.name} ${SITE.cta}%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(s.name)} (${money(s.price)})%0A${SITE.personLabel}: ${encodeURIComponent(person)}%0ADate: ${date} ${time}`;
window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,"_blank")}
function cancelBook(id){bookings=bookings.filter(b=>b.id!==id);localStorage.setItem(SITE.key,JSON.stringify(bookings));renderBookings()}
function renderBookings(){$("mybookings").innerHTML=bookings.length?bookings.map(b=>`<p>${b.service} — ${b.date} ${b.time} (${b.person}) <button onclick="cancelBook(${b.id})">Cancel</button></p>`).join(""):"<p>No bookings yet.</p>"}
cats();render();
