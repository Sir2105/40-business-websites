const WHATSAPP_NUMBER="923012481127"; // Owner number — used when a patient phone is not given
const $=id=>document.getElementById(id), money=n=>"Rs. "+Math.round(+n||0).toLocaleString();
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function todayStr(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function load(k,seed){try{var v=localStorage.getItem("patientrecord_"+k);return v?JSON.parse(v):JSON.parse(JSON.stringify(seed));}catch(e){return JSON.parse(JSON.stringify(seed));}}
let patients=load("patients",SEED_PATIENTS), visits=load("visits",SEED_VISITS), editingId=null;
function save(){localStorage.setItem("patientrecord_patients",JSON.stringify(patients));
localStorage.setItem("patientrecord_visits",JSON.stringify(visits));}
function waPhone(phone){var d=String(phone||"").replace(/\D/g,"");
if(!d)return WHATSAPP_NUMBER; if(d.charAt(0)==="0")d="92"+d.slice(1); return d;}
function feeLink(p){var msg="Assalamualaikum "+p.name+", reminder from the clinic: your pending fee is "+
money(p.feePending)+". Meharbani karke jald ada kar dein. Shukriya!";
return "https://wa.me/"+waPhone(p.phone)+"?text="+encodeURIComponent(msg);}
function filtered(){var q=$("search").value.toLowerCase(), f=$("filterFee").value, g=$("filterGender").value;
return patients.filter(p=>(!g||p.gender===g)&&
(!f||(f==="pending"?(+p.feePending||0)>0:(+p.feePending||0)<=0))&&
(p.name+" "+p.phone+" "+p.disease).toLowerCase().includes(q))
.sort((x,y)=>String(y.lastVisit).localeCompare(String(x.lastVisit)));}
function render(){var list=filtered(), today=todayStr();
$("pBody").innerHTML=list.length?list.map(p=>`<tr><td><b>${esc(p.name)}</b><br><span class="muted">${esc(p.phone||"No phone")}</span></td>
<td>${esc(p.age)} / ${esc(p.gender)}</td><td>${esc(p.disease||"—")}</td><td>${esc(p.lastVisit)}</td>
<td>${esc(p.visits||0)}</td><td>${money(p.feePaid)}</td>
<td><b>${money(p.feePending)}</b> ${(+p.feePending||0)>0?'<span class="badge pending">Pending</span>':'<span class="badge clear">Clear</span>'}</td>
<td>${(+p.feePending||0)>0?`<a class="btn small" target="_blank" rel="noopener" href="${feeLink(p)}">WhatsApp Fee Reminder</a>
<button class="small ghost" onclick="clearFee(${p.id})">Mark Fee Paid</button>`:""}
<button class="small ghost" onclick="editPatient(${p.id})">Edit</button>
<button class="small danger" onclick="deletePatient(${p.id})">Delete</button></td></tr>`).join("")
:`<tr><td colspan="8" class="empty">No patients found. Try clearing the filters.</td></tr>`;
$("listInfo").textContent="Showing "+list.length+" of "+patients.length+" patients.";
$("stPatients").textContent=patients.length;
$("stVisits").textContent=visits.filter(v=>v.date===today).length;
$("stPending").textContent=money(patients.reduce((t,p)=>t+(+p.feePending||0),0));
$("stCollected").textContent=money(patients.reduce((t,p)=>t+(+p.feePaid||0),0));
var current=$("vPatient").value;
$("vPatient").innerHTML=patients.map(p=>`<option value="${p.id}">${esc(p.name)} (${esc(p.age)}/${esc(p.gender)})</option>`).join("");
if(current&&patients.some(p=>String(p.id)===String(current)))$("vPatient").value=current;
var recent=visits.slice().sort((x,y)=>String(y.date).localeCompare(String(x.date))).slice(0,10);
$("vBody").innerHTML=recent.length?recent.map(v=>`<tr><td>${esc(v.date)}</td><td><b>${esc(v.patientName)}</b></td>
<td>${esc(v.notes||"—")}</td><td>${money(v.fee)}</td><td>${money(v.paid)}</td></tr>`).join("")
:`<tr><td colspan="5" class="empty">No visits yet. Add the first visit above.</td></tr>`;}
function clearFee(id){var p=patients.find(x=>x.id===id);if(!p)return;
p.feePaid=(+p.feePaid||0)+(+p.feePending||0);p.feePending=0;save();render();}
function editPatient(id){var p=patients.find(x=>x.id===id);if(!p)return;editingId=id;
$("fName").value=p.name;$("fAge").value=p.age;$("fGender").value=p.gender;
$("fPhone").value=p.phone||"";$("fDisease").value=p.disease||"";
$("fLastVisit").value=p.lastVisit;$("fFeePaid").value=p.feePaid;$("fFeePending").value=p.feePending;
$("formTitle").textContent="Edit Patient";$("saveBtn").textContent="Save Changes";
$("cancelEdit").hidden=false;$("formMsg").textContent="Editing record for "+p.name+".";}
function stopEdit(){editingId=null;$("pForm").reset();$("fLastVisit").value=todayStr();
$("fFeePaid").value=0;$("fFeePending").value=0;
$("formTitle").textContent="New Patient";$("saveBtn").textContent="Add Patient";$("cancelEdit").hidden=true;}
function deletePatient(id){var p=patients.find(x=>x.id===id);if(!p)return;
if(!confirm("Delete patient record for "+p.name+"?"))return;
patients=patients.filter(x=>x.id!==id);if(editingId===id)stopEdit();save();render();}
$("pForm").onsubmit=function(e){e.preventDefault();
var data={name:$("fName").value.trim(),age:+$("fAge").value||0,gender:$("fGender").value,
phone:$("fPhone").value.trim(),disease:$("fDisease").value.trim(),lastVisit:$("fLastVisit").value,
feePaid:+$("fFeePaid").value||0,feePending:+$("fFeePending").value||0};
if(!data.name||!data.lastVisit){$("formMsg").textContent="Please fill patient name and last visit date.";return;}
if(editingId){var p=patients.find(x=>x.id===editingId);Object.assign(p,data);
$("formMsg").textContent="Record updated for "+data.name+".";}
else{patients.push(Object.assign({id:Date.now(),visits:1},data));
visits.push({id:Date.now()+1,patientId:patients[patients.length-1].id,patientName:data.name,
date:data.lastVisit,notes:data.disease,fee:data.feePaid+data.feePending,paid:data.feePaid});
$("formMsg").textContent="Patient added: "+data.name+".";}
save();stopEdit();render();};
$("vForm").onsubmit=function(e){e.preventDefault();
var p=patients.find(x=>String(x.id)===String($("vPatient").value));
if(!p){$("visitMsg").textContent="Please add a patient first.";return;}
var fee=+$("vFee").value||0, paid=Math.min(+$("vPaid").value||0,fee), date=$("vDate").value||todayStr();
visits.push({id:Date.now(),patientId:p.id,patientName:p.name,date:date,
notes:$("vNotes").value.trim(),fee:fee,paid:paid});
p.visits=(+p.visits||0)+1;if(date>=String(p.lastVisit))p.lastVisit=date;
p.feePaid=(+p.feePaid||0)+paid;p.feePending=(+p.feePending||0)+(fee-paid);
save();render();
$("visitMsg").textContent="Visit added for "+p.name+" on "+date+"."+
(fee-paid>0?" "+money(fee-paid)+" added to pending fee.":" Fee fully paid.");};
$("cancelEdit").onclick=function(){stopEdit();$("formMsg").textContent="";};
["search","filterFee","filterGender"].forEach(id=>{$(id).oninput=render;$(id).onchange=render;});
$("clearFilters").onclick=function(){$("search").value="";$("filterFee").value="";
$("filterGender").value="";render();};
$("resetBtn").onclick=function(){if(!confirm("Reset all data back to the sample patients and visits?"))return;
["patients","visits"].forEach(k=>localStorage.removeItem("patientrecord_"+k));location.reload();};
$("fLastVisit").value=todayStr();$("vDate").value=todayStr();
render();
