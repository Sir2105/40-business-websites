const OWNER_WHATSAPP="923012481127"; const OWNER_EMAIL="aibcsuleman2105@gmail.com";
const $=id=>document.getElementById(id);
const money=n=>"Rs. "+Math.round(n).toLocaleString();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const STEPS=["booked","in-transit","out-for-delivery","delivered"];
const STEP_LABEL={"booked":"Booked","in-transit":"In Transit","out-for-delivery":"Out for Delivery","delivered":"Delivered"};
const STEP_DESC={"booked":"Parcel received at booking office","in-transit":"Parcel is on its way to the destination city",
  "out-for-delivery":"Rider is out — delivery today","delivered":"Parcel delivered successfully"};
const KEY="couriertrack_parcels_v1";
function seedWithHistory(){
  return SEED_PARCELS.map(p=>{
    const booked=new Date();booked.setDate(booked.getDate()-(p.bookedDaysAgo||0));
    const upto=STEPS.indexOf(p.status), history=[];
    for(let i=0;i<=upto;i++){const d=new Date(booked);d.setDate(d.getDate()+i);
      history.push({status:STEPS[i],at:d.toISOString()});}
    const copy={...p,history};delete copy.bookedDaysAgo;return copy;
  });
}
function load(){try{const v=localStorage.getItem(KEY);return v?JSON.parse(v):seedWithHistory();}catch(e){return seedWithHistory();}}
let parcels=load(), editingId=null;
function save(){localStorage.setItem(KEY,JSON.stringify(parcels));}
function waNumber(phone){let p=String(phone).replace(/\D/g,"");if(p.startsWith("0"))p="92"+p.slice(1);return p;}
function fmtDate(iso){return new Date(iso).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});}
function nextTrackingId(){
  const nums=parcels.map(p=>parseInt(String(p.trackingId).replace(/\D/g,""),10)||1000);
  return "CT-"+(Math.max(1000,...nums)+1);
}
function statusBadge(p){
  const cls=p.status==="delivered"?"badge":p.status==="booked"?"badge grey":"badge warn";
  return `<span class="${cls}">${STEP_LABEL[p.status]}</span>`;
}
function render(){
  const q=$("search").value.trim().toLowerCase(), sf=$("statusFilter").value;
  const rows=parcels.filter(p=>{
    if(q&&!(p.trackingId.toLowerCase().includes(q)||p.receiver.toLowerCase().includes(q)||
      p.fromCity.toLowerCase().includes(q)||p.toCity.toLowerCase().includes(q)||p.sender.toLowerCase().includes(q)))return false;
    if(sf&&p.status!==sf)return false;
    return true;
  });
  $("pBody").innerHTML=rows.map(p=>`<tr><td><b>${esc(p.trackingId)}</b><br><span class="muted">${fmtDate(p.history[0].at)}</span></td>
    <td><b>${esc(p.receiver)}</b><br><span class="muted">${esc(p.phone)}</span></td>
    <td>${esc(p.fromCity)} → ${esc(p.toCity)}<br><span class="muted">From: ${esc(p.sender)}</span></td>
    <td>${p.cod>0?money(p.cod):"—"}</td><td>${statusBadge(p)}</td>
    <td>${p.status!=="delivered"?`<button class="small" onclick="advance(${p.id})">Next Status →</button>`:""}
    <a class="btn small ghost" target="_blank" rel="noopener" href="${waLink(p)}">WhatsApp Update</a>
    <button class="small ghost" onclick="showTracking('${esc(p.trackingId)}')">Track</button>
    <button class="small ghost" onclick="editParcel(${p.id})">Edit</button>
    <button class="small danger" onclick="deleteParcel(${p.id})">Delete</button></td></tr>`).join("");
  $("emptyMsg").hidden=rows.length>0;
  $("stTotal").textContent=parcels.length;
  $("stTransit").textContent=parcels.filter(p=>p.status==="in-transit"||p.status==="out-for-delivery").length;
  $("stDelivered").textContent=parcels.filter(p=>p.status==="delivered").length;
  $("stCod").textContent=money(parcels.filter(p=>p.status!=="delivered").reduce((t,p)=>t+ +p.cod,0));
}
function waLink(p){
  const msg=`Assalamualaikum ${p.receiver}, your parcel ${p.trackingId} (${p.fromCity} to ${p.toCity}) status: ${STEP_LABEL[p.status]}.`+
    (p.cod>0&&p.status!=="delivered"?` Please keep ${money(p.cod)} COD ready.`:"")+` Track anytime with ID ${p.trackingId}. — CourierTrack`;
  return "https://wa.me/"+waNumber(p.phone)+"?text="+encodeURIComponent(msg);
}
function advance(id){const p=parcels.find(x=>x.id===id);
  const i=STEPS.indexOf(p.status);if(i>=STEPS.length-1)return;
  p.status=STEPS[i+1];p.history.push({status:p.status,at:new Date().toISOString()});
  save();render();}
function showTracking(tid){
  const p=parcels.find(x=>x.trackingId.toLowerCase()===String(tid).trim().toLowerCase());
  if(!p){$("trackResult").innerHTML='<div class="card"><b>Parcel not found.</b> <span class="muted">Please check the tracking ID and try again.</span></div>';return;}
  const upto=STEPS.indexOf(p.status);
  const items=STEPS.map((s,i)=>{
    const h=p.history.find(x=>x.status===s);
    return `<li class="${i<=upto?"done":""} ${i===upto?"current":""}">${STEP_LABEL[s]}
      <br><span class="muted">${STEP_DESC[s]}${h?" · "+fmtDate(h.at):""}</span></li>`;
  }).join("");
  $("trackResult").innerHTML=`<div class="card"><h3 style="margin-top:0">${esc(p.trackingId)} — ${esc(p.fromCity)} → ${esc(p.toCity)}</h3>
    <p class="muted">Receiver: <b>${esc(p.receiver)}</b> · Sender: ${esc(p.sender)}${p.cod>0?" · COD: <b>"+money(p.cod)+"</b>":""}</p>
    ${statusBadge(p)}<ul class="timeline">${items}</ul></div>`;
  document.getElementById("track").scrollIntoView({behavior:"smooth"});
}
function editParcel(id){const p=parcels.find(x=>x.id===id);editingId=id;
  $("fSender").value=p.sender;$("fReceiver").value=p.receiver;$("fPhone").value=p.phone;
  $("fFrom").value=p.fromCity;$("fTo").value=p.toCity;$("fCod").value=p.cod;$("fStatus").value=p.status;
  $("formTitle").textContent="Edit Parcel "+p.trackingId;$("saveBtn").textContent="Save Changes";$("cancelEdit").hidden=false;
  document.getElementById("add").scrollIntoView({behavior:"smooth"});}
function deleteParcel(id){const p=parcels.find(x=>x.id===id);
  if(!confirm("Delete parcel "+p.trackingId+"?"))return;
  parcels=parcels.filter(x=>x.id!==id);save();render();}
function resetForm(){editingId=null;$("pForm").reset();$("fCod").value=0;
  $("formTitle").textContent="Book a Parcel";$("saveBtn").textContent="Book Parcel";$("cancelEdit").hidden=true;}
$("pForm").onsubmit=e=>{e.preventDefault();
  const data={sender:$("fSender").value.trim(),receiver:$("fReceiver").value.trim(),phone:$("fPhone").value.trim(),
    fromCity:$("fFrom").value.trim(),toCity:$("fTo").value.trim(),cod:+$("fCod").value,status:$("fStatus").value};
  if(editingId){const p=parcels.find(x=>x.id===editingId);
    if(data.status!==p.status)p.history.push({status:data.status,at:new Date().toISOString()});
    Object.assign(p,data);}
  else{const tid=nextTrackingId();
    parcels.unshift({id:Date.now(),trackingId:tid,...data,
      history:STEPS.slice(0,STEPS.indexOf(data.status)+1).map(s=>({status:s,at:new Date().toISOString()}))});
    showTracking(tid);}
  save();render();resetForm();};
$("trackForm").onsubmit=e=>{e.preventDefault();showTracking($("trackInput").value);};
$("cancelEdit").onclick=resetForm;
$("search").oninput=render;$("statusFilter").onchange=render;
$("resetBtn").onclick=()=>{if(confirm("Reset to sample data? Your changes will be removed.")){localStorage.removeItem(KEY);location.reload();}};
render();
