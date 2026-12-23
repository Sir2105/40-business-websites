const WHATSAPP_NUMBER="923012481127"; // <-- apna asal number yahan lagao
const $=id=>document.getElementById(id), money=n=>"Rs. "+Math.round(n).toLocaleString();
function load(k,seed){let v=localStorage.getItem("dukaan_"+k);return v?JSON.parse(v):JSON.parse(JSON.stringify(seed));}
let products=load("products",SEED_PRODUCTS), customers=load("customers",SEED_CUSTOMERS), sales=load("sales",[]);
function save(){localStorage.setItem("dukaan_products",JSON.stringify(products));
localStorage.setItem("dukaan_customers",JSON.stringify(customers));
localStorage.setItem("dukaan_sales",JSON.stringify(sales));}
function render(){let q=$("search").value.toLowerCase();
$("pBody").innerHTML=products.filter(p=>p.name.toLowerCase().includes(q)).map(p=>`<tr><td>${p.name}</td>
<td>${money(p.price)}</td><td>${p.stock}${p.stock<=5?' <span class="badge">Kam stock</span>':''}</td>
<td><button onclick="sell(${p.id})">Sale +1</button></td></tr>`).join("");
$("cBody").innerHTML=customers.map(c=>`<tr><td>${c.name}</td><td>${c.phone}</td><td><b>${money(c.udhaar)}</b></td>
<td><button class="ghost" onclick="pay(${c.id})">Rs. 500 Wapas</button>
<button class="ghost" onclick="remind(${c.id})">WhatsApp Reminder</button></td></tr>`).join("");
let today=new Date().toDateString(), ts=sales.filter(s=>s.day===today);
$("stSale").textContent=money(ts.reduce((t,s)=>t+s.amount,0));
$("stProfit").textContent=money(sales.reduce((t,s)=>t+s.profit,0));
$("stUdhaar").textContent=money(customers.reduce((t,c)=>t+c.udhaar,0));
$("stStock").textContent=money(products.reduce((t,p)=>t+p.cost*p.stock,0));}
function sell(id){let p=products.find(x=>x.id===id);if(p.stock<=0)return alert("Stock khatam hai.");
p.stock--;sales.push({day:new Date().toDateString(),amount:p.price,profit:p.price-p.cost});save();render();}
function pay(id){let c=customers.find(x=>x.id===id);c.udhaar=Math.max(0,c.udhaar-500);save();render();}
function remind(id){let c=customers.find(x=>x.id===id);
let msg=`Assalamualaikum ${c.name} bhai, aap ka udhaar ${money(c.udhaar)} baqi hai. Meharbani karke ada kar dein. Shukriya!`;
window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg),"_blank");}
$("search").oninput=render;
$("pForm").onsubmit=e=>{e.preventDefault();products.push({id:Date.now(),name:$("pName").value,
price:+$("pPrice").value,cost:+$("pCost").value,stock:+$("pStock").value});save();render();e.target.reset();};
$("cForm").onsubmit=e=>{e.preventDefault();customers.push({id:Date.now(),name:$("cName").value,
phone:$("cPhone").value,udhaar:+$("cUdhaar").value});save();render();e.target.reset();};
$("resetBtn").onclick=()=>{["products","customers","sales"].forEach(k=>localStorage.removeItem("dukaan_"+k));location.reload();};
render();
