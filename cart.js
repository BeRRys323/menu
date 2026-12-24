/* Berry's — سلة الطلب */
(function(){
// ===== عدّل هنا =====
var PHONE = '9647777780270';  // رقم واتساب بيري بدون + وبدون صفر البداية
var PIXEL_ID = '1510862690673013';    // رقم البكسل
// ====================

if (/^\d+$/.test(PIXEL_ID)) {
  if (!window.fbq) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID); fbq('track','PageView');
  }
}
function track(name, data){ if (window.fbq) fbq('track', name, data || {}); }


/* إصلاح أخطاء الصفحة */
document.querySelectorAll('style').forEach(function(st){
  st.textContent = st.textContent.replace(/var\(\u2013/g,'var(--').replace(/[\u2018\u2019]/g,"'");
});
(function(){
  var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, bad = [];
  while ((n = w.nextNode())) if (n.nodeValue.trim() === '```') bad.push(n);
  bad.forEach(function(t){ t.nodeValue = ''; });
  document.querySelectorAll('h3').forEach(function(h){
    if (h.textContent.indexOf('الأهرامات') !== -1) h.parentNode.parentNode.classList.add('section');
  });
})();

var cart = [];
try { cart = JSON.parse(localStorage.getItem('berrysCart')) || []; } catch(e) {}
function save(){ try { localStorage.setItem('berrysCart', JSON.stringify(cart)); } catch(e) {} }
function num(t){ return parseInt(String(t).replace(/[^\d]/g,''),10) || 0; }
function money(n){ return n.toLocaleString('en-US') + ' دع'; }
function el(tag, cls, text){ var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

var css = el('style'); css.textContent =
'.bk-add{background:#B8983A!important;color:#fff!important;border:0;border-radius:20px;padding:6px 12px;font:700 13px Tajawal,sans-serif;cursor:pointer;white-space:nowrap}' +
'.bk-row{align-items:center!important;gap:8px}' +
'.card select.bk-flavor{width:100%;padding:9px;border-radius:10px;border:1px solid #B8983A;margin-bottom:10px;font-family:Tajawal;background:#fff;color:#2a2010}' +
'.bk-bar{position:fixed;bottom:92px;left:24px;right:24px;max-width:420px;margin:auto;z-index:998;background:#B8983A;color:#fff;border:0;border-radius:30px;padding:15px;font:700 16px Tajawal;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.5)}' +
'.bk-back{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:2000;display:flex;align-items:flex-end;justify-content:center}' +
'.bk-box{background:#FFF8F0;color:#2a2010;width:100%;max-width:520px;max-height:90vh;overflow:auto;border-radius:20px 20px 0 0;padding:20px}' +
'.bk-box h3{margin-bottom:12px}.bk-line{display:flex;gap:8px;align-items:center;padding:10px 0;border-bottom:1px solid #e5dcc3}.bk-line span:first-child{flex:1;font-size:14px}' +
'.bk-q{width:30px;height:30px;border-radius:50%;border:1px solid #B8983A;background:#fff;color:#2a2010;font-size:18px;cursor:pointer}' +
'.bk-box label{display:block;font-size:13px;font-weight:700;margin-top:10px}' +
'.bk-box input:not([type=checkbox]),.bk-box select,.bk-box textarea{width:100%;padding:11px;border:1px solid #cdbf95;border-radius:10px;font:14px Tajawal;background:#fff;color:#2a2010;margin-top:4px}' +
'.bk-pick label{font-weight:400}' +
'.bk-main{width:100%;margin-top:16px;padding:14px;border:0;border-radius:12px;background:#3D3D1E;color:#fff;font:700 15px Tajawal;cursor:pointer}' +
'.bk-x{background:none;border:0;color:#3D3D1E;font:14px Tajawal;margin-top:10px;width:100%;cursor:pointer}';
document.head.appendChild(css);

var bar = el('button','bk-bar'); document.body.appendChild(bar);
function total(){ return cart.reduce(function(s,i){ return s + i.price * i.qty; }, 0); }
function refresh(){
  var count = cart.reduce(function(s,i){ return s + i.qty; }, 0);
  bar.style.display = count ? 'block' : 'none';
  bar.textContent = '🛒 الطلب (' + count + ') — ' + money(total());
  save();
}
function add(name, price){
  var found = cart.filter(function(i){ return i.name === name && i.price === price; })[0];
  if (found) found.qty++; else cart.push({name:name, price:price, qty:1});
  refresh();
  track('AddToCart', {content_name:name, value:price, currency:'IQD'});
}
function addBtn(fn){
  var b = el('button','bk-add','+ أضف'); b.type = 'button';
  b.onclick = function(){ if (fn() === false) return; b.textContent = '✓ انضاف'; setTimeout(function(){ b.textContent = '+ أضف'; }, 900); };
  return b;
}

var box;
function close(){ if (box) { box.remove(); box = null; } }
function modal(title){
  close(); box = el('div','bk-back'); var inner = el('div','bk-box');
  box.onclick = function(e){ if (e.target === box) close(); };
  inner.appendChild(el('h3',null,title)); box.appendChild(inner); document.body.appendChild(box);
  return inner;
}
function closeBtn(parent){ var x = el('button','bk-x','رجوع للمنيو'); x.type='button'; x.onclick = close; parent.appendChild(x); }

/* أزرار الإضافة على الكاردات */
var candyItems = [].map.call(document.querySelectorAll('.candy-table tbody tr td:first-child'), function(td){ return td.textContent.trim(); });

function pickCandy(name, price, n){
  var m = modal(name + ' — اختر ' + n + ' آيتمات'); var list = el('div','bk-pick');
  candyItems.forEach(function(item){
    var l = el('label'); var c = el('input'); c.type = 'checkbox'; c.value = item;
    l.appendChild(c); l.appendChild(document.createTextNode(' ' + item)); list.appendChild(l);
  });
  m.appendChild(list);
  var ok = el('button','bk-main','أضف للطلب');
  ok.onclick = function(){
    var sel = [].map.call(list.querySelectorAll('input:checked'), function(c){ return c.value; });
    if (sel.length !== n) { alert('لازم تختار ' + n + ' آيتمات بالضبط'); return; }
    add(name + ' (' + sel.join('، ') + ')', price); close();
  };
  m.appendChild(ok); closeBtn(m);
}

document.querySelectorAll('.card').forEach(function(card){
  var body = card.querySelector('.card-body'); if (!body) return;
  var candy = body.textContent.match(/(\d)\s*آيتمات/);
  if (candy) {
    var people = candy[1] === '3' ? '25' : '50';
    var price = candy[1] === '3' ? 75000 : 150000;
    var b = el('button','bk-main','+ اختر الآيتمات وأضف'); b.type='button';
    b.onclick = function(){ pickCandy('كاندي بار ' + people + ' شخص', price, +candy[1]); };
    body.insertBefore(b, body.querySelector('.btn-row'));
    return;
  }
  var nameEl = body.querySelector('.card-name'); if (!nameEl) return;
  var name = nameEl.textContent.trim();
  var flavors = [].map.call(body.querySelectorAll('.tag'), function(t){ return t.textContent.trim(); })
    .filter(function(t){ return t.indexOf('ألوان') === -1; });
  var select;
  if (flavors.length > 1) {
    select = el('select','bk-flavor'); select.appendChild(new Option('اختر النكهة', ''));
    flavors.forEach(function(f){ select.appendChild(new Option(f, f)); });
    body.insertBefore(select, body.querySelector('.card-divider'));
  }
  function choose(label, price){
    var flavor = '';
    if (label.indexOf('فستق حلبي') !== -1 && name === 'كليجة') flavor = '';
    else if (select) {
      if (!select.value) { alert('اختر النكهة أول'); select.focus(); return false; }
      if (name === 'كليجة' && select.value.indexOf('فستق') !== -1) { alert('للفستق الحلبي دوس أضف على سعر الفستق'); return false; }
      flavor = ' - ' + select.value;
    }
    add(name + flavor + (label ? ' - ' + label : ''), price);
  }
  body.querySelectorAll('.price-row').forEach(function(row){
    var p = num(row.querySelector('.price-val').textContent);
    var label = row.querySelector('.price-label').textContent.trim();
    row.classList.add('bk-row');
    row.appendChild(addBtn(function(){ return choose(label, p); }));
  });
  body.querySelectorAll('.event-size-box').forEach(function(s){
    var size = s.querySelector('.sz').textContent.trim();
    var p = num(s.querySelector('.pr').textContent);
    s.appendChild(addBtn(function(){ add(name + ' - ' + size, p); }));
  });
});

/* السلة */
function showCart(){
  if (!cart.length) { close(); return; }
  var m = modal('🛒 الطلب');
  cart.forEach(function(item, i){
    var line = el('div','bk-line');
    line.appendChild(el('span', null, item.name + ' — ' + money(item.price * item.qty)));
    [['−',-1],null,['+',1]].forEach(function(d){
      if (!d) { line.appendChild(el('b', null, item.qty)); return; }
      var q = el('button','bk-q', d[0]);
      q.onclick = function(){ item.qty += d[1]; if (item.qty < 1) cart.splice(i,1); refresh(); showCart(); };
      line.appendChild(q);
    });
    m.appendChild(line);
  });
  m.appendChild(el('h3', null, 'المجموع: ' + money(total()) + ' (بدون التوصيل)'));
  var go = el('button','bk-main','تثبيت الطلب');
  go.onclick = showForm; m.appendChild(go); closeBtn(m);
}

function showForm(){
  track('InitiateCheckout', {value:total(), currency:'IQD'});
  var m = modal('معلومات الطلب'); var f = el('form');
  var d = new Date(); var today = new Date(d - d.getTimezoneOffset()*60000).toISOString().slice(0,10);
  f.innerHTML =
    '<label>الاسم<input name="n" required></label>' +
    '<label>رقم الهاتف<input name="p" type="tel" required></label>' +
    '<label>طريقة الاستلام<select name="t"><option>توصيل</option><option>استلام شخصي</option></select></label>' +
    '<label class="bk-addr">العنوان<input name="a" required></label>' +
    '<label>يوم الاستلام<input name="day" type="date" min="' + today + '" required></label>' +
    '<label>وقت الاستلام<input name="time" type="time" required></label>' +
    '<label>ملاحظات<textarea name="note" rows="2"></textarea></label>' +
    '<button class="bk-main">إرسال الطلب على واتساب</button>';
  f.elements.t.onchange = function(){
    var del = this.value === 'توصيل';
    f.querySelector('.bk-addr').style.display = del ? 'block' : 'none';
    f.elements.a.required = del;
  };
  f.onsubmit = function(e){
    e.preventDefault();
    if (!/^\d+$/.test(PHONE)) { alert('لازم تحط رقم واتساب بيري بملف cart.js'); return; }
    var v = function(k){ return f.elements[k].value; };
    var lines = cart.map(function(i){ return '• ' + i.name + ' × ' + i.qty + ' = ' + money(i.price*i.qty); });
    var msg = ['طلب جديد من منيو بيري 🍰', ''].concat(lines, ['', 'المجموع: ' + money(total()),
      'الاسم: ' + v('n'), 'الهاتف: ' + v('p'), 'الاستلام: ' + v('t'),
      v('t') === 'توصيل' ? 'العنوان: ' + v('a') : '',
      'الموعد: ' + v('day') + ' الساعة ' + v('time'),
      v('note') ? 'ملاحظات: ' + v('note') : '']).join('\n');
    track('Lead', {value:total(), currency:'IQD'});
    var url = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg);
    var done = modal('خطوة أخيرة');
    done.appendChild(el('p', null, 'دوس الزر واضغط إرسال بالواتساب حتى يوصلنا طلبك.'));
    var a = el('a','bk-main','فتح واتساب'); a.href = url; a.target = '_blank';
    a.style.cssText = 'display:block;text-align:center;color:#fff';
    done.appendChild(a); closeBtn(done);
  };
  m.appendChild(f); closeBtn(m);
}

bar.onclick = showCart;
refresh();
})();
