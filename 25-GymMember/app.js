const OWNER_WHATSAPP="923012481127"; const OWNER_EMAIL="aibcsuleman2105@gmail.com";
const $=id=>document.getElementById(id);
const money=n=>"Rs. "+Math.round(n).toLocaleString();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const PLAN_MONTHS={monthly:1,quarterly:3,yearly:12};
const PLAN_LABEL={monthly:"Monthly",quarterly:"Quarterly",yearly:"Yearly"};
const KEY="gymmember_members_v1";
function load(){try{const v=localStorage.getItem(KEY);return v?JSON.parse(v):JSON.parse(JSON.stringify(SEED_MEMBERS));}catch(e){return JSON.parse(JSON.stringify(SEED_MEMBERS));}}
let members=load(), editingId=null;
function save(){localStorage.setItem(KEY,JSON.stringify(members));}
function expiryOf(m){const d=new Date(m.joinDate+"T00:00:00");d.setMonth(d.getMonth()+PLAN_MONTHS[m.plan]);return d;}
function daysLeft(m){const t=new Date();t.setHours(0,0,0,0);return Math.round((expiryOf(m)-t)/86400000);}
function statusOf(m){const d=daysLeft(m);return d<0?"expired":(d<=7?"expiring":"active");}
function fmtDate(d){return d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});}
function waNumber(phone){let p=String(phone).replace(/\D/g,"");if(p.startsWith("0"))p="92"+p.slice(1);return p;}
function render(){
  const q=$("search").value.trim().toLowerCase(), pf=$("planFilter").value, sf=$("statusFilter").value;
  const rows=members.filter(m=>{
    if(q&&!(m.name.toLowerCase().includes(q)||m.phone.toLowerCase().includes(q)))return false;
    if(pf&&m.plan!==pf)return false;
    if(sf==="pending"&&m.feeStatus!=="pending")return false;
    if(sf&&sf!=="pending"&&statusOf(m)!==sf)return false;
    return true;
  }).sort((a,b)=>expiryOf(a)-expiryOf(b));
  $("mBody").innerHTML=rows.map(m=>{
    const d=daysLeft(m), st=statusOf(m);
    const badge=st==="expired"?'<span class="badge bad">Expired '+Math.abs(d)+'d ago</span>'
      :st==="expiring"?'<span class="badge warn">Expires in '+d+'d</span>'
      :'<span class="badge">Active · '+d+'d left</span>';
    const feeBadge=m.feeStatus==="paid"?'<span class="badge">Paid</span>':'<span class="badge bad">Pending</span>';
    return `<tr><td><b>${esc(m.name)}</b><br><span class="muted">${esc(m.phone)}</span></td>
    <td>${PLAN_LABEL[m.plan]}</td><td>${fmtDate(new Date(m.joinDate+"T00:00:00"))}</td>
    <td>${fmtDate(expiryOf(m))}<br>${badge}</td><td>${money(m.fee)}<br>${feeBadge}</td>
    <td><button class="small ghost" onclick="toggleFee(${m.id})">${m.feeStatus==="paid"?"Mark Pending":"Mark Paid"}</button>
    <button class="small ghost" onclick="renew(${m.id})">Renew</button>
    <a class="btn small" target="_blank" rel="noopener" href="${reminderLink(m)}">WhatsApp Reminder</a>
    <button class="small ghost" onclick="editMember(${m.id})">Edit</button>
    <button class="small danger" onclick="deleteMember(${m.id})">Delete</button></td></tr>`;
  }).join("");
  $("emptyMsg").hidden=rows.length>0;
  $("stTotal").textContent=members.length;
  $("stExpiring").textContent=members.filter(m=>statusOf(m)==="expiring").length;
  $("stPending").textContent=money(members.filter(m=>m.feeStatus==="pending").reduce((t,m)=>t+ +m.fee,0));
  $("stRevenue").textContent=money(members.filter(m=>m.feeStatus==="paid").reduce((t,m)=>t+ +m.fee,0));
}
function reminderLink(m){
  const msg=`Assalamualaikum ${m.name}, your ${PLAN_LABEL[m.plan]} gym membership expires on ${fmtDate(expiryOf(m))}. `+
    (m.feeStatus==="pending"?`Your fee of ${money(m.fee)} is also pending. `:"")+
    `Please renew to continue your training. Thank you! — GymMember`;
  return "https://wa.me/"+waNumber(m.phone)+"?text="+encodeURIComponent(msg);
}
function toggleFee(id){const m=members.find(x=>x.id===id);m.feeStatus=m.feeStatus==="paid"?"pending":"paid";save();render();}
function renew(id){const m=members.find(x=>x.id===id);
  // New period starts today if already expired, otherwise extends from current expiry.
  // joinDate is set to that start, so expiry = start + plan length.
  const start=daysLeft(m)<0?new Date():expiryOf(m);
  m.joinDate=start.toISOString().slice(0,10);
  m.feeStatus="pending";save();render();}
function editMember(id){const m=members.find(x=>x.id===id);editingId=id;
  $("fName").value=m.name;$("fPhone").value=m.phone;$("fPlan").value=m.plan;
  $("fJoin").value=m.joinDate;$("fFee").value=m.fee;$("fFeeStatus").value=m.feeStatus;
  $("formTitle").textContent="Edit Member";$("saveBtn").textContent="Save Changes";$("cancelEdit").hidden=false;
  document.getElementById("add").scrollIntoView({behavior:"smooth"});}
function deleteMember(id){const m=members.find(x=>x.id===id);
  if(!confirm("Delete member "+m.name+"?"))return;
  members=members.filter(x=>x.id!==id);save();render();}
function resetForm(){editingId=null;$("mForm").reset();$("fJoin").value=new Date().toISOString().slice(0,10);
  $("formTitle").textContent="Add Member";$("saveBtn").textContent="Add Member";$("cancelEdit").hidden=true;}
$("mForm").onsubmit=e=>{e.preventDefault();
  const data={name:$("fName").value.trim(),phone:$("fPhone").value.trim(),plan:$("fPlan").value,
    joinDate:$("fJoin").value,fee:+$("fFee").value,feeStatus:$("fFeeStatus").value};
  if(editingId){Object.assign(members.find(x=>x.id===editingId),data);}
  else{members.push({id:Date.now(),...data});}
  save();render();resetForm();};
$("cancelEdit").onclick=resetForm;
$("search").oninput=render;$("planFilter").onchange=render;$("statusFilter").onchange=render;
$("resetBtn").onclick=()=>{if(confirm("Reset to sample data? Your changes will be removed.")){localStorage.removeItem(KEY);location.reload();}};
resetForm();render();
