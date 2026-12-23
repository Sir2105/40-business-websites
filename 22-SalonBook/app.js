const WHATSAPP_NUMBER="923012481127"; // Owner number — used when a customer phone is not given
const $=id=>document.getElementById(id), money=n=>"Rs. "+Math.round(+n||0).toLocaleString();
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function todayStr(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function load(k,seed){try{var v=localStorage.getItem("salonbook_"+k);return v?JSON.parse(v):JSON.parse(JSON.stringify(seed));}catch(e){return JSON.parse(JSON.stringify(seed));}}
let services=load("services",SEED_SERVICES), appointments=load("appointments",SEED_APPOINTMENTS), editingId=null;
function save(){localStorage.setItem("salonbook_services",JSON.stringify(services));
localStorage.setItem("salonbook_appointments",JSON.stringify(appointments));}
function waPhone(phone){var d=String(phone||"").replace(/\D/g,"");
if(!d)return WHATSAPP_NUMBER; if(d.charAt(0)==="0")d="92"+d.slice(1); return d;}
function reminderLink(a){var msg="Assalamualaikum "+a.customer+", reminder: your "+a.service+
" appointment at SalonBook is on "+a.date+" at "+a.time+" with "+a.stylist+". Price: "+money(a.price)+". Please arrive on time. Shukriya!";
return "https://wa.me/"+waPhone(a.phone)+"?text="+encodeURIComponent(msg);}
function filtered(){var q=$("search").value.toLowerCase(), d=$("filterDate").value, s=$("filterStatus").value;
return appointments.filter(a=>(!d||a.date===d)&&(!s||a.status===s)&&
(a.customer+" "+a.phone+" "+a.service+" "+a.stylist).toLowerCase().includes(q))
.sort((x,y)=>(x.date+x.time).localeCompare(y.date+y.time));}
function render(){var list=filtered(), today=todayStr();
$("aBody").innerHTML=list.length?list.map(a=>`<tr><td><b>${esc(a.customer)}</b><br><span class="muted">${esc(a.phone||"No phone")}</span></td>
<td>${esc(a.service)}</td><td>${esc(a.stylist)}</td><td>${esc(a.date)}<br>${esc(a.time)}</td>
<td>${money(a.price)}</td><td><span class="badge ${esc(a.status)}">${esc(a.status)}</span></td>
<td><a class="btn small" target="_blank" rel="noopener" href="${reminderLink(a)}">WhatsApp Reminder</a>
${a.status==="booked"?`<button class="small ghost" onclick="setStatus(${a.id},'done')">Mark Done</button>
<button class="small ghost" onclick="setStatus(${a.id},'cancelled')">Cancel</button>`:""}
<button class="small ghost" onclick="editAppt(${a.id})">Edit</button>
<button class="small danger" onclick="deleteAppt(${a.id})">Delete</button></td></tr>`).join("")
:`<tr><td colspan="7" class="empty">No appointments found. Try clearing the filters.</td></tr>`;
$("listInfo").textContent="Showing "+list.length+" of "+appointments.length+" appointments.";
var todays=appointments.filter(a=>a.date===today);
$("stToday").textContent=todays.filter(a=>a.status!=="cancelled").length;
$("stRevenue").textContent=money(todays.filter(a=>a.status==="done").reduce((t,a)=>t+(+a.price||0),0));
$("stPending").textContent=appointments.filter(a=>a.status==="booked"&&a.date>=today).length;
$("stTotal").textContent=appointments.length;
var current=$("fService").value;
$("fService").innerHTML=services.map(s=>`<option value="${esc(s.name)}">${esc(s.name)} — ${money(s.price)}</option>`).join("");
if(current&&services.some(s=>s.name===current))$("fService").value=current;
$("serviceGrid").innerHTML=services.map(s=>`<div class="card"><h3>${esc(s.name)}</h3>
<p class="price">${money(s.price)}</p><p class="muted">${esc(s.duration)} minutes</p>
<button class="small danger" onclick="deleteService(${s.id})">Delete Service</button></div>`).join("");}
function setStatus(id,status){var a=appointments.find(x=>x.id===id);if(!a)return;
a.status=status;save();render();}
function editAppt(id){var a=appointments.find(x=>x.id===id);if(!a)return;editingId=id;
$("fCustomer").value=a.customer;$("fPhone").value=a.phone||"";$("fService").value=a.service;
$("fStylist").value=a.stylist;$("fDate").value=a.date;$("fTime").value=a.time;
$("fPrice").value=a.price;$("fStatus").value=a.status;
$("formTitle").textContent="Edit Appointment";$("saveBtn").textContent="Save Changes";
$("cancelEdit").hidden=false;$("formMsg").textContent="Editing appointment for "+a.customer+".";}
function stopEdit(){editingId=null;$("aForm").reset();$("fDate").value=todayStr();$("fTime").value="12:00";
$("formTitle").textContent="New Appointment";$("saveBtn").textContent="Add Appointment";$("cancelEdit").hidden=true;}
function deleteAppt(id){var a=appointments.find(x=>x.id===id);if(!a)return;
if(!confirm("Delete appointment for "+a.customer+"?"))return;
appointments=appointments.filter(x=>x.id!==id);if(editingId===id)stopEdit();save();render();}
function deleteService(id){var s=services.find(x=>x.id===id);if(!s)return;
if(!confirm("Delete service "+s.name+"?"))return;
services=services.filter(x=>x.id!==id);save();render();}
$("fService").onchange=function(){var s=services.find(x=>x.name===$("fService").value);
if(s)$("fPrice").value=s.price;};
$("aForm").onsubmit=function(e){e.preventDefault();
var data={customer:$("fCustomer").value.trim(),phone:$("fPhone").value.trim(),
service:$("fService").value,stylist:$("fStylist").value.trim(),date:$("fDate").value,
time:$("fTime").value,price:+$("fPrice").value||0,status:$("fStatus").value};
if(!data.customer||!data.service||!data.date||!data.time){
$("formMsg").textContent="Please fill customer, service, date and time.";return;}
if(editingId){var a=appointments.find(x=>x.id===editingId);Object.assign(a,data);
$("formMsg").textContent="Appointment updated for "+data.customer+".";}
else{appointments.push(Object.assign({id:Date.now()},data));
$("formMsg").textContent="Appointment added for "+data.customer+".";}
save();stopEdit();render();};
$("sForm").onsubmit=function(e){e.preventDefault();
services.push({id:Date.now(),name:$("sName").value.trim(),price:+$("sPrice").value||0,
duration:+$("sDuration").value||30});save();e.target.reset();$("sDuration").value=30;render();};
$("cancelEdit").onclick=function(){stopEdit();$("formMsg").textContent="";};
["search","filterDate","filterStatus"].forEach(id=>{$(id).oninput=render;$(id).onchange=render;});
$("clearFilters").onclick=function(){$("search").value="";$("filterDate").value="";
$("filterStatus").value="";render();};
$("resetBtn").onclick=function(){if(!confirm("Reset all data back to the sample appointments and services?"))return;
["services","appointments"].forEach(k=>localStorage.removeItem("salonbook_"+k));location.reload();};
$("fDate").value=todayStr();$("fTime").value="12:00";
render();if(services.length)$("fPrice").value=services[0].price;
