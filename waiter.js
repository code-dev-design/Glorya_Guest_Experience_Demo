const ORDER_KEY='glorya-demo-orders-v1';
const RES_KEY='glorya-demo-reservations-v1';
let activeFilter='الكل';
const el=id=>document.getElementById(id);
function read(key){try{return JSON.parse(localStorage.getItem(key))||[]}catch{return []}}
function save(key,value){localStorage.setItem(key,JSON.stringify(value))}
function timeAgo(iso){const min=Math.max(0,Math.round((Date.now()-new Date(iso))/60000));return min<1?'الآن':`منذ ${min} دقيقة`}
function statusClass(status){return status==='مؤكد'?'confirmed':status==='قيد التحضير'?'preparing':status==='تم التقديم'?'done':''}
function orderTotal(order){return order.items.reduce((sum,item)=>sum+item.price*item.qty,0).toLocaleString('ar-SY')+' ل.س'}
function render(){
 const orders=read(ORDER_KEY), reservations=read(RES_KEY);
 el('pendingCount').textContent=orders.filter(x=>x.status==='بانتظار التأكيد').length;
 el('confirmedCount').textContent=orders.filter(x=>x.status==='مؤكد').length;
 el('preparingCount').textContent=orders.filter(x=>x.status==='قيد التحضير').length;
 el('reservationCount').textContent=reservations.filter(x=>x.status==='بانتظار التأكيد').length;
 const filtered=orders.filter(x=>activeFilter==='الكل'||x.status===activeFilter);
 el('ordersEmpty').hidden=filtered.length>0;
 el('ordersList').innerHTML=filtered.map(order=>`<article class="order-card"><header class="order-head"><div><h3>الطاولة ${order.table}</h3><span class="order-meta">${order.id} • ${timeAgo(order.createdAt)} • ${orderTotal(order)}</span></div><span class="status ${statusClass(order.status)}">${order.status}</span></header><div class="order-items">${order.items.map(item=>`<div class="order-item"><img src="${item.image}" alt=""><div><strong>${item.qty} × ${item.name}</strong><small>${item.note||'بدون ملاحظات'}</small></div></div>`).join('')}</div>${order.note?`<div class="order-note">ملاحظة عامة: ${order.note}</div>`:''}<div class="order-actions">${order.status==='بانتظار التأكيد'?`<button class="confirm" data-action="مؤكد" data-id="${order.id}">تأكيد الطلب</button><button class="reject" data-action="مرفوض" data-id="${order.id}">رفض</button>`:''}${order.status==='مؤكد'?`<button class="prepare" data-action="قيد التحضير" data-id="${order.id}">إرسال للتحضير</button>`:''}${order.status==='قيد التحضير'?`<button class="finish" data-action="تم التقديم" data-id="${order.id}">تم التقديم</button>`:''}</div></article>`).join('');
 el('reservationsList').innerHTML=reservations.length?reservations.slice(0,5).map(r=>`<article class="reservation-card"><header class="reservation-head"><div><h3>${r.name}</h3><span class="order-meta">${r.date} • ${r.time} • ${r.guests} أشخاص</span></div><span class="status">${r.status}</span></header><p class="order-meta">${r.phone} — جلسة ${r.area}${r.note?`<br>${r.note}`:''}</p>${r.status==='بانتظار التأكيد'?`<div class="order-actions"><button data-res-action="مؤكد" data-id="${r.id}">تأكيد الحجز</button><button data-res-action="مرفوض" data-id="${r.id}">رفض</button></div>`:''}</article>`).join(''):'<div class="order-meta">لا توجد حجوزات جديدة بعد.</div>';
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-action]'); if(btn){const orders=read(ORDER_KEY);const order=orders.find(x=>x.id===btn.dataset.id);if(order){order.status=btn.dataset.action;save(ORDER_KEY,orders);render()}}
 const rbtn=e.target.closest('[data-res-action]'); if(rbtn){const rows=read(RES_KEY);const row=rows.find(x=>x.id===rbtn.dataset.id);if(row){row.status=rbtn.dataset.resAction;save(RES_KEY,rows);render()}}
 const tab=e.target.closest('[data-filter]'); if(tab){activeFilter=tab.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===tab));render()}
});
el('refreshBtn').addEventListener('click',render);
setInterval(()=>{el('clock').textContent=new Date().toLocaleTimeString('ar-SY',{hour:'2-digit',minute:'2-digit'})},1000);
window.addEventListener('storage',render);
render();
