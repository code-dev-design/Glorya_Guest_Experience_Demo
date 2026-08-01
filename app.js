const money = new Intl.NumberFormat('ar-SY');
const STORAGE = {
  cart: 'glorya-demo-cart-v1',
  orders: 'glorya-demo-orders-v1',
  reservations: 'glorya-demo-reservations-v1'
};

const menuItems = [
  { id:'b1', name:'فطور غلوريا الشرقي', category:'الفطور', price:165000, image:'assets/breakfast-oriental.jpg', badge:'9:00–1:30', description:'لبنة، جبنة، زيتون، خضار، فتة ومشروب ساخن ضمن باكج صباحي.' },
  { id:'b2', name:'باكج المناقيش', category:'الفطور', price:145000, image:'assets/hero-manousheh.jpg', badge:'باكج', description:'منقوشة جبنة ومنقوشة زعتر مع لبنة ومشروب ساخن.' },
  { id:'b3', name:'فطور لشخصين', category:'الفطور', price:285000, image:'assets/breakfast-oriental.jpg', badge:'للمشاركة', description:'تشكيلة شرقية، مناقيش، فتة، مشروبان وتحلية خفيفة.' },
  { id:'a1', name:'بطاطا غلوريا', category:'المقبلات', price:78000, image:'assets/mushroom.jpg', badge:'مميز', description:'بطاطا مقلية مع صوص غلوريا وجبنة قشقوان.' },
  { id:'a2', name:'مشروم بانيه', category:'المقبلات', price:92000, image:'assets/mushroom.jpg', description:'فطر مقرمش مع بانكو وصوص المايونيز.' },
  { id:'s1', name:'فتوش', category:'السلطات والشوربات', price:68000, image:'assets/salad.jpg', badge:'شرقي', description:'مزيج من الخضار الموسمية مع دبس الرمان والجبنة.' },
  { id:'s2', name:'سلطة سيزر', category:'السلطات والشوربات', price:98000, image:'assets/salad.jpg', description:'خس، كروتون، دجاج، صوص سيزر وجبنة بارميزان.' },
  { id:'m1', name:'دجاج غلوريا', category:'الوجبات الرئيسية', price:218000, image:'assets/chicken.jpg', badge:'الأكثر طلباً', description:'صدر دجاج محشي أجبان يقدم مع خضار سوتيه وباستا.' },
  { id:'m2', name:'شنيتسل غلوريا', category:'الوجبات الرئيسية', price:205000, image:'assets/chicken.jpg', description:'قطع دجاج مقلية مع جبنة حلوم وخضار مع الأرز.' },
  { id:'m3', name:'لحمة بدبس الرمان', category:'الوجبات الرئيسية', price:235000, image:'assets/lamb.jpg', badge:'شرقي', description:'لحمة غنم بالفرن مع صوص بندورة ودبس رمان، تقدم مع الأرز.' },
  { id:'p1', name:'بيتزا غلوريا', category:'البيتزا والباستا', price:155000, image:'assets/pizza.jpg', badge:'Signature', description:'عجينة نابولي مع صوص نابولي وأجبان وزيت زيتون.' },
  { id:'p2', name:'فوتوشيني ألفريدو', category:'البيتزا والباستا', price:165000, image:'assets/chicken.jpg', description:'باستا بصوص ألفريدو مع دجاج وجبنة بارميزان.' },
  { id:'d1', name:'كريب غلوريا', category:'الحلويات', price:115000, image:'assets/crepe.jpg', badge:'حلو اليوم', description:'كريب دافئ مع شوكولا وكريمة وتزيين غلوريا.' },
  { id:'d2', name:'فروت وافل', category:'الحلويات', price:128000, image:'assets/waffle.jpg', description:'وافل مقرمش مع شوكولا وفواكه موسمية.' },
  { id:'d3', name:'براونيز ساخن', category:'الحلويات', price:105000, image:'assets/brownie.jpg', description:'براونيز شوكولا يقدم دافئاً مع صوص الشوكولا.' },
  { id:'h1', name:'فلات وايت', category:'المشروبات الساخنة', price:52000, image:'assets/flat-white.jpg', badge:'قهوة', description:'إسبريسو مزدوج مع حليب مخملي.' },
  { id:'h2', name:'لاتيه فستق حلبي', category:'المشروبات الساخنة', price:65000, image:'assets/coffee.jpg', description:'قهوة لاتيه بنكهة الفستق الحلبي.' },
  { id:'c1', name:'موهيتو رويال رينبو', category:'المشروبات الباردة', price:69000, image:'assets/mojito.jpg', badge:'منعش', description:'مزيج فواكه منعش بطبقات ملونة ولمسة نعناع.' },
  { id:'c2', name:'موهيتو ليمون ونعناع', category:'المشروبات الباردة', price:56000, image:'assets/mojito.jpg', description:'ليمون طازج ونعناع مع ثلج مجروش.' },
  { id:'c3', name:'مشروب الفراولة الكريمي', category:'المشروبات الباردة', price:64000, image:'assets/pink-drink.jpg', description:'مشروب بارد بطعم الفراولة وقوام كريمي.' }
];

const breakfastIds = ['b1','b2','b3'];
const categories = ['الكل', ...new Set(menuItems.map(item => item.category))];
let activeCategory = 'الكل';
let cart = readJSON(STORAGE.cart, []);
let selectedItem = null;
let modalQty = 1;
const tableNo = new URLSearchParams(location.search).get('table') || '7';

const el = id => document.getElementById(id);
const formatPrice = value => `${money.format(value)} ل.س`;
function readJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function saveJSON(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function escapeHTML(value='') { return value.replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char])); }

function renderBreakfast() {
  el('breakfastCards').innerHTML = breakfastIds.slice(1).concat(['d2']).map(id => {
    const item = menuItems.find(x => x.id === id);
    return `<article class="breakfast-card reveal">
      <img src="${item.image}" alt="${item.name}">
      <div class="breakfast-card-body"><h3>${item.name}</h3><p>${item.description}</p>
      <div class="card-bottom"><span class="price">${formatPrice(item.price)}</span><button class="mini-add" data-item="${item.id}">إضافة</button></div></div>
    </article>`;
  }).join('');
}

function renderCategories() {
  el('categoryTabs').innerHTML = categories.map(category => `<button type="button" role="tab" aria-selected="${category === activeCategory}" class="${category === activeCategory ? 'active' : ''}" data-category="${category}">${category}</button>`).join('');
}

function renderMenu() {
  const query = el('menuSearch').value.trim().toLowerCase();
  const filtered = menuItems.filter(item => (activeCategory === 'الكل' || item.category === activeCategory) && `${item.name} ${item.description}`.toLowerCase().includes(query));
  el('menuGrid').innerHTML = filtered.map(item => `<article class="menu-card reveal">
    <div class="menu-card-image"><img src="${item.image}" alt="${item.name}" loading="lazy">${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ''}</div>
    <div class="menu-card-content"><h3>${item.name}</h3><p>${item.description}</p>
      <div class="menu-card-bottom"><span class="price">${formatPrice(item.price)}</span><button type="button" class="view-item" data-item="${item.id}">عرض وإضافة ←</button></div>
    </div>
  </article>`).join('');
  el('emptyState').hidden = filtered.length > 0;
  requestAnimationFrame(observeReveals);
}

function openItem(id) {
  selectedItem = menuItems.find(item => item.id === id);
  if (!selectedItem) return;
  modalQty = 1;
  el('modalImage').src = selectedItem.image;
  el('modalImage').alt = selectedItem.name;
  el('modalCategory').textContent = selectedItem.category;
  el('modalName').textContent = selectedItem.name;
  el('modalDescription').textContent = selectedItem.description;
  el('modalPrice').textContent = formatPrice(selectedItem.price);
  el('modalQty').textContent = modalQty;
  el('itemNote').value = '';
  toggleOverlay('itemModal', true);
}

function addToCart(item, qty=1, note='') {
  const existing = cart.find(row => row.id === item.id && row.note === note);
  if (existing) existing.qty += qty;
  else cart.push({ id:item.id, qty, note });
  saveJSON(STORAGE.cart, cart);
  renderCart();
  toast(`تمت إضافة «${item.name}» إلى طلبك`);
}

function renderCart() {
  const count = cart.reduce((sum, row) => sum + row.qty, 0);
  el('cartCount').textContent = count;
  el('mobileCartCount').textContent = count;
  el('heroTable').textContent = `الطاولة ${tableNo}`;
  el('cartTitle').textContent = `الطاولة ${tableNo}`;
  el('cartEmpty').hidden = cart.length > 0;
  el('cartSummary').hidden = cart.length === 0;
  el('cartItems').innerHTML = cart.map((row, index) => {
    const item = menuItems.find(x => x.id === row.id);
    if (!item) return '';
    return `<article class="cart-item"><img src="${item.image}" alt=""><div><h4>${item.name}</h4><p>${row.note ? escapeHTML(row.note) : 'بدون ملاحظات'}</p><div class="cart-item-actions"><button data-cart-action="minus" data-index="${index}">−</button><strong>${row.qty}</strong><button data-cart-action="plus" data-index="${index}">+</button></div></div><button class="remove-item" data-cart-action="remove" data-index="${index}" aria-label="حذف">×</button></article>`;
  }).join('');
  const total = cart.reduce((sum, row) => {
    const item = menuItems.find(x => x.id === row.id);
    return sum + (item ? item.price * row.qty : 0);
  }, 0);
  el('cartTotal').textContent = formatPrice(total);
}

function submitOrder() {
  if (!cart.length) return;
  const orders = readJSON(STORAGE.orders, []);
  const order = {
    id: `G-${Date.now().toString().slice(-6)}`,
    table: tableNo,
    createdAt: new Date().toISOString(),
    status: 'بانتظار التأكيد',
    note: el('orderNote').value.trim(),
    items: cart.map(row => {
      const item = menuItems.find(x => x.id === row.id);
      return { name:item.name, qty:row.qty, price:item.price, note:row.note, image:item.image };
    })
  };
  orders.unshift(order);
  saveJSON(STORAGE.orders, orders);
  cart = [];
  saveJSON(STORAGE.cart, cart);
  el('orderNote').value = '';
  renderCart();
  toggleOverlay('cartDrawer', false);
  el('successEyebrow').textContent = `رقم الطلب ${order.id}`;
  el('successTitle').textContent = 'تم إرسال طلبك إلى النادل';
  el('successText').textContent = `طلب الطاولة ${tableNo} الآن بانتظار مراجعة النادل وتأكيده قبل التحضير.`;
  el('openWaiterAfter').hidden = false;
  toggleOverlay('successModal', true);
}

function submitReservation(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget).entries());
  const reservations = readJSON(STORAGE.reservations, []);
  const reservation = { id:`R-${Date.now().toString().slice(-6)}`, ...data, status:'بانتظار التأكيد', createdAt:new Date().toISOString() };
  reservations.unshift(reservation);
  saveJSON(STORAGE.reservations, reservations);
  event.currentTarget.reset();
  el('successEyebrow').textContent = `طلب الحجز ${reservation.id}`;
  el('successTitle').textContent = 'تم استلام طلب الحجز';
  el('successText').textContent = 'سيقوم فريق غلوريا بالتواصل معكم لتأكيد الموعد والجلسة.';
  el('openWaiterAfter').hidden = false;
  toggleOverlay('successModal', true);
}

function toggleOverlay(id, open) {
  const node = el(id);
  node.classList.toggle('open', open);
  node.setAttribute('aria-hidden', String(!open));
  document.body.classList.toggle('locked', document.querySelectorAll('.cart-drawer.open,.item-modal.open,.success-modal.open').length > 0);
}

let toastTimer;
function toast(message) {
  clearTimeout(toastTimer);
  el('toast').textContent = message;
  el('toast').classList.add('show');
  toastTimer = setTimeout(() => el('toast').classList.remove('show'), 2400);
}

function checkBreakfast() {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  const open = mins >= 9 * 60 && mins <= 13 * 60 + 30;
  const node = el('breakfastStatus');
  node.classList.toggle('closed', !open);
  node.innerHTML = `<span></span>${open ? 'متاح الآن حتى 1:30 ظهراً' : 'متاح يومياً من 9:00 إلى 1:30'}`;
}

function seedDemoData() {
  const orders = readJSON(STORAGE.orders, []);
  if (!orders.length) {
    saveJSON(STORAGE.orders, [{
      id:'G-240731', table:'4', createdAt:new Date(Date.now()-7*60*1000).toISOString(), status:'بانتظار التأكيد', note:'المشروبات أولاً',
      items:[{name:'فلات وايت',qty:2,price:52000,note:'واحد بدون سكر',image:'assets/flat-white.jpg'},{name:'فروت وافل',qty:1,price:128000,note:'',image:'assets/waffle.jpg'}]
    }]);
  }
}

let observer;
function observeReveals() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(x => x.classList.add('visible'));
    return;
  }
  if (!observer) observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold:.1 });
  document.querySelectorAll('.reveal:not(.visible)').forEach(node => observer.observe(node));
}

document.addEventListener('click', event => {
  const itemButton = event.target.closest('[data-item]');
  if (itemButton) {
    const item = menuItems.find(x => x.id === itemButton.dataset.item);
    if (itemButton.matches('.mini-add,.quick-add')) addToCart(item, 1, '');
    else openItem(itemButton.dataset.item);
  }
  const categoryButton = event.target.closest('[data-category]');
  if (categoryButton) { activeCategory = categoryButton.dataset.category; renderCategories(); renderMenu(); }
  const cartAction = event.target.closest('[data-cart-action]');
  if (cartAction) {
    const index = Number(cartAction.dataset.index);
    if (cartAction.dataset.cartAction === 'plus') cart[index].qty++;
    if (cartAction.dataset.cartAction === 'minus') cart[index].qty = Math.max(1, cart[index].qty - 1);
    if (cartAction.dataset.cartAction === 'remove') cart.splice(index,1);
    saveJSON(STORAGE.cart, cart); renderCart();
  }
});

el('menuSearch').addEventListener('input', renderMenu);
el('openCart').addEventListener('click', () => toggleOverlay('cartDrawer', true));
el('mobileCart').addEventListener('click', () => toggleOverlay('cartDrawer', true));
el('closeCart').addEventListener('click', () => toggleOverlay('cartDrawer', false));
el('closeCartBackdrop').addEventListener('click', () => toggleOverlay('cartDrawer', false));
el('closeItem').addEventListener('click', () => toggleOverlay('itemModal', false));
el('closeItemBackdrop').addEventListener('click', () => toggleOverlay('itemModal', false));
el('qtyPlus').addEventListener('click', () => { modalQty++; el('modalQty').textContent = modalQty; });
el('qtyMinus').addEventListener('click', () => { modalQty = Math.max(1, modalQty-1); el('modalQty').textContent = modalQty; });
el('confirmAdd').addEventListener('click', () => { addToCart(selectedItem, modalQty, el('itemNote').value.trim()); toggleOverlay('itemModal', false); });
el('submitOrder').addEventListener('click', submitOrder);
el('reservationForm').addEventListener('submit', submitReservation);
el('closeSuccess').addEventListener('click', () => toggleOverlay('successModal', false));
el('closeSuccessBackdrop').addEventListener('click', () => toggleOverlay('successModal', false));
window.addEventListener('keydown', event => { if (event.key === 'Escape') ['cartDrawer','itemModal','successModal'].forEach(id => toggleOverlay(id,false)); });
window.addEventListener('scroll', () => document.querySelector('.site-header').classList.toggle('scrolled', scrollY > 60));

seedDemoData();
renderBreakfast();
renderCategories();
renderMenu();
renderCart();
checkBreakfast();
observeReveals();
