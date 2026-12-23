const OWNER_WHATSAPP="923012481127"; const OWNER_EMAIL="aibcsuleman2105@gmail.com";
const $=id=>document.getElementById(id);
const money=n=>"Rs. "+Math.round(n).toLocaleString();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const KEY="feesrecord_students_v1";
function load(){try{const v=localStorage.getItem(KEY);return v?JSON.parse(v):JSON.parse(JSON.stringify(SEED_STUDENTS));}catch(e){return JSON.parse(JSON.stringify(SEED_STUDENTS));}}
let students=load(), editingId=null;
function save(){localStorage.setItem(KEY,JSON.stringify(students));}
const paidAmount=s=>s.paidMonths*s.monthlyFee;
const pendingMonths=s=>Math.max(0,s.totalMonths-s.paidMonths);
const pendingAmount=s=>pendingMonths(s)*s.monthlyFee;
function waNumber(phone){let p=String(phone).replace(/\D/g,"");if(p.startsWith("0"))p="92"+p.slice(1);return p;}
function renderClassFilter(){
  const current=$("classFilter").value;
  const classes=[...new Set(students.map(s=>s.className))].sort();
  $("classFilter").innerHTML='<option value="">All Classes</option>'+classes.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join("");
  $("classFilter").value=classes.includes(current)?current:"";
}
function render(){
  renderClassFilter();
  const q=$("search").value.trim().toLowerCase(), cf=$("classFilter").value, sf=$("statusFilter").value;
  const rows=students.filter(s=>{
    if(q&&!(s.name.toLowerCase().includes(q)||String(s.roll).toLowerCase().includes(q)))return false;
    if(cf&&s.className!==cf)return false;
    if(sf==="paidup"&&pendingAmount(s)>0)return false;
    if(sf==="defaulter"&&pendingAmount(s)===0)return false;
    return true;
  }).sort((a,b)=>pendingAmount(b)-pendingAmount(a)||a.name.localeCompare(b.name));
  $("sBody").innerHTML=rows.map(s=>{
    const pend=pendingAmount(s);
    const badge=pend>0?`<span class="badge bad">${pendingMonths(s)} month(s) pending</span>`:'<span class="badge">Paid Up</span>';
    return `<tr><td><b>${esc(s.name)}</b><br><span class="muted">Parent: ${esc(s.parentPhone)}</span></td>
    <td>${esc(s.className)}<br><span class="muted">Roll ${esc(s.roll)}</span></td>
    <td>${money(s.monthlyFee)}</td>
    <td>${s.paidMonths}/${s.totalMonths} months<br><b>${money(paidAmount(s))}</b></td>
    <td><b>${money(pend)}</b><br>${badge}</td>
    <td>${pend>0?`<button class="small" onclick="markPaid(${s.id})">Mark 1 Month Paid</button>
    <a class="btn small ghost" target="_blank" rel="noopener" href="${reminderLink(s)}">WhatsApp Parent</a>`:""}
    <button class="small ghost" onclick="editStudent(${s.id})">Edit</button>
    <button class="small danger" onclick="deleteStudent(${s.id})">Delete</button></td></tr>`;
  }).join("");
  $("emptyMsg").hidden=rows.length>0;
  $("stTotal").textContent=students.length;
  $("stCollected").textContent=money(students.reduce((t,s)=>t+paidAmount(s),0));
  $("stPending").textContent=money(students.reduce((t,s)=>t+pendingAmount(s),0));
  $("stDefaulters").textContent=students.filter(s=>pendingAmount(s)>0).length;
}
function reminderLink(s){
  const msg=`Assalamualaikum, this is a fees reminder for ${s.name} (${s.className}, Roll ${s.roll}). `+
    `${pendingMonths(s)} month(s) fee of ${money(pendingAmount(s))} is pending. Please deposit it at your earliest convenience. Thank you! — FeesRecord`;
  return "https://wa.me/"+waNumber(s.parentPhone)+"?text="+encodeURIComponent(msg);
}
function markPaid(id){const s=students.find(x=>x.id===id);
  if(s.paidMonths<s.totalMonths)s.paidMonths++;save();render();}
function editStudent(id){const s=students.find(x=>x.id===id);editingId=id;
  $("fName").value=s.name;$("fClass").value=s.className;$("fRoll").value=s.roll;
  $("fPhone").value=s.parentPhone;$("fFee").value=s.monthlyFee;
  $("fTotalMonths").value=s.totalMonths;$("fPaidMonths").value=s.paidMonths;
  $("formTitle").textContent="Edit Student";$("saveBtn").textContent="Save Changes";$("cancelEdit").hidden=false;
  document.getElementById("add").scrollIntoView({behavior:"smooth"});}
function deleteStudent(id){const s=students.find(x=>x.id===id);
  if(!confirm("Delete student "+s.name+"?"))return;
  students=students.filter(x=>x.id!==id);save();render();}
function resetForm(){editingId=null;$("sForm").reset();$("fTotalMonths").value=6;$("fPaidMonths").value=0;
  $("formTitle").textContent="Add Student";$("saveBtn").textContent="Add Student";$("cancelEdit").hidden=true;}
$("sForm").onsubmit=e=>{e.preventDefault();
  const total=+$("fTotalMonths").value;
  const data={name:$("fName").value.trim(),className:$("fClass").value.trim(),roll:$("fRoll").value.trim(),
    parentPhone:$("fPhone").value.trim(),monthlyFee:+$("fFee").value,totalMonths:total,
    paidMonths:Math.min(total,Math.max(0,+$("fPaidMonths").value))};
  if(editingId){Object.assign(students.find(x=>x.id===editingId),data);}
  else{students.push({id:Date.now(),...data});}
  save();render();resetForm();};
$("cancelEdit").onclick=resetForm;
$("search").oninput=render;$("classFilter").onchange=render;$("statusFilter").onchange=render;
$("resetBtn").onclick=()=>{if(confirm("Reset to sample data? Your changes will be removed.")){localStorage.removeItem(KEY);location.reload();}};
render();
