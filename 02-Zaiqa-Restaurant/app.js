const WHATSAPP_NUMBER="923012481127"; // <-- apna asal number yahan lagao
let cart=JSON.parse(localStorage.getItem("zaiqa_cart")||"{}");
const $=id=>document.getElementById(id), money=n=>"Rs. "+n.toLocaleString();
function render(){let q=$("search").value.toLowerCase(),c=$("category").value,s=$("sort").value;
let items=MENU.filter(x=>(c==="all"||x.cat===c)&&x.name.toLowerCase().includes(q));
if(s==="low")items.sort((a,b)=>a.price-b.price); if(s==="high")items.sort((a,b)=>b.price-a.price);
$("grid").innerHTML=items.map(x=>`<article class="card"><div class="art">${x.emoji}</div><span class="badge">${x.cat}</span>
<h3>${x.name}</h3><p class="muted">${x.desc}</p><div class="row"><span class="price">${money(x.price)}</span><s class="muted">${money(x.old)}</s></div>
<button onclick="add(${x.id})">Add to Cart</button></article>`).join("");
$("empty").hidden=items.length>0; updateCart();}
function add(id){cart[id]=(cart[id]||0)+1;save();}
function change(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];save();}
function save(){localStorage.setItem("zaiqa_cart",JSON.stringify(cart));updateCart();}
function totals(){let sub=Object.entries(cart).reduce((t,[id,q])=>t+MENU.find(x=>x.id==id).price*q,0);
let del=sub===0?0:(sub>=2000?0:150);return{sub,del,total:sub+del,count:Object.values(cart).reduce((a,b)=>a+b,0)};}
function updateCart(){let t=totals();$("cartCount").textContent=t.count;
$("cartItems").innerHTML=Object.entries(cart).map(([id,q])=>{let x=MENU.find(m=>m.id==id);
return `<div class="row"><span>${x.name} × ${q}</span><span><button class="ghost" onclick="change(${id},-1)">−</button>
<button class="ghost" onclick="change(${id},1)">+</button> <b>${money(x.price*q)}</b></span></div>`;}).join("")||"<p class='muted'>Cart khaali hai.</p>";
$("subtotal").textContent=money(t.sub);$("delivery").textContent=t.del===0?"Free":money(t.del);$("total").textContent=money(t.total);}
$("search").oninput=render;$("category").onchange=render;$("sort").onchange=render;
$("cartBtn").onclick=()=>$("drawer").classList.add("open");$("closeBtn").onclick=()=>$("drawer").classList.remove("open");
$("checkout").onsubmit=e=>{e.preventDefault();let t=totals();if(t.count===0)return alert("Pehle cart mein khana dalo.");
let lines=Object.entries(cart).map(([id,q])=>{let x=MENU.find(m=>m.id==id);return `- ${x.name} x${q} = ${money(x.price*q)}`;});
let msg=`Assalamualaikum! Zaiqa Restaurant order:\n${lines.join("\n")}\nDelivery: ${t.del===0?"Free":money(t.del)}\nTotal (COD): ${money(t.total)}\nName: ${$("cName").value}\nPhone: ${$("cPhone").value}\nAddress: ${$("cAddr").value}`;
window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg),"_blank");};
render();
