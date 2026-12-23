const WHATSAPP_NUMBER="923012481127"; // Owner number — used when a customer phone is not given
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function todayStr(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function load(k,seed){try{var v=localStorage.getItem("tablebook_"+k);return v?JSON.parse(v):JSON.parse(JSON.stringify(seed));}catch(e){return JSON.parse(JSON.stringify(seed));}}
let tables=load("tables",SEED_TABLES), bookings=load("bookings",SEED_BOOKINGS), editingId=null;
function save(){localStorage.setItem("tablebook_tables",JSON.stringify(tables));
localStorage.setItem("tablebook_bookings",JSON.stringify(bookings));}
function waPhone(phone){var d=String(phone||"").replace(/\D/g,"");
if(!d)return WHATSAPP_NUMBER; if(d.charAt(0)==="0")d="92"+d.slice(1); return d;}
function tableOf(b){return tables.find(t=>String(t.id)===String(b.tableId));}
function confirmLink(b){var t=tableOf(b);
var msg="Assalamualaikum "+b.customer+", your table booking is confirmed: Table "+
(t?t.number:"?")+" on "+b.date+" at "+b.time+" for "+b.guests+" guests. We look forward to serving you!";
return "https://wa.me/"+waPhone(b.phone)+"?text="+encodeURIComponent(msg);}
function filtered(){var q=$("search").value.toLowerCase(), d=$("filterDate").value, s=$("filterStatus").value;
return bookings.filter(b=>{var t=tableOf(b);
return (!d||b.date===d)&&(!s||b.status===s)&&
(b.customer+" "+b.phone+" table "+(t?t.number:"")).toLowerCase().includes(q);})
.sort((x,y)=>(x.date+x.time).localeCompare(y.date+y.time));}
function render(){var today=todayStr(), list=filtered();
$("tableGrid").innerHTML=tables.slice().sort((a,b)=>a.number-b.number).map(t=>`<div class="card ${esc(t.status)}">
<div class="row"><h3>Table ${esc(t.number)}</h3><span class="badge ${esc(t.status)}">${esc(t.status)}</span></div>
<p class="muted">${esc(t.seats)} seats</p>
${t.status!=="occupied"?`<button class="small" onclick="setTableStatus(${t.id},'occupied')">Mark Occupied</button>`:""}
${t.status!=="free"?`<button class="small ghost" onclick="setTableStatus(${t.id},'free')">Mark Free</button>`:""}
${t.status==="free"?`<button class="small ghost" onclick="setTableStatus(${t.id},'booked')">Mark Booked</button>`:""}
<button class="small danger" onclick="deleteTable(${t.id})">Delete</button></div>`).join("");
$("bBody").innerHTML=list.length?list.map(b=>{var t=tableOf(b);return `<tr>
<td><b>${esc(b.customer)}</b><br><span class="muted">${esc(b.phone||"No phone")}</span></td>
<td>Table ${t?esc(t.number):"—"}${t?`<br><span class="muted">${esc(t.seats)} seats</span>`:""}</td>
<td>${esc(b.date)}<br>${esc(b.time)}</td><td>${esc(b.guests)}</td>
<td><span class="badge ${esc(b.status)}">${esc(b.status)}</span></td>
<td>${b.status==="booked"?`<a class="btn small" target="_blank" rel="noopener" href="${confirmLink(b)}">WhatsApp Confirm</a>
<button class="small ghost" onclick="setBookingStatus(${b.id},'completed')">Complete</button>
<button class="small ghost" onclick="setBookingStatus(${b.id},'cancelled')">Cancel</button>`:""}
<button class="small ghost" onclick="editBooking(${b.id})">Edit</button>
<button class="small danger" onclick="deleteBooking(${b.id})">Delete</button></td></tr>`;}).join("")
:`<tr><td colspan="6" class="empty">No bookings found. Try clearing the filters.</td></tr>`;
$("listInfo").textContent="Showing "+list.length+" of "+bookings.length+" bookings.";
$("stTables").textContent=tables.length;
$("stFree").textContent=tables.filter(t=>t.status==="free").length;
$("stBooked").textContent=tables.filter(t=>t.status==="booked").length;
$("stOccupied").textContent=tables.filter(t=>t.status==="occupied").length;
var todays=bookings.filter(b=>b.date===today&&b.status==="booked");
$("stToday").textContent=todays.length;
$("stGuests").textContent=todays.reduce((s,b)=>s+(+b.guests||0),0);
var current=$("fTable").value;
$("fTable").innerHTML=tables.slice().sort((a,b)=>a.number-b.number)
.map(t=>`<option value="${t.id}">Table ${esc(t.number)} — ${esc(t.seats)} seats (${esc(t.status)})</option>`).join("");
if(current&&tables.some(t=>String(t.id)===String(current)))$("fTable").value=current;}
function syncTable(tableId){var t=tables.find(x=>String(x.id)===String(tableId));if(!t)return;
var active=bookings.some(b=>String(b.tableId)===String(tableId)&&b.status==="booked"&&b.date===todayStr());
if(active&&t.status==="free")t.status="booked";
if(!active&&t.status==="booked")t.status="free";}
function setTableStatus(id,status){var t=tables.find(x=>x.id===id);if(!t)return;
t.status=status;save();render();}
function deleteTable(id){var t=tables.find(x=>x.id===id);if(!t)return;
if(bookings.some(b=>String(b.tableId)===String(id)&&b.status==="booked")){
$("tableMsg").textContent="Table "+t.number+" has active bookings — complete or cancel them first.";return;}
if(!confirm("Delete Table "+t.number+"?"))return;
tables=tables.filter(x=>x.id!==id);save();render();}
function setBookingStatus(id,status){var b=bookings.find(x=>x.id===id);if(!b)return;
b.status=status;syncTable(b.tableId);save();render();}
function editBooking(id){var b=bookings.find(x=>x.id===id);if(!b)return;editingId=id;
$("fCustomer").value=b.customer;$("fPhone").value=b.phone||"";$("fTable").value=b.tableId;
$("fDate").value=b.date;$("fTime").value=b.time;$("fGuests").value=b.guests;$("fStatus").value=b.status;
$("formTitle").textContent="Edit Booking";$("saveBtn").textContent="Save Changes";
$("cancelEdit").hidden=false;$("formMsg").textContent="Editing booking for "+b.customer+".";}
function stopEdit(){editingId=null;$("bForm").reset();$("fDate").value=todayStr();
$("fTime").value="19:00";$("fGuests").value=2;
$("formTitle").textContent="New Booking";$("saveBtn").textContent="Add Booking";$("cancelEdit").hidden=true;}
function deleteBooking(id){var b=bookings.find(x=>x.id===id);if(!b)return;
if(!confirm("Delete booking for "+b.customer+"?"))return;
bookings=bookings.filter(x=>x.id!==id);syncTable(b.tableId);
if(editingId===id)stopEdit();save();render();}
$("bForm").onsubmit=function(e){e.preventDefault();
var data={customer:$("fCustomer").value.trim(),phone:$("fPhone").value.trim(),
tableId:+$("fTable").value,date:$("fDate").value,time:$("fTime").value,
guests:+$("fGuests").value||1,status:$("fStatus").value};
var t=tables.find(x=>String(x.id)===String(data.tableId));
if(!data.customer||!t||!data.date||!data.time){
$("formMsg").textContent="Please fill customer, table, date and time.";return;}
if(data.guests>t.seats){$("formMsg").textContent="Table "+t.number+" has only "+t.seats+
" seats — choose a bigger table for "+data.guests+" guests.";return;}
var clash=data.status==="booked"&&bookings.some(b=>b.id!==editingId&&
String(b.tableId)===String(data.tableId)&&b.date===data.date&&b.time===data.time&&b.status==="booked");
if(clash){$("formMsg").textContent="Table "+t.number+" is already booked on "+data.date+
" at "+data.time+". Choose another time or table.";return;}
if(editingId){var b=bookings.find(x=>x.id===editingId), oldTable=b.tableId;
Object.assign(b,data);syncTable(oldTable);syncTable(data.tableId);
$("formMsg").textContent="Booking updated for "+data.customer+".";}
else{bookings.push(Object.assign({id:Date.now()},data));syncTable(data.tableId);
$("formMsg").textContent="Booking added: Table "+t.number+" for "+data.customer+
" on "+data.date+" at "+data.time+".";}
save();stopEdit();render();};
$("tForm").onsubmit=function(e){e.preventDefault();
var number=+$("tNumber").value||0, seats=+$("tSeats").value||0;
if(!number||!seats){$("tableMsg").textContent="Please enter table number and seats.";return;}
if(tables.some(t=>t.number===number)){
$("tableMsg").textContent="Table "+number+" already exists.";return;}
tables.push({id:Date.now(),number:number,seats:seats,status:"free"});
save();e.target.reset();$("tSeats").value=4;render();
$("tableMsg").textContent="Table "+number+" added.";};
$("cancelEdit").onclick=function(){stopEdit();$("formMsg").textContent="";};
["search","filterDate","filterStatus"].forEach(id=>{$(id).oninput=render;$(id).onchange=render;});
$("clearFilters").onclick=function(){$("search").value="";$("filterDate").value="";
$("filterStatus").value="";render();};
$("resetBtn").onclick=function(){if(!confirm("Reset all data back to the sample tables and bookings?"))return;
["tables","bookings"].forEach(k=>localStorage.removeItem("tablebook_"+k));location.reload();};
$("fDate").value=todayStr();$("fTime").value="19:00";
render();
