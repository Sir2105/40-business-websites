const WHATSAPP_NUMBER="923012481127"; // asal WhatsApp number
const $=id=>document.getElementById(id);
let products=JSON.parse(localStorage.getItem("sb_products")||"null")||[...window.SAMPLE_PRODUCTS];
let cart=JSON.parse(localStorage.getItem("sb_cart")||"{}");
const money=n=>"Rs. "+n.toLocaleString("en-PK");
function save(){localStorage.setItem("sb_products",JSON.stringify(products));localStorage.setItem("sb_cart",JSON.stringify(cart));}
function toast(t){const e=$("toast");e.textContent=t;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),2200);}
function render(){
 const q=$("search").value.toLowerCase(),cat=$("category").value,sort=$("sort").value;
 let list=products.filter(p=>(cat==="all"||p.category===cat)&&p.name.toLowerCase().includes(q));
 if(sort==="low")list.sort((a,b)=>a.price-b.price); if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("grid").innerHTML=list.map(p=>`<article class="card"><div class="thumb" style="background:${p.color}">${p.name.split(" ").map(w=>w[0]).slice(0,2).join("")}</div>
 <div class="body"><p class="cat">${p.category}</p><h3>${p.name}</h3><p class="price">${money(p.price)}</p>
 <button onclick="addToCart(${p.id})">Add to Cart</button></div></article>`).join("");
 $("empty").hidden=list.length>0; renderCart();
}
function addToCart(id){cart[id]=(cart[id]||0)+1;save();renderCart();toast("Cart mein add ho gaya");}
function setQty(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];save();renderCart();}
function renderCart(){
 const rows=Object.entries(cart).map(([id,qty])=>({p:products.find(x=>x.id==id),qty})).filter(r=>r.p);
 $("cartCount").textContent=rows.reduce((s,r)=>s+r.qty,0);
 $("cartItems").innerHTML=rows.length?rows.map(({p,qty})=>`<div class="cart-row"><div><b>${p.name}</b><br>${money(p.price)}</div>
 <div class="qty"><button onclick="setQty(${p.id},-1)">−</button> ${qty} <button onclick="setQty(${p.id},1)">+</button></div></div>`).join(""):"<p>Cart khaali hai.</p>";
 $("cartTotal").textContent=money(rows.reduce((s,r)=>s+r.p.price*r.qty,0));
}
$("search").oninput=render;$("category").onchange=render;$("sort").onchange=render;
$("cartBtn").onclick=()=>$("drawer").classList.add("open");
$("closeCart").onclick=()=>$("drawer").classList.remove("open");
$("checkout").onsubmit=e=>{e.preventDefault();
 const rows=Object.entries(cart).map(([id,qty])=>({p:products.find(x=>x.id==id),qty})).filter(r=>r.p);
 if(!rows.length)return toast("Pehle cart mein product dalo");
 const f=new FormData(e.target);
 const lines=["Assalamualaikum! StyleBazaar se order karna hai (COD):","",
 ...rows.map(({p,qty})=>`• ${p.name} x${qty} = ${money(p.price*qty)}`),
 "Total: "+$("cartTotal").textContent,"",`Naam: ${f.get("name")}`,`Mobile: ${f.get("phone")}`,
 `Sheher: ${f.get("city")}`,`Address: ${f.get("address")}`];
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`,"_blank");};
$("adminBtn").onclick=()=>$("admin").showModal();
$("closeAdmin").onclick=()=>$("admin").close();
$("addForm").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
 products.unshift({id:Date.now(),name:f.get("name"),category:f.get("category"),price:+f.get("price"),color:f.get("color")});
 save();render();e.target.reset();$("admin").close();toast("Product add ho gaya");};
$("resetBtn").onclick=()=>{products=[...window.SAMPLE_PRODUCTS];save();render();toast("Sample products wapas aa gaye");};
render();
