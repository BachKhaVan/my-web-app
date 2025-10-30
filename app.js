// Dữ liệu demo
const items = [
  {id:'r1', title:'Phòng Superior', price:250000, desc:'Phòng 2 người', img:'https://picsum.photos/seed/r1/300/200'},
  {id:'r2', title:'Phòng Deluxe', price:350000, desc:'Phòng rộng view đẹp', img:'https://picsum.photos/seed/r2/300/200'},
  {id:'p1', title:'Sản phẩm A', price:120000, desc:'Sản phẩm A', img:'https://picsum.photos/seed/p1/300/200'}
];

let cart = JSON.parse(localStorage.getItem('cart') || '[]');

// --- UI refs ---
const homePage = document.getElementById('homePage');
const cartPage = document.getElementById('cartPage');
const checkoutPage = document.getElementById('checkoutPage');
const itemList = document.getElementById('itemList');
const cartList = document.getElementById('cartList');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');

// --- Render items ---
function renderItems(list){
  itemList.innerHTML='';
  list.forEach(it=>{
    const div=document.createElement('div'); div.className='card';
    div.innerHTML=`<img src="${it.img}"><h3>${it.title}</h3><p>${it.desc}</p><div>${it.price} đ <button data-id="${it.id}">Thêm</button></div>`;
    itemList.appendChild(div);
  });
  itemList.querySelectorAll('button').forEach(btn=>{
    btn.onclick=()=>addToCart(btn.dataset.id);
  });
}

// --- Cart functions ---
function saveCart(){ localStorage.setItem('cart',JSON.stringify(cart)); }
function updateCart(){ 
  cartCount.textContent=cart.reduce((s,i)=>s+i.qty,0); 
  cartTotal.textContent=cart.reduce((s,i)=>s+i.qty*i.price,0); 
}
function addToCart(id){
  const it=items.find(x=>x.id===id);
  const found=cart.find(x=>x.id===id);
  if(found) found.qty+=1; else cart.push({...it,qty:1});
  saveCart(); updateCart();
}

// --- Render cart page ---
function renderCart(){
  cartList.innerHTML='';
  cart.forEach(c=>{
    const div=document.createElement('div'); div.className='card';
    div.innerHTML=`<h4>${c.title}</h4><p>${c.price} đ x ${c.qty}</p>
      <button data-id="${c.id}" class="inc">+</button>
      <button data-id="${c.id}" class="dec">-</button>
      <button data-id="${c.id}" class="remove">Xóa</button>`;
    cartList.appendChild(div);
  });
  cartList.querySelectorAll('.inc').forEach(b=>b.onclick=e=>changeQty(e.target.dataset.id,1));
  cartList.querySelectorAll('.dec').forEach(b=>b.onclick=e=>changeQty(e.target.dataset.id,-1));
  cartList.querySelectorAll('.remove').forEach(b=>b.onclick=e=>removeItem(e.target.dataset.id));
}

function changeQty(id, delta){
  const it=cart.find(x=>x.id===id); if(!it) return;
  it.qty+=delta; if(it.qty<=0) cart=cart.filter(x=>x.id!==id);
  saveCart(); updateCart(); renderCart();
}
function removeItem(id){ cart=cart.filter(x=>x.id!==id); saveCart(); updateCart(); renderCart(); }

// --- Navigation ---
document.getElementById('homeBtn').onclick=()=>{homePage.classList.remove('hidden'); cartPage.classList.add('hidden'); checkoutPage.classList.add('hidden');};
document.getElementById('cartBtn').onclick=()=>{homePage.classList.add('hidden'); cartPage.classList.remove('hidden'); checkoutPage.classList.add('hidden'); renderCart();};
document.getElementById('checkoutBtn').onclick=()=>{cartPage.classList.add('hidden'); checkoutPage.classList.remove('hidden');};

// --- Checkout form ---
document.getElementById('backCart').onclick=()=>{checkoutPage.classList.add('hidden'); cartPage.classList.remove('hidden');};
document.getElementById('checkoutForm').onsubmit=function(e){
  e.preventDefault();
  alert('Đơn hàng đã gửi (demo)');
  cart=[]; saveCart(); updateCart();
  checkoutPage.classList.add('hidden'); homePage.classList.remove('hidden');
}

// --- Search ---
document.getElementById('search').oninput=function(e){
  const q=e.target.value.toLowerCase();
  renderItems(items.filter(it=>it.title.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q)));
}

// --- Init ---
renderItems(items);
updateCart();
