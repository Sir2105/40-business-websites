const WHATSAPP_NUMBER="923012481127"; // PLACEHOLDER: asal WhatsApp number yahan lagao
let products=[...PRODUCTS,...JSON.parse(localStorage.getItem(SITE.key)||"[]")];
let cart={};
const $=id=>document.getElementById(id);
const money=n=>"Rs. "+n.toLocaleString();
function cats(){const s=$("cat");[...new Set(products.map(p=>p.cat))].forEach(c=>{let o=document.createElement("option");o.value=o.textContent=c;s.appendChild(o)})}
function render(){let q=$("q").value.toLowerCase(),c=$("cat").value,sort=$("sort").value;
let list=products.filter(p=>(!c||p.cat===c)&&(p.name.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q)));
if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
$("grid").innerHTML=list.map(p=>`<div class="card"><div class="emoji">${SITE.emoji}</div><div class="cat">${p.cat}</div><h3>${p.name}</h3><p>${p.desc}</p><span class="price">${money(p.price)}</span><span class="old">${money(p.old)}</span><p><button onclick="addCart('${p.id}')">Add to Cart</button></p></div>`).join("")||"<p>No products found.</p>";renderCart()}
function addCart(id){cart[id]=(cart[id]||0)+1;renderCart()}
function changeQty(id,d){cart[id]+=d;if(cart[id]<=0)delete cart[id];renderCart()}
function cartTotal(){return Object.entries(cart).reduce((s,[id,q])=>{let p=products.find(x=>x.id===id);return s+(p?p.price*q:0)},0)}
function renderCart(){let items=Object.entries(cart);$("cart").innerHTML=items.length?items.map(([id,q])=>{let p=products.find(x=>x.id===id);return `<p>${p.name} x ${q} — ${money(p.price*q)} <button onclick="changeQty('${id}',1)">+</button> <button onclick="changeQty('${id}',-1)">−</button></p>`}).join("")+`<h3>Total: ${money(cartTotal())}</h3>`:"<p>Cart is empty.</p>"}
function checkout(){if(!Object.keys(cart).length)return alert("Cart empty hai");let name=$("cname").value||"Customer",phone=$("cphone").value||"",addr=$("caddr").value||"";
let lines=Object.entries(cart).map(([id,q])=>{let p=products.find(x=>x.id===id);return `${p.name} x ${q} = ${money(p.price*q)}`});
let msg=`Assalamualaikum! ${SITE.name} COD Order%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AAddress: ${encodeURIComponent(addr)}%0A${lines.map(encodeURIComponent).join("%0A")}%0ATotal: ${money(cartTotal())}`;
window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,"_blank")}
function adminAdd(){let name=$("aname").value.trim(),price=+$("aprice").value;if(!name||!price)return alert("Name aur price lazmi hai");
let p={id:"u"+Date.now(),name,cat:$("acat").value||"General",price,old:Math.round(price*1.25),desc:$("adesc").value||"New product"};
let saved=JSON.parse(localStorage.getItem(SITE.key)||"[]");saved.push(p);localStorage.setItem(SITE.key,JSON.stringify(saved));products.push(p);render();alert("Product add ho gaya")}
cats();render();
