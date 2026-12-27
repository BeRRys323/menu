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



function track(name,data){if(window.fbq)fbq('track',name,data||{});}
var cart=[];try{cart=JSON.parse(localStorage.getItem('berrysCart'))||[];}catch(e){}
function money(n){return Math.round(n).toLocaleString('en-US')+' د.ع';}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
var css=el('style');css.textContent='.bk-bar{position:fixed;bottom:24px;left:16px;right:16px;max-width:460px;margin:auto;z-index:998;background:#5A3829;color:#fff;border:0;border-radius:30px;padding:15px;font:700 16px Tajawal;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.25)}.bk-back{position:fixed;inset:0;background:rgba(0,0,0,.68);z-index:2000;display:flex;align-items:flex-end;justify-content:center}.bk-box{background:#FFFCF7;color:#38251D;width:100%;max-width:540px;max-height:92vh;overflow:auto;border-radius:20px 20px 0 0;padding:20px;font-family:Tajawal}.bk-box h3{font-size:22px;margin-bottom:14px;color:#4B2F23}.bk-line{display:flex;gap:8px;align-items:center;padding:10px 0;border-bottom:1px solid #e5dcc3}.bk-line span:first-child{flex:1;font-size:15px}.bk-q{width:30px;height:30px;border-radius:50%;border:1px solid #C9A77C;background:#fff;color:#4B2F23;font-size:18px;cursor:pointer}.bk-box label{display:block;font-size:15px;font-weight:700;margin-top:10px}.bk-box input:not([type=checkbox]),.bk-box select,.bk-box textarea{width:100%;padding:11px;border:1px solid #D8C2A8;border-radius:10px;font:15px Tajawal;background:#fff;color:#38251D;margin-top:4px}.bk-main{width:100%;margin-top:16px;padding:14px;border:0;border-radius:12px;background:#5A3829;color:#fff;font:700 16px Tajawal;cursor:pointer}.bk-x{background:none;border:0;color:#704A36;font:15px Tajawal;margin-top:10px;width:100%;cursor:pointer}.bk-totals{background:#F4EBE1;border-radius:12px;padding:12px;margin-top:14px;line-height:2}';document.head.appendChild(css);
var bar=el('button','bk-bar');document.body.appendChild(bar);
function subtotal(){return cart.reduce(function(s,i){return s+i.price*i.qty;},0);}
function discount(){return subtotal()>100000?Math.round(subtotal()*.07):0;}
function save(){try{localStorage.setItem('berrysCart',JSON.stringify(cart));}catch(e){}}
function addItem(name,price,qty){qty=qty||1;var found=cart.find(function(i){return i.name===name&&i.price===price;});if(found)found.qty+=qty;else cart.push({name:name,price:price,qty:qty});refresh();track('AddToCart',{content_name:name,value:price*qty,currency:'IQD'});}
window.berrysAddItem=addItem;
function refresh(){var count=cart.reduce(function(s,i){return s+i.qty;},0);bar.style.display=count?'block':'none';bar.textContent='🛒 السلة ('+count+') — '+money(subtotal()-discount());save();}
var box;
function close(){if(box){box.remove();box=null;}}
function modal(title){close();box=el('div','bk-back');var inner=el('div','bk-box');box.onclick=function(e){if(e.target===box)close();};inner.appendChild(el('h3',null,title));box.appendChild(inner);document.body.appendChild(box);return inner;}
function closeBtn(p){var x=el('button','bk-x','رجوع للمنيو');x.type='button';x.onclick=close;p.appendChild(x);}
function totals(p,ship){var d=el('div','bk-totals');d.appendChild(el('div',null,'مجموع المنتجات: '+money(subtotal())));if(discount())d.appendChild(el('div',null,'خصم 7% للطلبات التي تتجاوز 100,000 د.ع: − '+money(discount())));d.appendChild(el('div',null,'التوصيل داخل كربلاء: '+money(ship||0)));d.appendChild(el('strong',null,'الإجمالي النهائي: '+money(subtotal()-discount()+(ship||0))));p.appendChild(d);}
function showCart(){if(!cart.length)return;var m=modal('🛒 سلة مشتريات Berry’s');cart.forEach(function(item,i){var line=el('div','bk-line');line.appendChild(el('span',null,item.name+' — '+money(item.price*item.qty)));[['−',-1],null,['+',1]].forEach(function(d){if(!d){line.appendChild(el('b',null,item.qty));return;}var q=el('button','bk-q',d[0]);q.onclick=function(){item.qty+=d[1];if(item.qty<1)cart.splice(i,1);refresh();showCart();};line.appendChild(q);});m.appendChild(line);});totals(m,0);var go=el('button','bk-main','إكمال الطلب');go.onclick=showForm;m.appendChild(go);closeBtn(m);}
function showForm(){track('InitiateCheckout',{value:subtotal()-discount(),currency:'IQD'});var m=modal('معلومات التوصيل والطلب'),f=el('form'),d=new Date(),today=new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
f.innerHTML='<div class="bk-booking-notice" style="background:#fff3df;border:1px solid #d8b88a;border-radius:12px;padding:13px 15px;margin:0 0 16px;color:#694431;line-height:1.9;font-size:14px;text-align:right"><strong>📌 ملاحظة الحجز</strong><br>• الطلب العادي: يرجى الحجز قبل يوم أو أكثر.<br>• طلبات المناسبات: يرجى الحجز قبل أسبوع أو أكثر.</div><label>الاسم<input name="n" required></label><label>رقم الهاتف<input name="p" type="tel" required></label><label>طريقة الاستلام<select name="t"><option value="delivery">توصيل داخل كربلاء (+5,000 د.ع)</option><option value="pickup">استلام شخصي (بدون توصيل)</option></select></label><label class="bk-addr">المنطقة / العنوان داخل كربلاء<input name="a" required placeholder="اكتب المنطقة وأقرب نقطة دالة"></label><label>يوم الاستلام<input name="day" type="date" min="'+today+'" required></label><label>وقت الاستلام<input name="time" type="time" required></label><label>ملاحظات<textarea name="note" rows="2"></textarea></label><button class="bk-main">متابعة إلى واتساب</button>';
var ship=5000;function update(){var old=f.querySelector('.bk-totals');if(old)old.remove();totals(f,ship);}
f.elements.t.onchange=function(){var del=this.value==='delivery';f.querySelector('.bk-addr').style.display=del?'block':'none';f.elements.a.required=del;ship=del?5000:0;update();};update();
f.onsubmit=function(e){e.preventDefault();var v=function(k){return f.elements[k].value;},disc=discount(),grand=subtotal()-disc+ship,lines=cart.map(function(i){return '• '+i.name+' × '+i.qty+' = '+money(i.price*i.qty);});
var msg=['طلب جديد من Berry’s 🍰',''].concat(lines,['','مجموع المنتجات: '+money(subtotal()),disc?'خصم 7%: − '+money(disc):'لا يوجد خصم','التوصيل: '+money(ship),'الإجمالي النهائي: '+money(grand),'','الاسم: '+v('n'),'الهاتف: '+v('p'),'الاستلام: '+(ship?'توصيل داخل كربلاء':'استلام شخصي'),ship?'العنوان: '+v('a'):'','الموعد: '+v('day')+' الساعة '+v('time'),v('note')?'ملاحظات: '+v('note'):'']).join('\n');
track('Lead',{value:grand,currency:'IQD'});var url='https://wa.me/'+PHONE+'?text='+encodeURIComponent(msg),done=modal('إرسال الطلب');done.appendChild(el('p',null,'اضغط الزر لفتح واتساب وإرسال تفاصيل طلبك.'));var link=el('a','bk-main','فتح واتساب');link.href=url;link.target='_blank';link.style.cssText='display:block;text-align:center;color:#fff;text-decoration:none';done.appendChild(link);closeBtn(done);};
m.appendChild(f);closeBtn(m);}
bar.onclick=showCart;refresh();
