const WHATSAPP_NUMBER="923012481127"; // asal WhatsApp number
const $=id=>document.getElementById(id), money=n=>"Rs. "+Number(n).toLocaleString();
const initials=n=>n.split(" ").slice(0,2).map(w=>w[0]).join("").toUpperCase();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function waLink(msg){return "https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg);}
function load(key){try{return JSON.parse(localStorage.getItem(key)||"[]");}catch(e){return[];}}
function store(key,v){localStorage.setItem(key,JSON.stringify(v));}

let adminProducts=load("34-PrintWala-admin");
let cart={};try{cart=JSON.parse(localStorage.getItem("34-PrintWala-cart")||"{}");}catch(e){cart={};}
function allProducts(){return PRODUCTS.concat(adminProducts);}
function cartTotals(cartObj,products){let sub=Object.entries(cartObj).reduce((t,[id,q])=>{
let p=(products||allProducts()).find(x=>x.id==id);return t+(p?p.price*q:0);},0);
let del=sub===0?0:(sub>=5000?0:250);
return{sub,del,total:sub+del,count:Object.values(cartObj).reduce((a,b)=>a+b,0)};}
function render(){let q=$("search").value.toLowerCase(),c=$("category").value,s=$("sort").value;
let items=allProducts().filter(x=>(c==="all"||x.cat===c)&&x.name.toLowerCase().includes(q));
if(s==="low")items.sort((a,b)=>a.price-b.price);if(s==="high")items.sort((a,b)=>b.price-a.price);
$("grid").innerHTML=items.map(x=>`<article class="card"><div class="art">${initials(x.name)}</div><span class="badge">${esc(x.cat)}</span>
<h3>${esc(x.name)}</h3><p class="muted">${esc(x.desc||"")}</p>
<div class="row"><span class="price">${money(x.price)}</span>${x.old?`<s class="muted">${money(x.old)}</s>`:""}</div>
<button onclick="add(${x.id})">Add to Cart</button></article>`).join("");
$("empty").hidden=items.length>0;updateCart();}
function add(id){cart[id]=(cart[id]||0)+1;saveCart();}
function change(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];saveCart();}
function saveCart(){localStorage.setItem("34-PrintWala-cart",JSON.stringify(cart));updateCart();}
function updateCart(){let t=cartTotals(cart);$("cartCount").textContent=t.count;
$("cartItems").innerHTML=Object.entries(cart).map(([id,q])=>{let x=allProducts().find(m=>m.id==id);if(!x)return"";
return `<div class="row"><span>${esc(x.name)} x ${q}</span><span><button class="ghost" onclick="change(${id},-1)">-</button>
<button class="ghost" onclick="change(${id},1)">+</button> <b>${money(x.price*q)}</b></span></div>`;}).join("")||"<p class='muted'>Cart is empty.</p>";
$("subtotal").textContent=money(t.sub);$("delivery").textContent=t.del===0?"Free":money(t.del);$("total").textContent=money(t.total);}
function init(){$("search").oninput=render;$("category").onchange=render;$("sort").onchange=render;
$("cartBtn").onclick=()=>$("drawer").classList.add("open");$("closeBtn").onclick=()=>$("drawer").classList.remove("open");
$("adminForm").onsubmit=e=>{e.preventDefault();
let p={id:Date.now(),name:$("aName").value.trim(),cat:$("aCat").value.trim(),price:Number($("aPrice").value),desc:"Admin added product."};
adminProducts.push(p);store("34-PrintWala-admin",adminProducts);e.target.reset();render();};
$("checkout").onsubmit=e=>{e.preventDefault();let t=cartTotals(cart);
if(t.count===0)return alert("Pehle cart mein product dalo.");
let lines=Object.entries(cart).map(([id,q])=>{let x=allProducts().find(m=>m.id==id);return `- ${x.name} x${q} = ${money(x.price*q)}`;});
let msg=`Assalamualaikum! PrintWala order:\n${lines.join("\n")}\nDelivery: ${t.del===0?"Free":money(t.del)}\nTotal (COD): ${money(t.total)}\nName: ${$("cName").value}\nPhone: ${$("cPhone").value}\nAddress: ${$("cAddr").value}`;
window.open(waLink(msg),"_blank");};
render();}
if(typeof document!=="undefined"&&document.getElementById("grid"))init();
