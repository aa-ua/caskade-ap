/* 22.12 Решение 2308 (Артем «Да», задача чата «Статистика»): «Код: X» — откуда человек впервые пришёл, в конце текста Telegram */
try{(function(){if(window.__csSrc)return;var K='cs_src',D=document,L=location;
 function det(){var q=new URLSearchParams(L.search),u=(q.get('utm_source')||'').toLowerCase(),r='';try{r=D.referrer?new URL(D.referrer).hostname.toLowerCase():''}catch(e){}
  if(r&&/caskade-store\.com\.ua$/.test(r))r='';
  if(q.get('gclid')||q.get('gbraid')||q.get('wbraid'))return 'A';
  if(q.get('ttclid')||/tiktok/.test(u)||/tiktok/.test(r))return 'T';
  if(q.get('fbclid')||q.get('igshid')||/^(ig|instagram|facebook|fb)$/.test(u)||/instagram|facebook|fb\.com|fb\.me/.test(r))return 'I';
  if(/chatgpt|openai|perplexity|gemini|copilot|claude/.test(u)||/chatgpt|openai|perplexity|gemini\.google|copilot/.test(r))return 'C';
  if(u==='google_maps')return 'M';
  if(u==='telegram')return 'E';
  if(/(^|\.)google\./.test(r))return 'G';
  if(/bing\.|duckduckgo|yahoo|ask\.com|ecosia|yandex/.test(r))return 'Y';
  return r||u?'':'S';}
 var c=null;try{c=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
 if(c&&Date.now()-c.at>30*864e5)c=null;
 var n=det();if(n&&(!c||(c.c==='S'&&n!=='S'))){c={c:n,at:Date.now()};try{localStorage.setItem(K,JSON.stringify(c))}catch(e){}}
 window.__csSrc=function(){return (c&&c.c)||'S'};
 window.__csTgAdd=function(t){t=t||'';return /Код: [A-Z]$/.test(t)?t:(t?t+'\n':'')+'Код: '+window.__csSrc()};
 function fx(a){var h=a.getAttribute('href')||'';if(!/t\.me\/caskade01/.test(h))return;var m=h.match(/[?&]text=([^&]*)/),t=m?decodeURIComponent(m[1].replace(/\+/g,' ')):(/^ru/.test(D.documentElement.lang||'')?'Здравствуйте!':'Вітаю!');a.href='https://t.me/caskade01?text='+encodeURIComponent(window.__csTgAdd(t))}
 window.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href*="t.me/caskade01"]');if(a)fx(a)},false);
})()}catch(e){}
/* Caskade — весь код «Скрипти → у кінці body» одним файлом. Claude 16.12.2026 (Рішення 2183).
   Правити ТУТ (cs/js/bottom_src.js у aa-ua/caskade-ap), потім: node build → bottom.min.js → у Хорошопі оновити номер версії в адресі файлу. */

/* ===== 01. __csLcp 1745 ===== */
try{
/* __csLcp 1745 */(function(){try{var im=document.querySelectorAll('img.lazyload'),n=0,H=window.innerHeight||800;for(var i=0;i<im.length&&n<6;i++){var e=im[i],r=e.getBoundingClientRect();if(r.width>40&&r.top<H&&r.bottom>0){e.setAttribute('fetchpriority','high');var ss=e.getAttribute('data-srcset'),s=e.getAttribute('data-src');if(ss){e.setAttribute('srcset',ss);}if(s){e.setAttribute('src',s);}n++;}}}catch(x){}})();
}catch(e){window.console&&console.warn('cs-bottom 1',e)}

/* ===== 02. Доставка й повернення для Google (до пропозиції товару) ===== */
try{
(function(){
  if (window.__csUx) return; window.__csUx = true;
  var mobile = window.matchMedia && window.matchMedia('(max-width: 767px)').matches;
  var ru = (document.documentElement.lang || '').indexOf('ru') === 0;
  var L = ru ? {
    d1:'Доставка 1–3 дня', d2:'Новой почтой по Украине',
    p1:'Оплата при получении', p2:'— предоплата от 300 грн',
    r1:'Обмен и возврат 14 дней',
    s1:'Примерить в Днепре', s2:'— ТЦ Вавилон, ежедневно 9:00–21:00',
    buy:'Купить', size:'Размер: '
  } : {
    d1:'Доставка 1–3 дні', d2:'Новою поштою по Україні',
    p1:'Оплата при отриманні', p2:'— передоплата від 300 грн',
    r1:'Обмін і повернення 14 днів',
    s1:'Приміряти в Дніпрі', s2:'— ТЦ Вавілон, щодня 9:00–21:00',
    buy:'Купити', size:'Розмір: '
  };

  /* 28.12.2026 (рішення 2472): річ до 300 грн — передоплати немає, сплачується одразу */
  window.__csPay = function(){
    var m = document.querySelector('[itemtype*="schema.org/Product"] [itemprop="offers"] [itemprop="price"]'), v = m ? parseFloat(m.getAttribute('content') || m.textContent.replace(/[^\d.]/g, '')) : 0;
    return v > 0 && v <= 300 ? (ru ? ['Оплата при заказе', 'вся сумма'] : ['Оплата при замовленні', 'вся сума']) : null;
  };

  /* Доставка й повернення для Google (до пропозиції товару) */
  function shippingData(){
    var offer = document.querySelector('[itemtype*="schema.org/Product"] [itemprop="offers"][itemtype*="Offer"]');
    if (!offer || offer.querySelector('[itemprop="shippingDetails"]')) return;
    var x = document.createElement('div');
    x.hidden = true;
    x.innerHTML =
      '<div itemprop="shippingDetails" itemscope itemtype="https://schema.org/OfferShippingDetails">' +
        '<div itemprop="shippingRate" itemscope itemtype="https://schema.org/MonetaryAmount"><meta itemprop="value" content="90"><meta itemprop="currency" content="UAH"></div>' +
        '<div itemprop="shippingDestination" itemscope itemtype="https://schema.org/DefinedRegion"><meta itemprop="addressCountry" content="UA"></div>' +
        '<div itemprop="deliveryTime" itemscope itemtype="https://schema.org/ShippingDeliveryTime">' +
          '<div itemprop="handlingTime" itemscope itemtype="https://schema.org/QuantitativeValue"><meta itemprop="minValue" content="0"><meta itemprop="maxValue" content="1"><meta itemprop="unitCode" content="DAY"></div>' +
          '<div itemprop="transitTime" itemscope itemtype="https://schema.org/QuantitativeValue"><meta itemprop="minValue" content="1"><meta itemprop="maxValue" content="3"><meta itemprop="unitCode" content="DAY"></div>' +
        '</div>' +
      '</div>' +
      '<div itemprop="hasMerchantReturnPolicy" itemscope itemtype="https://schema.org/MerchantReturnPolicy">' +
        '<meta itemprop="applicableCountry" content="UA">' +
        '<link itemprop="returnPolicyCategory" href="https://schema.org/MerchantReturnFiniteReturnWindow">' +
        '<meta itemprop="merchantReturnDays" content="14">' +
        '<link itemprop="returnMethod" href="https://schema.org/ReturnByMail">' +
        '<link itemprop="returnFees" href="https://schema.org/ReturnFeesCustomerResponsibility">' +
      '</div>';
    while (x.firstChild) offer.appendChild(x.firstChild);
  }

  /* Картка товару на телефоні: блок довіри + закріплена смуга з ціною і «Купити» */
  function productPage(){
    var gallery = document.querySelector('.product__block--gallery .gallery__carousel');
    var buy = document.querySelector('.product__block--orderBox .j-buy-button-add, .product__block--orderBox .product-card__buy-button .btn, .product__block--orderBox .product-card__buy-button a');
    if (!mobile || !gallery || !buy) return;
    document.documentElement.classList.add('cs-prod');

    var img = gallery.querySelector('.gallery__img');
    function ratio(){
      if (!img || !img.naturalWidth) return;
      var r = Math.min(img.naturalHeight / img.naturalWidth, 1.5);
      gallery.style.setProperty('padding-bottom', (r * 100).toFixed(1) + '%', 'important');
    }
    if (img) { if (img.complete) ratio(); else img.addEventListener('load', ratio, {once:true}); }

    var box = document.querySelector('.product__block--orderBox');
    if (box && !box.querySelector('.cs-trust')) {
      var sp = window.__csPay(); if (sp) { L.p1 = sp[0]; L.p2 = '— ' + sp[1]; }
      var t = document.createElement('div');
      t.className = 'cs-trust';
      t.innerHTML =
        '<div><i>🚚</i><span><b>' + L.d1 + '</b> ' + L.d2 + '</span></div>' +
        '<div><i>₴</i><span><b>' + L.p1 + '</b> ' + L.p2 + '</span></div>' +
        '<div><i>↺</i><span><b>' + L.r1 + '</b></span></div>' +
        '<div><i>📍</i><span><b>' + L.s1 + '</b> ' + L.s2 + '</span></div>';
      box.appendChild(t);
    }

    var priceBox = document.querySelector('.product-card__price-box');
    var price = priceBox ? ((priceBox.innerText.match(/[\d\s]+грн/) || [''])[0].trim()) : '';
    var av = [].slice.call(document.querySelectorAll('.product__block--orderBox *')).find(function(e){ return e.children.length === 0 && /наявн|наличи|замовлення|заказ/i.test(e.textContent); });
    var bar = document.createElement('div');
    bar.className = 'cs-bar';
    bar.innerHTML = '<div class="cs-bar__p"><span class="cs-bar__r"><b></b><s></s></span><small></small></div><button type="button"></button>';
    bar.querySelector('b').textContent = price;
    var ob = priceBox && priceBox.querySelector('.product-card__old-price'); if (ob) bar.querySelector('s').textContent = ob.textContent.replace(/\s+/g, ' ').trim(); /* 29.12 (Артем, 2612): стара ціна закреслена */
    bar.querySelector('small').textContent = av ? av.textContent.trim() : '';
    bar.querySelector('button').textContent = L.buy;
    bar.querySelector('button').addEventListener('click', function(){ buy.click(); });
    document.body.appendChild(bar);
    /* 27.12 (Артем, 2473): iPhone, iOS 26 обрізає fixed/sticky нижче нижньої панелі браузера, тому ::after там не видно.
       Біле поле під смужкою «Купити» — звичайний елемент сторінки, його рухає прокрутка. */
    var un = document.createElement('div'), unq = 0;
    un.className = 'cs-under';
    un.style.cssText = 'position:absolute;left:0;top:0;width:100%;background:#fff;pointer-events:none;display:none;z-index:' + ((parseInt(getComputedStyle(bar).zIndex, 10) || 50) - 1);
    document.body.appendChild(un);
    var unp = function(){
      unq = 0;
      var y = Math.round(bar.getBoundingClientRect().bottom - 24 + window.pageYOffset), h = Math.min(260, document.body.offsetHeight - y);
      if (bar.classList.contains('cs-bar--hide') || getComputedStyle(bar).display === 'none' || h <= 0) { un.style.display = 'none'; return; }
      un.style.height = h + 'px'; un.style.transform = 'translate3d(0,' + y + 'px,0)'; un.style.display = 'block';
    };
    var unr = function(){ if (!unq) unq = requestAnimationFrame(unp); };
    window.addEventListener('scroll', unr, {passive:true}); window.addEventListener('resize', unr); window.addEventListener('load', unr);
    if (window.visualViewport) { visualViewport.addEventListener('resize', unr); visualViewport.addEventListener('scroll', unr); }
    if (window.MutationObserver) new MutationObserver(unr).observe(bar, {attributes:true, attributeFilter:['class']});
    unr();

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function(es){
        es.forEach(function(e){ bar.classList.toggle('cs-bar--hide', e.isIntersecting); });
      }).observe(buy);
    }
  }

  /* Розмір у кошику */
  var sizeCache = {};
  function sizeOf(href){
    if (sizeCache[href]) return sizeCache[href];
    sizeCache[href] = fetch(href, {credentials:'same-origin'}).then(function(r){ return r.text(); }).then(function(h){
      var d = new DOMParser().parseFromString(h, 'text/html');
      var s = d.querySelector('.modification__button--active');
      return s ? s.textContent.trim() : '';
    }).catch(function(){ return ''; });
    return sizeCache[href];
  }
  function cartSizes(){
    [].slice.call(document.querySelectorAll('.j-cart-product')).forEach(function(it){
      if (it.querySelector('.cs-size') || it.__csAsked) return;
      var a = it.querySelector('a[href]:not(.j-remove-p)');
      if (!a) return;
      it.__csAsked = true;
      sizeOf(a.getAttribute('href')).then(function(sz){
        if (!sz || /one size/i.test(sz) || it.querySelector('.cs-size')) return;
        var name = [].slice.call(it.querySelectorAll('a, div, span')).find(function(e){ return e.children.length === 0 && e.textContent.trim().length > 6 && !/грн/.test(e.textContent); });
        var lab = document.createElement('div');
        lab.className = 'cs-size';
        lab.textContent = L.size + sz;
        (name ? name : a).insertAdjacentElement('afterend', lab);
      });
    });
  }

  function start(){
    try { shippingData(); } catch(e) {}
    try { productPage(); } catch(e) {}
    cartSizes();
    var tmr;
    new MutationObserver(function(){ clearTimeout(tmr); tmr = setTimeout(cartSizes, 300); })
      .observe(document.body, {childList:true, subtree:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
}catch(e){window.console&&console.warn('cs-bottom 2',e)}

/* 27.12.2026 (Артем 21:13): 29, 30 і 31 грудня акція 1+1=3 не діє, з 1 січня знову працює. Дата — за Києвом */
window.__csPromoOff = function(){ try { var d = new Date(window.__csNow || Date.now()).toLocaleDateString('sv-SE', {timeZone: 'Europe/Kiev'}); return d === '2026-12-29' || d === '2026-12-30' || d === '2026-12-31'; } catch (e) { return false; } };

/* ===== 03. ПІБ приймає лише літери: прибираємо цифри й знаки, щоб замовлення не в ===== */
try{
(function(){
  if (window.__csContact) return; window.__csContact = true;
  var ru = (document.documentElement.lang || '').indexOf('ru') === 0;
  var Q = ru ? 'Как с вами связаться?' : "Як з вами зв'язатися?";
  var OPTS = ['Telegram', 'Viber', 'WhatsApp', ru ? 'Позвонить' : 'Подзвонити'];
  var TAG = ru ? 'связь: ' : "зв'язок: ";

  function build(form, target){
    if (form.querySelector('.cs-contact')) return;
    var box = document.createElement('div');
    box.className = 'cs-contact';
    box.innerHTML = '<div class="cs-contact__q"></div><div class="cs-contact__ops"></div>';
    box.querySelector('.cs-contact__q').textContent = Q;
    var ops = box.querySelector('.cs-contact__ops');
    OPTS.forEach(function(o){
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = o;
      b.addEventListener('click', function(){
        [].forEach.call(ops.children, function(x){ x.classList.remove('is-on'); });
        b.classList.add('is-on'); form.__csWay = o;
      });
      ops.appendChild(b);
    });
    target.parentNode.insertBefore(box, target);
  }

  function apply(form){
    var way = form.__csWay;
    var c = form.querySelector('textarea[name*="comment"]');
    var n = form.querySelector('input[name*="[delivery_name]"]');
    var crt = window.__csCert, cw = ru ? 'сертификат' : 'сертифікат';
    if (c && (way || (crt && crt.on))) {
      c.value = c.value.replace(/(^| · )(зв'язок|связь): .*$/, '').replace(/(^| · )(сертифікат|сертификат) № .*$/, '') + (crt && crt.on ? ' · ' + cw + ' № ' + (crt.num || '?') : '') + (way ? ' · ' + TAG + way : '');
      c.value = c.value.replace(/^ · /, '');
      c.dispatchEvent(new Event('input', {bubbles:true})); c.dispatchEvent(new Event('change', {bubbles:true}));
      return;
    }
    if (!n) return;
    /* ПІБ приймає лише літери: прибираємо цифри й знаки, щоб замовлення не відхилялось */
    var v = n.value.replace(/\s*(·|\(|-)\s*(зв'язок|связь)?:?\s*(Telegram|Viber|WhatsApp|Подзвонити|Позвонить)\)?\s*$/i, '');
    v = v.replace(/[^\p{L}\s'’ʼ\-]/gu, ' ').replace(/\s+/g, ' ').trim();
    if (way && v.indexOf(way) < 0) v = (v ? v + ' ' : '') + way;
    v = v.replace(/\s*(сертифікат|сертификат)$/i, ''); if (crt && crt.on) v = (v ? v + ' ' : '') + cw;
    if (!v) v = ru ? 'Покупатель' : 'Покупець';
    n.value = v;
    n.dispatchEvent(new Event('input', {bubbles:true})); n.dispatchEvent(new Event('change', {bubbles:true}));
  }

  function scan(){
    [].forEach.call(document.querySelectorAll('form'), function(form){
      var quick = form.id === 'quick-container' || /quick/.test(form.getAttribute('data-action') || '');
      var phone = form.querySelector('input[type="tel"]');
      if (!phone) return;
      if (quick) {
        var t = form.querySelector('.j-submit') ? form.querySelector('.j-submit').closest('.form__section, .form-item') : null;
        if (t) build(form, t);
      } else if (/checkout|order/.test(form.getAttribute('action') || form.getAttribute('data-action') || form.className || '')) {
        var c = form.querySelector('textarea[name*="comment"]');
        var tt = c ? (c.closest('.form-item') || c) : null;
        if (tt) build(form, tt);
      }
    });
  }

  document.addEventListener('click', function(e){
    var s = e.target.closest && e.target.closest('button[type="submit"], .j-submit, input[type="submit"]');
    if (s && s.form) apply(s.form);
  }, true);
  document.addEventListener('submit', function(e){ apply(e.target); }, true);

  var tmr;
  new MutationObserver(function(){ clearTimeout(tmr); tmr = setTimeout(scan, 250); })
    .observe(document.documentElement, {childList:true, subtree:true});
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();
})();
}catch(e){window.console&&console.warn('cs-bottom 3',e)}

/* ===== 04. __csPc ===== */
try{
(function(){
  if (window.__csPc) return; window.__csPc = true;
  if (window.matchMedia && window.matchMedia('(max-width: 767px)').matches) return;
  var ru = (document.documentElement.lang || '').indexOf('ru') === 0;
  var T = ru
    ? [['🚚','Доставка 1–3 дня','Новой почтой по Украине'],['₴','Оплата при получении','предоплата от 300 грн'],['↺','Обмен и возврат','14 дней'],['📍','Примерить в Днепре','ТЦ Вавилон, 9:00–21:00']]
    : [['🚚','Доставка 1–3 дні','Новою поштою по Україні'],['₴','Оплата при отриманні','передоплата від 300 грн'],['↺','Обмін і повернення','14 днів'],['📍','Приміряти в Дніпрі','ТЦ Вавілон, 9:00–21:00']];
  function run(){
    var buy = document.querySelector('.product-order .j-buy-button-add, .product-order .j-buy-button-remove');
    if (!buy) return;
    document.documentElement.classList.add('cs-pc-prod');
    var row = buy.closest('.product-order') || buy.parentElement;
    if (row && !document.querySelector('.cs-dtrust')) {
      var sp = window.__csPay && window.__csPay(); if (sp) { T[1][1] = sp[0]; T[1][2] = sp[1]; }
      var t = document.createElement('div');
      t.className = 'cs-dtrust';
      t.innerHTML = T.map(function(x){ return '<div><i>' + x[0] + '</i><span><b>' + x[1] + '</b><br>' + x[2] + '</span></div>'; }).join('');
      row.insertAdjacentElement('afterend', t);
    }
    var sw = document.querySelector('.modification__item--color.modification__item--active');
    if (sw && sw.title && !document.querySelector('.cs-cname')) {
      var n = document.createElement('span');
      n.className = 'cs-cname'; n.textContent = sw.title;
      sw.parentElement.appendChild(n);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  var qp = 0; new MutationObserver(function(){ if (qp) return; qp = 1; setTimeout(function(){ qp = 0; run(); }, 200); }).observe(document.documentElement, {childList:true, subtree:true});
})();
}catch(e){window.console&&console.warn('cs-bottom 4',e)}

/* ===== 05. ===== 1. Пошук: «стоун айленд», «гоярд», «кросы» ===== ===== */
try{
(function(){
 if (window.__cs2) return; window.__cs2 = true;
 var D = document, W = window;
 var ru = (D.documentElement.lang || '').indexOf('ru') === 0;
 var mob = W.matchMedia && W.matchMedia('(max-width: 767px)').matches;
 var P = ru ? '/ru' : '';
 D.documentElement.classList.add('cs2');
 function T(ua, r){ return ru ? r : ua; }
 function $(s, r){ return (r || D).querySelector(s); }
 function $$(s, r){ return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
 function el(tag, cls, html){ var e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
 function safe(fn){ try { fn(); } catch(e){ if (W.console) console.warn('cs2', e); } }
 function cache(k, v){ try { if (v === undefined) { var x = sessionStorage.getItem('cs2:' + k); return x ? JSON.parse(x) : null; } sessionStorage.setItem('cs2:' + k, JSON.stringify(v)); } catch(e){ return null; } }
 var TG = 'https://t.me/caskade01';
 var TGCH = 'https://t.me/caskade_store1';
 var TGI = '<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="12" fill="#2aa3df"/><path d="M5.5 11.8l11.2-4.4c.5-.2 1 .1.8.9l-1.9 9c-.1.6-.5.8-1 .5l-2.9-2.1-1.4 1.3c-.2.2-.3.3-.6.3l.2-3 5.4-4.9c.2-.2 0-.3-.3-.1l-6.7 4.2-2.9-.9c-.6-.2-.6-.6.1-.8z" fill="#fff"/></svg>';
 var path = location.pathname.replace(/^\/ru(?=\/)/, '');
 var isProduct = !!$('.product__block--orderBox') || !!$('.product-card--main') || !!$('.product-order') || !!$('.product-set__i');
 var isCatalog = !!$('section.catalog .goods');

 /* ===== 1. Пошук: «стоун айленд», «гоярд», «кросы» ===== */
 var SYN = [
  [/(^|\s)(стоун|стон|стоник|стонік|стоне|stoun|ston)(\s+(айленд|айланд|айленд|island|айлэнд))?(?=\s|$)/g, '$1Stone Island'],
  [/(^|\s)(айленд|айланд)(?=\s|$)/g, '$1Stone Island'],
  [/(^|\s)(с[иі]\s?п[иі]|сп|cp|c\.p\.?|ц\s?п)(\s+(компани|компані|company|компанi))?(?=\s|$)/g, '$1C.P. Company'],
  [/(^|\s)(компани|компані)(?=\s|$)/g, '$1C.P. Company'],
  [/(^|\s)(гоярд|гояр|гаярд|гоярт|гоард)(?=\s|$)/g, '$1Goyard'],
  [/(^|\s)(коуч|коач|коуч|коучь)(?=\s|$)/g, '$1Coach'],
  [/(^|\s)(премиата|преміата|примиата|прем[иі]ата|премята)(?=\s|$)/g, '$1Premiata'],
  [/(^|\s)(кархарт|кархартт|кархат|кархард)(?=\s|$)/g, '$1Carhartt'],
  [/(^|\s)(найк|найки|найкі)(?=\s|$)/g, '$1Nike'],
  [/(^|\s)(монклер|монклєр)(?=\s|$)/g, '$1Moncler'],
  [/(^|\s)(арктерикс|артерикс|арктерікс|arcteryx)(?=\s|$)/g, "$1Arc'teryx"],
  [/(^|\s)(стусси|стуси|стассі|стусі)(?=\s|$)/g, '$1Stussy'],
  [/(^|\s)(офф?\s?вайт|оф\s?вайт)(?=\s|$)/g, '$1Off-White'],
  [/(^|\s)(трапстар)(?=\s|$)/g, '$1Trapstar'],
  [/(^|\s)(манто)(?=\s|$)/g, '$1Manto'],
  [/(^|\s)(норт\s?фейс|зе\s?норт\s?фейс|tnf)(?=\s|$)/g, '$1The North Face'],
  [/(^|\s)(палм\s?ангелс|палм)(?=\s|$)/g, '$1Palm Angels'],
  [/(^|\s)(джордан|джордани)(?=\s|$)/g, '$1Jordan'],
  [/(^|\s)(кросы|кроссы|кроссовки|кросовки|кросівок|кроси|кросівк[иа])(?=\s|$)/g, '$1кросівки'],
  [/(^|\s)(толстовк[аи]|худи)(?=\s|$)/g, '$1худі'],
  [/(^|\s)(зип\s?худи|зипка|зипки|зіпка|зип)(?=\s|$)/g, '$1зіп-худі'],
  [/(^|\s)(свитшот|свитшоты|світшоти)(?=\s|$)/g, '$1світшот'],
  [/(^|\s)(штаны|брюки|джоггеры)(?=\s|$)/g, '$1штани'],
  [/(^|\s)(шорты)(?=\s|$)/g, '$1шорти'],
  [/(^|\s)(ветровка|ветровки)(?=\s|$)/g, '$1вітрівка'],
  [/(^|\s)(бананка|барсетка|поясная|поясна|сумка\s?через\s?плечо)(?=\s|$)/g, '$1месенджер'],
  [/(^|\s)(очки)(?=\s|$)/g, '$1окуляри'],
  [/(^|\s)(перчатки)(?=\s|$)/g, '$1рукавиці'],
  [/(^|\s)(носки)(?=\s|$)/g, '$1шкарпетки'],
  [/(^|\s)(ремень)(?=\s|$)/g, '$1ремінь'],
  [/(^|\s)(духи|парфюмы|парфуми)(?=\s|$)/g, '$1парфюм'],
  [/(^|\s)(кепки)(?=\s|$)/g, '$1кепка']
 ];
 function fixQ(q){
  var s = ' ' + String(q || '').toLowerCase().replace(/ё/g, 'е').replace(/[’']/g, '').replace(/\s+/g, ' ').trim() + ' ';
  SYN.forEach(function(r){ s = s.replace(r[0], r[1]); });
  return s.replace(/\s+/g, ' ').trim();
 }
 safe(function(){
  if (!/\/katalog\/search\//.test(path)) return;
  var q = new URLSearchParams(location.search).get('q') || '';
  var empty = /Немає товарів|Нет товаров/.test((($('main') || D.body).textContent || ''));
  var f = fixQ(q);
  if (empty && f && f.toLowerCase() !== q.toLowerCase().trim() && !/cs2fix=1/.test(location.search)) {
   location.replace(location.pathname + '?q=' + encodeURIComponent(f) + '&cs2fix=1');
  }
 });
 safe(function(){
  D.addEventListener('submit', function(e){
   var i = e.target && e.target.querySelector && e.target.querySelector('input[name="q"]');
   if (!i) return; var f = fixQ(i.value); if (f && f !== i.value.trim().toLowerCase()) i.value = f;
  }, true);
  D.addEventListener('keydown', function(e){
   if (e.key !== 'Enter' || !e.target || e.target.name !== 'q') return;
   var f = fixQ(e.target.value); if (f) e.target.value = f;
  }, true);
 });

 /* ===== 2. Каталог (телефон) ===== */
 function catalogTop(){
  var h1 = $('section.catalog > h1.heading'); if (!h1 || h1.__cs2) return; h1.__cs2 = 1; h1.setAttribute('data-cs2', '1');
  var crumbs = $$('section.catalog .breadcrumbs a'); var back = crumbs.length > 1 ? crumbs[crumbs.length - 1] : null;
  if (back && back.getAttribute('href')) { var b = el('a', 'cs2-back', '‹'); b.href = back.getAttribute('href'); b.setAttribute('aria-label', T('Назад', 'Назад')); h1.insertBefore(b, h1.firstChild); }
  var showBtn = $('.filter-panel .btn--primary, .filter-panel [class*="submit"]');
  var m = showBtn && (showBtn.textContent || '').match(/(\d+)\s/);
  if (m) h1.appendChild(el('span', 'cs2-cnt', m[1] + ' ' + T('товарів', 'товаров')));
 }
 function filterChips(){
  var bar = $('.catalog-controls'); if (!bar || bar.__cs2) return; bar.__cs2 = 1; bar.setAttribute('data-cs2', '1');
  var fbtn = $('.catalog-controls__item--filter > .btn'); if (!fbtn) return;
  var sort = $('.catalog-controls__item--sorting');
  [['Розмір', 'Размер'], ['Колір', 'Цвет'], ['Бренд', 'Бренд']].forEach(function(n){
   var g = $$('.filter-panel .filter-group').filter(function(x){ var t = ((x.querySelector('.filter-group__title-text') || {}).textContent || '').trim(); return t.indexOf(n[0]) === 0 || t.indexOf(n[1]) === 0; })[0];
   if (!g) return;
   var it = el('div', 'catalog-controls__item cs2-chipwrap');
   var c = el('button', 'cs2-chip', (ru ? n[1] : n[0]) + ' ▾'); c.type = 'button';
   c.addEventListener('click', function(){
    fbtn.click();
    setTimeout(function(){
     var head = g.querySelector('.filter-group__header'); var body = g.querySelector('.filter-group__body');
     if (head && body && body.offsetHeight < 5) head.click();
     try { g.scrollIntoView({block: 'start'}); } catch(e){}
    }, 350);
   });
   it.appendChild(c);
   bar.insertBefore(it, sort || null);
  });
 }
 function headerHide(){
  var hd = $('header.header') || $('.header'); var cp = $('.controls-panel.sticky-panel');
  if (!hd || !cp || headerHide.on) return; headerHide.on = 1;
  var last = W.scrollY;
  /* 17.12: не чаще 1 раза за кадр и только когда состояние меняется — без лишних перерасчётов при прокрутке */
  var hid = false, tick = 0;
  W.addEventListener('scroll', function(){
   if (tick) return; tick = 1;
   requestAnimationFrame(function(){ tick = 0;
    var y = W.scrollY;
    if (y > 160 && y > last + 4) { if (!hid) { hid = true; hd.classList.add('cs2-hide'); cp.classList.add('cs2-top'); } }
    else if (y < last - 4 || y < 120) { if (hid) { hid = false; hd.classList.remove('cs2-hide'); cp.classList.remove('cs2-top'); } }
    last = y;
   });
  }, {passive: true});
 }
 var SZ = ['XXS','XS','S','M','L','XL','XXL','3XL','4XL','5XL','6XL'];
 function parseProduct(html){
  /* 17.12: разбираем не всю страницу товара (200+ КБ), а только галерею и размеры — в 10+ раз меньше работы при прокрутке */
  var part = '', gi = html.indexOf('<section class="gallery'), mi = html.indexOf('class="modification"');
  if (gi > -1) { var ge = html.indexOf('</section>', gi); part += html.slice(gi, ge > -1 ? ge + 10 : gi + 30000); }
  if (mi > -1) { var fs = html.lastIndexOf('<form', mi), fe = html.indexOf('</form>', mi); part += html.slice(fs > -1 && mi - fs < 3000 ? fs : mi - 40, fe > -1 ? fe + 7 : mi + 20000); }
  var d = new DOMParser().parseFromString(part || html, 'text/html');
  var sizes = [];
  $$('.modification', d).forEach(function(m){
   var t = ((m.querySelector('.modification__title') || {}).textContent || '').trim();
   if (/Розмір|Размер/.test(t)) $$('.modification__list a, .modification__list button', m).forEach(function(a){ var s = a.textContent.trim(); if (s && sizes.indexOf(s) < 0 && s.length < 12) sizes.push(s); });
  });
  var imgs = [];
  $$('section.gallery img', d).forEach(function(i){ var s = i.getAttribute('src') || i.getAttribute('data-src') || ''; var wm = s.match(/\/(\d+)x\d+l\d+/); if (/\/content\/images\//.test(s) && wm && +wm[1] >= 300) { var b = s.replace(/\/\d+x\d+l\d+[a-z]{2}\d\//, '/427x640l85nn0/'); if (imgs.indexOf(b) < 0) imgs.push(b); } });
  return {s: sizes.slice(0, 30), i: imgs.slice(0, 4)};
 }
 /* 17.12: карточки дополняем, когда прокрутка остановилась (150 мс), пачкой за один кадр — без рывков при листании */
 var idleQ = [], scT = 0, scr = false;
 W.addEventListener('scroll', function(){ scr = true; clearTimeout(scT); scT = setTimeout(function(){ scr = false; flushIdle(); }, 150); }, {passive: true});
 function flushIdle(){ if (scr || !idleQ.length) return; requestAnimationFrame(function(){ var a = idleQ.splice(0, 8); a.forEach(function(f){ try { f(); } catch(e){} }); if (idleQ.length) setTimeout(flushIdle, 30); }); }
 function idle(f){ idleQ.push(f); if (!scr) flushIdle(); }
 var q = [], busy = 0;
 function pump(){
  while (busy < 2 && q.length) {
   (function(job){
    busy++;
    fetch(job.u, {credentials: 'same-origin'}).then(function(r){ return r.text(); }).then(function(h){ var d = parseProduct(h); cache('p2:' + job.u, d); job.cb(d); })
     .catch(function(){}).then(function(){ busy--; pump(); });
   })(q.shift());
  }
 }
 /* 27.12.2026 (Артем 22:10, рішення 2492): телефон — під фото чорним розміри, які Є в наявності (карта наявності, n = «S M XL»), праворуч меншим сірим уся сітка. Поки карта без розмірів — рядок порожній: не обіцяємо зайвого */
 var SZ = ['XXS','XS','S','M','L','XL','XXL','2XL','3XL','4XL','5XL','6XL'];
 function szo(a, b){ var x = SZ.indexOf(a), y = SZ.indexOf(b); return x > -1 && y > -1 ? x - y : (parseFloat(a) || 0) - (parseFloat(b) || 0); }
 function sizesRow(li, a, d){
  if (!W.__csN && (li.__szw = (li.__szw || 0) + 1) < 40) { setTimeout(function(){ sizesRow(li, a, d); }, 150); return; } /* 28.12: перший візит — чекаємо карту наявності, інакше розмірів не видно */
  var c = li.querySelector('.catalog-card__content'); if (!c || c.querySelector('.cs2-szl')) return;
  var k = a.__csO || (a.getAttribute('href') || '').replace(/^https?:\/\/[^\/]+/, '').split(/[?#]/)[0].replace(/^\/ru\//, '/'), n = (W.__csN || {})[k], pr = li.querySelector('.catalog-card__presence'), ord = pr && /замовлен|заказ/i.test(pr.textContent), sz = d.s.filter(function(s){ return s !== 'One size'; }).sort(szo);
  var all = sz.length > 2 ? sz[0] + '–' + sz[sz.length - 1] : sz.join(' '), have = !ord && typeof n === 'string' ? n.split(' ').filter(function(x){ return x && x !== 'One'; }).sort(szo) : [];
  var e = el('div', 'cs2-szl' + (ord ? ' is-ord' : '')), b, g; if (have.length) { b = el('b'); b.textContent = have.join(' '); if (have.length > 4) e.className += ' is-long'; e.appendChild(b); if (have.length < sz.length) { g = el('i'); g.textContent = all; e.appendChild(g); } } else if (ord && all) { g = el('i'); g.textContent = all; e.appendChild(g); }
  c.insertBefore(e, c.firstChild);
 }
 function enhanceCard(li){
  if (li.__cs2) return; li.__cs2 = 1; li.setAttribute('data-cs2', '1');
  var a = li.querySelector('a.catalog-card__image'); if (!a) return;
  var pres = li.querySelector('.catalog-card__presence'); if (pres && /В наявності|В наличии/.test(pres.textContent)) pres.classList.add('cs2-ok');
  var old = li.querySelector('.catalog-card__price--old, .catalog-card__old-price, s');
  var cur = li.querySelector('.catalog-card__price:not(.catalog-card__price--old)');
  if (old && cur && !li.querySelector('.catalog-card__stickers, .sticker, .product-sticker__item--discount')) {
   var o = parseInt(old.textContent.replace(/\D/g, ''), 10), n = parseInt(cur.textContent.replace(/\D/g, ''), 10);
   if (o > n && n > 0) { var p = W.__csPct ? W.__csPct(o, n) : Math.round((1 - n / o) * 100); if (p >= 5) { a.style.position = 'relative'; a.appendChild(el('span', 'cs2-badge', '−' + p + '%')); } }
  }
  var br = li.querySelector('.catalog-card__brand'), tl = li.querySelector('.catalog-card__title .link, .catalog-card__title a');
  if (br && tl) { var bt = br.textContent.trim(); var tt = tl.textContent.trim(); var re = new RegExp('\\s*' + bt.replace(/[.*+?()|[\]\\]/g, '\\$&') + '\\s*', 'i'); var nt = (/\s[xх×]\s/i.test(tt) ? tt : tt.replace(re, ' ')).replace(/\s+,/g, ',').trim(); if (nt && nt !== tt) tl.textContent = nt; }
  var u = a.getAttribute('href');
  function apply(d){ if (!d) return; idle(function(){ apply0(d); }); }
  function apply0(d){
   if (mob) { sizesRow(li, a, d); } else {
   var sz = d.s.filter(function(s){ return s !== 'One size'; });
   if (sz.length > 1) { var c = li.querySelector('.catalog-card__content'); var ix = sz.map(function(s){ return SZ.indexOf(s); }); var cont = ix.every(function(v, k){ return v > -1 && (k === 0 || v === ix[k - 1] + 1); }); var txt = (function(a){ if (a.length < 3) return a.join(' · '); var k = function(s){ var i = SZ.indexOf(String(s).toUpperCase()); if (i > -1) return i; var n = parseFloat(String(s).replace(',', '.')); return isNaN(n) ? 999 : 100 + n; }; var b = a.slice().sort(function(x, y){ return k(x) - k(y); }); return b[0] + '–' + b[b.length - 1]; })(sz); if (c && !c.querySelector('.cs2-szl')) c.appendChild(el('div', 'cs2-szl', txt)); }
   }
   if (d.i.length > 1) {
    var box = a.querySelector('.image__box'); var first = box && box.querySelector('img'); if (!box || !first || box.querySelector('.cs2-gal')) return;
    var g = el('div', 'cs2-gal'); first.style.objectFit = 'contain';
    g.appendChild(first);
    d.i.slice(1).forEach(function(s){ var im = el('img'); im.loading = 'lazy'; im.alt = first.alt || ''; im.src = s; g.appendChild(im); });
    box.appendChild(g);
    if (mob) { /* 27.12 (Артем 21:19): смужка гортання замість крапок, як у Доміно */
     var bar = el('div', 'cs2-bar', '<i style="width:' + (100 / d.i.length) + '%"></i>'), bi = bar.firstChild, bt = 0; a.style.position = 'relative'; a.appendChild(bar);
     g.addEventListener('scroll', function(){ if (bt) return; bt = 1; requestAnimationFrame(function(){ bt = 0; bi.style.transform = 'translateX(' + (g.scrollLeft / (g.clientWidth || 1) * 100) + '%)'; }); }, {passive: true}); return;
    }
    var dots = el('div', 'cs2-dots', d.i.map(function(_, k){ return '<i' + (k ? '' : ' class="on"') + '></i>'; }).join(''));
    a.style.position = 'relative'; a.appendChild(dots);
    var gk = -1, gt = 0; g.addEventListener('scroll', function(){ if (gt) return; gt = 1; requestAnimationFrame(function(){ gt = 0; var k = Math.round(g.scrollLeft / (g.clientWidth || 1)); if (k === gk) return; gk = k; $$('i', dots).forEach(function(x, j){ x.className = j === k ? 'on' : ''; }); }); }, {passive: true});
   }
  }
  var c0 = cache('p2:' + u); if (c0) { apply(c0); return; }
  if (!('IntersectionObserver' in W)) return;
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { io.disconnect(); q.push({u: u, cb: apply}); pump(); } }); }, {rootMargin: '250px'});
  io.observe(li);
 }
 function catalog(){
  if (!isCatalog) return;
  if (mob) { catalogTop(); filterChips(); /* 27.12 (Артем 20:50): шапка з логотипом завжди на місці — headerHide() вимкнено */ }
  $$('section.catalog li.goods__item').forEach(enhanceCard);
  brandSort();
 }
 function brandSort(){
  $$('.filter-group__body[data-name="brand"] .filter-group__content, .filter-group__body[data-name="brand"]').forEach(function(c){
   var items = $$(':scope > .filter-item', c); if (items.length < 3 || c.__cs2) return; c.__cs2 = 1;
   items.sort(function(a, b){ var q = function(x){ return parseInt(((x.querySelector('.filter-item__quantity') || {}).textContent || '0').replace(/\D/g, ''), 10) || 0; }; return q(b) - q(a); }).forEach(function(x){ c.appendChild(x); });
  });
 }

 /* ===== 3. Товар ===== */
 function setLooks(){
  $$('.product-set__i').forEach(function(i){ if (i.classList.contains('cs2-look')) return; var a = i.querySelector('a[href*="-obrazy/"]'); if (!a) return; i.classList.add('cs2-look'); var box = i.parentElement; if (box) { var n = $$('.product-set__i:not(.cs2-look)', box).length; box.className = box.className.replace(/__\d+/, '__' + n); } });
  $$('.product-set-card').forEach(function(c){
   if (c.classList.contains('cs2-look')) return;
   var a = c.querySelector('a.product-set-card__link'); var t = (c.querySelector('.product-set-card__title') || {}).textContent || '';
   if ((a && /-obrazy\//.test(a.getAttribute('href') || '')) || (!t.trim() && a)) {
    c.classList.add('cs2-look');
    var box = c.parentElement; if (box) { var n = $$('.product-set-card:not(.cs2-look)', box).length; box.className = box.className.replace(/product-set__content--n\d+/, 'product-set__content--n' + n); }
   }
  });
 }
 function deliveryDate(){
  var n = $$('.product__column--right div, .product__block--orderBox div, .cs-dtrust span').filter(function(x){ return !x.__cs2d && x.children.length <= 2 && /Доставка 1–3 д/.test(x.textContent) && x.textContent.length < 120; })[0];
  if (!n) return; n.__cs2d = 1;
  var pz = $$('.presence-status, .product-header__availability').filter(function(x){ return /замовлен|заказ/i.test(x.textContent); })[0];
  if (pz) { var bb = $$('b, strong', n)[0]; var tz = T('Під замовлення — отримаєте за 3–20 днів', 'Под заказ — получите за 3–20 дней'); if (bb && /Доставка/.test(bb.textContent)) bb.textContent = tz; else n.innerHTML = n.innerHTML.replace(/Доставка 1–3 дн[іия]/, '<b>' + tz + '</b>'); return; }
  var now = new Date(), add = now.getHours() < 17 ? 1 : 2;
  var a1 = new Date(now.getTime() + add * 864e5), a2 = new Date(now.getTime() + (add + 2) * 864e5);
  var dn = ru ? ['вс','пн','вт','ср','чт','пт','сб'] : ['нд','пн','вт','ср','чт','пт','сб'];
  function dd(d){ return ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2); }
  var txt = T('Отримаєте ', 'Получите ') + dn[a1.getDay()] + '–' + dn[a2.getDay()] + ' (' + dd(a1) + '–' + dd(a2) + ')';
  var b = $$('b, strong', n)[0];
  if (b && /Доставка/.test(b.textContent)) b.textContent = txt; else n.innerHTML = n.innerHTML.replace(/Доставка 1–3 дн[іия]/, '<b>' + txt + '</b>');
 }
 function sizeChart(){
  var mods = $$('.product__block--modifications .modification').filter(function(m){ return /Розмір|Размер/.test(((m.querySelector('.modification__title') || {}).textContent || '')); })[0];
  if (!mods || mods.__cs2) return;
  var vals = $$('.modification__list a', mods).map(function(a){ return a.textContent.trim(); });
  if (!vals.some(function(v){ return SZ.indexOf(v) > -1; })) return;
  mods.__cs2 = 1;
  var b = el('button', 'cs2-sizelink', '📏 ' + T('Таблиця розмірів', 'Таблица размеров')); b.type = 'button';
  var head = mods.querySelector('.modification__head') || mods; head.appendChild(b);
  b.addEventListener('click', function(){ openSheet(sizeHtml()); });
 }
 function sizeHtml(){
  var rows = [['XS','164–170','84–88','44'],['S','170–176','88–92','46'],['M','176–182','92–96','48'],['L','182–188','96–100','50'],['XL','186–192','100–104','52'],['XXL','188–194','104–108','54'],['3XL','190–196','108–112','56']];
  return '<h3>' + T('Таблиця розмірів', 'Таблица размеров') + '</h3><div style="color:#8c8c8c;font-size:12px">' + T('Орієнтовна сітка, см', 'Ориентировочная сетка, см') + '</div>' +
   '<table><tr><th>' + T('Розмір', 'Размер') + '</th><th>' + T('Зріст', 'Рост') + '</th><th>' + T('Обхват грудей', 'Обхват груди') + '</th><th>UA/EU</th></tr>' +
   rows.map(function(r){ return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>'; }).join('') + '</table>' +
   '<div style="font-size:12px;color:#8c8c8c;margin-top:10px;line-height:1.5">' + T('Посадка залежить від моделі. Якщо сумніваєтесь між двома розмірами — напишіть нам, підкажемо за заміром речі.', 'Посадка зависит от модели. Если сомневаетесь между двумя размерами — напишите нам, подскажем по замеру вещи.') + '</div>' +
   '<a class="cs2-tgrow" href="' + TG + '" target="_blank" rel="noopener"><span style="width:28px;height:28px;flex:none">' + TGI + '</span><span>' + T('Напишіть зріст і вагу — підберемо розмір', 'Напишите рост и вес — подберём размер') + '</span></a>';
 }
 var sheet;
 function openSheet(html){
  if (!sheet) {
   sheet = el('div', 'cs2-sheet', '<div class="cs2-sheet__dim"></div><div class="cs2-sheet__box"><div class="cs2-sheet__grab"></div><button class="cs2-sheet__close" type="button" aria-label="×">×</button><div class="cs2-sheet__in"></div></div>');
   D.body.appendChild(sheet);
   sheet.addEventListener('click', function(e){ if (e.target.classList.contains('cs2-sheet__dim') || e.target.classList.contains('cs2-sheet__close')) sheet.classList.remove('on'); });
  }
  sheet.querySelector('.cs2-sheet__in').innerHTML = html; sheet.classList.add('on');
 }
 function esc(x){ return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
 function reviews(){
  var empty = $('.product__block--comments .empty-list'); if (!empty || empty.__cs2) return; empty.__cs2 = 1;
  function draw(d){
   if (!d || !d.items || !d.items.length) return;
   var h = '<div class="cs2-rev"><div class="cs2-rev__top"><span class="cs2-rev__num">' + esc(d.r) + '</span><div><div class="cs2-rev__stars">★★★★★</div><div style="font-size:12px;color:#8c8c8c">' + esc(d.c) + ' ' + T('відгуків про магазин', 'отзывов о магазине') + '</div></div></div>' +
    d.items.map(function(x){ return '<div class="cs2-rev__item"><b>' + esc(x.n) + '</b> <span class="cs2-rev__stars" style="font-size:11px">★★★★★</span><small>' + esc(x.d) + '</small>' + esc(x.t) + '</div>'; }).join('') +
    '<a href="' + P + '/vidhuky-pro-mahazyn/'+'">' + T('Усі відгуки про магазин', 'Все отзывы о магазине') + ' ›</a></div>';
   empty.style.display = 'none'; empty.insertAdjacentHTML('afterend', h);
  }
  var c = cache('rev' + (ru ? 'ru' : 'ua')); if (c) { draw(c); return; }
  fetch(P + '/vidhuky-pro-mahazyn/', {credentials: 'same-origin'}).then(function(r){ return r.text(); }).then(function(html){
   var d = new DOMParser().parseFromString(html, 'text/html');
   var items = $$('.review-item', d).map(function(it){
    var t = ((it.querySelector('.review-item__body') || {}).textContent || '').replace(/\s+/g, ' ').trim();
    return {n: ((it.querySelector('.review-item__name') || {}).textContent || '').trim(), d: ((it.querySelector('.review-item__date') || {}).textContent || '').trim().replace(/\s+в\s+\d.*$/, ''), t: t.length > 170 ? t.slice(0, 165).replace(/\s\S*$/, '') + '…' : t};
   }).filter(function(x){ return x.t.length > 40 && x.n; }).slice(0, 2);
   var r = ((d.querySelector('.j-rating-value') || {}).textContent || '5.0').trim();
   var cnt = (((d.querySelector('.j-comments-count') || {}).textContent || '').match(/\d+/) || [''])[0];
   var o = {r: r, c: cnt, items: items}; cache('rev' + (ru ? 'ru' : 'ua'), o); draw(o);
  }).catch(function(){});
 }
 function description(){
  var dsc = $('.product-description'); if (!dsc || dsc.__cs2) return; dsc.__cs2 = 1; dsc.setAttribute('data-cs2', '1');
  var txt = dsc.querySelector('.product-description__text'); if (!txt) return;
  var brand = ''; var bm = $('.product__section--header a[href*="/brands/"], .product-title__brand, [itemprop="brand"] [itemprop="name"], meta[itemprop="brand"]');
  if (bm) brand = (bm.getAttribute('content') || bm.textContent || '').trim();
  var title = (($('h1') || {}).textContent || '').trim();
  if (!brand) { ['Stone Island','C.P. Company','Premiata','Goyard','Coach','Carhartt','Nike ACG','Nike','Moncler',"Arc'teryx",'Stussy','Off-White','Manto','Trapstar','The North Face','Palm Angels','Jordan'].some(function(b){ if (title.indexOf(b) > -1) { brand = b; return true; } return false; }); }
  var type = title.replace(brand, '').trim();
  var colorEl = $('.product__block--modifications .modification__item--active'); var color = colorEl ? (colorEl.getAttribute('title') || colorEl.getAttribute('aria-label') || '').trim() : '';
  if (!color) { var cn = $$('.product__column--right *').filter(function(x){ return x.children.length === 0 && /^(Колір|Цвет):/.test(x.textContent.trim()); })[0]; if (cn) color = cn.textContent.replace(/^(Колір|Цвет):\s*/, '').trim(); }
  var sizes = []; var sm = $$('.product__block--modifications .modification').filter(function(m){ return /Розмір|Размер/.test(((m.querySelector('.modification__title') || {}).textContent || '')); })[0];
  if (sm) sizes = $$('.modification__list a', sm).map(function(a){ return a.textContent.trim(); });
  var art = ''; var am = $$('.product__section--header *').filter(function(x){ return x.children.length === 0 && /Артикул/.test(x.textContent); })[0]; if (am) art = am.textContent.replace(/.*Артикул:?\s*/, '').trim();
  var rows = [[T('Бренд','Бренд'), brand], [T('Тип','Тип'), type.replace(/\s+,/g, ',')], [T('Колір','Цвет'), color], [T('Розміри','Размеры'), sizes.join(', ')], [T('Артикул','Артикул'), art]].filter(function(r){ return r[1]; });
  if (rows.length >= 2) { var t = el('table', 'cs2-chars', rows.map(function(r){ return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>'; }).join('')); dsc.appendChild(t); }
  if (txt.scrollHeight > 130) {
   dsc.classList.add('cs2-desc-wrap', 'cs2-closed');
   var b = el('button', 'cs2-more', T('Читати повністю ▾', 'Читать полностью ▾')); b.type = 'button';
   txt.parentNode.insertBefore(b, txt.nextSibling);
   b.addEventListener('click', function(){ var c = dsc.classList.toggle('cs2-closed'); b.textContent = c ? T('Читати повністю ▾', 'Читать полностью ▾') : T('Згорнути ▴', 'Свернуть ▴'); });
  }
 }
 function product(){
  if (!isProduct) return;
  setLooks(); deliveryDate(); sizeChart(); reviews(); description();
 }

 /* ===== 4. Кошик ===== */
 var XS_CATS = {tops: ['/holovni-ubory/kepku/', '/cholovichyi-odiah/shtany-karho/', '/vzuttia/krosivky/'], bottoms: ['/cholovichyi-odiah/futbolky/', '/holovni-ubory/kepku/', '/vzuttia/krosivky/'], shoes: ['/aksesuary/shkarpetky/', '/holovni-ubory/kepku/', '/sumky-ta-mesendzhery/'], other: ['/holovni-ubory/kepku/', '/cholovichyi-odiah/futbolky/', '/aksesuary/shkarpetky/']};
 function cartKind(titles){
  var t = titles.join(' ').toLowerCase();
  if (/кросівк|кроссовк|капці|тапк/.test(t)) return 'shoes';
  if (/штани|штаны|шорти|шорты|джинс/.test(t)) return 'bottoms';
  if (/худі|худи|кофт|світшот|свитшот|куртк|пуховик|жилет|овершот|вітрівк|ветровк|светр|свитер|футболк|олімпійк|олимпийк|бомбер/.test(t)) return 'tops';
  return 'other';
 }
 function crossSell(box, titles){
  var kind = cartKind(titles); if (box.__cs2k === kind) return; box.__cs2k = kind;
  var old = box.querySelector('.cs2-xs'); if (old) old.remove();
  var key = 'xs:' + kind + (ru ? 'ru' : '');
  function draw(items){
   if (!items || !items.length) return;
   var w = el('div', 'cs2-xs', '<h4>' + T('Доповніть образ', 'Дополните образ') + '</h4><div class="cs2-xs__row">' + items.map(function(x){ return '<a class="cs2-xs__it" href="' + x.u + '"><img loading="lazy" src="' + x.i + '" alt=""><span>' + x.t + '</span><b>' + x.p + '<i>+</i></b></a>'; }).join('') + '</div>');
   var rel = box.querySelector('.cart__related-goods'); if (rel) rel.classList.add('cs2-hidden');
   var anchor = box.querySelector('.cart__content') || box; anchor.appendChild(w);
  }
  var c = cache(key); if (c) { draw(c); return; }
  Promise.all(XS_CATS[kind].map(function(u){ return fetch(P + u, {credentials: 'same-origin'}).then(function(r){ return r.text(); }).then(function(h){
   var d = new DOMParser().parseFromString(h, 'text/html');
   return $$('li.goods__item', d).filter(function(li){ return /В наявності|В наличии/.test(li.textContent); }).slice(0, 2).map(function(li){
    var a = li.querySelector('a.catalog-card__image'); var im = li.querySelector('img'); var ss = (im && im.getAttribute('srcset') || '').split(',').map(function(s){ return s.trim().split(' ')[0]; }).filter(Boolean);
    return {u: a && a.getAttribute('href'), i: ss[1] || ss[0] || (im && im.getAttribute('src')), t: ((li.querySelector('.catalog-card__title') || {}).textContent || '').trim(), p: ((li.querySelector('.catalog-card__price') || {}).textContent || '').replace(/\s+/g, ' ').trim()};
   });
  }).catch(function(){ return []; }); })).then(function(r){ var items = [].concat.apply([], r).filter(function(x){ return x.u && x.i; }); cache(key, items); draw(items); });
 }
 function promoOff(){ return window.__csPromoOff ? window.__csPromoOff() : false; }
 /* 28.12.2026 (Артем 13:13, решение 2493, вариант В): корзина сама называет, что можно взять в подарок. С 1 января 2027 */
 function promo27(){ return (window.__csNow || Date.now()) >= Date.UTC(2026, 11, 31, 22) || location.hash === '#akciya-proba'; }
 function giftList(k){ var a = [T('шкарпетки', 'носки'), T('парфум', 'парфюм'), T('патч', 'патч'), T('чохол', 'чехол')].slice(0, k); return a.length > 1 ? a.slice(0, -1).join(', ') + T(' або ', ' или ') + a[a.length - 1] : a[0]; }
 function giftCount(c){ return c > 400 ? 4 : c > 300 ? 3 : c > 290 ? 2 : c >= 200 ? 1 : 0; }
 function sockMin(done){ var key = 'sockmin' + (ru ? 'ru' : ''), c = cache(key); if (c) return c.v; if (sockMin.q) return 0; sockMin.q = 1;
  fetch(P + '/aksesuary/shkarpetky/', {credentials: 'same-origin'}).then(function(r){ return r.text(); }).then(function(h){ var d = new DOMParser().parseFromString(h, 'text/html'), m = 0;
   $$('li.goods__item', d).forEach(function(li){ if (!/В наявності|В наличии/.test(li.textContent)) return; $$('.catalog-card__price', li).forEach(function(e){ (e.textContent.replace(/[\s\u00a0]/g, '').match(/\d+(?=грн)/g) || []).forEach(function(x){ x = +x; if (x && (!m || x < m)) m = x; }); }); });
   cache(key, {v: m}); done(); }).catch(function(){}); return 0; }
 function gift27(n, lo, lim, big, sock){
  var B = function(t){ return '<b>' + t + '</b>'; }, L = function(t){ return '<div style="margin-top:4px">' + t + '</div>'; }, add = 2 - Math.min(big, 2);
  var more = T(add === 1 ? 'Додайте річ від 200 грн, і шкарпетки будуть у подарунок' : 'Додайте 2 речі від 200 грн, і шкарпетки будуть у подарунок', add === 1 ? 'Добавьте вещь от 200 грн, и носки будут в подарок' : 'Добавьте 2 вещи от 200 грн, и носки будут в подарок');
  if (n >= 2) { var k = giftCount(lim); if (!k && sock && sock < lim) k = 1;
   return k ? '🎁 ' + B(T('У подарунок можна взяти: ', 'В подарок можно взять: ') + giftList(k)) + L(k > 1 ? T('Який саме — оберіть у менеджера', 'Какой именно — выберите у менеджера') : T('Які саме — оберіть у менеджера', 'Какие именно — выберите у менеджера')) : '🎁 ' + B(more); }
  if (n === 1 && lo < 200) return '🎁 ' + B(more);
  var rows = [[401, 4, ''], [301, 3, '301–400'], [291, 2, '291–300'], [200, 1, '200–290']].filter(function(r){ return n < 1 || r[1] <= giftCount(lo); });
  return '🎁 ' + B(n === 1 ? T('Додайте ще 1 річ, а третю візьміть у подарунок', 'Добавьте ещё 1 вещь, а третью возьмите в подарок') : T('Додайте 2 речі, а третю візьміть у подарунок', 'Добавьте 2 вещи, а третью возьмите в подарок')) +
   L(n === 1 ? T('Якщо друга річ коштує:', 'Если вторая вещь стоит:') : T('Якщо дешевша з двох коштує:', 'Если более дешёвая из двух стоит:')) +
   rows.map(function(r, i){ return '<div>' + B((i ? r[2] : T('від ', 'от ') + r[0]) + ' грн') + ' — ' + giftList(r[1]) + '</div>'; }).join(''); }
 function cart(){
  var box = $('#cart'); if (!box) return;
  $$('.cart__box', box).forEach(function(b){ if (/накопичувал|накопительн/i.test(b.textContent)) b.classList.add('cs2-loyal'); });
  var items = $$('.j-cart-product', box); if (!items.length) return;
  var n = 0, sale = 0, titles = [], pr = []; function isSale(x){ return [].some.call(x.querySelectorAll('[class*="__old"],[class*="--old"],[class*="old-price"],[class*="price-old"],del,s'), function(e){ return /\d/.test(e.textContent) && e.offsetParent !== null; }); }
  items.forEach(function(it){ var inp = it.querySelector('input'); var v = inp ? parseInt(inp.value, 10) : 1; v = v > 0 ? v : 1; var ce = $$('*', it).filter(function(e){ return !e.children.length && /^\s*\d[\d\s\u00a0]*грн\.?\s*$/.test(e.textContent); })[0], c = ce ? parseInt(ce.textContent.replace(/\D/g, ''), 10) || 0 : 0; /* цена за одну */ if (isSale(it)) sale++; else { n += v; for (var q = 0; q < Math.min(v, 2); q++) pr.push(c); } titles.push(((it.querySelector('.cart-item__link') || {}).textContent || '')); });
  var pg = box.querySelector('.cs2-prog');
  /* 27.12.2026 (Артем 21:13, решение 2493): подарок — аксессуар дешевле каждой из двух вещей; 29–31.12 акции нет */
  if (promoOff()) { if (pg) pg.remove(); crossSell(box.closest('.cart__container') || box, titles); return; }
  if (!pg) { pg = el('div', 'cs2-prog'); var at = box.querySelector('.cart__summary') || box.querySelector('.cart__content'); at.parentNode.insertBefore(pg, at); }
  pr.sort(function(a, b){ return b - a; }); var lim = pr.length > 1 ? pr[1] : 0;
  var sm = function(t){ return '<div class="cs2-prog__note" style="font-size:12px;opacity:.75;margin-top:4px">' + t + '</div>'; };
  var GL = T('парфум, чохол на iPhone, шкарпетки, термопатч або бежевий патч', 'парфюм, чехол на iPhone, носки, термопатч или бежевый патч');
  var note = (n >= 2 && lim ? '' : sm(T('Подарунок має бути дешевшим за кожну з двох речей', 'Подарок должен быть дешевле каждой из двух вещей'))) + (sale ? sm(T('Товари зі знижкою (SALE) в акції не беруть участі', 'Товары со скидкой (SALE) в акции не участвуют')) : '');
  var html = (n >= 2 ? '🎁 <b>' + T('Акція 1+1=3:', 'Акция 1+1=3:') + '</b> ' + T('оберіть у менеджера подарунок', 'выберите у менеджера подарок') + (lim ? T(', дешевший за ', ' дешевле ') + String(lim).replace(/(\d)(?=(\d{3})+$)/g, '$1 ') + ' грн' : '') + ': ' + GL
                    : '🎁 <b>' + T('Додайте ще 1 річ', 'Добавьте ещё 1 вещь') + '</b> — ' + T('і отримайте аксесуар у подарунок: ', 'и получите аксессуар в подарок: ') + GL) + note;
  var lo = pr[0] || 0, big = pr.filter(function(x){ return x >= 200; }).length, sock = lim && lim < 200 ? sockMin(function(){ pg.__sig = ''; cart(); }) : 0;
  if (promo27() && !(n && !lo)) html = gift27(n, lo, lim, big, sock) + (sale ? sm(T('Товари зі знижкою (SALE) в акції не беруть участі', 'Товары со скидкой (SALE) в акции не участвуют')) : '');
  var stp = Math.min(n, 2); if (promo27() && n > 1 && lo && !giftCount(lim) && !(sock && sock < lim)) stp = Math.min(big, 1);
  var w = Math.round(stp / 2 * 100);
  var sig = n + '|' + sale + '|' + lim + '|' + lo + '|' + big + '|' + sock + '|' + ru; if (pg.__sig !== sig) { pg.__sig = sig; pg.innerHTML = html + '<div class="cs2-prog__bar"><i style="width:' + w + '%"></i></div><div class="cs2-prog__meta"><span>' + stp + ' ' + T('з', 'из') + ' 2</span><span>' + T('подарунок', 'подарок') + ' 🎁</span></div>'; }
  crossSell(box.closest('.cart__container') || box, titles);
 }

 /* ===== 5. Меню ===== */
 function menu(){
  var vp = $('#menu .mm-viewport') || $('#start .mm-viewport'); if (!vp || vp.__cs2) return; vp.__cs2 = 1;
  var tiles = el('div', 'cs2-mtiles',
   '<a class="cs2-mtile" href="' + P + '/cholovichyi-odiah/'+'" style="background-image:url(https://cdn.jsdelivr.net/gh/aa-ua/caskade-ap@2ae9d3749eea901977d1e9dcf5e540b4ea0b598e/cs/tiles/menu/91085826968748.webp)"><span>' + T('ЧОЛОВІЧЕ', 'МУЖСКОЕ') + '</span><em>›</em></a>' +
   '<a class="cs2-mtile" href="' + P + '/zhinochyi-odiah/'+'" style="background-image:url(https://cdn.jsdelivr.net/gh/aa-ua/caskade-ap@2ae9d3749eea901977d1e9dcf5e540b4ea0b598e/cs/tiles/menu/85229676901851.webp)"><span>' + T('ЖІНОЧЕ', 'ЖЕНСКОЕ') + '</span><em>›</em></a>');
  var btns = el('div', 'cs2-mbtns', '<a href="' + P + '/katalog/filter/icons=3/">' + T('Новинки', 'Новинки') + '</a><a href="' + P + '/brands/'+'">' + T('Бренди', 'Бренды') + '</a><a class="sale" href="' + P + '/sale/'+'">SALE</a>');
  vp.insertBefore(btns, vp.firstChild); vp.insertBefore(tiles, vp.firstChild);
  var soc = $$('#menu .social__link').map(function(a){ var nm = a.getAttribute('aria-label') || a.title || 'Соцмережа'; if (/t\.me\//.test(a.href)) nm = T('Telegram-канал', 'Telegram-канал'); return '<a href="' + a.href + '" target="_blank" rel="noopener">' + nm + '</a>'; });
  var hours = (($('#menu .timetable__text') || {}).textContent || '').replace(/\s+/g, ' ').trim();
  var s = el('div', 'cs2-msoc', '<a href="' + TG + '" target="_blank" rel="noopener"><span style="width:20px;height:20px;display:inline-block">' + TGI + '</span>@caskade01</a>' + soc.join('') + (hours ? '<a href="' + P + '/kontaktna-informatsiya/'+'">🕘 ' + hours.replace(/Ми відкриті|Мы открыты/i, '').trim() + '</a>' : ''));
  vp.insertBefore(s, btns.nextSibling);
 }

 /* ===== 6. Кнопка Telegram ===== */
 function tgButton(){
  if ($('.cs2-tg') || /\/checkout|\/order/.test(path)) return;
  var b = el('a', 'cs2-tg', (isProduct ? '<span class="cs2-tg__bub">' + T('Питання по розміру?', 'Вопрос по размеру?') + '</span>' : '') + '<span class="cs2-tg__ic">' + TGI + '</span>');
  b.href = TG; b.target = '_blank'; b.rel = 'noopener'; b.setAttribute('aria-label', 'Telegram');
  if (!isProduct || !mob) b.classList.add('cs2-noshift');
  D.body.appendChild(b);
  var bub = b.querySelector('.cs2-tg__bub'); if (bub) setTimeout(function(){ bub.style.opacity = '0'; setTimeout(function(){ bub.style.display = 'none'; }, 450); }, 7000);
 }

 /* ===== 7. Сторінка 404 ===== */
 function page404(){
  var box = $('.error-page__info'); if (!box || box.__cs2) return; box.__cs2 = 1;
  var w = el('div', 'cs2-404',
   '<p style="margin-top:8px;color:#666">' + T('Можливо, товар уже продали або посилання змінилось. Знайдіть потрібне тут:', 'Возможно, товар уже продан или ссылка изменилась. Найдите нужное здесь:') + '</p>' +
   '<form action="' + P + '/katalog/search/'+'" method="get"><input name="q" placeholder="' + T('Бренд, річ, колір…', 'Бренд, вещь, цвет…') + '" autocomplete="off"><button type="submit">' + T('Знайти', 'Найти') + '</button></form>' +
   '<div class="cs2-chips"><a href="' + P + '/cholovichyi-odiah/kofty/'+'">' + T('Кофти','Кофты') + '</a><a href="' + P + '/cholovichyi-odiah/kurtky/'+'">' + T('Куртки','Куртки') + '</a><a href="' + P + '/cholovichyi-odiah/shtany/'+'">' + T('Штани','Штаны') + '</a><a href="' + P + '/vzuttia/krosivky/'+'">' + T('Кросівки','Кроссовки') + '</a><a href="' + P + '/sumky-ta-mesendzhery/'+'">' + T('Сумки','Сумки') + '</a><a href="' + P + '/brands/'+'">' + T('Бренди','Бренды') + '</a><a class="sale" href="' + P + '/sale/'+'">SALE</a></div>' +
   '<a href="' + TG + '" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:10px;color:#323131;text-decoration:none;font-size:14px"><span style="width:28px;height:28px">' + TGI + '</span>' + T('Не знайшли? Напишіть нам у Telegram', 'Не нашли? Напишите нам в Telegram') + '</a>');
  var p = box.querySelector('.error-page__text'); (p || box).parentNode.insertBefore(w, (p || box).nextSibling);
  if (p) p.style.display = 'none';
 }

 /* ===== 8. Низ сайту (телефон) ===== */
 function footer(){
  var base = $('.footer__base'); if (!base || base.__cs2) return; base.__cs2 = 1;
  var soc = $$('#menu .social__link, .footer .social__link').map(function(a){ return [a.href, a.getAttribute('aria-label') || a.title || '']; }).filter(function(x, i, arr){ return arr.findIndex(function(y){ return y[0] === x[0]; }) === i; });
  var maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Caskade Store ТЦ Вавилон Дніпро');
  var f = el('div', 'cs2-foot',
   '<div class="cs2-foot__shop">📍 ' + T('Магазин у Дніпрі', 'Магазин в Днепре') + '<small>' + T('ТЦ Вавілон · щодня 9:00–21:00', 'ТЦ Вавилон · ежедневно 9:00–21:00') + '</small><div class="cs2-foot__btns"><a href="' + maps + '" target="_blank" rel="noopener">' + T('Маршрут', 'Маршрут') + '</a><a href="tel:+380662411521">' + T('Подзвонити', 'Позвонить') + '</a><a href="' + TG + '" target="_blank" rel="noopener">Telegram</a></div></div>' +
   '<a class="cs2-foot__tg" href="' + TGCH + '" target="_blank" rel="noopener"><span style="width:34px;height:34px;flex:none">' + TGI + '</span><span><b>' + T('Новинки першими', 'Новинки первыми') + '</b><br>' + T('наш Telegram-канал', 'наш Telegram-канал') + '</span><span style="margin-left:auto;font-size:20px">›</span></a>' +
   (soc.length ? '<div class="cs2-foot__soc">' + soc.map(function(s){ return '<a href="' + s[0] + '" target="_blank" rel="noopener">' + (s[1] || 'Соцмережа') + '</a>'; }).join('') + '</div>' : '') +
   '<div class="cs2-foot__links"><a href="' + P + '/oplata-i-dostavka/'+'">' + T('Оплата і доставка', 'Оплата и доставка') + '</a><a href="' + P + '/obmin-ta-povernennya/'+'">' + T('Обмін 14 днів', 'Обмен 14 дней') + '</a><a href="' + P + '/vidhuky-pro-mahazyn/'+'">' + T('Відгуки (4.9 ★)', 'Отзывы (4.9 ★)') + '</a><a href="' + P + '/kontaktna-informatsiya/'+'">' + T('Контакти', 'Контакты') + '</a></div>' +
   '<div class="cs2-foot__pay"><span>VISA</span><span>Mastercard</span><span>Apple Pay</span><span>Google Pay</span><span>' + T('Післяплата', 'Наложенный платёж') + '</span></div>');
  base.parentNode.insertBefore(f, base);
 }

 /* ===== запуск ===== */
 function run(){ safe(catalog); safe(product); safe(cart); safe(menu); safe(page404); if (mob) safe(footer); }
 function start(){ run(); safe(tgButton); var t; new MutationObserver(function(){ if (t) return; t = requestAnimationFrame(function(){ t = 0; run(); }); }).observe(D.body, {childList: true, subtree: true}); }
 if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
}catch(e){window.console&&console.warn('cs-bottom 5',e)}

/* ===== 06. меню SALE тепер стилями в head ===== */
try{
(function(){
 if (window.__csHome) return; window.__csHome = true;
 var D = document, W = window;
 var p = location.pathname;
 var ru = (D.documentElement.lang || '').indexOf('ru') === 0, P = ru ? '/ru' : '';
 var mob = W.matchMedia && W.matchMedia('(max-width: 767px)').matches;
 function saleMenu(){ return; /* меню SALE тепер стилями в head */
  var menu = D.querySelector('.products-menu__container'); if (!menu || menu.querySelector('.csh-menu-sale')) return;
  var st = D.createElement('style'); st.textContent = '.products-menu__title-link{font-weight:600!important}.csh-menu-sale .products-menu__title-link{color:#c4302b!important;background:none!important;padding:0!important}.productsMenu-submenu{padding:24px 28px!important}.productsMenu-submenu-w{width:auto!important;min-width:600px}.productsMenu-submenu-a,.productsMenu-submenu-t{font-size:17px!important;font-weight:700!important}.productsMenu-submenu-i{margin-bottom:6px!important;padding-bottom:0!important}.productsMenu-list{margin-top:2px!important}.productsMenu-list a{font-size:15px!important;line-height:1.55!important}.productsMenu-list a:hover,.productsMenu-submenu-a:hover{color:#c4302b!important}.csh-hide{display:none!important}'; D.head.appendChild(st);
  var li = D.createElement('li'); li.className = 'products-menu__item csh-menu-sale'; li.innerHTML = '<div class="products-menu__title"><a class="products-menu__title-link" href="' + P + '/sale/'+'">SALE</a></div>';
  [].slice.call(menu.querySelectorAll('.products-menu__item')).forEach(function(x){ if (/^\s*SALE\s*$/i.test((x.querySelector('.products-menu__title') || {}).textContent || '')) x.classList.add('csh-hide'); });
  menu.appendChild(li);
 }
 if (!mob) { if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', saleMenu); else saleMenu(); }
 if (!(p === '/' || p === '/ru/' || p === '/ru')) return;
 var IMG = window.__csHomeImg || {};
 function T(u, r){ return ru ? r : u; }
 function $(s, r){ return (r || D).querySelector(s); }
 function $$(s, r){ return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
 function el(t, c, h){ var e = D.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
 D.documentElement.classList.add('csh', mob ? 'csh-m' : 'csh-d');
 var css = '' +
 '.csh-strip{background:#9c7f66;color:#fff;text-align:center;font:500 12px/30px Jost,"Helvetica Neue",Arial,sans-serif;letter-spacing:.02em;padding:0 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
 '.csh-strip b{font-weight:700}' +
 '.csh-m .csh-strip span{display:none}' +
 '.csh-m .csh-strip{font-size:10.5px;line-height:26px;position:fixed;top:0;left:0;right:0;z-index:1001}' +
 '.csh-m header.header{top:26px!important}' +
 '.csh-m .page{padding-top:90px!important}' +
 '.csh-wrap{max-width:1240px;margin:0 auto;padding:0 12px}' +
 '.csh-sr{display:flex;align-items:center;gap:8px;margin:10px 12px 8px;border:1.5px solid #1d1b19;border-radius:12px;padding:10px 12px;font-size:14px;color:#777;cursor:text;background:#fff}' +
 '.csh-tiles{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:8px;padding:0 12px}' +
 '.csh-d .csh-tiles{gap:10px;padding:0;margin-top:12px}' +
 '.csh-tile{position:relative;display:block;overflow:hidden;border-radius:10px;background:#ece9e4 center 18%/cover no-repeat;text-decoration:none}' +
 '.csh-m .csh-tile{aspect-ratio:3/4}' +
 '.csh-d .csh-tile{height:300px;border-radius:4px}' +
 '.csh-tile b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:700 15px Jost,"Helvetica Neue",Arial,sans-serif;letter-spacing:2px;text-transform:uppercase;text-shadow:0 1px 12px rgba(0,0,0,.45);background:rgba(0,0,0,.14)}' +
 '.csh-d .csh-tile b{font-size:28px;letter-spacing:4px}' +
 '.csh-tile:hover b{background:rgba(0,0,0,.24)}' +
 '.csh-tk{overflow:hidden;border-top:1px solid #eee;border-bottom:1px solid #eee;background:#fff;margin-top:10px;position:relative}' +
 '.csh-tk:before,.csh-tk:after{content:"";position:absolute;top:0;bottom:0;width:30px;z-index:2}' +
 '.csh-tk:before{left:0;background:linear-gradient(90deg,#fff,transparent)}.csh-tk:after{right:0;background:linear-gradient(270deg,#fff,transparent)}' +
 '.csh-tk__in{display:flex;align-items:center;width:max-content;animation:cshTk 48s linear infinite}' +
 '.csh-tk:hover .csh-tk__in{animation-play-state:paused}' + '.csh-tk__in{opacity:0;transition:opacity .4s ease;will-change:transform}.csh-tk.cs-ok .csh-tk__in{opacity:1}' +
 '.csh-tk a{flex:none;display:flex;align-items:center;justify-content:center;padding:0 22px;height:64px}' +
 '.csh-d .csh-tk a{padding:0 38px;height:84px}' +
 '.csh-tk img{max-height:38px;max-width:118px;width:auto;height:auto;filter:none!important;opacity:1!important}' +
 '.csh-d .csh-tk img{max-height:50px;max-width:150px}' +
 '@keyframes cshTk{from{transform:translateX(0)}to{transform:translateX(-50%)}}' +
 '.csh-cats{display:flex;gap:6px;padding:10px 12px 0;overflow-x:auto;scrollbar-width:none}' +
 '.csh-cats::-webkit-scrollbar{display:none}' +
 '.csh-d .csh-cats{display:grid;grid-template-columns:repeat(8,1fr);gap:10px;padding:0;margin-top:16px;overflow:visible}' +
 '.csh-cat{flex:0 0 86px;height:100px;border-radius:8px;background:#f6f0e1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:6px 4px;text-decoration:none}' +
 '.csh-d .csh-cat{height:170px;border-radius:6px;padding:10px 8px;transition:transform .15s}' +
 '.csh-d .csh-cat:hover{transform:translateY(-3px)}' +
 /* 27.12 21:11 Артем: без рамок */ 'html body .csh-cats .csh-cat.csh-cat{border:0!important;box-shadow:none!important}' +
 '.csh-cat i{flex:none;width:72px;height:72px;background-repeat:no-repeat;background-size:800% 100%;margin:auto 0 2px}' +
 '.csh-d .csh-cat i{width:128px;height:128px}' +
 '.csh-cat span{font:700 9.5px Jost,"Helvetica Neue",Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:#2b2724;margin-top:4px}' +
 '.csh-d .csh-cat span{font-size:12px;margin-top:8px}' +
 '.csh-hide{display:none!important}' +
 '.csh-m .csh-new{margin-top:6px}' +
 '.csh-m .csh-new .heading{display:flex;justify-content:space-between;align-items:baseline}' +
 '.csh-m .csh-new .carousel__wrapper{scroll-behavior:smooth}' +
 '.csh-m .csh-new .carousel__item{flex:0 0 46%!important;width:46%!important;max-width:none!important}' +
 '.csh-tk img{max-width:none!important;max-height:none!important}';
 D.head.appendChild(el('style', '', css));

 var STRIP = window.__csPromoOff && window.__csPromoOff() ? '<b>' + T('Новорічна акція', 'Новогодняя акция') + '</b> · ' + T('знижки до −50%', 'скидки до −50%') + ' · ' + T('29–31 грудня', '29–31 декабря')
  : '<b>' + T('Акція 1+1=3', 'Акция 1+1=3') + '</b> · ' + T('купуйте 2 речі — аксесуар у подарунок', 'покупайте 2 вещи — аксессуар в подарок') + '<span style="opacity:.85">: ' + T('парфум, чохол на iPhone, шкарпетки, термопатч або бежевий патч', 'парфюм, чехол на iPhone, носки, термопатч или бежевый патч') + '</span>';
 var TILES = [
  [T('Чоловіче', 'Мужское'), P + '/cholovichyi-odiah/', 'https://aa-ua.github.io/caskade-ap/cs/tiles/home_men_1612c.webp'],
  [T('Жіноче', 'Женское'), P + '/zhinochyi-odiah/', 'https://aa-ua.github.io/caskade-ap/cs/tiles/home_women_1612c.webp']
 ];

 var CATS = [
  ['kurtky', T('Куртки', 'Куртки'), '/cholovichyi-odiah/kurtky/'],
  ['kofty', T('Кофти', 'Кофты'), '/cholovichyi-odiah/kofty/'],
  ['shtany', T('Штани', 'Штаны'), '/cholovichyi-odiah/shtany/'],
  ['futbolky', T('Футболки', 'Футболки'), '/cholovichyi-odiah/futbolky/'],
  ['shorty', T('Шорти', 'Шорты'), '/cholovichyi-odiah/shorty/'],
  ['krosivky', T('Кросівки', 'Кроссовки'), '/vzuttia/krosivky/'],
  ['sumky', T('Сумки', 'Сумки'), '/sumky-ta-mesendzhery/'],
  ['kepky', T('Кепки', 'Кепки'), '/holovni-ubory/kepku/']
 ];
 function tiles(){
  var t = el('div', 'csh-tiles'); t.style.setProperty('--n', TILES.length);
  t.innerHTML = TILES.map(function(x){ return '<a class="csh-tile" href="' + x[1] + '" style="background-image:url(' + x[2] + ')"><b>' + x[0] + '</b></a>'; }).join('');
  if (IMG.junior) { t.style.setProperty('--n', TILES.length + 1); var j = el('a', 'csh-tile csh-jr', '<b>Junior</b>'); j.href = P + '/junior/'; j.style.backgroundImage = 'url(' + IMG.junior + ')'; t.appendChild(j); }
  return t;
 }
 function cats(){
  var c = el('div', 'csh-cats');
  var SPR = window.__csHomeSprite || '/content/images/16/1600x200l90nn0/69868196627494.webp';
  c.innerHTML = CATS.map(function(x, k){ return '<a class="csh-cat" href="' + P + x[2] + '"><i style="background-image:url(' + SPR + ');background-position:' + (k * 100 / 7).toFixed(3) + '% 0"></i><span>' + x[1] + '</span></a>'; }).join('');
  return c;
 }
 function ticker(imgs){
  /* 10.12.2026 Claude (Рішення 1988): у бігучому рядку лише бренди речей, як на 25.11 — без парфумів і без нових */
  var TK_OK = ['stone-island','c.p.-company','premiata','coach','carhartt','manto','trapstar','stussy','guess','patagonia','arcteryx','dickies','new-balance','moncler','nike','dior','goyard'];
  var tkKey = function(b){ var m = String(b.h || '').match(/([^\/]+)\/?$/); return m ? m[1] : ''; };
  imgs = imgs.filter(function(b){ return TK_OK.indexOf(tkKey(b)) >= 0; }).sort(function(a, b){ return TK_OK.indexOf(tkKey(a)) - TK_OK.indexOf(tkKey(b)); });
  if (!imgs.length) return null;
  var tk = el('div', 'csh-tk'); setTimeout(function(){tk.classList.add('cs-ok');},2500); var inner = el('div', 'csh-tk__in');
  var html = imgs.map(function(b){ return '<a href="' + b.h + '"><img src="' + b.s + '" alt="' + b.a + '" loading="lazy"></a>'; }).join('');
  inner.innerHTML = html + html; tk.appendChild(inner);
  $$('img', inner).forEach(normLogo);
  return tk;
 }
 var LOGO = {}; function tkReady(im){var tk=im.closest&&im.closest('.csh-tk');if(!tk||tk.classList.contains('cs-ok'))return;var all=tk.querySelectorAll('img'),n=0;for(var i=0;i<all.length;i++)if(all[i].style.width)n++;if(n>=all.length)tk.classList.add('cs-ok');} /* 2171: рядок брендів з'являється, коли всі логотипи готові — без порожніх місць */
 function normLogo(img){
  var src = img.getAttribute('src'), A = mob ? 2300 : 4000, HMAX = mob ? 42 : 58, WMAX = mob ? 120 : 170;
  function size(r, data){ var h = Math.sqrt(A / r), w = h * r; if (h > HMAX) { h = HMAX; w = h * r; } if (w > WMAX) { w = WMAX; h = w / r; } if (data) img.src = data; img.style.height = Math.round(h) + 'px'; img.style.width = Math.round(w) + 'px'; tkReady(img); }
  function go(){
   if (LOGO[src]) { size(LOGO[src].r, LOGO[src].d); return; }
   var ck = 'csLogo4:' + src;
   try { var sv = localStorage.getItem(ck); if (sv) { sv = JSON.parse(sv); LOGO[src] = sv; size(sv.r, sv.d); return; } } catch(e) {}
   try {
    var W0 = img.naturalWidth, H0 = img.naturalHeight; if (!W0 || !H0) return;
    var s = Math.min(1, 320 / Math.max(W0, H0)), W = Math.max(1, Math.round(W0 * s)), H1 = Math.max(1, Math.round(H0 * s));
    var c = D.createElement('canvas'); c.width = W; c.height = H1; var x = c.getContext('2d'); x.drawImage(img, 0, 0, W, H1);
    var px = x.getImageData(0, 0, W, H1).data, x0 = W, y0 = H1, x1 = -1, y1 = -1;
    for (var y = 0; y < H1; y++) for (var i = 0; i < W; i++) { var k = (y * W + i) * 4; if (px[k + 3] > 24 && (px[k] + px[k + 1] + px[k + 2]) < 705) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    if (x1 < x0) { LOGO[src] = {r: W0 / H0}; size(W0 / H0); return; }
    var fx = W0 / W, fy = H0 / H1, sx = Math.max(0, Math.floor(x0 * fx)), sy = Math.max(0, Math.floor(y0 * fy)), sw = Math.min(W0 - sx, Math.ceil((x1 - x0 + 1) * fx)), sh = Math.min(H0 - sy, Math.ceil((y1 - y0 + 1) * fy));
    var r = sw / sh, oh = Math.min(sh, HMAX * 3), ow = Math.round(oh * r); if (ow > WMAX * 3) { ow = WMAX * 3; oh = Math.max(1, Math.round(ow / r)); }
    var c2 = D.createElement('canvas'); c2.width = ow; c2.height = oh; c2.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, ow, oh);
    try{var x2=c2.getContext('2d'),id=x2.getImageData(0,0,ow,oh),q=id.data;for(var j=0;j<q.length;j+=4){var mn=Math.min(q[j],q[j+1],q[j+2]),al=(255-mn)/255;if(al<1){if(al<=0.004){q[j+3]=0}else{q[j]=Math.round((q[j]-mn)/al);q[j+1]=Math.round((q[j+1]-mn)/al);q[j+2]=Math.round((q[j+2]-mn)/al);q[j+3]=Math.round(q[j+3]*al)}}}x2.putImageData(id,0,0)}catch(e){} /* 2171: білий фон логотипу → прозорий (New Balance та ін.) */ var dt = c2.toDataURL('image/webp', 0.92); if (dt.indexOf('data:image/webp') !== 0) dt = c2.toDataURL('image/png');
    LOGO[src] = {r: r, d: dt}; size(r, dt);
    try { localStorage.setItem(ck, JSON.stringify(LOGO[src])); } catch(e) {}
   } catch(e) { size(img.naturalWidth / img.naturalHeight || 3); }
  }
  img.loading = 'eager';
  if (img.complete && img.naturalWidth) go(); else img.addEventListener('load', go, {once: true});
 }
 function brandImgs(sel){
  return $$(sel).map(function(img){ var a = img.closest('a'); var s = img.getAttribute('data-src') || img.getAttribute('src') || ''; var ss = (img.getAttribute('data-srcset') || img.getAttribute('srcset') || '').split(',').map(function(x){ return x.trim().split(' ')[0]; }).filter(Boolean); return {h: a ? a.getAttribute('href') : '#', s: ss[ss.length - 1] || s, a: img.alt || ''}; }).filter(function(b){ return b.s; });
 }
 function mobile(){
  var main = $('main') || $('.main'); if (!main || main.__csh) return; main.__csh = 1;
  var hd = $('header.header') || $('.header');
  var strip = el('div', 'csh-strip', STRIP); D.body.insertBefore(strip, D.body.firstChild);
  var top = el('div', 'csh-top');
  var sr = el('div', 'csh-sr', '<span style="font-size:16px">⌕</span> ' + T('Пошук: бренд, модель, артикул', 'Поиск: бренд, модель, артикул'));
  sr.addEventListener('click', function(){ var b = $('.search__toggle .btn, a[href="#search-results"]'); if (b) { ['mousedown','mouseup','click'].forEach(function(t){ b.dispatchEvent(new MouseEvent(t, {bubbles: true, cancelable: true})); }); } setTimeout(function(){ var i = $('input[name="q"]'); if (i) i.focus(); }, 250); });
  top.appendChild(sr); top.appendChild(tiles());
  var br = $('section.brands'); var imgs = brandImgs('section.brands img');
  var tk = ticker(imgs); if (tk) top.appendChild(tk);
  top.appendChild(cats());
  main.insertBefore(top, main.firstChild);
  /* 19.10: old banners switched off in admin */
  var cn = $('.catalog-navigation'); if (cn) cn.classList.add('csh-hide');
  if (br) br.classList.add('csh-hide');
  var sf = $$('section.storefront').filter(function(s){ return /Новинк/.test(s.textContent); })[0];
  if (sf) {
   sf.classList.add('csh-new'); top.parentNode.insertBefore(sf, top.nextSibling);
   var h = sf.querySelector('h2.heading'); if (h && !h.querySelector('a')) h.insertAdjacentHTML('beforeend', '<a href="' + P + '/katalog/filter/icons=3/" style="font-size:12px;font-weight:400;text-decoration:underline;color:#323131">' + T('Усі', 'Все') + '</a>');
   var wr = sf.querySelector('.carousel__wrapper');
   if (wr) {
    var paused = false; ['touchstart','mousedown'].forEach(function(t){ wr.addEventListener(t, function(){ paused = true; clearTimeout(wr.__t); wr.__t = setTimeout(function(){ paused = false; }, 6000); }, {passive: true}); });
    setInterval(function(){
     if (paused || D.hidden) return;
     var it = wr.querySelector('.carousel__item'); if (!it) return;
     var step = it.getBoundingClientRect().width + 8;
     if (wr.scrollLeft + wr.clientWidth >= wr.scrollWidth - 5) wr.scrollLeft = 0; else wr.scrollLeft += step;
    }, 3000);
   }
  }
 }
 function desktop(){
  var main = $('main') || $('.main'); if (!main || main.__csh) return; main.__csh = 1;
  var strip = el('div', 'csh-strip', STRIP); D.body.insertBefore(strip, D.body.firstChild);
  var top = el('div', 'csh-wrap csh-top');
  top.appendChild(tiles());
  var imgs = brandImgs('.frontBrands-list img'); var tk = ticker(imgs); if (tk) top.appendChild(tk);
  top.appendChild(cats());
  main.insertBefore(top, main.firstChild);
  /* 19.10: old banners switched off in admin */
  var fb = $('section.frontBrands'); if (fb) fb.classList.add('csh-hide');
  var fc = $('section.frontCategories'); if (fc) fc.classList.add('csh-hide');
 }
 function run(){ try { if (mob) mobile(); else desktop(); } catch(e){ if (W.console) console.warn('csh', e); } D.documentElement.classList.add('csh-ready'); }
 if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', run); else run();
})();
}catch(e){window.console&&console.warn('cs-bottom 6',e)}

/* ===== 07. __csDesk ===== */
try{
(function(){
 if (window.__csDesk) return; window.__csDesk = true;
 var D = document, W = window;
 if (!D.documentElement.classList.contains('csd')) return;
 var COL = ['Чорний','Сірий','Білий','Зелений','Синій','Блакитний','Коричневий','Темно-сірий','Рожевий','Помаранчевий','Червоний','Жовтий','Бузковий','Фіолетовий','Мультиколор','Золотий','Бежевий','Хакі','Бордовий'];
 var SORT = {'за популярністю':'Популярні','по популярности':'Популярные','спочатку дешевше':'Спочатку дешевші','сначала дешевле':'Сначала дешевле','спочатку дорожчі':'Спочатку дорожчі','сначала дороже':'Сначала дороже','за назвою':'За назвою','по названию':'По названию'};
 var BR_TOP = 6;
 var CN = {'Темно-сірий':'Темно-сір.','Мультиколор':'Мульти','Фіолетовий':'Фіолет.','Помаранчевий':'Помаранч.','Коричневий':'Коричн.','Фиолетовый':'Фиолет.','Оранжевый':'Оранж.','Коричневый':'Коричн.'};
 var st; try { st = JSON.parse(sessionStorage.getItem('csdOpen') || '{}'); } catch(e){ st = {}; }
 function save(){ try { sessionStorage.setItem('csdOpen', JSON.stringify(st)); } catch(e){} }
 function cnt(a){ var s = a.querySelector('.filter-count'); return s ? parseInt(s.textContent, 10) || 0 : 0; }
 function ttl(a){ var s = a.querySelector('.filter-title'); return s ? s.textContent.trim() : (a.getAttribute('title') || '').trim(); }
 function hdr(s){ return s.querySelector('.filter-section-h'); }

 function brands(s){
  var ul = s.querySelector('.filter-lv1'); if (!ul) return;
  var li = [].slice.call(ul.children).filter(function(x){ return x.tagName === 'LI'; });
  li.sort(function(a, b){
   var A = a.querySelector('.filter-check'), B = b.querySelector('.filter-check');
   var da = A && A.classList.contains('__disabled') ? 1 : 0, db = B && B.classList.contains('__disabled') ? 1 : 0;
   if (da !== db) return da - db;
   return cnt(B) - cnt(A);
  });
  li.forEach(function(x){ ul.appendChild(x); });
  if (li.length > BR_TOP + 2) {
   var anyHidActive = false;
   li.forEach(function(x, i){ if (i >= BR_TOP) { x.classList.add('csd-hid'); if (x.querySelector('.__active')) anyHidActive = true; } });
   var srch = s.querySelector('.filter-search'); if (srch) srch.classList.add('csd-hid');
   if (anyHidActive || st.allBr) { li.forEach(function(x){ x.classList.remove('csd-hid'); }); if (srch) srch.classList.remove('csd-hid'); return; }
   var b = D.createElement('button'); b.type = 'button'; b.className = 'csd-more';
   b.textContent = 'Усі бренди (' + li.length + ')';
   b.addEventListener('click', function(){ li.forEach(function(x){ x.classList.remove('csd-hid'); }); if (srch) srch.classList.remove('csd-hid'); b.remove(); });
   ul.parentNode.appendChild(b);
  } else {
   var sr = s.querySelector('.filter-search'); if (sr && li.length <= 8) sr.classList.add('csd-hid');
  }
 }
 function sizes(s){
  var ul = s.querySelector('.filter-lv1'); if (!ul) return;
  var SZ = ['XXS','XS','S','M','L','XL','XXL','3XL','4XL','5XL','6XL'];
  var li = [].slice.call(ul.children).filter(function(x){ return x.tagName === 'LI'; });
  function k(x){ var t = ttl(x).toUpperCase(); var i = SZ.indexOf(t); if (i > -1) return i; var n = parseFloat(t.replace(',', '.')); if (!isNaN(n)) return 100 + n; return 1000; }
  li.sort(function(a, b){ return k(a) - k(b); });
  li.forEach(function(x){ ul.appendChild(x); });
 }
 function colors(s){
  var box = s.querySelector('.filter-color-list'); if (!box) return;
  var a = [].slice.call(box.querySelectorAll('a.filter-color-i'));
  a.forEach(function(x){
   if (!x.querySelector('.csd-cn')) { var n = D.createElement('span'); n.className = 'csd-cn'; var t = ttl(x); n.textContent = CN[t] || (t.length > 10 ? t.slice(0, 8) + '.' : t); x.appendChild(n); }
  });
  a.sort(function(x, y){
   var i = COL.indexOf(ttl(x)), j = COL.indexOf(ttl(y));
   if (i < 0) i = 99; if (j < 0) j = 99; return i - j;
  });
  a.forEach(function(x){ box.appendChild(x); });
 }
 function chips(box){
  var old = D.querySelector('.csd-chips'); if (old) old.remove();
  var cur = box.querySelector('.filter-current'); if (!cur) return;
  var sec = cur.closest('.filter-section'); if (sec) sec.classList.add('csd-hid');
  var items = [].slice.call(cur.querySelectorAll('a.filter-current-i'));
  if (!items.length) return;
  var wrap = D.createElement('div'); wrap.className = 'csd-chips';
  items.forEach(function(a){ var c = D.createElement('a'); c.href = a.getAttribute('href'); c.rel = 'nofollow'; c.textContent = a.textContent.replace(/\s+/g, ' ').trim(); wrap.appendChild(c); });
  var cl = cur.querySelector('a.filter-clear');
  if (cl) { var r = D.createElement('a'); r.href = cl.getAttribute('href'); r.rel = 'nofollow'; r.className = 'csd-reset'; r.textContent = (D.documentElement.lang || '').indexOf('ru') === 0 ? 'Сбросить все' : 'Скинути все'; wrap.appendChild(r); }
  var row = D.querySelector('.catalog__top-row');
  if (row && row.parentNode) row.parentNode.insertBefore(wrap, row.nextSibling);
 }
 function top(){
  var h = D.querySelector('.catalog__top-row h1.main-h');
  if (h && !h.querySelector('.csd-h-f')) {
   var txt = h.textContent; var m = txt.match(/^(.*?)\s+((Розмір|Колір|Бренд|Ціна|Размер|Цвет|Цена|Стікери|Наявність)\s*:.*)$/);
   if (m) { var bm = m[2].match(/^(Бренд)\s*:\s*([^,;:]+)$/); if (bm) { h.textContent = m[1] + ' ' + bm[2].trim(); } else { h.textContent = m[1]; var sp = D.createElement('span'); sp.className = 'csd-h-f'; sp.textContent = ' ' + m[2]; h.appendChild(sp); } }
  }
  if (h && !h.querySelector('.csd-back')) {
   var cr = D.querySelectorAll('.catalog__top .breadcrumbs a[href]'); var lb = cr.length > 1 ? cr[cr.length - 1] : null;
   if (lb) { var bk = D.createElement('a'); bk.className = 'csd-back'; bk.href = lb.getAttribute('href'); bk.title = lb.textContent.trim(); bk.setAttribute('aria-label', 'Назад: ' + bk.title); h.insertBefore(bk, h.firstChild); }
  }
  if (h) h.setAttribute('data-csd', '1');
  [].slice.call(D.querySelectorAll('.catalog-sorting__selected, .catalog-sorting__item')).forEach(function(b){
   var t = b.textContent.trim(); if (SORT[t]) b.textContent = SORT[t];
  });
  [].slice.call(D.querySelectorAll('.catalog-sorting:not([data-csd])')).forEach(function(x){ x.setAttribute('data-csd', '1'); });
 }
 function enh(){
  var box = D.querySelector('section.filter');
  top();
  if (!box || box.getAttribute('data-csd')) return;
  box.setAttribute('data-csd', '1');
  [].slice.call(box.querySelectorAll('.filter-section')).forEach(function(s){
   var id = s.getAttribute('data-filter-id') || (s.querySelector('form') ? 'price' : (s.classList.contains('__promo') ? 'promo' : 'x'));
   if (id === '5382') brands(s);
   if (id === '5762') colors(s);
   if (id === '5756') sizes(s);
   var h = hdr(s); if (!h || id === 'promo') return;
   var act = [].slice.call(s.querySelectorAll('a.__active')).map(ttl);
   if (id === 'price') {
    var f = s.querySelector('form'); var u = f ? (f.getAttribute('data-url') || '') : '';
    if (/price=\d/.test(location.pathname)) act = ['✓'];
   }
   if (act.length && !h.querySelector('.csd-v')) { var v = D.createElement('span'); v.className = 'csd-v'; v.textContent = act.length > 2 ? act.length + ' обрано' : act.join(', '); h.appendChild(v); }
   if ((id === 'price' && act.length) || st[id] === 1) s.classList.add('csd-open');
   h.addEventListener('click', function(e){
    if (e.target.closest('input,button,a')) return;
    var lst = s.querySelector('.filter-list,.filter-price');
    var vis = lst && W.getComputedStyle(lst).display !== 'none';
    s.classList.toggle('csd-open', !vis); s.classList.toggle('csd-closed', vis); st[id] = vis ? 0 : 1; save();
   });
  });
  chips(box);
 }
 function run(){ try { enh(); } catch(e){ if (W.console) console.warn('csd', e); } }
 function later(){ run(); }
 if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', run); else run();
 try { new MutationObserver(later).observe(D.body || D.documentElement, {childList:true, subtree:true}); } catch(e){}
})();
}catch(e){window.console&&console.warn('cs-bottom 7',e)}

/* ===== 08. __csTel ===== */
try{
(function(){
 if (window.__csTel) return; window.__csTel = true;
 var D = document;
 var ru = (D.documentElement.lang || '').indexOf('ru') === 0;
 var SEL = 'input.j-phone, input[type="tel"], input[name*="phone"]';
 function isTel(i){ return i && i.matches && i.matches(SEL) && i.type !== 'hidden'; }
 D.addEventListener('focusin', function(e){
  var i = e.target; if (!isTel(i)) return;
  i.setAttribute('inputmode', 'tel');
  if (!i.value) i.value = '+38';
  i.style.borderColor = '';
  var m = i.parentNode && i.parentNode.querySelector('.cs-tel-err'); if (m) m.remove();
 }, true);
 D.addEventListener('focusout', function(e){ var i = e.target; if (isTel(i) && /^\+?38$/.test(i.value.trim())) i.value = ''; }, true);
 D.addEventListener('input', function(e){ var i = e.target; if (!isTel(i)) return; var v = i.value.replace(/[^\d+()\-\s]/g, ''); if (/^\+38\+/.test(v)) v = v.slice(3); if (v !== i.value) i.value = v; }, true);
 D.addEventListener('click', function(e){
  var s = e.target.closest && e.target.closest('button[type="submit"], .j-submit, input[type="submit"]');
  if (!s || !s.form) return;
  var p = s.form.querySelector(SEL); if (!p || p.type === 'hidden') return;
  var n = (p.value.match(/\d/g) || []).length;
  if (n >= 10) return;
  e.preventDefault(); e.stopImmediatePropagation();
  p.style.borderColor = '#c4302b';
  if (!p.parentNode.querySelector('.cs-tel-err')) { var m = D.createElement('div'); m.className = 'cs-tel-err'; m.style.cssText = 'color:#c4302b;font-size:12px;margin-top:4px'; m.textContent = ru ? 'Укажите номер телефона, чтобы менеджер мог с вами связаться' : 'Вкажіть номер телефону, щоб менеджер міг з вами зв’язатися'; p.parentNode.appendChild(m); }
  try { p.focus(); } catch(x){}
 }, true);
})();
}catch(e){window.console&&console.warn('cs-bottom 8',e)}

/* ===== 09. __csSz ===== */
try{
(function(){
 if (window.__csSz) return; window.__csSz = true;
 var D = document;
 var perf = /parfium/i.test(location.pathname);
 function fix(){
  [].forEach.call(D.querySelectorAll('[data-filter-id="5756"]'), function(g){
   if (g.__csSz) return; g.__csSz = 1;
   if (perf) { [].forEach.call(g.querySelectorAll('.filter-section-h, .filter-group__title-text'), function(h){ [].forEach.call(h.childNodes, function(n){ if (n.nodeType === 3 && /Розмір|Размер/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/Розмір/, "Об'єм").replace(/Размер/, 'Объём'); }); }); }
   var seen = {};
   [].forEach.call(g.querySelectorAll('.filter-lv1-i, .filter-item'), function(it){
    var tEl = it.querySelector('.filter-title, .filter-item__title'); if (!tEl) return;
    var t = tEl.textContent.trim();
    var active = !!it.querySelector('.__active, .is-active, [class*="--active"], [class*="checked"]') || /active|checked/.test(it.className);
    if (perf) { if (/^\d+$/.test(t)) { t = t + ' мл'; tEl.textContent = t; } }
    else if (/мл$/i.test(t) || /^one size$/i.test(t)) { if (!active) it.style.display = 'none'; return; }
    if (seen[t] && !active) it.style.display = 'none'; else seen[t] = 1;
   });
  });
 }
 fix();
 new MutationObserver(fix).observe(D.documentElement, {childList: true, subtree: true});
})();
}catch(e){window.console&&console.warn('cs-bottom 9',e)}

/* ===== 10. __csSzOff ===== */
try{
(function(){
 var CSM = [[175,80,'18348940588899 30753873887764 40870906172675 42600511299149 50018325233469 50886007630115 60220902662329 61404454902858 66841693107219 84187013790819 97854372257966'],[170,70,'18135320394250 26382419917692 27281013965618 30236180724624 31957329108428 38020433643831 38822205331215 42785867504325 45925493163857 46549592959372 53294159273709 57381515248149 58063178068099 59102779756164 65213714425230 65451188544081 66408373701049 74561525303741 75215249463094 79284743029160 87588476618092 98986808871470'],[190,100,'13743287742492 17818576123691 18739538175964 24564186700293 55358612009797 58744955673642 62566245244691 69123747282504 77356002185510 78366927215691'],[180,65,'12417843634329 25182012705002 27279331022545 27696185189301 32442498407747 38130297957194 38222646845430 39938132309879 40968694221634 42962307403009 45648498405736 57892431102483 60112796791574 64062775574792 64726058849874 67432774846284 75957747041902 93035569360633 94351942342426 99560572884671 99641256509281'],[178,110,'63525532701124'],[165,55,'13359353814785 14379284758285 18930380270050 20048228076948 20305588747674 21463185781925 21612495124760 23564644692317 24329069480383 27896538478991 30333480827432 40029904446777 44644258457800 48142068475890 52805627051692 54154679492903 60393174911151 65565826190981 68974123030103 70973580063052 72743976480800 73618476834062 75492251150854 80388818550768 80481733539712 80484230903765 82022293266586 89144169509892 92712527737298 93322820276674 98108284261799'],[175,55,'20309394768614 29364262579668 35601222840585 46621677019701'],[0,0,'83346638993036']];
 function csHW(){ var im = document.querySelectorAll('.product__block--gallery img, .product__block--gallery source, .product__block--gallery a, .product-photo img, .product-photo a, .gallery img, .gallery a, .product__section--gallery img'), h = '';
  for (var i = 0; i < im.length; i++) h += ' ' + (im[i].getAttribute('src') || '') + ' ' + (im[i].getAttribute('data-src') || '') + ' ' + (im[i].getAttribute('srcset') || im[i].getAttribute('data-srcset') || '') + ' ' + (im[i].getAttribute('href') || '');
  var ids = h.match(/\d{10,}(?=\.\w{3,4})/g) || [];
  for (var k = 0; k < ids.length; k++) for (var j = 0; j < CSM.length; j++) if (CSM[j][2].indexOf(ids[k]) >= 0) return CSM[j];
  return null; }
 if (window.__csSzOff) return; window.__csSzOff = true;
 var D = document;
 var ru = (D.documentElement.lang || '').indexOf('ru') === 0;
 function T(u, r){ return ru ? r : u; }
 var SZ = ['XXS','XS','S','M','L','XL','XXL','3XL','4XL','5XL','6XL'];
 var TG = 'https://t.me/caskade01';
 function run(){
  [].forEach.call(D.querySelectorAll('.modification'), function(m){
   var tt = m.querySelector('.modification__title'); if (!tt || !/Розмір|Размер/.test(tt.textContent)) return;
   var tg = D.querySelector('.cs-asktg');
   var cl = [].slice.call(m.querySelectorAll('.modification__button')).map(function(x){ return x.textContent.trim().toUpperCase(); });
   if (tg && !D.querySelector('.cs-model') && cl.length && cl.every(function(x){ return SZ.indexOf(x) > -1; })) {
    var n = D.createElement('div'); n.className = 'cs-model';
    var hw = csHW(); /* 23.12 Решение 2347: рост и вес — свои у каждой модели; [0,0] — без роста и веса */
    n.innerHTML = (hw ? (hw[0] ? T('Модель на фото: зріст ' + hw[0] + ' см, вага ' + hw[1] + ' кг. ', 'Модель на фото: рост ' + hw[0] + ' см, вес ' + hw[1] + ' кг. ') : '') : T('Модель на фото: зріст ~180 см, вага 70–80 кг. ', 'Модель на фото: рост ~180 см, вес 70–80 кг. ')) + '<a href="' + TG + '" target="_blank" rel="noopener">' + T('Допомогти з розміром', 'Помочь с размером') + '</a>';
    /* 28.12 решение 2517: текст о модели — всегда последним, под кнопкой Telegram; размеры и «Купить» не сдвигает */
    tg.parentNode.insertBefore(n, tg.nextSibling);
   }
   var list = m.querySelector('.modification__list'); if (!list || list.querySelector('.cs-sz-off') || list.__csOff) return;
   var btns = [].slice.call(list.querySelectorAll('.modification__button'));
   var have = btns.map(function(b){ return b.textContent.trim().toUpperCase(); });
   var idx = have.map(function(s){ return SZ.indexOf(s); });
   if (!btns.length || idx.some(function(i){ return i < 0; })) return;
   list.__csOff = 1;
   var lo = Math.min(1, Math.min.apply(null, idx)), hi = Math.max(7, Math.max.apply(null, idx));
   var proto = btns[0];
   for (var i = lo; i <= hi; i++) {
    if (idx.indexOf(i) > -1) continue;
    var s = D.createElement('span');
    s.className = proto.className.replace(/\S*--active/g, '').replace(/\bj-\S+/g, '') + ' cs-sz-off';
    s.textContent = SZ[i]; s.title = T('Під замовлення', 'Под заказ');
    s.addEventListener('click', function(e){
     e.preventDefault();
     var h = m.querySelector('.cs-sz-msg');
     if (!h) { h = D.createElement('div'); h.className = 'cs-sz-msg'; (m.querySelector('.modification__body') || m).appendChild(h); }
     h.innerHTML = T('Розмір ', 'Размер ') + '<b>' + this.textContent + '</b> — ' + T('під замовлення. ', 'под заказ. ') + '<a href="' + TG + '" target="_blank" rel="noopener">' + T('Напишіть нам у Telegram', 'Напишите нам в Telegram') + '</a> — ' + T('підкажемо термін і оформимо.', 'подскажем срок и оформим.');
    });
    var next = null;
    for (var k = 0; k < btns.length; k++) { if (SZ.indexOf(have[k]) > i) { next = btns[k]; break; } }
    list.insertBefore(s, next); list.insertBefore(D.createTextNode(' '), s); list.insertBefore(D.createTextNode(' '), s.nextSibling);
   }
  });
 }
 run();
 new MutationObserver(run).observe(D.documentElement, {childList: true, subtree: true});
})();
}catch(e){window.console&&console.warn('cs-bottom 10',e)}

/* ===== 11. __csBottom ===== */
try{
(function(){
 if (window.__csBottom) return; window.__csBottom = true;
 var D = document, W = window;
 var ru = (D.documentElement.lang || '').indexOf('ru') === 0, P = ru ? '/ru' : '';
 function T(u, r){ return ru ? r : u; }
 var mob = W.matchMedia && W.matchMedia('(max-width: 767px)').matches;
 var MAP = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d661.1450706429731!2d35.063306069704325!3d48.48376379820527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40dbe341a1dd656f%3A0x9e0f0ace3324bd25!2sCaskade%20Store!5e0!3m2!1suk!2sua!4v1758715679117!5m2!1suk!2sua';
 var ROUTE = 'https://www.google.com/maps/dir/?api=1&destination=48.48376,35.06331';
 var TG = 'https://t.me/caskade01', TGCH = 'https://t.me/caskade_store1';
 function el(t, c, h){ var e = D.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
 function home(){
  var p = location.pathname; if (!(p === '/' || p === '/ru/' || p === '/ru')) return;
  var rv = D.querySelector('.top-reviews') || D.querySelector('.recent-reviews');
  if (rv && !D.querySelector('.csh-trust')) {
   var tr = el('div', 'csh-trust',
    '<div><i>🚚</i><div><b>' + T('Доставка 1–3 дні', 'Доставка 1–3 дня') + '</b><span>' + T('Новою поштою по всій Україні', 'Новой почтой по всей Украине') + '</span></div></div>' +
    '<div><i>₴</i><div><b>' + T('Оплата при отриманні', 'Оплата при получении') + '</b><span>' + T('передоплата від 300 грн', 'предоплата от 300 грн') + '</span></div></div>' +
    '<div><i>↺</i><div><b>' + T('Обмін і повернення', 'Обмен и возврат') + '</b><span>' + T('протягом 14 днів', 'в течение 14 дней') + '</span></div></div>' +
    '<div><i>📍</i><div><b>' + T('Приміряти в Дніпрі', 'Примерить в Днепре') + '</b><span>' + T('ТЦ Вавілон, щодня 9:00–21:00', 'ТЦ Вавилон, ежедневно 9:00–21:00') + '</span></div></div>');
   rv.parentNode.insertBefore(tr, rv);
  }
  if (rv && !rv.querySelector('.csh-rv-sum')) {
   var h = rv.querySelector('.h2, .heading');
   var s = el('div', 'csh-rv-sum', '<span class="st">★★★★★</span><b>4.9</b><span>' + T('· 20 відгуків покупців', '· 20 отзывов покупателей') + '</span><a href="' + P + '/vidhuky-pro-mahazyn/'+'">' + T('Усі відгуки', 'Все отзывы') + '</a>');
   if (h) h.parentNode.insertBefore(s, h.nextSibling);
   [].forEach.call(rv.querySelectorAll('.review-item'), function(it){
    var a = it.querySelector('.review-item__avatar'), n = it.querySelector('.review-item__name');
    if (a && n && !a.getAttribute('data-i')) { var w = n.textContent.trim().split(/\s+/); var ini = (w[0] || '?').charAt(0) + (w[1] ? w[1].charAt(0) : ''); a.setAttribute('data-i', ini); a.appendChild(D.createTextNode(ini.toUpperCase())); }
   });
  }
 }
 function footDesk(){
  if (mob) return;
  var f = D.querySelector('footer.footer'); if (!f || f.querySelector('.cs-foot')) return;
  var logo = f.querySelector('.footer__logo-img'); var lsrc = logo ? (logo.getAttribute('src') || '') : '';
  var cab = f.querySelector('.footer__link[data-modal]');
  var y = new Date().getFullYear();
  var box = el('div', 'cs-foot',
   '<div class="cs-foot__cta"><div><h3>' + T('Питання щодо розміру чи наявності?', 'Вопрос по размеру или наличию?') + '</h3><p>' + T('Відповімо за 5 хвилин — щодня з 9:00 до 21:00', 'Ответим за 5 минут — ежедневно с 9:00 до 21:00') + '</p></div><div class="cs-foot__ctab"><a class="tg" href="' + TG + '" target="_blank" rel="noopener">' + T('Написати в Telegram', 'Написать в Telegram') + '</a><a class="ol" href="tel:+380662411521">' + T('Подзвонити', 'Позвонить') + '</a></div></div>' +
   '<div class="cs-foot__in">' +
    '<div class="cs-foot__brand">' + (lsrc ? '<img src="' + lsrc + '" alt="Caskade Store">' : '') + '<p>' + T('Магазин брендового одягу в Дніпрі. Відправка по Україні за 1–3 дні, обмін і повернення 14 днів.', 'Магазин брендовой одежды в Днепре. Отправка по Украине за 1–3 дня, обмен и возврат 14 дней.') + '</p>' +
     '<div class="cs-foot__soc"><a href="https://www.instagram.com/caskade.store_dp" target="_blank" rel="nofollow noopener">Instagram</a><a href="https://www.tiktok.com/@caskade_store" target="_blank" rel="nofollow noopener">TikTok</a><a href="' + TGCH + '" target="_blank" rel="nofollow noopener">' + T('Telegram-канал', 'Telegram-канал') + '</a></div></div>' +
    '<div class="cs-foot__links"><h4>' + T('Покупцям', 'Покупателям') + '</h4><a href="' + P + '/oplata-i-dostavka/'+'">' + T('Оплата і доставка', 'Оплата и доставка') + '</a><a href="' + P + '/obmin-ta-povernennya/'+'">' + T('Обмін та повернення', 'Обмен и возврат') + '</a><a href="' + P + '/vidhuky-pro-mahazyn/'+'">' + T('Відгуки про магазин', 'Отзывы о магазине') + '</a><a href="' + P + '/kontaktna-informatsiya/'+'">' + T('Контакти', 'Контакты') + '</a><a href="#" class="cs-foot__cab">' + T('Вхід до кабінету', 'Вход в кабинет') + '</a></div>' +
    '<div class="cs-foot__ct"><h4>' + T('Зв’язатися', 'Связаться') + '</h4><a class="ph" href="tel:+380662411521">+38 066 241 15 21</a><a href="' + TG + '" target="_blank" rel="noopener">Telegram @caskade01</a><span>' + T('Щодня 9:00–21:00', 'Ежедневно 9:00–21:00') + '</span></div>' +
    '<div class="cs-foot__map"><h4>' + T('Магазин у Дніпрі', 'Магазин в Днепре') + '</h4><div class="cs-foot__mapbox"><iframe loading="lazy" data-cssrc="' + MAP + '" title="Caskade Store на мапі" referrerpolicy="no-referrer-when-downgrade"></iframe></div><p>' + T('Сонячна набережна, 2, ТЦ Вавілон', 'Солнечная набережная, 2, ТЦ Вавилон') + '</p><a class="cs-foot__route" href="' + ROUTE + '" target="_blank" rel="noopener">' + T('Прокласти маршрут', 'Проложить маршрут') + '</a></div>' +
   '</div>' +
   '<div class="cs-foot__bot"><span>© ' + y + ' Caskade Store</span><span class="cs-foot__pay"><span>VISA</span><span>Mastercard</span><span>Apple Pay</span><span>Google Pay</span><span>' + T('Післяплата', 'Наложенный платёж') + '</span></span></div>' +
   '<div class="cs-foot__word" aria-hidden="true">CASKADE</div>');
  f.appendChild(box); f.classList.add('cs-foot-on');
  var cb = box.querySelector('.cs-foot__cab'); if (cb) cb.addEventListener('click', function(e){ e.preventDefault(); if (cab) cab.click(); else location.href = P + '/kontaktna-informatsiya/'; });
 }
 function footMob(){
  if (!mob) return;
  var ft = D.querySelector('.cs2-foot'); if (!ft || ft.querySelector('.cs-mcta')) return;
  if (!ft.querySelector('.cs-mmap')) {
   var store = [].filter.call(ft.querySelectorAll('div'), function(x){ return /Магазин у Дніпрі|Магазин в Днепре/.test(x.textContent) && x.textContent.length < 160; }).pop();
   var m = el('div', 'cs-mmap', '<iframe loading="lazy" data-cssrc="' + MAP + '" title="Caskade Store на мапі"></iframe>');
   if (store) store.appendChild(m); else ft.appendChild(m);
  }
  var c = el('div', 'cs-mcta', '<b>' + T('Питання щодо розміру чи наявності?', 'Вопрос по размеру или наличию?') + '</b><span>' + T('Відповімо за 5 хвилин, щодня 9:00–21:00', 'Ответим за 5 минут, ежедневно 9:00–21:00') + '</span><div><a class="tg" href="' + TG + '" target="_blank" rel="noopener">Telegram</a><a class="ol" href="tel:+380662411521">' + T('Подзвонити', 'Позвонить') + '</a></div>');
  ft.insertBefore(c, ft.firstChild);
  var f = ft.closest('footer') || ft.parentNode; if (f && !f.querySelector('.cs-foot__word')) { var w = el('div', 'cs-foot__word', 'CASKADE'); w.setAttribute('aria-hidden', 'true'); f.appendChild(w); }
 }
 function run(){ try { home(); footDesk(); footMob(); } catch(e){ if (W.console) console.warn('csb', e); } }
 if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', run); else run();
 var rq=0; new MutationObserver(function(){ if (rq) return; rq = (W.requestAnimationFrame||setTimeout)(function(){ rq = 0; run(); }); }).observe(D.documentElement, {childList: true, subtree: true}); /* 2183: не частіше 1 разу за кадр */
})();
}catch(e){window.console&&console.warn('cs-bottom 11',e)}

/* ===== 12. __csFix 16.10 ===== */
try{
/* __csFix 16.10 */(function(){if(window.__csFix)return;window.__csFix=1;var D=document;
function gal(){var cs=D.querySelectorAll('.product__block--gallery .gallery__carousel');for(var k=0;k<cs.length;k++){var c=cs[k];if(c.style.paddingBottom)continue;var i=c.querySelector('img[width][height]');if(!i)continue;var w=+i.getAttribute('width'),h=+i.getAttribute('height');if(w&&h)c.style.paddingBottom=(h/w*100).toFixed(1)+'%';}}
function nov(){if(!D.documentElement.classList.contains('csh-m'))return;var w=D.querySelector('.csh-new .carousel__wrapper');if(!w||w.hasAttribute('data-csn'))return;var p=w.parentElement,n=p.cloneNode(true),nw=n.querySelector('.carousel__wrapper');nw.setAttribute('data-csn','1');nw.removeAttribute('style');var its=n.querySelectorAll('.carousel__item');for(var k=0;k<its.length;k++)its[k].removeAttribute('style');p.parentNode.replaceChild(n,p);}
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var f=e.target;f.src=f.getAttribute('data-cssrc');f.removeAttribute('data-cssrc');io.unobserve(f);}});},{rootMargin:'300px'}):null;
function maps(){var fs=D.querySelectorAll('iframe[data-cssrc]');for(var k=0;k<fs.length;k++){var f=fs[k];if(f.__io)continue;f.__io=1;if(io)io.observe(f);else f.src=f.getAttribute('data-cssrc');}}
var q=0;function tick(){q=0;gal();maps();}tick();new MutationObserver(function(){if(!q){q=1;(window.requestAnimationFrame||setTimeout)(tick);}}).observe(D.body,{childList:true,subtree:true});
function late(){setTimeout(nov,500);}if(D.readyState==='complete')late();else window.addEventListener('load',late);
})();
}catch(e){window.console&&console.warn('cs-bottom 12',e)}

/* ===== 13. __csGlobe 16.10 ===== */
try{
/* __csGlobe 16.10 */(function(){window.__csGlobe=1;var D=document;
var I={"logo": "<svg class=\"gf__logo\" role=\"img\" aria-label=\"CASKADE\" viewBox=\"0 0 300 38\"><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M18.5 38 L0.5 38 L0 38 L0 37.5 L-0 19 L-0 0.5 L0 0 L0.5 -0 L18.5 0 L37 0 L37.5 0.5 L37.5 0.5 L37.5 4.5 L37.5 8.5 L37.5 8.5 L37.5 8.5 L37 9 L36.5 9 L23 9 L9.5 9 L9 9 L9 9.5 L9 19 L9 28.5 L9 29 L9.5 29 L23 29 L36.5 29 L36.5 29 L37 29 L37.5 29.5 L37.5 29.5 L37.5 33.5 L37.5 37.5 L37.5 37.5 L37 38 L18.5 38 Z M48 38 L44 38 L44 38 L43.5 38 L43.5 37.5 L43 37.5 L43 19 L43 0.5 L43.5 0 L44 -0 L62.5 -0 L80.5 -0 L81 0 L81 0.5 L81 19 L81 37.5 L81 38 L80.5 38 L76.5 38 L72.5 38 L72 38 L72 37.5 L72 34.5 L72 31.5 L72 31 L71.5 30.5 L62.5 30.5 L54 30.5 L53.5 30.5 L53 31 L52.5 31 L52.5 31.5 L52.5 34.5 L52.5 37.5 L52 38 L51.5 38 L48 38 Z M105.5 38 L87.5 38 L87 37.5 L86.5 37.5 L87 33.5 L87 29.5 L87 29 L87.5 29 L101 29 L115 29 L115 29 L115.5 28.5 L115.5 28.5 L115.5 28 L115.5 26.5 L115.5 24.5 L115.5 24 L115.5 24 L115 24 L114.5 23.5 L101 23.5 L87.5 23.5 L87.5 23.5 L87 23 L87 23 L87 22.5 L87 11.5 L87 0.5 L87 0 L87.5 -0 L105.5 0 L124 0 L124.5 0.5 L124.5 0.5 L124.5 4 L124.5 7.5 L124.5 8 L124.5 8.5 L124 9 L123.5 9 L110 9 L96.5 9 L96 9 L96 9.5 L96 9.5 L95.5 10 L96 12 L96 13.5 L96 14 L96.5 14.5 L110 14.5 L123.5 14 L123.5 14.5 L124 14.5 L124.5 15 L124.5 15.5 L124.5 26.5 L124.5 37.5 L124.5 37.5 L124 38 L105.5 38 Z M135 38 L131 38 L131 38 L130.5 38 L130.5 37.5 L130 37.5 L130 19 L130 0.5 L130.5 0.5 L130.5 0 L135 0 L139 0 L139 0.5 L139 0.5 L139 7 L139 13.5 L139.5 14 L139.5 14 L140 14 L140.5 14.5 L145.5 14 L150.5 14 L151 14 L151.5 13.5 L152 12.5 L152.5 12 L152.5 11.5 L152.5 11.5 L153 11 L153 10.5 L153.5 10 L153.5 10 L154 9 L154.5 8.5 L155 8 L155 7.5 L155.5 7 L156 6.5 L156 6.5 L156 6 L156.5 5.5 L156.5 5 L157 4.5 L157.5 4 L158 3 L158.5 2 L158.5 2 L158.5 1.5 L159 1 L159.5 0.5 L160 0 L160 0 L164.5 0 L169 -0 L169 0 L169 0.5 L169 1 L169 1.5 L168.5 2 L168 3 L168 3 L168 3 L167.5 3.5 L167 4.5 L167 5 L166.5 5.5 L166.5 6 L166.5 6 L166 6.5 L165.5 7.5 L165.5 7.5 L165.5 8 L165 8.5 L165 9 L164.5 9.5 L164.5 9.5 L163.5 11.5 L162.5 13 L162.5 13.5 L162 14 L162 14 L162 14 L161.5 15 L161 15.5 L161 16 L160.5 16.5 L160.5 16.5 L160.5 17 L160 18 L159 19.5 L159 19.5 L159 19.5 L159.5 20 L160 20.5 L160 21 L160.5 21.5 L160.5 22 L160.5 22 L161 22.5 L161.5 23.5 L161.5 23.5 L161.5 23.5 L162 24.5 L162.5 25 L162.5 25 L162.5 25.5 L163 26 L163.5 27 L163.5 27 L163.5 27.5 L164 28 L164.5 28.5 L164.5 29 L165 29.5 L165 29.5 L165 30 L165.5 30.5 L165.5 31 L166.5 32.5 L167.5 34 L167.5 34 L167.5 34.5 L168 35 L168.5 36 L168.5 36 L168.5 36 L169 36.5 L169.5 37.5 L169.5 37.5 L169.5 38 L169 38 L168.5 38 L164.5 38 L160 38 L160 38 L159.5 37.5 L159 37 L158.5 36 L158.5 36 L158 35.5 L157.5 34.5 L157 33.5 L156.5 33 L156 32.5 L156 32 L155.5 31 L155.5 31 L155 30.5 L154.5 29.5 L154 28.5 L153.5 28 L153.5 27.5 L153 27 L152.5 26.5 L152.5 26 L152 25.5 L151.5 25 L151.5 24 L151 24 L150.5 23.5 L145.5 23.5 L140.5 23.5 L140 24 L139.5 24 L139.5 24 L139 24.5 L139 31 L139 37.5 L139 37.5 L139 38 L135 38 Z M180 38 L176 38 L176 38 L176 38 L175.5 37.5 L175.5 37.5 L175.5 19 L175.5 0.5 L175.5 0.5 L176 0 L194 0 L212.5 -0 L212.5 0 L213 0 L213 0.5 L213 0.5 L213 19 L213 37 L213 37.5 L213 37.5 L213 38 L212.5 38 L209 38 L205 38 L204.5 38 L204 37.5 L204 37.5 L204 37.5 L204 34.5 L204 31 L204 31 L203.5 30.5 L194.5 30.5 L185.5 30.5 L185 31 L184.5 31.5 L184.5 34.5 L184.5 37.5 L184.5 37.5 L184 38 L180 38 Z M238 38 L219.5 38 L219 38 L219 37.5 L219 26.5 L219 15 L219 15 L219.5 14.5 L219.5 14.5 L220 14.5 L223 14.5 L226.5 14.5 L227 14.5 L227.5 14.5 L227.5 15 L228 15 L228 22 L228 28.5 L228 29 L228.5 29 L237.5 29 L247 29 L247.5 29 L247.5 28.5 L247.5 28.5 L248 28 L248 18.5 L247.5 9.5 L247.5 9 L247 9 L233.5 9 L219.5 9 L219.5 9 L219 8.5 L219 4.5 L219 0.5 L219 0 L219.5 0 L237.5 0 L256 0 L256.5 0 L257 0.5 L257 19 L257 37.5 L256.5 37.5 L256 38 L238 38 Z M281.5 38 L263 38 L263 38 L263 38 L262.5 37.5 L262.5 37.5 L262.5 19 L262.5 0.5 L262.5 0.5 L263 0 L281.5 0 L299.5 -0 L300 0 L300 0.5 L300 4.5 L300 8.5 L299.5 9 L299.5 9 L286 9 L272.5 9 L272.5 9 L272 9 L271.5 9.5 L271 9.5 L271 11.5 L271 13.5 L271.5 13.5 L271.5 14 L272 14 L272 14.5 L286 14.5 L299.5 14 L299.5 14.5 L300 15 L300 19 L300 22.5 L300 23 L299.5 23.5 L286 23.5 L272.5 23.5 L272 24 L271.5 24 L271.5 24.5 L271 25 L271 26.5 L271 28.5 L271.5 28.5 L271.5 29 L285.5 29 L299.5 29 L300 29.5 L300 29.5 L300 33.5 L300 37.5 L300 38 L299.5 38 L281.5 38 Z M62.5 22 L71.5 22 L71.5 21.5 L72 21.5 L72 21 L72 20.5 L72 15 L72 9.5 L72 9.5 L71.5 9 L62.5 9 L53 9 L52.5 9 L52.5 9.5 L52.5 15 L52.5 21 L53 21.5 L53.5 22 L62.5 22 Z M194.5 21.5 L203.5 21.5 L204 21.5 L204 21 L204 15.5 L204.5 10 L204 9.5 L204 9.5 L204 9 L203.5 9 L194.5 9 L185 9 L185 9 L184.5 9.5 L184.5 9.5 L184.5 9.5 L184.5 15 L184.5 21 L185 21 L185 21.5 L185.5 21.5 L185.5 21.5 L194.5 21.5 Z\"/></svg>", "tg": "<svg viewBox=\"0 0 24 24\"><path transform=\"translate(-1.1 -0.9)\" d=\"M21.5 4.5 2.9 11.7c-1 .4-1 1.6 0 1.9l4.6 1.5 1.8 5.6c.2.7 1.1.9 1.6.4l2.6-2.4 4.7 3.5c.6.4 1.4.1 1.6-.6L23 5.8c.2-.9-.7-1.6-1.5-1.3ZM9.6 14.6l-.4 4-1.4-4.6 9.9-6.3-8.1 6.9Z\" fill=\"currentColor\"/></svg>", "ig": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><circle cx=\"17.3\" cy=\"6.7\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/></svg>", "tt": "<svg viewBox=\"0 0 24 24\"><path transform=\"translate(-0.9 -0.7)\" d=\"M16.6 3c.4 2.2 1.8 3.7 4 3.9v3.2c-1.5.1-2.8-.4-4-1.2v6.2c0 3.6-2.6 5.9-5.8 5.9-3.3 0-5.8-2.5-5.8-5.6 0-3.4 2.9-5.9 6.5-5.4v3.3c-1.6-.4-3.2.6-3.2 2.2 0 1.3 1 2.3 2.4 2.3 1.5 0 2.5-1 2.5-2.9V3h3.4Z\" fill=\"#25F4EE\"/><path transform=\"translate(0.9 0.7)\" d=\"M16.6 3c.4 2.2 1.8 3.7 4 3.9v3.2c-1.5.1-2.8-.4-4-1.2v6.2c0 3.6-2.6 5.9-5.8 5.9-3.3 0-5.8-2.5-5.8-5.6 0-3.4 2.9-5.9 6.5-5.4v3.3c-1.6-.4-3.2.6-3.2 2.2 0 1.3 1 2.3 2.4 2.3 1.5 0 2.5-1 2.5-2.9V3h3.4Z\" fill=\"#FE2C55\"/><path d=\"M16.6 3c.4 2.2 1.8 3.7 4 3.9v3.2c-1.5.1-2.8-.4-4-1.2v6.2c0 3.6-2.6 5.9-5.8 5.9-3.3 0-5.8-2.5-5.8-5.6 0-3.4 2.9-5.9 6.5-5.4v3.3c-1.6-.4-3.2.6-3.2 2.2 0 1.3 1 2.3 2.4 2.3 1.5 0 2.5-1 2.5-2.9V3h3.4Z\" fill=\"#fff\"/></svg>", "ph": "<svg viewBox=\"0 0 24 24\"><path d=\"M6.6 2.8 9 2.3c.6-.1 1.2.2 1.4.8l1.2 3.2c.2.5 0 1.1-.4 1.4L9.4 9.2a12 12 0 0 0 5.4 5.4l1.5-1.8c.4-.4 1-.6 1.5-.4l3.2 1.2c.6.2.9.8.8 1.4l-.5 2.4c-.1.6-.7 1.1-1.3 1.1C10.6 18.5 5.5 13.4 5.5 4.1c0-.6.5-1.2 1.1-1.3Z\" fill=\"currentColor\"/></svg>"};
function build(){var F=D.querySelector('footer.footer');if(!F||F.querySelector('.gf'))return!!F;
var ru=/^\/ru(\/|$)/.test(location.pathname),P=ru?'/ru':'',t=function(u,r){return ru?r:u;};
var g=D.createElement('div');g.className='gf';g.innerHTML='<canvas aria-hidden="true"></canvas><div class="gf__in">'+I.logo+'<p class="gf__sub">Store · '+t('ДНІПРО','ДНЕПР')+'</p><div class="gf__ic"><a class="tg" href="https://t.me/caskade01" target="_blank" rel="noopener" aria-label="Telegram">'+I.tg+'</a><a href="https://www.instagram.com/caskade.store_dp" target="_blank" rel="noopener" aria-label="Instagram">'+I.ig+'</a><a href="https://www.tiktok.com/@caskade_store" target="_blank" rel="noopener" aria-label="TikTok">'+I.tt+'</a><a href="tel:+380662411521" aria-label="+38 066 241 15 21">'+I.ph+'</a></div><nav class="gf__lk"><a href="'+P+'/oplata-i-dostavka/'+'">'+t('Доставка і оплата','Доставка и оплата')+'</a><a href="'+P+'/obmin-ta-povernennya/'+'">'+t('Обмін і повернення','Обмен и возврат')+'</a><a href="'+P+'/vidhuky-pro-mahazyn/'+'">'+t('Відгуки','Отзывы')+'</a><a href="'+P+'/kontaktna-informatsiya/'+'">'+t('Контакти','Контакты')+'</a></nav><p class="gf__adr">'+t('ТЦ Вавілон · щодня 9:00–21:00','ТЦ Вавилон · ежедневно 9:00–21:00')+'<a href="https://www.google.com/maps/dir/?api=1&amp;destination=48.48376,35.06331" target="_blank" rel="noopener">'+t('Маршрут','Маршрут')+' ↗</a></p></div><div class="gf__cp">© 2026 CASKADE STORE · +38 066 241 15 21</div>';
F.appendChild(g);var root=g;

(function(){
  var foot = root, cv = root.querySelector('canvas'), c = cv.getContext('2d');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = 1, W = 0, H = 0, raf = 0, cur = null;
  function resize(){ var nd = Math.min(window.devicePixelRatio || 1, 1.5); if (foot.clientWidth === W && foot.clientHeight === H && nd === dpr) return; /* 2171: без ривка внизу на телефоні */ dpr = nd; W = foot.clientWidth; H = foot.clientHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); if (cur) draw(); }
  function lerp(a, b, k){ return a + (b - a) * k; }
  function progress(){ var r = foot.getBoundingClientRect(); return Math.min(1, Math.max(0, (window.innerHeight - r.top) / Math.max(1, Math.min(r.height, window.innerHeight)))); }
  function target(){
    var p = progress(), mob = W < 700; var sb=foot.querySelector('.gf__sub'),hy=sb?(sb.getBoundingClientRect().bottom-foot.getBoundingClientRect().top+14):0.25*H;
    p = 1 - Math.pow(1 - p, 2.2);
    var top = lerp(-0.35 * H, hy, p);
    var d = Math.max(60, H - top);
    var fit = ((W / 2 + 40) * (W / 2 + 40) + d * d) / (2 * d);
    var near = Math.max(W, 420) * (mob ? 5.5 : 3.2);
    var R = Math.max(fit, Math.exp(lerp(Math.log(near), Math.log(fit), p)));
    return { R: R, top: top };
  }
  var D = Math.PI / 180;
  function draw(){
    var R = cur.R * dpr, cx = cv.width / 2, cy = (cur.top + cur.R) * dpr, Hc = cv.height;
    c.clearRect(0, 0, cv.width, Hc);
    c.lineWidth = 1 * dpr; c.strokeStyle = 'rgba(255,255,255,0.5)';
    c.beginPath();
    for (var k = -10; k <= 10; k++) {
      var la = k * 8.5 * D, y = cy - R * Math.sin(la), hw = R * Math.cos(la);
      if (y < -2 || y > Hc + 2) continue;
      var x0 = Math.max(-2, cx - hw), x1 = Math.min(cv.width + 2, cx + hw);
      if (x1 > x0) { c.moveTo(x0, y); c.lineTo(x1, y); }
    }
    for (var m = 0; m <= 12; m++) {
      var rx = R * Math.sin(m * 7.5 * D);
      if (m === 0) { c.moveTo(cx, Math.max(-2, cy - R)); c.lineTo(cx, Math.min(Hc + 2, cy + R)); continue; }
      c.moveTo(cx + rx, cy); c.ellipse(cx, cy, rx, R, 0, 0, Math.PI * 2);
    }
    c.stroke();

  }
  function frame(){
    raf = 0;
    var rr = foot.getBoundingClientRect(); if (rr.top > window.innerHeight + 80 || rr.bottom < -80) { cur = null; return; }
    var tg = target(), k = reduce ? 1 : 0.12;
    if (!cur) cur = tg;
    else { cur = { R: Math.exp(lerp(Math.log(cur.R), Math.log(tg.R), k)), top: lerp(cur.top, tg.top, k) }; }
    draw();
    if (Math.abs(cur.R - tg.R) / tg.R > 0.0005 || Math.abs(cur.top - tg.top) > 0.3) raf = requestAnimationFrame(frame);
  }
  function kick(){ if (!raf) raf = requestAnimationFrame(frame); }
  resize();
  window.addEventListener('resize', function(){ resize(); kick(); });
  window.addEventListener('scroll', kick, { passive: true });
  kick();
})();

return true;}
if(!build()){D.addEventListener('DOMContentLoaded',build);}
})();
}catch(e){window.console&&console.warn('cs-bottom 13',e)}

/* ===== 14. __csSearch 16.10 ===== */
try{
/* __csSearch 16.10 */(function(){if(window.__csSearch)return;window.__csSearch=1;var D=document,q=0;
function run(){q=0;var L=D.querySelectorAll('.search-results__list');for(var k=0;k<L.length;k++){var seen={},its=L[k].querySelectorAll('.product-item, .search-results__item');for(var j=0;j<its.length;j++){var a=its[j].matches('a')?its[j]:its[j].querySelector('a');var h=a?(a.getAttribute('href')||'').split('?')[0].replace(/\/\d+\/?$/,'/'):'';var t=(its[j].textContent||'').replace(/\s+/g,' ').trim();var key=h||t;if(seen[key])its[j].setAttribute('data-csdup','1');else{seen[key]=1;its[j].removeAttribute('data-csdup');}}}}
new MutationObserver(function(){if(!q){q=1;(window.requestAnimationFrame||setTimeout)(run);}}).observe(D.body,{childList:true,subtree:true});})();
}catch(e){window.console&&console.warn('cs-bottom 14',e)}

/* ===== 15. __csGal17 16.10 ===== */
try{
/* __csGal17 16.10 */(function(){if(window.__csGal17)return;window.__csGal17=1;var D=document;
function fn(s){return (s||'').split('?')[0].split('/').pop();}
function run(){var lg=D.querySelector('.gallery__product-logo img');if(!lg)return;var f=fn(lg.getAttribute('src'));if(!f)return;
 var slides=D.querySelectorAll('.gallery__item, .gallery__thumb, .product-gallery__thumb, [class*="gallery"] .swiper-slide');var rm=[];
 for(var i=0;i<slides.length;i++){var s=slides[i];var im=s.querySelector('img'),a=s.querySelector('[data-href]');var src=(im&&(im.getAttribute('src')||im.getAttribute('data-src')))||'',h=(a&&a.getAttribute('data-href'))||'';if(fn(src)===f||fn(h)===f)rm.push(s);}
 if(!rm.length)return;var car=D.querySelector('.gallery__carousel');var sw=car&&car.swiper;
 if(sw&&sw.slides){var idx=[];for(var j=0;j<sw.slides.length;j++){if(rm.indexOf(sw.slides[j])>=0)idx.push(j);}if(idx.length){sw.removeSlide(idx);sw.update&&sw.update();}}
 for(var k=0;k<rm.length;k++){if(rm[k].parentNode)rm[k].style.display='none';}
 var dots=D.querySelectorAll('.gallery .swiper-pagination-bullet, .gallery__dots > *');if(sw&&dots.length>sw.slides.length){for(var m=sw.slides.length;m<dots.length;m++)dots[m].style.display='none';}}
var t=0;function later(){clearTimeout(t);t=setTimeout(run,60);}
if(D.readyState!=='loading')run();else D.addEventListener('DOMContentLoaded',run);window.addEventListener('load',run);
new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){if(ms[i].target.closest&&ms[i].target.closest('.gallery, .product__block--gallery')){later();return;}}}).observe(D.body,{childList:true,subtree:true});
})();
}catch(e){window.console&&console.warn('cs-bottom 15',e)}

/* ===== 16. __csPdp18 17.10 ===== */
try{
/* __csPdp18 17.10 */
(function(){if(window.__csPdp18)return;window.__csPdp18=1;var D=document;
if(!D.documentElement.classList.contains('csd'))return;
var ru=/^ru/.test(D.documentElement.lang||''),P=ru?'/ru':'';function T(u,r){return ru?r:u;}
var HEART='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>';
function cache(k,v){try{if(v===undefined){var s=JSON.parse(sessionStorage.getItem('cs_'+k)||'null');return s;}sessionStorage.setItem('cs_'+k,JSON.stringify(v));}catch(e){return null;}}
function head(){var hdg=[].slice.call(D.querySelectorAll('.product-heading__title')).filter(function(x){return /відгук або|отзыв или/i.test(x.textContent);})[0];if(hdg){var g=hdg.closest('.product-heading')||hdg;g.classList.add('cs-revh');}
var h=D.querySelector('.product-title');if(!h||h.__cs)return;h.__cs=1;
 var lg=D.querySelector('.gallery__product-logo');if(lg&&lg.getAttribute('aria-label')){var a=D.createElement('a');a.className='cs-pbrand';a.href=lg.getAttribute('href')||'#';a.textContent=lg.getAttribute('aria-label');h.parentNode.insertBefore(a,h);}
}
function rating(o){var l=D.querySelector('.product-rating__comments-link');if(!l||!o)return;l.setAttribute('data-cs',o.r+' · '+o.c+' '+T('відгуків','отзывов'));l.setAttribute('href','#cs-prev');l.onclick=function(e){e.preventDefault();var t=D.getElementById('cs-prev');if(t)t.scrollIntoView({behavior:'smooth',block:'start'});};}
function fav(){var row=D.querySelector('.product-order__row');var fb=D.querySelector('.favorites-button');if(!row||!fb||row.querySelector('.cs-fav'))return;var b=D.createElement('button');b.type='button';b.className='cs-fav';b.setAttribute('aria-label',T('В бажання','В избранное'));b.innerHTML=HEART;b.onclick=function(){fb.click();};row.appendChild(b);}
function esc(x){return String(x==null?'':x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function reviews(o){var sec=D.querySelector('.product-reviews');if(!sec||sec.querySelector('.cs-prev')||!o||!o.items)return;
 var h='<div class="cs-prev" id="cs-prev"><div class="cs-prev__top"><h3>'+T('Відгуки','Отзывы')+'</h3><div class="cs-prev__score"><b>'+esc(o.r)+'</b><span>★★★★★</span>'+esc(o.c)+' '+T('відгуків про магазин','отзывов о магазине')+'</div><button type="button" class="cs-prev__btn">'+T('Написати відгук','Написать отзыв')+'</button></div><div class="cs-prev__list">'+o.items.map(function(x){return '<div class="cs-prev__it"><b>'+esc(x.n)+'</b><small><span>'+'★★★★★☆☆☆☆☆'.substr(5-(x.s||5),5)+'</span>'+esc(x.d)+'</small>'+esc(x.t)+'</div>';}).join('')+'</div><a class="cs-prev__all" href="'+P+'/vidhuky-pro-mahazyn/'+'">'+T('Усі відгуки про магазин','Все отзывы о магазине')+' ›</a></div>';
 sec.insertAdjacentHTML('afterbegin',h);sec.querySelector('.cs-prev__btn').onclick=function(){sec.classList.add('cs-open');D.documentElement.classList.add('cs-revopen');var f=sec.querySelector('textarea');if(f)f.focus();};}
function load(cb){var c=cache('rev6'+(ru?'ru':'ua'));if(c){cb(c);return;}
 fetch(P+'/vidhuky-pro-mahazyn/',{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(html){var d=new DOMParser().parseFromString(html,'text/html');
  var items=[].slice.call(d.querySelectorAll('.p-review__body')).map(function(it){var t=((it.querySelector('.p-review__content')||(it.parentElement&&it.parentElement.querySelector('.p-review__content'))||{}).textContent||'').replace(/\s+/g,' ').trim();var sr=it.querySelectorAll('.reviews-rating__star--active').length;return {s:sr>0&&sr<6?sr:5,n:((it.querySelector('.p-review-author__name')||{}).textContent||'').replace(/\s+/g,' ').trim(),d:((it.querySelector('time')||{}).textContent||'').trim().replace(/\s+в\s+\d.*$/,''),t:t.length>190?t.slice(0,185).replace(/\s\S*$/,'')+'…':t};}).filter(function(x){return x.t.length>20&&x.n;}).slice(0,3);
  var o={r:((d.querySelector('.store-reviews__rating-value')||{}).textContent||'5.0').trim(),c:(((d.querySelector('.store-reviews__comments-count')||{}).textContent||'').match(/\d+/)||[''])[0],items:items};cache('rev6'+(ru?'ru':'ua'),o);cb(o);}).catch(function(){});}
function run(){if(!D.querySelector('.product-title'))return;head();fav();load(function(o){rating(o);reviews(o);});}
if(D.readyState!=='loading')run();else D.addEventListener('DOMContentLoaded',run);
var q3=0;new MutationObserver(function(){if(q3)return;q3=1;setTimeout(function(){q3=0;run();},300);}).observe(D.body,{childList:true,subtree:true});
})();
}catch(e){window.console&&console.warn('cs-bottom 16',e)}

/* ===== 17. __csSmall18 18.10 ===== */
try{
/* __csSmall18 18.10 */
(function(){if(window.__csSmall18)return;window.__csSmall18=1;var D=document;
var ru=/^ru/.test(D.documentElement.lang||'');function T(u,r){return ru?r:u;}
var TGI='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 4.2 2.9 11.4c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.5ZM9.8 14.2l-.4 4-1.5-4.7 10.4-6.6-8.5 7.3Z"/></svg>';
function txt(e){return e?(e.textContent||'').replace(/\s+/g,' ').trim():'';}
function msg(){var t=txt(D.querySelector('.product-title,h1'));var ce=D.querySelector('.product-header__code')||[].filter.call(D.querySelectorAll('.product-meta__item'),function(e){return /Артикул/.test(e.textContent);})[0];var c=txt(ce).replace(/^.*?:\s*/,'');
 var sz='';[].forEach.call(D.querySelectorAll('.modification'),function(m){if(/розмір|размер|об.?єм|объ[её]м/i.test(txt(m.querySelector('.modification__title,.modification__header'))||'')){sz=txt(m.querySelector('.modification__button--active,.modification__button.is-active,.is-active'));}});
 var s=T('Вітаю! Цікавить товар: ','Здравствуйте! Интересует товар: ')+t+(c?', '+T('арт. ','арт. ')+c:'')+(sz&&sz.length<8?', '+T('розмір ','размер ')+sz:'')+'\n'+location.href.split('?')[0].split('#')[0];
 return 'https://t.me/caskade01?text='+encodeURIComponent(window.__csTgAdd?window.__csTgAdd(s):s);}
function fix(a){if(a.__cst)return;a.__cst=1;a.addEventListener('click',function(){a.href=msg();},true);}
function run(){if(!D.querySelector('.product-title,.product-card__purchase,.product-order'))return;
 [].forEach.call(D.querySelectorAll('a.cs2-tg'),fix);
 if(D.querySelector('.cs-asktg'))return;
 var a=D.createElement('a');a.className='cs-asktg';a.target='_blank';a.rel='noopener';a.href='https://t.me/caskade01';a.innerHTML=TGI+'<span>'+T('Запитати про цей товар у Telegram','Спросить об этом товаре в Telegram')+'</span>';fix(a);
 var pc=D.querySelector('html.csd .product-order__row');var mq=D.querySelector('.product-card__order--quick');
 if(pc)pc.appendChild(a);else if(mq)mq.parentNode.insertBefore(a,mq.nextSibling);}
if(D.readyState!=='loading')run();else D.addEventListener('DOMContentLoaded',run);window.addEventListener('load',run);setTimeout(run,1500);var q2=0;new MutationObserver(function(){if(q2)return;q2=1;setTimeout(function(){q2=0;run();},250);}).observe(D.body,{childList:true,subtree:true});})();
}catch(e){window.console&&console.warn('cs-bottom 17',e)}

/* ===== 18. __csMore18 18.10 ===== */
try{
/* __csMore18 18.10 */
(function(){if(window.__csMore18)return;window.__csMore18=1;var D=document;
if(!D.documentElement.classList.contains('csd'))return;
var ru=/^ru/.test(D.documentElement.lang||'');function T(u,r){return ru?r:u;}
function get(u){return fetch(u,{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(t){
 return new DOMParser().parseFromString(t,'text/html');});}
function add(){var pc=D.querySelector('.pagination-container');var grid=D.querySelector('.catalog-grid');if(!pc||!grid||pc.querySelector('.cs-more'))return;
 var nx=pc.querySelector('a.pager__item--forth[href]');if(!nx)return;
 var w=D.createElement('div');w.className='pager__load-more cs-more';
 var a=D.createElement('a');a.className='btn btn--clear';a.href=nx.getAttribute('href');a.innerHTML='<span class="btn__text">'+T('Показати ще 20 товарів','Показать ещё 20 товаров')+'</span>';
 w.appendChild(a);var nav=pc.querySelector('.pager');(nav||pc).insertBefore(w,(nav||pc).firstChild);
 a.addEventListener('click',function(e){e.preventDefault();if(a.__busy)return;a.__busy=1;var lbl=a.querySelector('.btn__text');var old=lbl.textContent;lbl.textContent=T('Завантаження…','Загрузка…');
  get(a.getAttribute('href')).then(function(d){var g2=d.querySelector('.catalog-grid');if(!g2){location.href=a.href;return;}
   [].forEach.call(g2.querySelectorAll(':scope > .catalog-grid__item'),function(it){grid.appendChild(D.importNode(it,true));});
   var pc2=d.querySelector('.pagination-container');if(pc2){pc.innerHTML=pc2.innerHTML;}else{pc.innerHTML='';}
   add();}).catch(function(){location.href=a.href;});});}
window.__csMoreAdd=add;if(D.readyState!=='loading')add();else D.addEventListener('DOMContentLoaded',add);})();
}catch(e){window.console&&console.warn('cs-bottom 18',e)}

/* ===== 19. __csMenu18 18.10 ===== */
try{
/* __csMenu18 18.10 */
(function(){var D=document;if(window.__csMenu18)return;window.__csMenu18=1;
var ru=/^ru/.test(D.documentElement.lang||''),P=ru?'/ru':'';function T(u,r){return ru?r:u;}
var I={tg:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 4.2 2.9 11.4c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.5ZM9.8 14.2l-.4 4-1.5-4.7 10.4-6.6-8.5 7.3Z"/></svg>',
ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
tt:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3h-3.2v12.2a2.8 2.8 0 1 1-2.8-2.8c.3 0 .6 0 .9.1V9.2a6 6 0 1 0 5.1 6V9a7.5 7.5 0 0 0 4.4 1.4V7.2A4.4 4.4 0 0 1 16.6 3Z"/></svg>',
ch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11v2a1 1 0 0 0 1 1h2l5 4V6L7 10H5a1 1 0 0 0-1 1Z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>'};
function run(){var m=D.getElementById('menu');if(!m)return;var vp=m.querySelector('#start .mm-viewport')||m.querySelector('.mm-viewport');if(!vp||vp.__cs3)return;var secs=vp.querySelectorAll(':scope > .menu__section');if(!secs.length)return;vp.__cs3=1;
 [].forEach.call(secs,function(s){var a=s.querySelector('a[href]');var h=a?a.getAttribute('href'):'';
  if(s.classList.contains('menu__section--catalog'))return;
  if(/comparison|porivnyannya/.test(h)||s.classList.contains('menu__section--social')){s.classList.add('cs3-hide');return;}
  if(s.querySelectorAll('.main-nav__item').length>2&&/oplata|dostavka/.test(s.innerHTML))s.classList.add('cs3-info');else s.classList.add('cs3-row');});
 var soc={};[].forEach.call(m.querySelectorAll('a[href]'),function(a){var h=a.href;if(/instagram\.com/.test(h))soc.ig=h;else if(/tiktok\.com/.test(h))soc.tt=h;else if(/t\.me\/caskade_store/.test(h))soc.ch=h;});
 var hrs=((m.querySelector('.timetable__text')||{}).textContent||'').replace(/\s+/g,' ');var mt=hrs.match(/(\d{1,2}):(\d{2})\s*[-–]\s*(\d{1,2}):(\d{2})/);var a1=mt?+mt[1]:9,a2=mt?+mt[3]:21;
 var now=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Kyiv'}));var hh=now.getHours()+now.getMinutes()/60;var open=hh>=a1&&hh<a2;
 var tm=(mt?mt[1]+':'+mt[2]+'–'+mt[3]+':'+mt[4]:'9:00–21:00');
 var box=D.createElement('div');box.className='cs3-soc';
 box.innerHTML='<div class="cs3-soc__t">'+T('Ми на зв’язку','Мы на связи')+'</div><div class="cs3-soc__row">'+
  '<a class="cs3-tg" href="https://t.me/caskade01" target="_blank" rel="noopener"><i>'+I.tg+'</i>Telegram</a>'+
  (soc.ig?'<a class="cs3-ig" href="'+soc.ig+'" target="_blank" rel="noopener"><i>'+I.ig+'</i>Instagram</a>':'')+
  (soc.tt?'<a class="cs3-tt" href="'+soc.tt+'" target="_blank" rel="noopener"><i>'+I.tt+'</i>TikTok</a>':'')+
  (soc.ch?'<a class="cs3-ch" href="'+soc.ch+'" target="_blank" rel="noopener"><i>'+I.ch+'</i>'+T('Канал','Канал')+'</a>':'')+
  '</div><a class="cs3-hours'+(open?'':' off')+'" href="'+P+'/kontaktna-informatsiya/'+'"><i></i><span><b>'+(open?T('Відкрито зараз','Открыто сейчас'):T('Зараз зачинено','Сейчас закрыто'))+'</b> · '+tm+'<small>'+T('ТЦ «Вавілон», Дніпро','ТЦ «Вавилон», Днепр')+'</small></span></a>';
 var inf=vp.querySelector('.cs3-info');if(inf&&inf.nextSibling)vp.insertBefore(box,inf.nextSibling);else vp.appendChild(box);}
var mo=new MutationObserver(function(){run();});
function start(){run();var m=D.getElementById('menu');mo.observe(m||D.body,{childList:true,subtree:true});}
if(D.readyState!=='loading')start();else D.addEventListener('DOMContentLoaded',start);})();
}catch(e){window.console&&console.warn('cs-bottom 19',e)}

/* ===== 20. __csG18 18.10 ===== */
try{
/* __csG18 18.10 */
(function(){if(window.__csG18)return;window.__csG18=1;var D=document;var ru=/^ru/.test(D.documentElement.lang||'');
var G='<svg viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>';
function mk(){var a=D.createElement('a');a.className='cs-gbadge';a.target='_blank';a.rel='noopener';a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Caskade Store, Сонячна набережна 2, Дніпро');a.innerHTML=G+'<b>4.9</b><i>★★★★★</i><span>'+(ru?'на Google · 400+ отзывов':'на Google · 400+ відгуків')+'</span>';return a;}
function run(){var m=D.querySelector('.cs2-rev .cs2-rev__top');if(m&&!m.parentNode.querySelector('.cs-gbadge'))m.parentNode.insertBefore(mk(),m.nextSibling);
 var p=D.querySelector('.cs-prev__score');if(p&&!p.parentNode.querySelector('.cs-gbadge'))p.parentNode.insertBefore(mk(),p.nextSibling);}
run();var n=0,t=setInterval(function(){run();if(++n>20)clearInterval(t);},500);})();
}catch(e){window.console&&console.warn('cs-bottom 20',e)}

/* ===== 21. __csSz18 18.10 · 16.11 v2: все размеры проверяются сразу и показываютс ===== */
try{
/* __csSz18 18.10 · 16.11 v2: все размеры проверяются сразу и показываются вместе; ранние нажатия не теряются */
(function(){if(window.__csSz18)return;window.__csSz18=1;var D=document;var ru=/^ru/.test(D.documentElement.lang||'');function T(u,r){return ru?r:u;}
var MAP={};var busy=0;var ready=0;var pend=null;var shown=0;
function txt(e){return e?(e.textContent||'').replace(/\s+/g,' ').trim():'';}
function st(s){if(/Немає|Нет в наличии|Очікується|Ожидается/i.test(s))return '';return /замовлен|заказ/i.test(s)?'ord':(/наявн|наличи/i.test(s)?'in':'');}
function block(){var f=D.querySelector('form[data-action*="load-modification"]');if(!f)return null;var mods=[].filter.call(f.querySelectorAll('.modification'),function(m){return /Розмір|Размер|Об.?єм|Объ[её]м/i.test(txt(m.querySelector('.modification__title')));});return mods.length?{f:f,m:mods[0]}:null;}
function pel(){return [].filter.call(D.querySelectorAll('.product-header__availability,.presence-status'),function(e){return !e.closest('.cs-bar,.cs-trust,.cs-dtrust');})[0];}
function cur(){return st(txt(pel()));}
function dtext(o){if(o)return T('Під замовлення — отримаєте за 3–20 днів','Под заказ — получите за 3–20 дней');var now=new Date(),add=now.getHours()<17?1:2;var a1=new Date(now.getTime()+add*864e5),a2=new Date(now.getTime()+(add+2)*864e5);var dn=ru?['вс','пн','вт','ср','чт','пт','сб']:['нд','пн','вт','ср','чт','пт','сб'];function dd(d){return ('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2);}return T('Отримаєте ','Получите ')+dn[a1.getDay()]+'–'+dn[a2.getDay()]+' ('+dd(a1)+'–'+dd(a2)+')';}
function set(e,v){if(e&&e.textContent!==v)e.textContent=v;}
function sync(){var p=pel();var s=st(txt(p));if(!s)return;
 var bs=D.querySelector('.cs-bar small');if(bs)set(bs,txt(p));
 var pb=D.querySelector('.product-card__price-box,.product-price');var pr=pb?((pb.innerText||'').match(/\d[\d\s]*грн/)||[''])[0].replace(/\s+/g,' ').trim():'';var bb=D.querySelector('.cs-bar b');if(bb&&pr)set(bb,pr);
 var os=D.querySelector('.cs-bar s');if(os&&pr){var oe=pb.querySelector('.product-card__old-price,.product-price__old-price');set(os,oe?txt(oe):'');}
 [].forEach.call(D.querySelectorAll('.cs-trust b,.cs-dtrust b'),function(b){if(/^(Отримаєте|Получите|Під замовлення —|Под заказ —)/.test(txt(b)))set(b,dtext(s==='ord'));});}
function paint(){try{sync();}catch(e){}var b=block();if(!b){D.documentElement.classList.add('cs-szdone');return;}if(!shown||auto.sw)return;D.documentElement.classList.add('cs-szdone');var btns=b.m.querySelectorAll('.modification__button');var any=0;
 [].forEach.call(btns,function(x){var v=x.getAttribute('data-value');var s=(x.classList.contains('modification__button--active')||x.classList.contains('is-active'))?cur():MAP[v];
  x.classList.toggle('cs-sz-in',s==='in');x.classList.toggle('cs-sz-ord',s==='ord');if(s){any=1;x.title=s==='in'?T('В наявності','В наличии'):T('Під замовлення · 3–20 днів','Под заказ · 3–20 дней');}});
 /* 28.12 (Артем, «Главный · 223»): размеры под заказ без зачёркивания, под ними подпись про срок. Место под подпись держит шапка сайта — «Купити» не сдвигается */
 try{var od=[].filter.call(btns,function(x){return x.classList.contains('cs-sz-ord');}).length,cp=b.m.querySelector('.cs-sz-cap'),tx0=btns.length<2||!any||!od?'':od===btns.length?T('Усі розміри — під замовлення, 3–20 днів','Все размеры — под заказ, 3–20 дней'):T('Сірі розміри — під замовлення, 3–20 днів','Серые размеры — под заказ, 3–20 дней');
 b.m.classList.toggle('cs-allord',!!tx0&&od===btns.length);if(tx0&&!cp){cp=D.createElement('div');cp.className='cs-sz-cap';(b.m.querySelector('.modification__body')||b.m).appendChild(cp);}if(cp)set(cp,tx0);}catch(e){}
 if(any&&!b.m.querySelector('.cs-sz-legend')){var l=D.createElement('div');l.className='cs-sz-legend';l.innerHTML='<span><i></i>'+T('в наявності','в наличии')+'</span><span><i></i>'+T('під замовлення · 3–20 днів','под заказ · 3–20 дней')+'</span>';(b.m.querySelector('.modification__body')||b.m).appendChild(l);}auto(b);}
/* 16.11: нажатие на размер — сразу подсветка; пока сайт не догрузился — нажатие запоминается и срабатывает само */
var css=D.createElement('style');css.textContent='.modification__button.cs-sz-tap{box-shadow:inset 0 0 0 2px #151515!important;opacity:.75}html.mm-opened body{height:auto!important;overflow:visible!important}html.mm-opened{overflow:hidden!important}';(D.head||D.documentElement).appendChild(css);
D.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('.modification__button');if(!a||a.classList.contains('cs-sz-off'))return;
 if(a.classList.contains('modification__button--active')||a.classList.contains('is-active'))return;
 [].forEach.call(D.querySelectorAll('.cs-sz-tap'),function(x){x.classList.remove('cs-sz-tap');});a.classList.add('cs-sz-tap');
 if(!ready&&!late){e.preventDefault();e.stopPropagation();pend=a;}setTimeout(function(){if(a.isConnected&&!a.classList.contains('modification__button--active'))a.classList.remove('cs-sz-tap');},4000);},true);
var late=0;setTimeout(function(){late=1;if(!ready){ready=1;if(pend){var p=pend;pend=null;if(p.isConnected)p.click();}}},3000);
function goReady(){if(ready)return;if(!window.jQuery||D.readyState==='loading'){if((goReady.n=(goReady.n||0)+1)<150)setTimeout(goReady,100);return;}
 ready=1;if(pend){var a=pend;pend=null;if(a.isConnected)setTimeout(function(){a.click();},30);}}
function load(){var b=block();if(!b||busy)return;busy=1;var f=b.f;var act=f.getAttribute('data-action');
 var btns=[].slice.call(b.m.querySelectorAll('.modification__button'));if(btns.length<2){busy=0;shown=1;paint();return;}
 var ob=btns.filter(function(x){return /#j-mod-prop-/.test(x.getAttribute('onclick')||'');})[0];var prop=ob?(ob.getAttribute('onclick')||''):'';var pm=prop.match(/#j-mod-prop-([a-z0-9_]+)/i);var pname=pm?pm[1]:'volume';
 var base={};[].forEach.call(f.querySelectorAll('input[type=hidden][name^="param["]'),function(i){base[i.name]=i.value;});
 var key='cs_sz5_'+location.pathname.replace(/\/\d+\/?$/,'/')+'|'+(base['param[color]']||'');
 try{var c=JSON.parse(localStorage.getItem(key)||'null');if(c&&Date.now()-c.t<86400000){MAP=c.m;shown=1;paint();if(Date.now()-c.t<21600000){busy=0;return;}}}catch(e){}
 /* 27.12.2026 (Артем 23:18, 9574C2): раньше тут был запрос на КАЖДЫЙ размер, по 8 сразу и с повторами. Хорошоп блокировал посетителя на минуту (429), и размеры не выбирались. Теперь: карта наличия (поле a: артикул → 0 «всё под заказ» или «S M XL»); запросы — только если карты по товару нет, по одному, до первого отказа */
 var a=btns.filter(function(x){return x.classList.contains('modification__button--active')||x.classList.contains('is-active');})[0];if(a)MAP[a.getAttribute('data-value')]=cur();
 function save(){try{if(Object.keys(MAP).length>=btns.length)localStorage.setItem(key,JSON.stringify({t:Date.now(),m:MAP}));}catch(e){}}
 function fin(){busy=0;shown=1;paint();}
 function known(){var A=window.__csA,ce=D.querySelector('.product-header__code')||[].filter.call(D.querySelectorAll('.product-meta__item'),function(e){return /Артикул/.test(e.textContent);})[0],v=A&&ce?A[txt(ce).replace(/^[^:]*:\s*/,'')]:undefined;if(v!==0&&typeof v!=='string')return false;var L=v?v.split(' '):[];
  btns.forEach(function(x){if(x!==a)MAP[x.getAttribute('data-value')]=L.indexOf(txt(x).replace(',','.'))>-1?'in':'ord';});return true;}
 function slow(){var todo=btns.filter(function(x){return x!==a;}).map(function(x){return x.getAttribute('data-value');});
  (function next(){var v=todo.shift();if(v===undefined){save();fin();return;}var bd=new URLSearchParams();Object.keys(base).forEach(function(k){bd.append(k,k==='param['+pname+']'?v:base[k]);});
   fetch(act.replace(/\/$/,'')+'/'+pname+'/',{method:'POST',body:bd,credentials:'same-origin',headers:{'X-Requested-With':'XMLHttpRequest'}}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){
    var h=((j&&j.response&&j.response.html)||[]);var c=h.filter(function(x){return x.name==='header'||x.name==='orderBox';}).map(function(x){return x.content;}).join(' ')||h.filter(function(x){return !/^associated/.test(x.name);}).map(function(x){return x.content;}).join(' ');
    var m=c.replace(/<[^>]+>/g,' ').match(/В наявності|Під замовлення|В наличии|Под заказ|Немає в наявності|Нет в наличии/);MAP[v]=m?st(m[0]):'';shown=1;paint();setTimeout(next,1200);}).catch(fin);})();}
 if(known()){fin();return;}var w=0;(function wait(){if(window.__csA||++w>15){if(known())fin();else{shown=1;paint();setTimeout(slow,1500);}return;}setTimeout(wait,100);})();}
/* 03.12 Артем: товар открыт на размере не в наличии (напр. с главной) — один раз переключаем на меньший размер в наличии */function isA(x){return x.classList.contains('modification__button--active')||x.classList.contains('is-active');}function auto(b){if(auto.d||!shown||busy)return;var bt=[].slice.call(b.m.querySelectorAll('.modification__button'));if(bt.length<2)return;var a=bt.filter(isA)[0];if(!a)return;if(cur()==='in'){auto.d=1;return;}if(bt.some(function(x){return !isA(x)&&!(x.getAttribute('data-value') in MAP);}))return;/* 28.12.2026: раньше переключали один раз за визит, и при втором открытии товар снова стоял на XS. Теперь — при каждом открытии, кроме обновления страницы и «назад» после того, как покупатель сам выбрал размер */var k='cs_pick_'+location.pathname.replace(/\/\d+\/?$/,'/');try{var nv=(performance.getEntriesByType('navigation')[0]||{}).type;if(sessionStorage.getItem(k)&&(nv==='reload'||nv==='back_forward')){auto.d=1;return;}}catch(e){}var t=bt.filter(function(x){return !isA(x)&&MAP[x.getAttribute('data-value')]==='in';})[0];auto.d=1;if(!t)return;var v=t.getAttribute('data-value');auto.sw=1;D.documentElement.classList.remove('cs-szdone');var tr=0,w=0,iv=setInterval(function(){w+=100;var a2=block();var ac=a2&&[].filter.call(a2.m.querySelectorAll('.modification__button'),isA)[0];if((ac&&ac.getAttribute('data-value')===v)||auto.u){clearInterval(iv);auto.sw=0;paint();return;}/* 28.12: Хорошоп не ответил на переключение — повторяем до двух раз, иначе страница оставалась без выбранного размера */if(w>=2500){w=0;auto.sw=0;paint();tr++;if(tr>2){clearInterval(iv);return;}if(RT&&RT.n)return;if(a2){[].forEach.call(a2.m.querySelectorAll('.is-disabled'),function(y){y.classList.remove('is-disabled');});var y=[].filter.call(a2.m.querySelectorAll('.modification__button'),function(x){return x.getAttribute('data-value')===v;})[0];if(y&&!isA(y))y.click();}}},100);setTimeout(function(){if(t.isConnected)t.click();},30);}
/* 27.12.2026 (Артем 23:18): если Хорошоп отказал («слишком много запросов») — выбранный размер ставим сами, как только он снова отвечает */
var RT=null;function again429(){var b=block();if(!b||!RT)return;var x=[].filter.call(b.m.querySelectorAll('.modification__button'),function(y){return y.getAttribute('data-value')===RT.v;})[0];if(!x||isA(x)){RT=null;return;}[].forEach.call(b.m.querySelectorAll('.is-disabled'),function(y){y.classList.remove('is-disabled');});x.classList.add('cs-sz-tap');x.__auto=1;x.click();x.__auto=0;}
D.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('.modification__button');if(a&&!a.__auto)RT={v:a.getAttribute('data-value'),n:0};if(a&&e.isTrusted)auto.u=1;if(a&&e.isTrusted)try{sessionStorage.setItem('cs_pick_'+location.pathname.replace(/\/\d+\/?$/,'/'),'1');}catch(x){}},true);
(function hook(n){if(!window.jQuery){if(n<100)setTimeout(function(){hook(n+1);},100);return;}jQuery(D).ajaxError(function(e,x,o){if(!x||x.status!==429||!/load-modification/.test(o&&o.url||''))return;var b=block();if(b)[].forEach.call(b.m.querySelectorAll('.is-disabled'),function(y){y.classList.remove('is-disabled');});if(!RT||RT.n>9)return;RT.n++;setTimeout(again429,Math.min(12000,2500*RT.n));});})(0);
function start(){if(start.ok)return;if(!block()){if((start.n=(start.n||0)+1)<15)setTimeout(start,200);return;}start.ok=1;load();goReady();
 var q=0;new MutationObserver(function(){if(q)return;q=1;requestAnimationFrame(function(){q=0;paint();});}).observe(D.body,{childList:true,subtree:true});}
start();if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);window.addEventListener('load',start);})();
}catch(e){window.console&&console.warn('cs-bottom 21',e)}

/* ===== 22. __csBrf19 19.10 brand filter ===== */
try{
/* __csBrf19 19.10 brand filter */
(function(){if(window.__csBrf19)return;window.__csBrf19=1;var D=document;if(!D.documentElement.classList.contains('csd'))return;
var ru=/^ru/.test(D.documentElement.lang||'');var TOP=10;
function ttl(l){var t=l.querySelector('.filter-title');return t?t.textContent.trim():'';}
function act(l){return !!l.querySelector('.__active');}
function go(){var s=D.querySelector('[data-filter-id="5382"]');if(!s||s.getAttribute('data-bf'))return;var ul=s.querySelector('.filter-lv1');if(!ul)return;
 var li=[].filter.call(ul.children,function(x){return x.tagName==='LI';});if(!li.length)return;
 var more=s.querySelector('.csd-more');if(!more&&li.length>8&&li.some(function(x){return x.classList.contains('csd-hid');}))return;
 s.setAttribute('data-bf','1');
 var open=!more;
 if(more){li.forEach(function(x,i){if(i<TOP)x.classList.remove('csd-hid');});
  var rest=li.slice(TOP).sort(function(a,b){return ttl(a).localeCompare(ttl(b));});
  if(li.length<=TOP){more.remove();open=1;}else{more.textContent=ru?('Все '+li.length+' брендов А–Я'):('Усі '+li.length+' брендів А–Я');
  more.addEventListener('click',function(){rest.forEach(function(x){ul.appendChild(x);});open=1;});}}
 var fs=s.querySelector('.filter-search');if(!fs)return;fs.classList.remove('csd-hid');var inp=fs.querySelector('input');if(!inp)return;
 inp.placeholder=ru?'Найти бренд…':'Знайти бренд…';inp.setAttribute('aria-label',inp.placeholder);
 var none=D.createElement('div');none.className='cs-bf-none';none.textContent=ru?'Ничего не найдено':'Нічого не знайдено';none.hidden=true;ul.parentNode.insertBefore(none,ul.nextSibling);
 function f(){var q=inp.value.trim().toLowerCase();var n=0;
  li.forEach(function(x,i){if(!q){x.classList.remove('cs-bf-x');if(!open&&i>=TOP&&!act(x))x.classList.add('csd-hid');n++;return;}
   x.classList.remove('csd-hid');var ok=(' '+ttl(x).toLowerCase().replace(/[^a-zа-яіїєё0-9]+/gi,' ')).indexOf(' '+q)>-1||ttl(x).toLowerCase().indexOf(q)===0;x.classList.toggle('cs-bf-x',!ok);if(ok)n++;});
  none.hidden=n>0;s.classList.toggle('cs-bf-q',!!q);}
 inp.addEventListener('input',f);inp.addEventListener('keyup',f);
 var rb=fs.querySelector('.j-reset-btn');if(rb)rb.addEventListener('click',function(){setTimeout(function(){inp.value='';f();},0);});}
function run(){try{go();}catch(e){}}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',function(){setTimeout(run,100);});else setTimeout(run,100);
var t;try{new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,120);}).observe(D.body||D.documentElement,{childList:true,subtree:true});}catch(e){}
})();
}catch(e){window.console&&console.warn('cs-bottom 22',e)}

/* ===== 23. __csCo19 19.10 checkout phone ===== */
try{
/* __csCo19 19.10 checkout phone */
(function(){if(window.__csCo19)return;window.__csCo19=1;var D=document,R=D.documentElement;
if(R.classList.contains('csd')||!(window.matchMedia&&matchMedia('(max-width: 767px)').matches))return;
var ru=/^ru/.test(R.lang||'');function T(u,r){return ru?r:u;}
function tx(e){return e?(e.textContent||'').replace(/\s+/g,' ').trim():'';}
function set(e,p,v){if(e&&e[p]!==v)e[p]=v;}
function go(){if(!/^\/(ru\/)?checkout/.test(location.pathname))return;var od=D.querySelector('.order-details');var sub=D.querySelector('.j-submit');if(!od||!sub)return;
 R.classList.add('cs-co');
 var items=[].slice.call(od.querySelectorAll('.j-cart-product'));if(!items.length)return;
 var tot=tx(od.querySelector('.j-total-sum'));
 var box=D.querySelector('.cs-cobox');
 if(!box){var anchor=D.querySelector('.auth')||(sub.closest('form')||sub);box=D.createElement('div');box.className='cs-cobox';anchor.parentNode.insertBefore(box,anchor);}
 var h='';items.slice(0,2).forEach(function(it){var im=it.querySelector('img');var q=it.querySelector('.j-quantity-p,.counter input');var qv=q?parseInt(q.value,10)||1:1;
  h+='<div class="cs-cob__i">'+(im?'<img alt="" src="'+im.getAttribute('src')+'">':'')+'<div class="cs-cob__t"><p></p><small>'+(qv>1?qv+' × '+tx(it.querySelector('.j-cart-product-price')):T('1 шт.','1 шт.'))+'</small></div><b>'+tx(it.querySelector('.j-cart-product-cost'))+'</b></div>';});
 if(items.length>2)h+='<div class="cs-cob__more">'+T('і ще ','и ещё ')+(items.length-2)+T(' товар(и) — список нижче',' товар(а) — список ниже')+'</div>';
 if(items.length>1)h+='<div class="cs-cob__sum">'+T('Разом','Итого')+'<b>'+tot+'</b></div>';
 if(box.getAttribute('data-h')!==h+tot){box.setAttribute('data-h',h+tot);box.innerHTML=h;var ps=box.querySelectorAll('.cs-cob__t p');items.slice(0,2).forEach(function(it,i){ps[i].textContent=tx(it.querySelector('.cart-item__title'));});}
 [].forEach.call(D.querySelectorAll('.j-submit'),function(b){var f=b.closest('form');if(!f||f.classList.contains('j-signup-form'))return;
  b.classList.add('cs-co-btn');if(tot)set(b,'textContent',T('Замовити · ','Заказать · ')+tot);
  var w=b.parentNode;var n=w.querySelector('.cs-co-note');if(!n){n=D.createElement('p');n.className='cs-co-note';w.appendChild(n);}
  var det=!!f.querySelector('[class*="delivery"],[name*="delivery"]');
  set(n,'textContent',det?T('Менеджер зв’яжеться для підтвердження замовлення','Менеджер свяжется для подтверждения заказа'):T('Менеджер передзвонить і уточнить доставку','Менеджер перезвонит и уточнит доставку'));});}
function run(){try{go();}catch(e){}}
var t;function later(){clearTimeout(t);t=setTimeout(run,80);}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',run);else run();
try{new MutationObserver(later).observe(D.body||R,{childList:true,subtree:true,characterData:true});}catch(e){}
})();
}catch(e){window.console&&console.warn('cs-bottom 23',e)}

/* ===== 24. __csQs19 19.10 quick size PC catalog ===== */
try{
/* __csQs19 19.10 quick size PC catalog */
(function(){if(window.__csQs19)return;window.__csQs19=1;var D=document,R=D.documentElement;if(!R.classList.contains('csd'))return;
var ru=/^ru/.test(R.lang||'');function T(u,r){return ru?r:u;}
function tx(e){return e?(e.textContent||'').replace(/\s+/g,' ').trim():'';}
function st(s){return /Немає|Нет в наличии|Очікується|Ожидается/i.test(s)?'':(/замовлен|заказ/i.test(s)?'ord':(/наявн|наличи/i.test(s)?'in':''));}
function get(u){return fetch(u,{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(t){
 return new DOMParser().parseFromString(t,'text/html');});}
function own(j){return ((j&&j.response&&j.response.html)||[]).filter(function(x){return !/^associated/.test(x.name);}).map(function(x){return x.content;}).join(' ');}
var LQ=0,LW=[];function lim(fn){return new Promise(function(res){function go(){LQ++;fn().then(function(v){LQ--;res(v);var n=LW.shift();if(n)n();},function(){LQ--;res(null);var n=LW.shift();if(n)n();});}if(LQ<3)go();else LW.push(go);});}
function data(u){var key='cs_qs3_'+u;try{var c=JSON.parse(localStorage.getItem(key)||'null');if(c&&Date.now()-c.t<1800000)return Promise.resolve(c.d);}catch(e){}
 return get(u).then(function(d){var cur=d.querySelector('.j-buy-button-add[id^="j-buy-button-widget-"]');if(!cur||(cur.getAttribute('data-cartproducttype')||'product')!=='product')return null;
  var curId=cur.id.slice(20);var ps=st(tx(d.querySelector('.product-header__availability,.presence-status')));
  var f=d.querySelector('form[data-action*="load-modification"]');var m=null;
  if(f)m=[].filter.call(f.querySelectorAll('.modification'),function(x){return /Розмір|Размер|Об.?єм|Объ[её]м/i.test(tx(x.querySelector('.modification__title')));})[0];
  var btns=m?[].slice.call(m.querySelectorAll('.modification__button')):[];
  if(btns.length<2){var one={one:1,id:curId,s:ps,l:btns.length?tx(btns[0]):''};return one;}
  var act=f.getAttribute('data-action');var oc='';btns.some(function(b){oc=b.getAttribute('onclick')||'';return /#j-mod-prop-/.test(oc);});var pm=oc.match(/#j-mod-prop-([a-z0-9_]+)/i);var pn=pm?pm[1]:'volume';
  var base={};[].forEach.call(f.querySelectorAll('input[type=hidden][name^="param["]'),function(i){base[i.name]=i.value;});
  var A=window.__csA,ce=d.querySelector('.product-header__code'),L=A&&ce?A[tx(ce).replace(/^[^:]*:\s*/,'')]:undefined,li=typeof L==='string'?L.split(' '):null;
  return {act:act,pn:pn,base:base,sz:btns.map(function(b){var on=b.classList.contains('modification__button--active')||b.classList.contains('is-active'),l=tx(b);return {l:l,v:b.getAttribute('data-value'),s:on?ps:li?(li.indexOf(l.replace(',','.'))>-1?'in':'ord'):L===0?'ord':'',id:on?curId:''};}).filter(function(x){return x.s!==''||!x.id;})};
 }).then(function(r){if(r&&window.__csA)try{localStorage.setItem(key,JSON.stringify({t:Date.now(),d:r}));}catch(e){}return r;});}
/* 27.12.2026 (Артем 23:18): номер размера — одним запросом при нажатии «Додати»; отказ сайта — ждём и повторяем */
function idOf(r,x,n){if(x.id)return Promise.resolve(x.id);var bd=new URLSearchParams();Object.keys(r.base).forEach(function(k){bd.append(k,k==='param['+r.pn+']'?x.v:r.base[k]);});
 return fetch(r.act.replace(/\/$/,'')+'/'+r.pn+'/',{method:'POST',body:bd,credentials:'same-origin',headers:{'X-Requested-With':'XMLHttpRequest'}}).then(function(q){if(q.status===429&&n<8)return new Promise(function(z){setTimeout(z,2500+2500*n);}).then(function(){return idOf(r,x,n+1);});return q.json().then(function(j){x.id=(own(j).match(/j-buy-button-widget-(\d+)/)||[])[1]||'';return x.id;});});}
function add(id,btn,lab){try{AjaxCart.openCartOnAdd=!0;AjaxCart.getInstance().appendProduct({type:'product',quantity:1,id:String(id)},[]);btn.classList.add('ok');btn.textContent=T('✓ Додано в кошик','✓ Добавлено в корзину');setTimeout(function(){btn.classList.remove('ok');btn.textContent=T('Додати в кошик','Добавить в корзину')+(lab?' · '+lab:'');},2500);}catch(e){}}
function build(card,r){var v=card.querySelector('.catalogCard-view');if(!v||!r)return;var p=D.createElement('div');p.className='cs-qs';
 p.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();});
 var b=D.createElement('button');b.type='button';b.className='cs-qs__b';
 if(r.one){if(!r.s)return;b.textContent=T('Додати в кошик','Добавить в корзину');b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();add(r.id,b,'');});
  if(r.s==='ord'){var n0=D.createElement('p');n0.className='cs-qs__n';n0.textContent=T('Під замовлення · 3–20 днів','Под заказ · 3–20 дней');p.appendChild(b);p.appendChild(n0);}else p.appendChild(b);}
 else{if(!r.sz||!r.sz.length)return;var h=D.createElement('p');h.className='cs-qs__h';h.textContent=T('Оберіть розмір','Выберите размер');var w=D.createElement('div');w.className='cs-qs__s';var sel=null;
  var n=D.createElement('p');n.className='cs-qs__n';n.hidden=true;n.textContent=T('Під замовлення · 3–20 днів','Под заказ · 3–20 дней');
  b.disabled=true;b.textContent=T('Оберіть розмір','Выберите размер');
  r.sz.forEach(function(x){var c=D.createElement('button');c.type='button';c.textContent=x.l;if(x.s==='ord'){c.className='o';c.title=T('Під замовлення · 3–20 днів','Под заказ · 3–20 дней');}else if(x.s)c.title=T('В наявності','В наличии');
   c.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(sel)sel.classList.remove('a');sel=c;c.classList.add('a');b.disabled=false;b.textContent=T('Додати в кошик','Добавить в корзину')+' · '+x.l;b.__x=x;n.hidden=x.s!=='ord';});w.appendChild(c);});
  b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var x=b.__x;if(!x||b.__w)return;b.__w=1;b.textContent=T('Додаємо…','Добавляем…');idOf(r,x,0).then(function(id){b.__w=0;if(id)add(id,b,x.l);else location.href=href(card);}).catch(function(){b.__w=0;location.href=href(card);});});
  p.appendChild(h);p.appendChild(w);p.appendChild(b);p.appendChild(n);}
 v.appendChild(p);card.classList.add('cs-qs-on');requestAnimationFrame(function(){p.classList.add('is-ready');});}
function href(card){var a=card.querySelector('.catalogCard-view a[href],.catalogCard-info a[href],a[href]');if(!a)return '';try{var u=new URL(a.getAttribute('href'),location.href);return u.origin===location.origin?u.pathname:'';}catch(e){return '';}}
var tm=null;
function ov(e){var card=e.target&&e.target.closest&&e.target.closest('.catalog-grid__item .catalogCard');if(!card||card.getAttribute('data-qs'))return;
 clearTimeout(tm);tm=setTimeout(function(){if(card.getAttribute('data-qs'))return;var u=href(card);if(!u)return;card.setAttribute('data-qs','1');data(u).then(function(r){build(card,r);}).catch(function(){});},120);}
D.addEventListener('mouseover',ov);D.addEventListener('mousemove',ov,{passive:true});
D.addEventListener('mouseout',function(e){var card=e.target&&e.target.closest&&e.target.closest('.catalog-grid__item .catalogCard');if(card&&!card.contains(e.relatedTarget))clearTimeout(tm);});
})();
}catch(e){window.console&&console.warn('cs-bottom 24',e)}

/* ===== 25. __csTg19 19.10 callback -> Telegram ===== */
try{
/* __csTg19 19.10 callback -> Telegram */
(function(){if(window.__csTg19)return;window.__csTg19=1;var D=document;var ru=/^ru/.test(D.documentElement.lang||'');
var IC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.9 4.3 18.7 19.4c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13.1l-4.8-1.5c-1-.3-1.1-1 .2-1.5L20.5 2.9c.9-.3 1.6.2 1.4 1.4z"/></svg>';
function msg(){var p=location.pathname;var h=D.querySelector('h1');var t=h?h.textContent.replace(/\s+/g,' ').trim():'';
 if(/\/\d+\/?$/.test(p)&&t)return (ru?'Здравствуйте! Вопрос по товару: ':'Вітаю! Питання щодо товару: ')+t+'\n'+location.origin+p;
 return ru?'Здравствуйте! Хочу уточнить:':'Вітаю! Хочу уточнити:';}
function href(){var m=msg();return 'https://t.me/caskade01?text='+encodeURIComponent(window.__csTgAdd?window.__csTgAdd(m):m);}
function fix(){[].forEach.call(D.querySelectorAll('a[href="#callback-form"],a[data-menu="callback"],button[data-modal="#call-me"]'),function(b){var pv=b.previousElementSibling;if(pv&&pv.classList.contains('cs-tgcta')){b.style.setProperty('display','none','important');return;}
 var a=D.createElement('a');a.className=String(b.className||'').replace(/\b__as-link\b/,'')+' cs-tgcta';a.href=href();a.target='_blank';a.rel='noopener';
 a.innerHTML=IC+'<span>'+(ru?'Написать в Telegram':'Написати в Telegram')+'</span>';
 a.addEventListener('click',function(e){e.stopPropagation();a.href=href();},true);
 b.parentNode.insertBefore(a,b);b.style.setProperty('display','none','important');});}
function run(){try{fix();}catch(e){}}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',run);else run();
var t;try{new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,150);}).observe(D.body||D.documentElement,{childList:true,subtree:true});}catch(e){}
})();
}catch(e){window.console&&console.warn('cs-bottom 25',e)}

/* ===== 26. __csBrand19 20.10 brand pages ===== */
try{
/* __csBrand19 20.10 brand pages */
(function(){if(window.__csBrand19)return;window.__csBrand19=1;var D=document,R=D.documentElement;var ru=/^ru/.test(R.lang||'');function T(u,r){return ru?r:u;}
var K={'stone island':T('Італія · з 1982 року','Италия · с 1982 года'),'c.p. company':T('Італія · з 1971 року','Италия · с 1971 года'),'premiata':T('Італія · з 1885 року','Италия · с 1885 года'),'coach':T('США · з 1941 року','США · с 1941 года'),'carhartt':T('США · з 1889 року','США · с 1889 года'),'trapstar':T('Лондон · з 2005 року','Лондон · с 2005 года'),'stussy':T('США · з 1980 року','США · с 1980 года'),'guess':T('США · з 1981 року','США · с 1981 года'),'patagonia':T('США · з 1973 року','США · с 1973 года'),'arcteryx':T('Канада · з 1989 року','Канада · с 1989 года'),"arc'teryx":T('Канада · з 1989 року','Канада · с 1989 года'),'dickies':T('США · з 1922 року','США · с 1922 года'),'new balance':T('США · з 1906 року','США · с 1906 года'),'moncler':T('Франція · з 1952 року','Франция · с 1952 года'),'nike':T('США · з 1964 року','США · с 1964 года'),'dior':T('Франція · з 1946 року','Франция · с 1946 года'),'goyard':T('Франція · з 1853 року','Франция · с 1853 года'),'off-white':T('Італія · з 2012 року','Италия · с 2012 года')};
function tx(e){return e?(e.textContent||'').replace(/\s+/g,' ').trim():'';}
function open(){var h=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Kyiv'})).getHours();return h>=9&&h<21;}
function go(){var bi=D.querySelector('.brand-info');if(!bi||D.querySelector('.cs-bh'))return;
 var img=bi.querySelector('.brand-info__logo img, img');var name=img?(img.getAttribute('alt')||'').trim():'';
 var h1=D.querySelector('h1');if(!name&&h1)name=tx(h1).replace(/\s+(у|в)\s+(Дніпрі|Днепре).*$/i,'').replace(/\s+—\s+Caskade Store$/,'');
 if(!name)return;R.classList.add('cs-brand');
 var paras=[].slice.call(bi.querySelectorAll('.brand-info__txt p, .brand-info__desc p, article p'));
 var first=paras.length?tx(paras[0]):'';if(first.length>170)first=first.slice(0,first.lastIndexOf(' ',165))+'…';
 var hero=D.createElement('section');hero.className='cs-bh';
 var src=img?img.getAttribute('src')||'':'';src=src.replace(/\/(\d+)x(\d+)l\d+nn0\//,function(m,w,h){return '/'+(w*3)+'x'+(h*3)+'l90nn0/';});
 var k=K[name.toLowerCase()]||'';
 hero.innerHTML=(src?'<div class="cs-bh__logo"><img alt="" src="'+src+'"></div>':'')+'<div class="cs-bh__main">'+(k?'<p class="cs-bh__k"></p>':'')+'<div class="cs-bh__h"></div><p class="cs-bh__d"></p><div class="cs-bh__chips"><span><i class="'+(open()?'':'off')+'"></i>'+(open()?T('Відкрито зараз','Открыто сейчас'):T('Магазин','Магазин'))+T(' · ТЦ «Вавілон»<em>, Дніпро</em>',' · ТЦ «Вавилон»<em>, Днепр</em>')+'</span><span>⭐ 4.9 '+T('у','в')+' Google</span><span>🚚 '+T('Доставка 1–3 дні','Доставка 1–3 дня')+'</span><span>↺ '+T('Обмін 14 днів','Обмен 14 дней')+'</span></div></div>';
 if(!src)hero.style.gridTemplateColumns='1fr';
 if(k)hero.querySelector('.cs-bh__k').textContent=k;
 var d=hero.querySelector('.cs-bh__d');if(first){if(first.toLowerCase().indexOf(name.toLowerCase())===0){var bb=D.createElement("b");bb.textContent=first.slice(0,name.length);d.appendChild(bb);d.appendChild(D.createTextNode(first.slice(name.length)));}else d.textContent=first;}else d.remove();/*25.11 bold brand*/
 var hh=hero.querySelector('.cs-bh__h');
 if(h1){h1.textContent=name;hh.appendChild(h1);}else{var n=D.createElement('h1');n.textContent=name;hh.appendChild(n);}
 var cp=!D.querySelector('.catalog__content')&&D.querySelector('.controls-panel');if(cp)cp.parentNode.insertBefore(hero,cp);else bi.parentNode.insertBefore(hero,bi);
 var li=hero.querySelector('.cs-bh__logo img');if(li){var done=function(){try{var c=D.createElement('canvas'),w=c.width=li.naturalWidth,hh=c.height=li.naturalHeight;var g=c.getContext('2d');g.drawImage(li,0,0);var im=g.getImageData(0,0,w,hh),p=im.data,N=w*hh,wh=function(k){var o=k*4;return p[o+3]<20||(Math.min(p[o],p[o+1],p[o+2])>222&&Math.max(p[o],p[o+1],p[o+2])-Math.min(p[o],p[o+1],p[o+2])<30);},seen=new Uint8Array(N),st=[],x,y,k;for(x=0;x<w;x++){st.push(x,(hh-1)*w+x);}for(y=0;y<hh;y++){st.push(y*w,y*w+w-1);}while(st.length){k=st.pop();if(seen[k]||!wh(k))continue;seen[k]=1;p[k*4+3]=0;x=k%w;y=(k-x)/w;if(x>0)st.push(k-1);if(x<w-1)st.push(k+1);if(y>0)st.push(k-w);if(y<hh-1)st.push(k+w);}var col=0,op=0,wr=0;for(k=0;k<N;k++){var o=k*4;if(p[o+3]<20)continue;op++;var mx0=Math.max(p[o],p[o+1],p[o+2]),mn0=Math.min(p[o],p[o+1],p[o+2]);if(mx0-mn0>=50)col++;else if(mn0>200)wr++;}if(op&&col/op>=0.03&&wr/op<0.03){for(k=0;k<N;k++){var o3=k*4;if(p[o3+3]<20)continue;var mx1=Math.max(p[o3],p[o3+1],p[o3+2]),mn1=Math.min(p[o3],p[o3+1],p[o3+2]);if(mx1-mn1<40&&mx1<120){p[o3]=p[o3+1]=p[o3+2]=255;}}}if(op&&col/op<0.03){for(k=0;k<N;k++){var o2=k*4;if(p[o2+3]<5)continue;var l=(p[o2]+p[o2+1]+p[o2+2])/3;p[o2+3]=Math.round(p[o2+3]*(255-l)/255);p[o2]=p[o2+1]=p[o2+2]=255;}}g.putImageData(im,0,0);li.onload=null;li.src=c.toDataURL('image/png');}catch(e){}li.classList.add('ok');};if(li.complete&&li.naturalWidth)done();else{li.onload=done;li.onerror=function(){li.classList.add('ok');};}}
 // section chips from the filter
 var sec=[].filter.call(D.querySelectorAll('.filter-section,.filter-group'),function(s){return /Розділ|Раздел|Категор/i.test(tx(s.querySelector('.filter-section-h,.filter-section__title,.filter-group__title,.filter-title')));})[0];
 if(sec){var a=[].slice.call(sec.querySelectorAll('a.filter-check[href],a.filter-item__link[href]')).map(function(x){return {t:tx(x.querySelector('.filter-title,.filter-item__title')),c:parseInt(tx(x.querySelector('.filter-count,.filter-item__quantity')),10)||0,h:x.getAttribute('href'),on:x.classList.contains('__active')||x.classList.contains('is-active')||x.classList.contains('__checked')};}).filter(function(x){return x.t&&!/sale|образ/i.test(x.t);}).sort(function(x,y){return y.c-x.c;}).slice(0,9);
  if(a.length>1){var nav=D.createElement('nav');nav.className='cs-bc';var any=a.some(function(x){return x.on;});var base=location.pathname.replace(/filter\/.*$/,'');
   var h='<a href="'+base+'" class="'+(any?'':'on')+'">'+T('Усі','Все')+'</a>';a.forEach(function(x){h+='<a href="'+x.h+'" rel="nofollow" class="'+(x.on?'on':'')+'"></a>';});nav.innerHTML=h;
   var links=nav.querySelectorAll('a');a.forEach(function(x,i){var l=links[i+1];l.textContent=x.t+' ';var em=D.createElement('em');em.textContent=x.c;l.appendChild(em);});
   hero.parentNode.insertBefore(nav,hero.nextSibling);}}
 // brand text moves below the products
 if(paras.length){var ab=D.createElement('section');ab.className='cs-babout';var t=D.createElement('h2');t.textContent=T('Про бренд ','О бренде ')+name;ab.appendChild(t);paras.forEach(function(p){var q=D.createElement('p');q.textContent=tx(p);ab.appendChild(q);});
  var anchor=D.querySelector('.catalog__bottom-wide,.pagination-container,.catalog__pagination');var grid=D.querySelector('.catalog-grid');
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(ab,anchor.nextSibling);else if(grid&&grid.parentNode)grid.parentNode.insertBefore(ab,grid.nextSibling);}
 var bc=D.querySelector('.breadcrumbs');if(bc){var last=[].slice.call(bc.querySelectorAll('span,a')).filter(function(e){return !e.children.length&&tx(e);}).pop();if(last&&/Caskade Store|Дніпрі|Днепре/.test(tx(last)))last.textContent=name;}}
function run(){try{go();}catch(e){}}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',run);else run();
})();
}catch(e){window.console&&console.warn('cs-bottom 26',e)}

/* ===== 27. __csCt20 ===== */
try{
/*__csCt20*/(function(){var D=document;function run(){var ci=D.querySelector('.contacts__inner')||(D.querySelector('.contacts-content')&&D.querySelector('section.page'));if(!ci||ci.querySelector('.cs-ct'))return;var ru=location.pathname.indexOf('/ru/')===0;function T(u,r){return ru?r:u}
var hh=parseInt(new Date().toLocaleString('en-GB',{timeZone:'Europe/Kyiv',hour:'2-digit',hour12:false}),10);var open=hh>=9&&hh<21;
var box=D.createElement('div');box.className='cs-ct';
box.innerHTML='<a class="cs-ct__c cs-ct__tg" href="https://t.me/caskade01" target="_blank" rel="noopener"><small>Telegram</small><b>'+T('Написати нам','Написать нам')+'</b><span>'+T('Відповідаємо швидко · @caskade01','Отвечаем быстро · @caskade01')+'</span></a>'+
'<a class="cs-ct__c" href="tel:+380662411521"><small>'+T('Телефон','Телефон')+'</small><b>+380 66 241 15 21</b><span>'+T('Подзвонити','Позвонить')+' →</span></a>'+
'<a class="cs-ct__c" href="https://maps.google.com/?cid=11389333863380860197" target="_blank" rel="noopener"><small>'+T('Магазин','Магазин')+'</small><b>'+T('ТЦ «Вавілон», Дніпро','ТЦ «Вавилон», Днепр')+'</b><span>'+T('Сонячна набережна, 2 · Маршрут →','Солнечная набережная, 2 · Маршрут →')+'</span></a>'+
'<div class="cs-ct__c"><small>'+T('Графік','График')+'</small><b>'+T('Щодня 9:00–21:00','Ежедневно 9:00–21:00')+'</b><span class="cs-ct__o'+(open?'':' off')+'"><i></i>'+(open?T('Відкрито зараз','Открыто сейчас'):T('Зараз зачинено','Сейчас закрыто'))+'</span></div>';
var h1=ci.querySelector('h1');if(h1)h1.parentNode.insertBefore(box,h1.nextSibling);else ci.insertBefore(box,ci.firstChild)}
if(D.querySelector('.contacts__inner,.contacts-content'))run();if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',run);})();
}catch(e){window.console&&console.warn('cs-bottom 27',e)}

/* ===== 28. __csSrch20 ===== */
try{
/*__csSrch20*/(function(){var D=document,L=location;function url(q){var ru=L.pathname.indexOf('/ru/')===0;return (ru?'/ru':'')+'/katalog/search/filter/sort_popularity=DESC/?q='+encodeURIComponent(q)}
var m=L.pathname.match(/^(\/ru)?\/katalog\/search\/?$/);if(m&&D.referrer.indexOf('/katalog/search/')<0){var q=new URLSearchParams(L.search).get('q');if(q){L.replace(url(q));return}}
D.addEventListener('submit',function(e){var f=e.target;if(!f||!f.querySelector)return;var a=f.getAttribute('action')||'';var i=f.querySelector('input[name="q"]');if(!i||a.indexOf('/search')<0&&!f.closest('.search, .header, .cs2-404'))return;var v=(i.value||'').trim();if(!v)return;e.preventDefault();e.stopPropagation();L.href=url(v)},true);
D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="/katalog/search/?"]');if(!a)return;var q=new URL(a.href,L.href).searchParams.get('q');if(!q)return;e.preventDefault();L.href=url(q)},true);})();
}catch(e){window.console&&console.warn('cs-bottom 28',e)}

/* ===== 29. __csReady20 ===== */
try{
/*__csReady20*/(function(){var D=document;function go(){requestAnimationFrame(function(){D.documentElement.classList.add("cs-ready")})}if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",go);else go();window.addEventListener("pageshow",function(){D.documentElement.classList.add("cs-ready")});})();
}catch(e){window.console&&console.warn('cs-bottom 29',e)}

/* ===== 30. __csGaTg 18.11 GA: переходы в Telegram / Viber ===== */
try{
/* __csGaTg 18.11 GA: переходы в Telegram / Viber */
(function(){if(window.__csGaTg)return;window.__csGaTg=1;
function k(u){u=String(u||"");if(/t\.me\/|telegram\.me|^tg:/i.test(u))return "telegram_click";if(/^viber:|viber\.com|vb\.me/i.test(u))return "viber_click";return null;}
var last=0;function s(u){var e=k(u);if(!e)return;var n=Date.now();if(n-last<800)return;last=n;try{if(typeof gtag=="function")gtag("event",e,{link_url:String(u).split("?")[0],page_type:/\/\d+\/?$/.test(location.pathname)?"product":"other"});}catch(x){}}
document.addEventListener("click",function(ev){var a=ev.target&&ev.target.closest&&ev.target.closest("a[href]");if(a)s(a.href);},true);
var o=window.open;window.open=function(u){s(u);return o.apply(window,arguments);};
})();
}catch(e){window.console&&console.warn('cs-bottom 30',e)}

/* ===== 31.  ===== */
try{
(function(){try{var p=new URLSearchParams(location.search),m=p.get('m'),K='cs_mgr';if(m==='off'){localStorage.removeItem(K)}else if(m&&/^(tg|ig|viber)$/.test(m)){localStorage.setItem(K,m)}var v=localStorage.getItem(K);if(!v)return;var u=new URL(location.href);if(u.searchParams.get('utm_source')!=='manager_'+v){u.searchParams.set('utm_source','manager_'+v);u.searchParams.set('utm_medium','chat');u.searchParams.delete('m');history.replaceState(null,'',u.toString())}}catch(e){}})();
}catch(e){window.console&&console.warn('cs-bottom 31',e)}

/* ===== 32. __csPcMenu 1746 · меню ПК плитками с фото · Claude 05.12.2026 · v3 раз ===== */
try{
/* __csPcMenu 1746 · меню ПК плитками с фото · Claude 05.12.2026 · v3 размер по содержимому, ровные плитки */
(function(){if(window.__csPcMenu)return;window.__csPcMenu=1;
var CD="https://cdn.jsdelivr.net/gh/aa-ua/caskade-ap@2ae9d3749eea901977d1e9dcf5e540b4ea0b598e/cs/tiles/menu/",M={"/odiah/":CD+"75196789248753.webp","/cholovichyi-odiah/kurtky/":CD+"43211515611048.webp","/cholovichyi-odiah/vitrivky/":CD+"20087292159392.webp","/cholovichyi-odiah/demisezonni-kurtky/":CD+"90453407028372.webp","/dzhynsovi-kurtky/":CD+"65921573813859.webp","/cholovichyi-odiah/zymovi-kurtky/":CD+"22902215273192.webp","/cholovichyi-odiah/overshoty/":CD+"52032429526487.webp","/anoraky/":CD+"88383241228215.webp","/cholovichyi-odiah/shtany/":CD+"58433639163199.webp","/cholovichyi-odiah/dzhynsy/":CD+"20318641080902.webp","/cholovichyi-odiah/sportyvni-shtany/":CD+"15878431160276.webp","/cholovichyi-odiah/neilonovi-shtany/":CD+"93763595877728.webp","/cholovichyi-odiah/shtany-karho/":CD+"80050830582667.webp","/shtany-zymovi/":CD+"78244088858859.webp","/cholovichyi-odiah/zhyletky/":CD+"56456674919219.webp","/cholovichyi-odiah/svetry/":CD+"79481113710407.webp","/cholovichyi-odiah/kofty/":CD+"75196789248753.webp","/cholovichyi-odiah/zip-khudi/":CD+"63743006919328.webp","/cholovichyi-odiah/svitshoty/":CD+"94727064079902.webp","/cholovichyi-odiah/khudi/":CD+"16707162256463.webp","/cholovichyi-odiah/zip-svitshoty/":CD+"23069643194005.webp","/cholovichyi-odiah/olimpiiky/":CD+"18526882710663.webp","/kofty-na-flisi/":CD+"66005640692207.webp","/cholovichi-sorochky/":CD+"48528792146330.webp","/maiky/":CD+"38321335846328.webp","/cholovichyi-odiah/futbolky/":CD+"51926817555747.webp","/cholovichyi-odiah/shorty/":CD+"70927191353375.webp","/dzhynsovi-shorty/":CD+"32180579864595.webp","/shorty-karho/":CD+"34653889862833.webp","/shorty-neilonovi/":CD+"42916971519858.webp","/shorty-tkanynni/":CD+"96504331996164.webp","/zhinochyi-odiah/":CD+"85229676901851.webp","/zhinochyi-odiah/kurtky/":CD+"91590778186840.webp","/zhinochyi-odiah/kofty/":CD+"31101443557616.webp","/zhinochyi-odiah/shtany/":CD+"99714688364748.webp","/zhinochyi-odiah/svetry/":CD+"14183377570091.webp","/zhinochyi-odiah/zhylety/":CD+"47612646226783.webp","/zhinochyi-odiah/dzhynsy/":CD+"76330598659474.webp","/zhinochyi-odiah/futbolky/":CD+"55405478086928.webp","/zhinochyi-odiah/aksesuary/":CD+"94524944476339.webp","/zhinochyi-odiah/holovni-ubory/":CD+"11806324601753.webp","/vzuttia/":CD+"64833610592521.webp","/vzuttia/krosivky/":CD+"37962771698538.webp","/vzuttia/kaptsi/":CD+"97916308142717.webp","/aksesuary/":CD+"28018557215336.webp","/sumky-ta-mesendzhery/":CD+"26230218738461.webp","/nabory/":CD+"58371978613699.webp","/aksesuary/parfiumy/":CD+"79991575220421.webp","/cholovichi-parfiumy/":CD+"27211219731530.webp","/zhinochi-parfiumy/":CD+"68848249470739.webp","/uniseks-parfiumy/":CD+"99780150851727.webp","/aksesuary/okuliary/":CD+"59515410020205.webp","/aksesuary/shkarpetky/":CD+"68865607945899.webp","/aksesuary/chokhly/":CD+"25819685365431.webp","/aksesuary/remeni/":CD+"17211689371269.webp","/aksesuary/hamantsi/":CD+"99566844233924.webp","/aksesuary/linzy/":"https://aa-ua.github.io/caskade-ap/cs/tiles/lens_both_1207.webp","/aksesuary/patchi/":CD+"26437383146423.webp","/aksesuary/rukavytsi/":CD+"42331246156675.webp","/aksesuary/sharfy/":CD+"66186823616260.webp","/aksesuary/kiplinhy/":CD+"16808212707566.webp","/holovni-ubory/":CD+"50232062784794.webp","/holovni-ubory/kepku/":CD+"93639166575987.webp","/holovni-ubory/panamy/":CD+"82043834217724.webp","/holovni-ubory/hapku/":CD+"19700242138872.webp","/holovni-ubory/balaklavy/":CD+"balaklava.webp","/cholovichyi-odiah/dzhynsy/":CD+"81166959921849.webp","/hotovi-obrazy/":CD+"38020433643831.webp","/cholovichi-obrazy/":CD+"55734197559582.webp","/zhinochi-obrazy/":CD+"14379284758285.webp","/sale/":CD+"55393598504225.webp","/sale/odiah/":CD+"81078093418199.webp","/sale/holovni-ubory/":CD+"93639166575987.webp","/sale/sumky/":CD+"20920463314578.webp","/aksesuary-sale/":CD+"17776068801105.webp","/zip-svitshoty-na-flisi/":CD+"15843748413766.webp","/zip-khudi-na-flisi/":CD+"77130708159213.webp","/svitshoty-na-flisi/":CD+"78940818554550.webp","/khudi-na-flisi/":CD+"79173216479860.webp","/polo/":CD+"87557999183782.webp","/zhinochyi-odiah/zymovi-kurtky/":CD+"25815501921154.webp","/zhinochyi-odiah/demisezonni-kurtky/":CD+"77961003963891.webp","/zhinochyi-odiah/zip-khudi/":CD+"66005640692207.webp","/zhinochyi-odiah/svitshoty/":CD+"56941819226111.webp","/zhinochyi-odiah/khudi/":CD+"54264222147127.webp","/zhinochyi-odiah/zip-svitshoty/":CD+"75944375715593.webp","/zhinochyi-odiah/sportyvni-shtany/":CD+"82938803366765.webp","/zhinochyi-odiah/neilonovi-shtany/":CD+"43443300978571.webp","/zhinochyi-odiah/shtany-karho/":"https://aa-ua.github.io/caskade-ap/cs/tiles/w_cargo_1207.webp","/zhinochyi-odiah/sumky/":CD+"35211344873014.webp","/zhinochyi-odiah/kepky/":"https://aa-ua.github.io/caskade-ap/cs/tiles/w_cap_1207.webp","/zhinochi-panamy/":"https://aa-ua.github.io/caskade-ap/cs/tiles/w_bucket_1207.webp","/junior/":CD+"83346638993036.webp","/aksesuary/riukzaky/":CD+"66066614883333.webp","/litni-obrazy/":CD+"37609974357158.webp","/zymovi-obrazy/":CD+"66841693107219.webp","/demisezonni-obrazy/":CD+"84187013790819.webp","/zhinochi-zymovi-obrazy/":CD+"89144169509892.webp","/zhinochi-demisezonni-obrazy/":CD+"14379284758285.webp","/sale/shtany/":CD+"96508627610564.webp","/sale/futbolky/":CD+"18758901343004.webp","/sale/shorty/":CD+"51631156273549.webp","/shtany-sportyvni-sale/":CD+"20624779879766.webp","/sale/kepky/":CD+"62034463043964.webp","/sale/panamy/":CD+"57690498333749.webp","/remeni/":CD+"17776068801105.webp","/nabory-sale/":CD+"20382201382092.webp","/zhinochi-krosivky/":CD+"87470890100270.webp","/zhinochi-kaptsi/":CD+"75872789939138.webp","/zymovi-krosivky/":CD+"87260182929495.webp","/cholovichyi-odiah/":CD+"40870906172675.webp"};
var RU=/^\/ru(\/|$)/.test(location.pathname),ALL=RU?'все':'усі';
function n(h){return (h||'').replace(/^https?:\/\/[^\/]+/,'').replace(/^\/ru\//,'/')}
function im(h){return M[n(h)]}
function tile(t,h){return '<a class="cspm-t" href="'+h+'"><span class="cspm-i"><img decoding="async" alt="" data-cs-src="'+im(h)+'"></span><span class="cspm-n">'+t+'</span></a>'}
function build(){if(window.innerWidth<1024)return;
 [].forEach.call(document.querySelectorAll('.products-menu__item'),function(li){
  var sub=li.querySelector('.productsMenu-submenu');if(!sub||sub.querySelector('.cspm'))return;
  var gs=sub.querySelectorAll('.productsMenu-submenu-i');if(!gs.length)return;
  var secs=[],flat=[];var shoe=!!sub.querySelector('.productsMenu-submenu-a[href$="/choloviche-vzuttia/"]');
  [].forEach.call(gs,function(g){var a=g.querySelector('.productsMenu-submenu-a'),tt=g.querySelector('.productsMenu-submenu-t');if(!a||!tt)return;
   var t=tt.textContent.trim(),h=a.getAttribute('href');
   var l=[].map.call(g.querySelectorAll('.productsMenu-list-i a'),function(x){return [x.textContent.trim(),x.getAttribute('href')]}).filter(function(x){return im(x[1])});
   /*23.12 Взуття: спочатку чоловіче/жіноче*/if(shoe){if(n(h)==='/vzuttia/krosivky/'||n(h)==='/vzuttia/kaptsi/')return;var PX=RU?'/ru':'';if(n(h)==='/choloviche-vzuttia/'){secs.push([t,h,[[RU?'Кроссовки':'Кросівки',PX+'/vzuttia/krosivky/'],[RU?'Зимние кроссовки':'Зимові кросівки',PX+'/zymovi-krosivky/'],[RU?'Тапочки':'Капці',PX+'/vzuttia/kaptsi/']]]);return}if(n(h)==='/zhinochyi-odiah/vzuttia/'){secs.push([t,h,[[RU?'Кроссовки':'Кросівки',PX+'/zhinochi-krosivky/'],[RU?'Тапочки':'Капці',PX+'/zhinochi-kaptsi/']]]);return}}var K2077={'/sumky-ta-mesendzhery/':['/aksesuary/riukzaky/']};if(K2077[n(h)]&&im(h)){l=[[t,h]].concat(l.filter(function(x){return K2077[n(h)].indexOf(n(x[1]))>-1}))}if(l.length>=2)secs.push([t,h,l]);else if(im(h))flat.push([t,h]);});
  var P2078=['/holovni-ubory/hapku/','/holovni-ubory/balaklavy/','/holovni-ubory/kepku/','/holovni-ubory/panamy/','/aksesuary/rukavytsi/','/aksesuary/sharfy/','/aksesuary/hamantsi/','/aksesuary/remeni/','/nabory/','/aksesuary/chokhly/'];var pr=function(x){var i=P2078.indexOf(n(x[1]));return i<0?99:i};flat=flat.map(function(x,i){return [x,i]}).sort(function(a,b){return pr(a[0])-pr(b[0])||a[1]-b[1]}).map(function(a){return a[0]});var X2080={'/cholovichyi-odiah/':[['Джинси','/cholovichyi-odiah/dzhynsy/'],['Головні убори','/holovni-ubory/'],['Аксесуари','/aksesuary/']]};var O2080={'/cholovichyi-odiah/':['/cholovichyi-odiah/kurtky/','/cholovichyi-odiah/kofty/','/cholovichyi-odiah/svetry/','/cholovichyi-odiah/shtany/','/cholovichyi-odiah/dzhynsy/','/cholovichyi-odiah/zhyletky/','/cholovichi-sorochky/','/cholovichyi-odiah/futbolky/','/cholovichyi-odiah/shorty/','/maiky/','/holovni-ubory/','/aksesuary/'],'/zhinochyi-odiah/':['/zhinochyi-odiah/kurtky/','/zhinochyi-odiah/kofty/','/zhinochyi-odiah/svetry/','/zhinochyi-odiah/shtany/','/zhinochyi-odiah/dzhynsy/','/zhinochyi-odiah/zhylety/','/zhinochyi-odiah/futbolky/','/zhinochyi-odiah/holovni-ubory/','/zhinochyi-odiah/aksesuary/']};secs.forEach(function(s){var k=n(s[1]);if(X2080[k])X2080[k].forEach(function(x){if(im(x[1])&&!s[2].some(function(y){return n(y[1])===x[1]}))s[2].push(x)});var o=O2080[k];if(o)s[2]=s[2].map(function(x,i){return [x,i]}).sort(function(a,b){var ia=o.indexOf(n(a[0][1])),ib=o.indexOf(n(b[0][1]));return (ia<0?99:ia)-(ib<0?99:ib)||a[1]-b[1]}).map(function(a){return a[0]})});if(!secs.length&&!flat.length)return;
  var big=secs.length&&flat.length==1, html='';
  secs.forEach(function(s){var fem=/Жіноч|Женск/.test(s[0]);html+='<div class="cspm-s"><div class="cspm-h"><b>'+s[0]+'</b><a href="'+s[1]+'">'+ALL+'</a></div><div class="cspm-g">'+s[2].map(function(x){var nm=fem?x[0].replace(/\s+(Жіночі|Жіноче|Жіноча|Женские|Женское|Женская)$/i,''):x[0];if(/Парфюм|Парфум/i.test(s[0]))nm=nm.replace(/\s+(парфюми|парфюмы|парфуми)$/i,'');return tile(nm,x[1])}).join('')+'</div></div>'});
  if(big)html+='<a class="cspm-big" href="'+flat[0][1]+'"><img decoding="async" alt="" data-cs-src="'+im(flat[0][1])+'"><b>'+flat[0][0]+'</b></a>';
  else if(flat.length)html+='<div class="cspm-s cspm-f"><div class="cspm-g">'+flat.map(function(x){return tile(x[0],x[1])}).join('')+'</div></div>';
  var d=document.createElement('div');d.className='cspm'+(big?' cspm-wb':'')+' cspm-c'+secs.length+(flat.length&&!big?' cspm-hf':'');d.innerHTML=html;
  sub.appendChild(d);sub.classList.add('cspm-on');
  [].forEach.call(sub.querySelectorAll('.productsMenu-submenu-w'),function(w){w.style.setProperty('display','none','important')});
  li.addEventListener('mouseenter',function(){fit(li,sub)});});}
function fit(li,sub){var f=document.querySelector('.products-menu__item');var L=f?f.getBoundingClientRect().left:30;
 var cs=getComputedStyle(sub),ex=['paddingLeft','paddingRight','borderLeftWidth','borderRightWidth'].reduce(function(a,k){return a+(parseFloat(cs[k])||0)},0);
 var W=document.documentElement.clientWidth-2*L,G=14,SG=28,P=56,c=sub.querySelector('.cspm');if(!c)return;
 var t=Math.max(92,Math.min(112,Math.round(window.innerWidth*0.07)));
 var parts=[].slice.call(c.children),big=c.querySelector('.cspm-big'),BW=big?190:0;
 var fixed=[].filter.call(parts,function(p){return p.classList.contains('cspm-s')&&!p.classList.contains('cspm-f')});
 var flat=c.querySelector('.cspm-f');
 var cols=fixed.map(function(p){var n=p.querySelectorAll('.cspm-t').length;return Math.min(n,c.classList.contains('cspm-c1')?3:(c.classList.contains('cspm-c2')?4:6))});
 function fw(t){var w=P+BW+SG*(parts.length-1);cols.forEach(function(k){w+=k*t+(k-1)*G});return w}
 while(t>90&&fw(t)+ex+(flat?t:0)>W)t--;
 var w=fw(t),fc=0;
 if(flat){var nf=flat.querySelectorAll('.cspm-t').length;fc=Math.max(1,Math.min(nf,Math.floor((W-ex-w+G)/(t+G))));w+=fc*t+(fc-1)*G;}
 fixed.forEach(function(p,i){p.querySelector('.cspm-g').style.gridTemplateColumns='repeat('+cols[i]+','+t+'px)'});
 if(flat)flat.querySelector('.cspm-g').style.gridTemplateColumns='repeat('+fc+','+t+'px)';
 w=Math.min(W,Math.ceil(w+ex));
 ['width','min-width','max-width'].forEach(function(k){sub.style.setProperty(k,w+'px','important')});sub.style.setProperty('box-sizing','border-box','important');sub.style.setProperty('left','0px','important');sub.style.setProperty('right','auto','important');
 var lr=li.getBoundingClientRect(),want=Math.max(L,Math.min(lr.left-24,L+W-w)),sr=sub.getBoundingClientRect();sub.style.setProperty('left',(want-sr.left)+'px','important');}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
}catch(e){window.console&&console.warn('cs-bottom 32',e)}

/* ===== 33. 4: /order/ с ошибкой -> на главную ===== */
try{
(function(){
var H=document.documentElement,RU=/^\/ru\//.test(location.pathname),P=location.pathname.replace(/^\/ru(?=\/)/,'');
/* 4: /order/ с ошибкой -> на главную */
if(H.classList.contains('cs-ord')){var t=document.body?document.body.innerText:'';if(/Some of settings does not implemented|ПОМИЛКА 400|ОШИБКА 400/.test(t)){location.replace(RU?'/ru/':'/');return}H.classList.remove('cs-ord')}
/* 5: вернулись кнопкой «назад» — обновить счётчик корзины */
window.addEventListener('pageshow',function(e){if(e.persisted)location.reload()});
/* 3: размер — сначала выбрать */
/* 27.12 (Артем, решение 2470 «Да»): размер, с которым открылась карточка, тоже можно нажать (у Хорошопа он pointer-events:none) */
var szc=document.createElement('style');szc.textContent='html:not(.cs-szok) .modification__button--active:not(.cs-sz-off){pointer-events:auto!important;cursor:pointer!important}';document.head.appendChild(szc);
function blk(){var i=document.getElementById('j-mod-prop-volume');return i&&i.closest('.modification')}
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var b=blk();var sz=t.closest('.modification__button');
if(sz&&b&&b.contains(sz)){if(sz.classList.contains('modification__button--active'))e.preventDefault();H.classList.add('cs-szok');b.classList.remove('cs-szneed');return}
var buy=t.closest('.j-buy-button-add');if(!buy||H.classList.contains('cs-szok')||!b)return;
if(b.querySelectorAll('.modification__button').length<2)return;
if(buy.closest('.popup,.catalogCard,[class*=carousel],[class*=slider],[class*=complect],[class*=kit]'))return;
e.preventDefault();e.stopImmediatePropagation();b.classList.add('cs-szneed');b.classList.remove('cs-shake');void b.offsetWidth;b.classList.add('cs-shake');
var r=b.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight)b.scrollIntoView({block:'center',behavior:'smooth'})},true);
/* 2: «Видалити» в корзине — под ценой товара */
function mv(){var a=document.querySelectorAll('.cart-item');for(var i=0;i<a.length;i++){var r=a[i].querySelector('.cart-cell.__image > .cart-remove'),d=a[i].querySelector('.cart-cell.__details');if(r&&d)d.appendChild(r)}}
var mvT;new MutationObserver(function(){clearTimeout(mvT);mvT=setTimeout(mv,30)}).observe(document.body,{childList:true,subtree:true});mv();
/* 6: подписка на новости не отмечена заранее */
if(/\/checkout\/?/.test(P)){var touched=false;document.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('label,input[type=checkbox]'))touched=true},true);
var unc=function(){if(touched)return;var c=document.querySelectorAll('input[type=checkbox]');for(var i=0;i<c.length;i++){var l=c[i].closest('label')||document.querySelector('label[for="'+c[i].id+'"]');var tx=(l?l.textContent:'')+' '+(c[i].parentElement?c[i].parentElement.textContent:'');if(/новин|новост|розсилк|рассылк|спеціальні пропозиц|специальные предлож/i.test(tx)&&c[i].checked){c[i].checked=false;c[i].dispatchEvent(new Event('change',{bubbles:true}))}}};
unc();setTimeout(unc,800);setTimeout(unc,2500)}
/* 7: поиск — Enter ищет; пустой результат — подсказка */
document.addEventListener('keydown',function(e){var t=e.target;if(e.key!=='Enter'||!t||!t.classList||!t.classList.contains('search__input'))return;var v=(t.value||'').trim();if(!v)return;e.preventDefault();location.href=(RU?'/ru':'')+'/katalog/search/?q='+encodeURIComponent(v)},true);
if(/\/katalog\/search\//.test(P)&&!document.querySelector('.catalogCard')){var el=[].slice.call(document.querySelectorAll('main *, .main *')).filter(function(x){return x.children.length===0&&/^(Немає товарів|Нет товаров)$/.test(x.textContent.trim())})[0];
if(el&&!document.querySelector('.cs-nores')){var L=RU?[['Stone Island','/ru/stone-island/'],['C.P. Company','/ru/c.p.-company/'],['Patagonia','/ru/patagonia/'],['Куртки','/ru/cholovichyi-odiah/kurtky/'],['Кофты','/ru/cholovichyi-odiah/kofty/'],['Кроссовки','/ru/vzuttia/krosivky/'],['Сумки','/ru/sumky-ta-mesendzhery/'],['Шапки','/ru/holovni-ubory/hapku/']]:[['Stone Island','/stone-island/'],['C.P. Company','/c.p.-company/'],['Patagonia','/patagonia/'],['Куртки','/cholovichyi-odiah/kurtky/'],['Кофти','/cholovichyi-odiah/kofty/'],['Кросівки','/vzuttia/krosivky/'],['Сумки','/sumky-ta-mesendzhery/'],['Шапки','/holovni-ubory/hapku/']];
var d=document.createElement('div');d.className='cs-nores';d.innerHTML='<b>'+(RU?'Ничего не нашли':'Нічого не знайшли')+'</b>'+(RU?'Попробуйте иначе: название бренда (Stone Island) или вещь (худи, куртка). Или напишите нам в Telegram — подберём.':'Спробуйте інакше: назву бренду (Stone Island) або річ (худі, куртка). Або напишіть нам у Telegram — підберемо.')+'<div class="cs-nores-l">'+L.map(function(x){return '<a href="'+x[1]+'">'+x[0]+'</a>'}).join('')+'</div>';
el.parentElement.insertBefore(d,el.nextSibling);el.style.display='none'}}
})();
}catch(e){window.console&&console.warn('cs-bottom 33',e)}

/* ===== 34.  ===== */
try{
(function(){var H=document.documentElement;if(!H.classList.contains('cs-brp'))return;
try{var RU=/^\/ru\//.test(location.pathname);
var ORDER=["Stone Island","C.P. Company","Patagonia","Premiata","Louis Vuitton","Nike","Carhartt","Stussy","Coach","Nike ACG","Dior","Goyard","Burberry","Guess","Jordan","Manto","Palace","Arc'teryx","Adidas","Amiri","Armani Exchange","Balenciaga","Big Boy","Chrome Hearts","Corteiz","Dickies","Dime","Eastpak","Ellesse","Gucci","Hugo Boss","Kappa","Kipling","Lacoste","Loro Piana","Moncler","Napapijri","New Balance","Off-White","Polo Ralph Lauren","Prada","Supreme","The North Face","Trapstar","Vans"];
var PERF=["Bvlgari","Chanel","Creed","Dolce & Gabbana","Giorgio Armani","Givenchy","Jean Paul Gaultier","Lattafa","Le Labo","Paco Rabanne","Tiziana Terenzi","Tom Ford","Valentino","Victoria's Secret","Yves Saint Laurent"];
var COL=["Carhartt","C.P. Company","Supreme","Lacoste","Ellesse","Dickies"],BLK=["New Balance"],TXT=["Nike ACG","Big Boy","Tiziana Terenzi","Le Labo"];/* 19.12 Решение 2253: Chrome Hearts, Dime, Lattafa — настоящие логотипы */
var norm=function(s){return (s||'').toLowerCase().replace(/[`'’]/g,"'").replace(/\s+/g,' ').trim()};
var first=[].slice.call(document.querySelectorAll('main li .catalogCard.__brand')).map(function(c){return c.closest('li')});
if(!first.length){H.classList.remove('cs-brp');return}
var grid=first[0].parentElement;
/* 27.12 Решение 2454: список всех брендов вшит в код — страницы 2–3 не запрашиваем, «Показати ще» не нажимаем. Новый или скрытый бренд — править здесь. */
var ALL=["Stone Island|/stone-island/|46/180x74l75nn0/stone-island-75341400959746|180|74","C.P. Company|/c.p.-company/|43/180x110l75nn0/apple-86500176471722|180|110","Patagonia|/patagonia/|40/180x46l75nn0/patagonia-90879700699209|180|46","Premiata|/premiata/|5/180x118l75nn0/premiata-15370755313378|180|118","Louis Vuitton|/louis-voitton/|18/126x120l75nn0/louis-voitton-32209875587536|126|120","Nike|/nike/|50/180x73l75nn0/nike-22638349232529|180|73","Carhartt|/carhartt/|42/180x94l75nn0/clothes-44313956130661|180|94","Stussy|/stussy/|47/171x120l75nn0/stussy-64012850507372|171|120","Coach|/coach/|21/180x63l75nn0/coach-54918183989046|180|63","Nike ACG|/nike-acg/|||","Dior|/dior/|23/180x60l75nn0/dior-70692240905450|180|60","Goyard|/goyard/|24/144x120l75nn0/goyard-15622141578896|144|120","Burberry|/burberry/|7/180x45l75nn0/burberry-82578932993192|180|45","Guess|/guess/|16/180x43l75nn0/guess-87294895621989|180|43","Jordan|/jordan/|10/128x120l75nn0/jordan-17189406134828|128|120","Manto|/manto/|12/179x120l75nn0/manto-15870418598938|179|120","Palace|/palace/|20/144x120l75nn0/palace-92854245385330|144|120","Arc'teryx|/arcteryx/|41/180x115l75nn0/arcteryx-48177029940852|180|115","Adidas|/adidas/|8/168x120l75nn0/adidas-74828287194150|168|120","Amiri|/amiri/|37/180x63l75nn0/24827726354377|180|63","Armani Exchange|/armani-exchange/|15/180x90l75nn0/armani-exchange-71439299643939|180|90","Balenciaga|/balenciaga/|41/180x31l75nn0/balenciaga-70322362770926|180|31","Big Boy|/big-boy/|||","Chrome Hearts|/chrome-hearts/|35/180x62l75nn0/chrome-hearts-64259701316599|180|62","Corteiz|/corteiz/|13/140x120l75nn0/corteiz-23381269132829|140|120","Dickies|/dickies/|38/180x101l75nn0/lights-82977918683670|180|101","Dime|/dime/|28/180x110l75nn0/dime-11440089731099|180|110","Eastpak|/eastpak/|11/180x73l75nn0/eastpak-72723934419103|180|73","Gucci|/gucci/|49/117x120l75nn0/gucci-80783961522857|117|120","Hugo Boss|/hugo-boss/|11/180x34l75nn0/hugo-boss-36327980747001|180|34","Kappa|/kappa/|48/151x120l75nn0/kappa-35414379300824|151|120","Kipling|/kipling/|45/180x90l75nn0/kipling-74915569275822|180|90","Lacoste|/lacoste/130/|31/180x43l75nn0/lacoste130-22278275963541|180|43","Loro Piana|/loro-piana/|16/180x61l75nn0/loro-piana-47813439746680|180|61","Moncler|/moncler/|6/180x51l75nn0/moncler-91417615858148|180|51","Napapijri|/napapijri/|12/180x44l75nn0/78506893653568|180|44","New Balance|/new-balance/|2/180x105l75nn0/new-balance-86550760747173|180|105","Off-White|/off-white/|18/180x44l75nn0/off-white-24306953208000|180|44","Polo Ralph Lauren|/polo-ralph-lauren/|9/180x26l75nn0/polo-ralph-lauren-90747508164867|180|26","Prada|/prada/|@|180|39","Supreme|/supreme/|14/180x71l75nn0/supreme-15074348542897|180|71","The North Face|/the-north-face/|49/180x90l75nn0/the-north-face-36864020865307|180|90","Trapstar|/trapstar/|4/180x58l75nn0/trapstar-16942098467237|180|58","Vans|/vans/|10/180x81l75nn0/vans-71130408000362|180|81","Bvlgari|/bvlgari/|20/180x32l75nn0/22818388916349|180|32","Chanel|/chanel/|36/180x41l75nn0/chanel-35559004835179|180|41","Creed|/creed/|15/180x80l75nn0/creed-34970672240929|180|80","Dolce & Gabbana|/dolce-gabbana/|25/180x32l75nn0/dolce-gabbana-92223792822800|180|32","Giorgio Armani|/giogio-armani/|42/180x54l75nn0/giogio-armani-25248838213160|180|54","Givenchy|/givenchy/|35/155x120l75nn0/givenchy-33225988722270|155|120","Jean Paul Gaultier|/jean-paul-gaultier/|32/180x82l75nn0/jean-paul-gaultier-46425326916314|180|82","Lattafa|/lattafa/|22/93x120l75nn0/lattafa-26929233357495|93|120","Le Labo|/le-labo/|1/80x120l75nn0/le-labo-41561919707323|80|120","Paco Rabanne|/paco-rabanne/|28/180x43l75nn0/paco-rabanne-50731452651267|180|43","Tiziana Terenzi|/tiziana-terenzi/|1/122x120l75nn0/tiziana-terenzi-54880355435978|122|120","Tom Ford|/tom-ford/|27/180x38l75nn0/tom-ford-68774514489094|180|38","Valentino|/valentino/|23/180x41l75nn0/35367458648379|180|41","Victoria's Secret|/victorias-secret/|40/180x58l75nn0/victorias-secret-40046311444730|180|58","Yves Saint Laurent|/yves-saint-laurent/|39/180x52l75nn0/yves-saint-laurent-74959624338530|180|52"];
var seen={};first.forEach(function(li){var a=li.querySelector('a.catalogCard-a');if(a)seen[norm(a.getAttribute('title')||a.textContent)]=1});
ALL.forEach(function(r){r=r.split('|');if(seen[norm(r[0])])return;var li=first[0].cloneNode(true),a=li.querySelector('a.catalogCard-a'),b=li.querySelector('.catalogCard-image-i'),t=li.querySelector('.catalogCard-title');
[].forEach.call(li.querySelectorAll('a[href]'),function(x){x.setAttribute('href',(RU?'/ru':'')+r[1])});a.setAttribute('title',r[0]);if(t)(t.querySelector('.a-link,a')||t).textContent=r[0];
if(b){b.textContent='';if(r[2]){var i=new Image(+r[3],+r[4]);i.className='catalogCard-img';i.alt=i.title=r[0];i.src=r[2]==='@'?'https://cdn.jsdelivr.net/gh/aa-ua/caskade-ap@a454b52878b77bdb3e702718c613b9a1415c5d45/cs/brands/prada.webp':'/content/images/'+r[2]+'.webp';b.appendChild(i)}}grid.appendChild(li)});
var pg=document.querySelector('main .pager__load-more');if(pg)pg.style.display='none';build();
function build(){try{
grid=document.querySelector('main li .catalogCard.__brand').closest('li').parentElement;var items=[].slice.call(document.querySelectorAll('main li .catalogCard.__brand')).map(function(c){return c.closest('li')});var byN={};items.forEach(function(li){var a=li.querySelector('a.catalogCard-a');var n=a?(a.getAttribute('title')||a.textContent):'';byN[norm(n)]=li;li.setAttribute('data-n',n.trim())});
var mk=function(list){var ul=document.createElement('ul');ul.className='cs-brg';list.forEach(function(n){var li=byN[norm(n)];if(!li)return;delete byN[norm(n)];if(COL.indexOf(n)>=0)li.classList.add('cs-col');if(BLK.indexOf(n)>=0)li.classList.add('cs-blk');if(TXT.indexOf(n)>=0){li.classList.add('cs-txt');var ii=li.querySelector('.catalogCard-image-i');if(ii)ii.setAttribute('data-n',n)}ul.appendChild(li)});return ul};
var g1=mk(ORDER),g2=mk(PERF);var rest=Object.keys(byN).sort().map(function(k){return byN[k].getAttribute('data-n')});rest.forEach(function(n){g1.appendChild(byN[norm(n)])});
var w=document.createElement('div');w.className='cs-br';
var h1=document.createElement('h2');h1.className='cs-brh';h1.textContent=RU?'Одежда, обувь, аксессуары':'Одяг, взуття, аксесуари';
var h2=document.createElement('h2');h2.className='cs-brh';h2.textContent=RU?'Парфюмы':'Парфюми';
w.appendChild(h1);w.appendChild(g1);if(g2.children.length){w.appendChild(h2);w.appendChild(g2)}
grid.parentElement.insertBefore(w,grid);grid.style.display='none';H.classList.add('cs-brdone');
}catch(e){}H.classList.remove('cs-brp')}
}catch(e){H.classList.remove('cs-brp')}})();
}catch(e){window.console&&console.warn('cs-bottom 34',e)}

/* ===== 35. 09.12.2026 Claude (Решение 1938): чіткі фото товару на екранах Retina ===== */
try{
/* 09.12.2026 Claude (Решение 1938): чіткі фото товару на екранах Retina (Mac, iPhone) — даємо фото в 2 рази більше. Прибрати: видалити цей блок. */
(function(){var R=/\/(\d+)x(\d+)(l\d+)(\w+)\//;function big(s,k){return s.replace(R,function(m,w,h,q,t){w=+w;h=+h;var f=Math.min(k,1500/Math.max(w,h));return '/'+Math.round(w*f)+'x'+Math.round(h*f)+q+t+'/'})}
function run(){if((window.devicePixelRatio||1)<1.3)return;document.querySelectorAll('img.gallery__photo-img,img[srcset*="/content/images/"]').forEach(function(i){if(i.dataset.cs2x)return;var ss=i.getAttribute('srcset'),s=i.getAttribute('src');
if(ss&&/ \d+w\s*$/.test(ss)&&ss.indexOf(',')<0){var u=ss.trim().split(/\s+/)[0];if(!R.test(u))return;var b=big(u,1.5),m=b.match(R);i.dataset.cs2x=1;i.setAttribute('srcset',ss+', '+b+' '+m[1]+'w');return}
if(!ss&&s&&R.test(s)&&i.classList.contains('gallery__photo-img')){i.dataset.cs2x=1;i.srcset=s+' 1x, '+big(s,2)+' 2x'}})}
run();window.addEventListener('load',run);setTimeout(run,2000)})();
}catch(e){window.console&&console.warn('cs-bottom 35',e)}

/* ===== 36. __csBrand2021 11.12.2026 Claude (Рішення 2012/2015/2021): шапка бренду ===== */
try{
/* __csBrand2021 11.12.2026 Claude (Рішення 2012/2015/2021): шапка бренду в стилі Domino */
(function(){if(window.__csBrand2021)return;window.__csBrand2021=1;var D=document;
if(!D.getElementById('cs-jost')){var l=D.createElement('link');l.id='cs-jost';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600;700&display=block';D.head.appendChild(l);}
var I={star:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8L3.6 9.6l5.8-.8z"/></svg>',truck:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.7"/><circle cx="17" cy="17" r="1.7"/></svg>',ret:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>'};
function go(){var bh=D.querySelector('section.cs-bh');if(!bh||bh.__d21)return!!bh;bh.__d21=1;
 var sp=bh.querySelectorAll('.cs-bh__chips > span');
 sp.forEach(function(s){var t=s.textContent;if(/Google/.test(t))s.innerHTML=I.star+'<b>'+t.replace(/^[^\d]*/,'').trim()+'</b>';else if(/(Доставка|Доставка)/.test(t))s.innerHTML=I.truck+'<b>'+t.replace(/^[^А-ЯA-Z]*/,'').trim()+'</b>';else if(/(Обмін|Обмен)/.test(t))s.innerHTML=I.ret+'<b>'+t.replace(/^[^А-ЯA-Z]*/,'').trim()+'</b>';});
 var bc=D.querySelector('nav.cs-bc'),h=bh.querySelector('.cs-bh__h'),ch=bh.querySelector('.cs-bh__chips');
 if(bc&&h){h.parentNode.insertBefore(bc,ch||h.nextSibling);}
 var srt=D.querySelector('.catalog__top-col--right');
 if(srt){var bar=D.createElement('div');bar.className='cs-bh21-bar';bar.appendChild(srt);bh.parentNode.insertBefore(bar,bh.nextSibling);}
 D.documentElement.classList.add('cs-bh21');return true;}
if(!go()){var n=0,t=setInterval(function(){if(go()||++n>60)clearInterval(t);},50);}
D.addEventListener('DOMContentLoaded',go);})();
}catch(e){window.console&&console.warn('cs-bottom 36',e)}

/* ===== 37. __csFilt2025 11.12.2026 Claude (Рішення 2025 v2): «Фільтр» кнопкою на ===== */
try{
/* __csFilt2025 11.12.2026 Claude (Рішення 2025 v2): «Фільтр» кнопкою на сторінках брендів (комп'ютер) */
(function(){if(window.__csFilt2025)return;window.__csFilt2025=1;var D=document,H=D.documentElement;

/* 2029 (Артем): розділи бренду — спочатку теплі/зимові, решта після */
var PR=[/зимов|пухов/i,/^(?!.*джинсов).*(куртк|парк)/i,/светр|свитер|гольф|кардиган|худ|світшот|свитшот|зіп|зип|кофт|олімпійк|олимпийк|бомбер/i,/штан|джинс/i,/шапк|балаклав|рукавиц|шарф/i,/жилет/i,/кросівк|кроссовк|взутт|обув/i,/вітрівк|ветровк|овершот|анорак|джинсов/i];
function rank(t){for(var i=0;i<PR.length;i++)if(PR[i].test(t))return i;return 99}
function order(){var nv=D.querySelector('nav.cs-bc');if(!nv||nv.__o)return;nv.__o=1;var a0=nv.querySelector('a');if(!a0)return;var base=(a0.getAttribute('href')||'').replace(/filter\/.*$/,'');var seen={},L=[];[].slice.call(D.querySelectorAll('a[href*="'+base+'filter/parent="]')).forEach(function(x){var h=x.getAttribute('href').replace(/^https?:\/\/[^\/]+/,'');if(seen[h]||x.closest('nav.cs-bc'))return;var tx=x.textContent.replace(/\s+/g,' ').trim(),m=tx.match(/^(.*?)\s*(\d+)$/),nm=m?m[1]:tx,c=m?+m[2]:0;if(!nm||/жіноч|женск|sale|образ|junior|флісі|флисе|одяг|одежда/i.test(nm)||c<2)return;seen[h]=1;L.push({h:h,n:nm,c:c,r:rank(nm)})});if(L.length<3){return}L.sort(function(p,q){return p.r-q.r||q.c-p.c});var cur=location.pathname,cnt={},A=[],Z=[];L.forEach(function(o){cnt[o.r]=(cnt[o.r]||0)+1;(o.r>=99||cnt[o.r]<=3?A:Z).push(o)});var keep=A.filter(function(o){return o.r<99}).concat(Z,A.filter(function(o){return o.r>=99}));[].slice.call(nv.querySelectorAll('a')).slice(1).forEach(function(x){x.remove()});keep.forEach(function(o){var x=D.createElement('a');x.href=o.h;x.innerHTML=o.n.replace(/</g,'')+'<em>'+o.c+'</em>';if(cur.indexOf(o.h)===0)x.className='is-active';nv.appendChild(x)})}

function go(){order();var bar=D.querySelector('.cs-bh21-bar');if(!bar||bar.__f)return!!bar;bar.__f=1;
 var RU=/^\/ru\//.test(location.pathname);var n=D.querySelectorAll('.catalog__sidebar input:checked').length;
 var b=D.createElement('button');b.type='button';b.className='cs-fbtn';
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7h10M17 7h4M3 17h4M11 17h10"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>'+(RU?'Фильтр':'Фільтр')+(n?'<b>'+n+'</b>':'');
 bar.insertBefore(b,bar.firstChild);
 var ch=D.querySelector('.csd-chips');if(ch&&ch.querySelector('a'))bar.insertBefore(ch,b.nextSibling);
 var ov=D.createElement('div');ov.className='cs-fov';var x=D.createElement('button');x.type='button';x.className='cs-fx';x.innerHTML='&times;';D.body.appendChild(ov);D.body.appendChild(x);
 function cl(){H.classList.remove('cs-fopen')}
 b.addEventListener('click',function(){H.classList.add('cs-fopen')});ov.addEventListener('click',cl);x.addEventListener('click',cl);
 D.addEventListener('keydown',function(e){if(e.key==='Escape')cl()});return true}
if(!go()){var k=0,t=setInterval(function(){if(go()||++k>80)clearInterval(t)},50)}
D.addEventListener('DOMContentLoaded',go);
/* розділи бренду на телефоні: перші 5 + «ЩЕ» */
function more(){order();var nv=D.querySelector('section.cs-bh nav.cs-bc');if(!nv||nv.__m)return;var ph=matchMedia('(max-width:767px)').matches,k=ph?5:11;var G=/^(Чоловіч|Жіноч|Мужск|Женск)/i,a=[].slice.call(nv.querySelectorAll('a')).filter(function(x){return !G.test(x.textContent.trim())});/* 21.12 Решение 1990: Чоловічі/Жіночі — всегда видны */if(a.length<=k+1)return;nv.__m=1;var RU=/^\/ru\//.test(location.pathname),act=-1;a.forEach(function(x,i){if(x.classList.contains('is-active')||x.getAttribute('aria-current')||(x.getAttribute('href')&&location.pathname.indexOf(x.getAttribute('href'))===0&&i))act=i});a.forEach(function(x,i){if(i>=k&&i!==act)x.classList.add('cs-hid')});var n=nv.querySelectorAll('a.cs-hid').length;if(!n)return;var m=D.createElement('a');m.href='#';m.className='cs-more';m.textContent=(RU?'СМОТРЕТЬ ЕЩЁ':'ПОДИВИТИСЯ ЩЕ')+' +'+n;
 var dr=D.createElement('div');dr.className='cs-sdrw';var hd='<div class="cs-sdrw__h"><b>'+(RU?'Разделы':'Розділи')+'</b><button type="button" class="cs-sdrw__x" aria-label="close">&times;</button></div><div class="cs-sdrw__l">';
 a.forEach(function(x){var em=x.querySelector('em'),c=em?em.textContent:'',nm=x.textContent.replace(c,'').trim();hd+='<a href="'+x.getAttribute('href')+'"'+(x.classList.contains('is-active')?' class="is-active"':'')+'><span>'+nm.replace(/</g,'')+'</span><i>'+c+'</i></a>'});
 dr.innerHTML=hd+'</div>';var ov=D.createElement('div');ov.className='cs-sov';D.body.appendChild(ov);D.body.appendChild(dr);
 function op(){H.classList.add('cs-sopen')}function cl(){H.classList.remove('cs-sopen')}
 m.addEventListener('click',function(e){e.preventDefault();op()});ov.addEventListener('click',cl);dr.querySelector('.cs-sdrw__x').addEventListener('click',cl);D.addEventListener('keydown',function(e){if(e.key==='Escape')cl()});
 nv.appendChild(m)}
if(D.readyState!=='loading')more();D.addEventListener('DOMContentLoaded',more);setTimeout(more,600);
})();

/* __csSec2032 11.12.2026 Claude (Рішення 2032): розділи в стилі брендів (Domino) — назва по центру, підрозділи текстом, фільтр/сортування між лініями */
(function(){if(window.__csSec)return;window.__csSec=1;var D=document,H=D.documentElement,P=location.pathname;
if(/\/katalog\/search\/|\/checkout|\/profile/.test(P)||P==='/'||P==='/ru/')return;
var PR=[/зимов|пухов/i,/^(?!.*джинсов).*(куртк|парк)/i,/светр|свитер|гольф|кардиган|худ|світшот|свитшот|зіп|зип|кофт|олімпійк|олимпийк|бомбер/i,/штан|джинс/i,/шапк|балаклав|рукавиц|шарф/i,/жилет/i,/кросівк|кроссовк|взутт|обув/i,/вітрівк|ветровк|овершот|анорак|джинсов/i];
function rank(t){for(var i=0;i<PR.length;i++)if(PR[i].test(t))return i;return 99}
function go(){if(D.querySelector('section.cs-bh')||D.querySelector('.brand-info'))return true;var h=D.querySelector('h1.main-h, section.catalog > h1.heading');if(!h)return false;if(!D.querySelector('.catalogGrid, ul.goods'))return true;
 var ttl='';h.childNodes.forEach(function(n){if(n.nodeType===3)ttl+=n.textContent});ttl=ttl.trim();if(!ttl)return true;
 var back=h.querySelector('a.cs2-back, a.csd-back'),RU=/^\/ru\//.test(P);if(!back&&!matchMedia('(max-width:767px)').matches){var cr=D.querySelectorAll('.catalog__top .breadcrumbs a[href], section.catalog .breadcrumbs a[href]'),lb=cr.length>1?cr[cr.length-1]:null;if(lb)back={getAttribute:function(n){return n==='href'?lb.getAttribute('href'):n==='title'?lb.textContent.trim():null}}}
 var links=[].slice.call(D.querySelectorAll('.filterMenu-a, .catalog-menu__link')).filter(function(a){return !/Всі категорії|Все категории/.test(a.textContent)});var seen={},L=[];
 links.forEach(function(a,i){var hr=(a.getAttribute('href')||'').replace(/^https?:\/\/[^\/]+/,'');var t=a.textContent.replace(/\s+/g,' ').trim();if(!hr||seen[hr]||!t)return;seen[hr]=1;L.push({h:hr,n:t,i:i,r:rank(t)})});
 if(/^(\/ru)?\/(choloviche-vzuttia|vzuttia|vzuttia\/krosivky)\/$/.test(P)&&!L.some(function(o){return /\/zymovi-krosivky\//.test(o.h)})){L.push({h:(RU?'/ru':'')+'/zymovi-krosivky/',n:RU?'Зимние кроссовки':'Зимові кросівки',i:.5,r:6})}/*23.12*/
 L.sort(function(p,q){return p.r-q.r||p.i-q.i});
 var s=D.createElement('section');s.className='cs-bh cs-sh';var nav='<nav class="cs-bc"><a href="'+P+'" class="is-active">'+(RU?'Все':'Усі')+'</a>'+L.map(function(o){return '<a href="'+o.h+'">'+o.n.replace(/</g,'')+'</a>'}).join('')+'</nav>';
 s.innerHTML='<div class="cs-bh__main">'+(back?'<a class="cs-sh__back" href="'+back.getAttribute('href')+'">‹ '+(back.getAttribute('title')||(RU?'Назад':'Назад'))+'</a>':'')+'<div class="cs-bh__h"><h2 class="cs-sh__t"></h2></div>'+nav+'</div>';
 s.querySelector('.cs-sh__t').textContent=ttl;
 var c=D.querySelector('.catalog__content');if(c&&!h.closest('section.catalog')){c.insertBefore(s,c.firstChild)}else{h.parentNode.insertBefore(s,h)}
 H.classList.add('cs-brand','cs-sec');H.classList.remove('cs-gsel');D.addEventListener('DOMContentLoaded',function(){H.classList.remove('cs-gsel')});return true}
if(!go()){var n=0,t=setInterval(function(){if(go()||++n>80)clearInterval(t)},50)}D.addEventListener('DOMContentLoaded',go)})();
}catch(e){window.console&&console.warn('cs-bottom 37',e)}

/* ===== 38. csBack 2110 v2: back to same place in catalog, hidden while restoring ===== */
try{
/* csBack 2110 v2: back to same place in catalog, hidden while restoring */
(function(){
if(window.__csBack)return;window.__csBack=1;
var K='csBack:'+location.pathname+location.search;
var SEL='.catalogCard,.catalog-card';
function cards(){return document.querySelectorAll(SEL).length}
function isList(){return !!document.querySelector('.pager')&&cards()>0}
function rd(){try{return JSON.parse(sessionStorage.getItem(K)||'null')}catch(e){return null}}
function wr(o){try{sessionStorage.setItem(K,JSON.stringify(o))}catch(e){}}
var lastClick=0;
document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('.catalogCard a[href],.catalog-card a[href]');if(!a||!isList())return;lastClick=Date.now();wr({n:cards(),y:window.scrollY,h:a.getAttribute('href'),t:Date.now()})},true);
window.addEventListener('pagehide',function(){if(!isList())return;if(Date.now()-lastClick<5000)return;wr({n:cards(),y:window.scrollY,h:'',t:Date.now()})});
var d=document.documentElement;
function show(){if(!d.classList.contains('cs-rst'))return;d.classList.add('cs-fade');d.classList.remove('cs-rst');setTimeout(function(){d.classList.remove('cs-fade')},500)}
var ne=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0])||{};
var s=rd();
if((ne.type!=='back_forward'&&ne.type!=='reload')||!s||Date.now()-s.t>3*3600e3||!s.n){show();return}
try{history.scrollRestoration='manual'}catch(e){}
var tries=0;
function done(){
 var el=null;
 if(s.h){var as=document.querySelectorAll('.catalogCard a[href],.catalog-card a[href]');for(var i=0;i<as.length;i++){if(as[i].getAttribute('href')===s.h){el=as[i].closest(SEL);break}}}
 var y=s.y;
 if(el){var r=el.getBoundingClientRect();y=window.scrollY+r.top-Math.max(80,(window.innerHeight-r.height)/2)}
 try{window.scrollTo({top:y,left:0,behavior:'instant'})}catch(e){window.scrollTo(0,y)}
 requestAnimationFrame(function(){requestAnimationFrame(show)});
}
function step(){
 if(cards()>=s.n||tries>15){setTimeout(done,60);return}
 var b=document.querySelector('.pager__load-more a, .pager__load-more .btn');
 if(!b){done();return}
 tries++;var c0=cards();b.click();
 var w=0,iv=setInterval(function(){w+=100;if(cards()>c0||w>8000){clearInterval(iv);step()}},100);
}
function go(){if(cards())step();else setTimeout(go,100)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
}catch(e){window.console&&console.warn('cs-bottom 38',e)}

/* ===== 39. csMenu 2110: більші плитки меню, Junior плитками ===== */
try{
/* csMenu 2110: більші плитки меню, Junior плитками */
(function(){
if(window.__csMenu2110)return;window.__csMenu2110=1;
var JR=[['https://cdn.jsdelivr.net/gh/aa-ua/caskade-ap@2ae9d3749eea901977d1e9dcf5e540b4ea0b598e/cs/tiles/menu/86136229492242.webp','Куртки','Куртки'],['https://cdn.jsdelivr.net/gh/aa-ua/caskade-ap@2ae9d3749eea901977d1e9dcf5e540b4ea0b598e/cs/tiles/menu/16495427001315.webp','Кофти','Кофты'],['https://cdn.jsdelivr.net/gh/aa-ua/caskade-ap@2ae9d3749eea901977d1e9dcf5e540b4ea0b598e/cs/tiles/menu/53534969185683.webp','Штани','Штаны']];
var RU=/^ru/i.test(document.documentElement.lang||'');
function junior(){var bigs=document.querySelectorAll('.cspm .cspm-big');for(var i=0;i<bigs.length;i++){var b=bigs[i];var h=b.getAttribute('href')||'';if(!/\/junior\/$/.test(h))continue;var wrap=b.parentElement;var src=wrap.querySelector('.cspm-s:not(.cspm-f)');if(!src)continue;var g=src.cloneNode(true);g.classList.add('cs-jr');var hd=g.querySelector('.cspm-h');if(hd){hd.children[0].textContent='Junior';if(hd.children.length>1)hd.children[1].setAttribute('href',h)}var grid=g.querySelector('.cspm-g');var ts=grid.querySelectorAll('.cspm-t');for(var k=ts.length-1;k>=3;k--)ts[k].parentNode.removeChild(ts[k]);ts=grid.querySelectorAll('.cspm-t');for(var k2=0;k2<ts.length;k2++){var t=ts[k2];t.setAttribute('href',h);var im=t.querySelector('img');if(im){im.removeAttribute('srcset');im.removeAttribute('data-srcset');im.setAttribute('data-cs-src',JR[k2][0]);im.setAttribute('src',JR[k2][0]);im.setAttribute('alt','Junior '+JR[k2][1])}var nm=t.querySelector('.cspm-n');if(nm)nm.textContent=RU?JR[k2][2]:JR[k2][1]}b.parentNode.replaceChild(g,b)}}
function ncols(){var gs=document.querySelectorAll('.cspm .cspm-g');for(var i=0;i<gs.length;i++){var g=gs[i];var k=g.children.length;var c0=!!g.closest('.cspm-c0');var mf=g.closest('.cspm-f')&&!c0;var n=c0?Math.min(k,6):(mf?4:Math.min(k,4));if(g.closest('.cs-jr'))n=1;g.style.setProperty('--n',String(Math.max(n,1)))}}
function widen(box){if(!box||!box.classList.contains('cspm-on')||window.innerWidth<1024)return;var c=box.querySelector('.cspm');if(!c||!(c.classList.contains('cspm-wb')||c.classList.contains('cspm-hf')))return;var cs=getComputedStyle(box);var need=Math.ceil(c.scrollWidth+parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight)+2);var max=window.innerWidth-40;if(need>max)need=max;if(Math.abs(box.getBoundingClientRect().width-need)<2)return;box.style.setProperty('width',need+'px','important');box.style.setProperty('min-width',need+'px','important');box.style.setProperty('max-width',max+'px','important');var r=box.getBoundingClientRect();if(r.right>window.innerWidth-20){var sh=r.right-(window.innerWidth-20);var l=parseFloat(box.style.left)||0;box.style.setProperty('left',(l-sh)+'px','important');box.style.setProperty('right','auto','important')}}
var mo=new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var t=ms[i].target;if(t.classList&&t.classList.contains('productsMenu-submenu'))widen(t)}});
function init(){junior();ncols();var bs=document.querySelectorAll('.productsMenu-submenu');for(var i=0;i<bs.length;i++)mo.observe(bs[i],{attributes:true,attributeFilter:['style','class']})}
var tries=0;function wait(){if(document.querySelector('.cspm')){init()}else if(tries++<60){setTimeout(wait,100)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wait);else wait();
})();
}catch(e){window.console&&console.warn('cs-bottom 39',e)}

/* ===== 40. csTk 2130: бігучий рядок на паузі, коли його не видно на екрані ===== */
try{
/* csTk 2130: бігучий рядок на паузі, коли його не видно на екрані */
(function(){var D=document;var s=D.createElement('style');s.textContent='.cs-tk-off .csh-tk__in{animation-play-state:paused!important}';D.head.appendChild(s);function go(){var t=D.querySelector('.csh-tk');if(!t)return false;if(t.__io)return true;t.__io=1;if(!('IntersectionObserver' in window))return true;new IntersectionObserver(function(e){t.classList.toggle('cs-tk-off',!e[0].isIntersecting);}).observe(t);return true;}if(!go()){var n=0,i=setInterval(function(){if(go()||++n>40)clearInterval(i);},250);}})();
}catch(e){window.console&&console.warn('cs-bottom 40',e)}

/* ===== 41. 2134 (16.12, Claude): картинки меню ПК вантажаться після показу сторін ===== */
try{
/* 2134 (16.12, Claude): картинки меню ПК вантажаться після показу сторінки (через 1,2 с) або одразу, коли наводите на меню — не гальмують сторінку */
(function(){var D=document,ml=0;function go(){var l=D.querySelectorAll('img[data-cs-src]');for(var i=0;i<l.length;i++){l[i].src=l[i].getAttribute('data-cs-src');l[i].removeAttribute('data-cs-src')}}
if(D.readyState==='complete')setTimeout(go,1200);else window.addEventListener('load',function(){setTimeout(go,1200)});
D.addEventListener('mouseover',function(e){if(ml)return;var t=e.target;if(t&&t.closest&&t.closest('.header,header,.products-menu')){ml=1;go();setTimeout(go,300);setTimeout(go,1000)}},{passive:true});
setTimeout(go,6000);})();
}catch(e){window.console&&console.warn('cs-bottom 41',e)}

/* ===== 42. 2172 (16.12, Claude): якщо Хорошоп віддав помилку на картинку (буває п ===== */
try{
/* 2172 (16.12, Claude): якщо Хорошоп віддав помилку на картинку (буває при першому запиті нового розміру) — пробуємо ще раз, щоб не було сірих плашок і порожніх плиток */
(function(){var D=document;function U(el){var m=(el.getAttribute('style')||'').match(/url\(["']?([^"')]+)["']?\)/);return m?m[1]:''}
function rb(el,u,n){var im=new Image();im.onerror=function(){if(n>=3)return;setTimeout(function(){var nu=u.split('?')[0]+'?r='+(n+1);el.style.backgroundImage='url("'+nu+'")';rb(el,nu,n+1)},700*(n+1))};im.src=u}
function scan(){var l=D.querySelectorAll('.csh-tile');for(var i=0;i<l.length;i++){var el=l[i];if(el.__rb)continue;el.__rb=1;var u=U(el);if(u&&u.indexOf('/content/images/')>=0)rb(el,u,0)}}
D.addEventListener('error',function(e){var t=e.target;if(!t||t.tagName!=='IMG')return;var s=t.currentSrc||t.src||'';if(s.indexOf('/content/images/')<0)return;var n=+(t.dataset.csr||0);if(n>=3)return;t.dataset.csr=n+1;setTimeout(function(){if(t.getAttribute('srcset'))t.removeAttribute('srcset');t.src=s.split('?')[0]+'?r='+(n+1)},700*(n+1))},true);
if(D.readyState!=='loading')scan();D.addEventListener('DOMContentLoaded',scan);setTimeout(scan,1500);setTimeout(scan,4000)})();
}catch(e){window.console&&console.warn('cs-bottom 42',e)}

/* ===== 43. 2163 (16.12, Claude): телефон, розділ каталогу — одразу вантажимо фото ===== */
try{
/* 2163 (16.12, Claude): телефон, розділ каталогу — одразу вантажимо фото перших 12 товарів, решту — коли гортаєте до них */
(function(){try{if(!(window.matchMedia&&matchMedia('(max-width:767px)').matches)||!('IntersectionObserver' in window))return;var li=document.querySelectorAll('section.catalog li.goods__item');if(li.length<13)return;var B='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var l=e.target.querySelectorAll('img[data-cs-s]');for(var j=0;j<l.length;j++){var i=l[j];if(i.dataset.csSs){i.setAttribute('srcset',i.dataset.csSs)}i.src=i.dataset.csS;i.removeAttribute('data-cs-s');i.removeAttribute('data-cs-ss')}})},{rootMargin:'600px 0px'});
for(var k=12;k<li.length;k++){var im=li[k].querySelector('img.image__src');if(!im||im.complete&&im.naturalWidth>1)continue;var ss=im.getAttribute('srcset'),s=im.getAttribute('src');if(!s)continue;if(ss){im.setAttribute('data-cs-ss',ss);im.removeAttribute('srcset')}im.setAttribute('data-cs-s',s);im.src=B;io.observe(li[k])}}catch(e){}})();
}catch(e){window.console&&console.warn('cs-bottom 43',e)}
/* 21.12 Решение 2294 (Артем: вариант 1 «Обложка»): зимний блок на главной (телефон) перед «Новинки» */
try{(function(){
 var D=document,W=window,p=location.pathname;if(!(p==='/'||p==='/ru/'||p==='/ru'))return;
 if(!(W.matchMedia&&W.matchMedia('(max-width:767px)').matches))return;
 var RU=/^\/ru/.test(p),P=RU?'/ru':'',T=function(u,r){return RU?r:u};
 var H={u:'/kurtka-c.p.-company/7979/',i:'/content/images/28/1000x1500l95mc0/kurtka-c.p.-company-60112796791574.jpg'};
 var S=[{u:'/pukhovyk-c.p.-company/8082/',i:'/content/images/30/1000x1500l95mc0/puxovik-c.p.-company-42962307403009.jpg'},{u:'/kurtka-stone-island-/2083/',i:'/content/images/33/1000x1500l95mc0/54164598448781.jpg'},{u:'/kurtka-c.p.-company/8029/',i:'/content/images/29/1000x1500l95mc0/kurtka-c.p.-company-99560572884671.jpg'}];
 function css(){if(D.getElementById('cswin-css'))return;var s=D.createElement('style');s.id='cswin-css';s.textContent='.cswin{margin:8px 0 22px}.cswin a{color:inherit;text-decoration:none}.cswin-h{position:relative;display:block;height:460px;overflow:hidden;background:#222}.cswin-h img{width:100%;height:100%;object-fit:cover;object-position:50% 20%;display:block}.cswin-h>a{display:block;height:100%}.cswin-h:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.78))}.cswin-t{position:absolute;left:18px;right:18px;bottom:20px;color:#fff;z-index:1}.cswin-k{font-size:12px;letter-spacing:3px;opacity:.85}.cswin-n{font-size:30px;font-weight:700;line-height:1.1;margin:6px 0 8px}.cswin-b{font-size:14px;opacity:.9;margin-bottom:12px}.cswin-c{display:flex;gap:8px;flex-wrap:wrap}.cswin-c a{border:1px solid #fff;padding:8px 13px;font-size:14px;color:#fff}.cswin-c a.m{background:#fff;color:#111;font-weight:600}.cswin-g{display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;margin-top:4px}.cswin-g a{position:relative;display:block;height:200px;overflow:hidden;background:#eee}.cswin-g img{width:100%;height:100%;object-fit:cover;object-position:50% 15%;display:block}.cswin-g span{position:absolute;left:6px;bottom:6px;background:rgba(0,0,0,.65);color:#fff;font-size:12px;padding:3px 6px}.cswin-g span:empty{display:none}.cswin-g span s{display:block;font-size:11px;line-height:14px;opacity:.72}';D.head.appendChild(s)}
 function find(){return D.querySelector('section.csh-new')}
 function price(u,el){try{fetch(P+u,{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(t){var m=t.match(/itemprop="price" content="(\d+(?:\.\d+)?)/);if(!m)return;var f=function(v){return String(v).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' грн'},n=Math.round(+m[1]),q=t.match(/product-(?:card|price)__old-price[^>]*>\s*([\d\s]+)/),o=q?+q[1].replace(/\D/g,''):0;el.textContent=f(n);if(o>n){var z=D.createElement('s');z.textContent=f(o);el.appendChild(z)}})}catch(e){}}
 function go(){if(D.querySelector('.cswin'))return true;var s=find();if(!s)return false;css();var b=D.createElement('section');b.className='cswin';
  b.innerHTML='<div class="cswin-h"><a href="'+P+H.u+'"><img src="'+H.i+'" alt="'+T('Зимові пуховики','Зимние пуховики')+'" loading="lazy" decoding="async"></a></div><div class="cswin-g">'+S.map(function(x){return '<a href="'+P+x.u+'"><img src="'+x.i+'" alt="" loading="lazy" decoding="async"><span></span></a>'}).join('')+'</div>';
  var t=D.createElement('div');t.className='cswin-t';t.innerHTML='<div class="cswin-k">'+T('ЗИМА 2026','ЗИМА 2026')+'</div><div class="cswin-n">'+T('Зимові пуховики','Зимние пуховики')+'</div><div class="cswin-b">Stone Island · C.P. Company</div><div class="cswin-c"><a class="m" href="'+P+'/cholovichyi-odiah/zymovi-kurtky/">'+T('Пуховики','Пуховики')+' →</a><a href="'+P+'/holovni-ubory/hapku/">'+T('Шапки','Шапки')+'</a><a href="'+P+'/holovni-ubory/balaklavy/">'+T('Балаклави','Балаклавы')+'</a></div>';
  b.querySelector('.cswin-h').appendChild(t);try{var o=getComputedStyle(s).order;if(o&&o!=='0')b.style.order=o}catch(e){}s.parentNode.insertBefore(b,s);
  var sp=b.querySelectorAll('.cswin-g span');S.forEach(function(x,i){price(x.u,sp[i])});return true}
 var n=0;(function tick(){if(go()||++n>40)return;setTimeout(tick,250)})();
})()}catch(e){}

/* ===== 23.12 Решение 2338: кружок цвета в строке «Колір» ===== */
try{(function(){var D=document;
var C=[[/темно.?син|т[её]мно.?син|navy/i,'#1d2b5c'],[/блакит|голуб/i,'#8fc1e6'],[/син/i,'#1f3270'],[/темно.?зелен|т[её]мно.?зел[её]н/i,'#1f4a35'],[/хакі|хаки|олив/i,'#6b6b42'],[/мʼят|м.?ят|мят|ментол/i,'#a9dcc6'],[/салат|лайм/i,'#b6d957'],[/зелен|зел[её]н/i,'#2f7d4a'],[/бірюз|бирюз/i,'#3fb5b0'],[/графіт|графит|антрац/i,'#45484d'],[/темно.?сір|т[её]мно.?сер/i,'#5c5f63'],[/сріб|серебр/i,'#c4c7cb'],[/сір|сер/i,'#9a9da1'],[/чорн|ч[её]рн/i,'#111'],[/молоч|айвор|ivory|кремов/i,'#f3eee2'],[/біл|бел/i,'#fff'],[/беж|пісоч|песоч/i,'#d9c5a3'],[/кемел|карамел|camel/i,'#b98a55'],[/корич|шокол/i,'#6b4630'],[/бордо|вишн|марсал/i,'#6d1a2b'],[/корал|персик/i,'#f58f76'],[/помаранч|оранж/i,'#ee7d22'],[/жовт|ж[её]лт|гірчи|горчи/i,'#efc030'],[/рожев|розов|пудр/i,'#f0a5bd'],[/фіолет|фиолет|бузк|сирен|лаванд|пурпур/i,'#7d5aa6'],[/золот/i,'#c9a14a'],[/червон|красн/i,'#c22a2a']];
function run(){var b=D.querySelector('.product-meta .cs-col');if(!b||b.querySelector('.cs-cdot'))return;var s=b.querySelector('span:not(.product-meta__label)');if(!s)return;var t=s.textContent;if(/[\/,+]|\s(та|і|и)\s|-(біл|чорн|бел|ч[её]рн|син|сір|сер|червон|красн|зел|беж)/i.test(t))return;for(var i=0;i<C.length;i++)if(C[i][0].test(t)){var d=D.createElement('i');d.className='cs-cdot';d.style.background=C[i][1];b.appendChild(d);return}}
/* 28.12.2026 (рішення 2519): на комп'ютері кружки тих самих кольорів, що й на телефоні */
function pc(){[].forEach.call(D.querySelectorAll('.product__modifications .modification__color'),function(e){if(e.__kr)return;e.__kr=1;var a=e.closest('[title]'),t=a?a.getAttribute('title'):'';if(!t||/[\/,+]|\s(та|і|и)\s/i.test(t))return;for(var i=0;i<C.length;i++)if(C[i][0].test(t)){e.style.setProperty('background-color',C[i][1],'important');return}})}
if(D.documentElement.classList.contains('csd')){pc();D.addEventListener('DOMContentLoaded',pc);var pq=0;new MutationObserver(function(){if(!pq)pq=setTimeout(function(){pq=0;pc()},60)}).observe(D.documentElement,{childList:true,subtree:true})}
if(window.matchMedia&&matchMedia('(max-width:767px)').matches){run();D.addEventListener('DOMContentLoaded',run);window.addEventListener('load',run);
/* смена размера: Хорошоп перерисовывает блок — вернуть строку «Колір» и снова следить за кнопкой «Купити» */
var keep=null,io=null,seen=null,q=0;function again(){q=0;run();var m=D.querySelector('.product-meta:not(.cs-colw)'),x=m&&m.querySelector('.cs-col'),md=D.querySelector('.product__block--modifications');if(x){if(keep&&keep!==x&&keep.parentNode)keep.parentNode.removeChild(keep);keep=x}/* 27.12 (Артем 22:20, рішення 2501): колір над розмірами */if(keep){if(md){var cw=md.previousElementSibling;if(!cw||!cw.classList.contains('cs-colw')){cw=D.querySelector('.cs-colw')||D.createElement('div');cw.className='product-meta cs-colw';md.parentNode.insertBefore(cw,md)}if(keep.parentNode!==cw)cw.appendChild(keep)}else if(m&&!m.contains(keep))m.appendChild(keep)}
var b=D.querySelector('.product__block--orderBox .j-buy-button-add,.product__block--orderBox .product-card__buy-button .btn'),bar=D.querySelector('.cs-bar');if(b&&bar&&b!==seen&&'IntersectionObserver' in window){if(io)io.disconnect();seen=b;io=new IntersectionObserver(function(e){bar.classList.toggle('cs-bar--hide',e[e.length-1].isIntersecting)});io.observe(b)}}
function start(){var r=D.querySelector('.product');if(!r||!D.querySelector('.product__block--orderBox'))return;again();new MutationObserver(function(){if(!q)q=setTimeout(again,60)}).observe(r,{childList:true,subtree:true})}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start()}
})()}catch(e){}

/* __csShoe 23.12.2026 (слова Артема на 2374): телефон, меню «Взуття» — спочатку чоловіче/жіноче, потім види взуття */
(function(){try{var D=document,RU=/^\/ru(\/|$)/.test(location.pathname),P=RU?'/ru':'',k=0,C='https://cdn.jsdelivr.net/gh/aa-ua/caskade-ap@2ae9d3749eea901977d1e9dcf5e540b4ea0b598e/cs/tiles/menu/';
var I={mk:'37962771698538.webp',mz:'87260182929495.webp',mt:'97916308142717.webp',wk:'87470890100270.webp',wt:'75872789939138.webp'};
function T(u,r){return RU?r:u}
function li(n,h,im,go){return '<li class="main-nav__item" style="display:block!important"><a class="main-nav__link" href="'+P+h+'"'+(go?' data-go="'+go+'"':'')+'><span class="csm-im pk"><img decoding="async" alt="" src="'+C+im+'"></span><span class="csm-nm">'+n+'</span></a></li>'}
function add(){var a=D.querySelector('#menu ul.main-nav--catalog a.main-nav__link[href$="/vzuttia/krosivky/"]');if(!a||!a.querySelector('.csm-nm'))return false;
 var ul=a.closest('ul'),pn=ul.closest('.mm-panel');if(!pn||pn.__shoe)return !!pn;var all=pn.querySelector('.csm-all');if(!all)return false;pn.__shoe=1;
 var sp=all.querySelector('span'),t0=sp.textContent,h0=all.getAttribute('href');
 var S={m:[T('чоловіче взуття','мужская обувь'),'/choloviche-vzuttia/',li(T('Кросівки','Кроссовки'),'/vzuttia/krosivky/',I.mk)+li(T('Зимові кросівки','Зимние кроссовки'),'/zymovi-krosivky/',I.mz)+li(T('Капці','Тапочки'),'/vzuttia/kaptsi/',I.mt)],w:[T('жіноче взуття','женская обувь'),'/zhinochyi-odiah/vzuttia/',li(T('Кросівки','Кроссовки'),'/zhinochi-krosivky/',I.wk)+li(T('Капці','Тапочки'),'/zhinochi-kaptsi/',I.wt)]};
 var u=D.createElement('ul');u.className=ul.className+' cs-shoe';ul.style.setProperty('display','none','important');ul.parentNode.insertBefore(u,ul);var st='';
 function show(x){st=x;u.innerHTML=x?S[x][2]:li(T('Чоловіче взуття','Мужская обувь'),'/choloviche-vzuttia/',I.mk,'m')+li(T('Жіноче взуття','Женская обувь'),'/zhinochyi-odiah/vzuttia/',I.wk,'w');sp.textContent=x?T('Дивитись усе: ','Смотреть всё: ')+S[x][0]:t0;all.setAttribute('href',x?P+S[x][1]:h0)}
 show('');
 u.addEventListener('click',function(e){var g=e.target.closest('a[data-go]');if(!g)return;e.preventDefault();e.stopPropagation();show(g.getAttribute('data-go'))});
 D.addEventListener('click',function(e){if(!st)return;var b=e.target.closest&&e.target.closest('#menu .mm-prev,#menu .mm-btn_prev');if(b&&pn.classList.contains('mm-opened')&&!pn.classList.contains('mm-hidden')){e.preventDefault();e.stopImmediatePropagation();show('')}},true);
 new MutationObserver(function(){if(st&&(!pn.classList.contains('mm-opened')||pn.classList.contains('mm-hidden')))show('')}).observe(pn,{attributes:true,attributeFilter:['class']});return true}
if(!add()){var t=setInterval(function(){if(add()||++k>60)clearInterval(t)},250)}}catch(e){}})();

/* 27.12.2026 (Артем 20:51): телефон, шапка меню — логотип сайту замість напису «Caskade Store» іншим шрифтом */
(function(){try{var D=document,k=0;if(!D.querySelector('link[href*="/assets/mobile/"]'))return;
function f(){var t=D.querySelector('#menu .menu__logo .mm-title-text'),l=D.querySelector('.header__logo-img');if(!t||!l)return false;if(t.querySelector('img'))return true;
 var i=new Image(120,15);i.src=l.currentSrc||l.src;i.alt='Caskade';i.style.cssText='display:block;width:120px;height:auto;margin:0 auto';t.textContent='';t.style.lineHeight='1';t.appendChild(i);return true}
if(!f()){var t=setInterval(function(){if(f()||++k>60)clearInterval(t)},250)}}catch(e){}})();

/* 27.12.2026 (Артем 20:54): телефон, підказки пошуку — порядок як у розділах: в наявності, сезон, новинки */
(function(){try{var D=document,W=window;if(!D.querySelector('link[href*="/assets/mobile/"]'))return;
var RU=/^\/ru(\/|$)/.test(location.pathname),C={},own=0;
function url(q){var u=W.__csSmart&&W.__csSmart(q,RU);return u||(RU?'/ru':'')+'/katalog/search/filter/sort_popularity=DESC/?q='+encodeURIComponent(q)+'&cs=1'}
function load(u){return C[u]||(C[u]=fetch(u,{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(h){var d=new DOMParser().parseFromString(h,'text/html');
 return [].slice.call(d.querySelectorAll('.catalog-card')).slice(0,6).map(function(c){var a=c.querySelector('a.catalog-card__image'),i=c.querySelector('img'),t=c.querySelector('.catalog-card__title'),p=c.querySelector('.catalog-card__price:not(.catalog-card__price--old)');
  var s=i?((i.getAttribute('srcset')||i.getAttribute('data-srcset')||'').split(',')[0].trim().split(' ')[0]||i.getAttribute('src')||''):'';
  return a&&t?{h:a.getAttribute('href'),s:s,t:t.textContent.replace(/\s+/g,' ').trim(),p:p?p.textContent.replace(/\s+/g,' ').trim():''}:null}).filter(Boolean)}).catch(function(){delete C[u];return []}))}
function esc(x){return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function go(box){var l=box.querySelector('.search-results__list'),i=D.querySelector('.search input[name="q"],.search .input');if(!l||!i||!l.children.length)return;var q=i.value.trim();if(q.length<2||l.getAttribute('data-csq')===q)return;
 l.setAttribute('data-csq',q);l.style.opacity='0';var t=setTimeout(function(){l.style.opacity=''},1500);
 load(url(q)).then(function(r){clearTimeout(t);if(i.value.trim()===q&&r.length&&D.contains(l))l.innerHTML=r.map(function(x){return '<a class="product-item" href="'+esc(x.h)+'"><div class="product-item__image"><div class="image"><div class="image__box"><span class="link link--touch"><img class="product-item__img" alt="'+esc(x.t)+'" width="78" height="78" src="'+esc(x.s)+'"></span></div></div></div><div class="product-item__body"><div class="product-item__title">'+esc(x.t)+'</div><div class="product-item__price">'+esc(x.p)+'</div></div></a>'}).join('');l.style.opacity=''})}
function start(){var box=D.querySelector('#search-results')||D.querySelector('.search-results__content');if(!box)return false;new MutationObserver(function(){go(box)}).observe(box,{childList:true,subtree:true});return true}
var k=0;if(!start()){var t=setInterval(function(){if(start()||++k>60)clearInterval(t)},250)}}catch(e){}})();

/* 27.12.2026 (Артем 21:14, рішення 2494): в оформленні замість купона — «Є сертифікат?». Номер іде в коментар до замовлення */
(function(){try{var D=document,W=window;var ru=/^ru/.test(D.documentElement.lang||''),co=/^\/(ru\/)?checkout/.test(location.pathname);function T(u,r){return ru?r:u}
var st=D.createElement('style');st.textContent='.coupon,.cart-discount-coupon,.j-coupon-add-container{display:none!important}.cs-cert{display:block;padding:12px 0;text-align:left}.cs-cert button{all:unset;cursor:pointer;font:500 14px/20px Jost,Arial,sans-serif;color:#1b1a19;border-bottom:1px solid #b9b3ab}.cs-cert button:focus-visible{outline:2px solid #1b1a19;outline-offset:3px}.cs-cert input{display:block;width:100%;box-sizing:border-box;height:44px;margin-top:10px;padding:0 14px;border:1px solid #d5d0c9;border-radius:10px;background:#fff;font:400 16px/20px Jost,Arial,sans-serif;color:#1b1a19}.cs-cert small{display:block;margin-top:6px;font:400 13px/18px Jost,Arial,sans-serif;color:#6f6a63}.cs-cert [hidden]{display:none!important}.order-details__block--discount .cs-cert{padding:4px 0}';D.head.appendChild(st);
if(!co)return;var S=W.__csCert=W.__csCert||{on:false,num:''};
function add(){var c=D.querySelector('.order-details__block--discount .coupon')||D.querySelector('.cart-discount-coupon');if(!c||c.parentNode.querySelector('.cs-cert'))return;
 var b=D.createElement('div');b.className='cs-cert';b.innerHTML='<button type="button" aria-expanded="false">'+T('Є сертифікат?','Есть сертификат?')+'</button><div hidden><input type="text" autocomplete="off" maxlength="40" aria-label="'+T('Номер сертифіката','Номер сертификата')+'" placeholder="'+T('Номер сертифіката','Номер сертификата')+'"><small>'+T('Менеджер перевірить номер і врахує сертифікат в оплаті.','Менеджер проверит номер и учтёт сертификат в оплате.')+'</small></div>';
 var bt=b.firstChild,bx=b.lastChild,i=bx.firstChild;function sh(){bx.hidden=!S.on;bt.setAttribute('aria-expanded',String(S.on))}i.value=S.num;sh();
 bt.addEventListener('click',function(){S.on=!S.on;sh();if(S.on)i.focus()});i.addEventListener('input',function(){S.num=i.value.replace(/[<>]/g,'').trim()});i.addEventListener('keydown',function(e){if(e.key==='Enter')e.preventDefault()});c.parentNode.insertBefore(b,c)}
add();var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(add,120)}).observe(D.documentElement,{childList:true,subtree:true})}catch(e){}})();

/* 27.12.2026 (Артем, рішення 2260 «Да», 2429): теплова карта Microsoft Clarity. Вантажиться після сторінки; оформлення і кабінет приховані повністю */
(function(){try{var W=window,D=document;if(W.clarity||/^\/admin/.test(location.pathname)||navigator.webdriver)return;
function go(){if(W.__csClr)return;W.__csClr=1;if(/^\/(ru\/)?(checkout|profile|order)/.test(location.pathname))D.body.setAttribute('data-clarity-mask','true');
 W.clarity=function(){(W.clarity.q=W.clarity.q||[]).push(arguments)};var s=D.createElement('script');s.async=true;s.src='https://www.clarity.ms/tag/zzrguwgb4i';D.head.appendChild(s)}
function idle(){W.requestIdleCallback?requestIdleCallback(go,{timeout:2500}):setTimeout(go,1200)}
if(D.readyState==='complete')idle();else W.addEventListener('load',idle)}catch(e){}})();

/* 27.12.2026 (Артем 21:15, рішення 2481 «А»): справжні відгуки з Google Карт (зняті 27.12.2026, текст без змін) разом із відгуками сайту в один рядок, що гортається */
(function(){try{var D=document,ru=/^ru/.test(D.documentElement.lang||'');function T(u,r){return ru?r:u}
var U='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Caskade Store, Сонячна набережна 2, Дніпро');
var M={12:['грудень','декабрь'],11:['листопад','ноябрь'],8:['серпень','август'],7:['липень','июль']};
var A=[['Егор Лазарев',12,'Отличное и комфортное место'],
['Егор Грисина',12,'Все чудово',4], /* 28.12.2026: перший понеділок, нових після 27.12 немає; оцінка 4 — як у Google */
['Ваня Солоха',12,'Дуже круто☺️'],
['Александр Михненко',12,'Замовлення отримав , дякую,якість хороша ,буду у Вас одягатися.'],
['Екатерина Черновол',11,'Замовляли куртку для дитини! Якість супер, товар відповідає опису, дуже приємні консультанти! Гарних Вам клієнтів і побільше!'],
['Даніл Волошин',11,'Чудовий сервіс, ніхто не пристає як зазвичай буває, приємна атмосфера та класні речі'],
['Dima Kaban',11,'Помогли подобрать размер, очень оперативно. Качество отличное Очень рад'],
['Alena Chizhik',11,'Великий асортимент дуже якісних речей, приємний персонал'],
['Женя Данилко',7,'Дуже сподобався магазин! Зайшла просто подивитися, а вийшла уже з покупкою 😄 Класний вибір, усе можна спокійно приміряти, а дівчата допомагають із вибором і не нав’язуються. Атмосфера приємна, сервіс на рівні. Однозначно рекомендую, якщо шукаєте якісні речі🌸'],
['Rock Forgot',8,'Гарне обслуговування,дівчата просто супер,допомогли з підбором розміру,дуже сподобалось,рекомендую відвідати магазин.'],
['Лена',7,"Чудовий магазин! Великий вибір одягу, приємна атмосфера та грамотні консультанти. Допомогли підібрати потрібний розмір, все можна спокійно подивитися та приміряти. Якість речей відмінна, залишилась дуже задоволена покупкою. Обов'язково повернуся знову і рекомендую магазин усім, хто цінує гарний сервіс та якісний одяг."],
['Julia Ukraine',8,'Дуже уважні та ввічливі робітники. Великий вибір товару']];
var G='<svg viewBox="0 0 48 48" width="14" height="14" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>';
var st=D.createElement('style');st.textContent='.cs-gr{position:relative;margin:14px 0 6px}.cs-gr__r{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;overscroll-behavior-x:contain}.cs-gr__r::-webkit-scrollbar{display:none}.cs-gr__i{flex:0 0 calc((100% - 32px)/3);min-width:0;box-sizing:border-box;scroll-snap-align:start;display:flex;flex-direction:column;padding:18px;border-radius:14px;background:#f6f5f2;font:400 14px/21px Jost,Arial,sans-serif;color:#2b2724}.cs-gr__i b{font-weight:600}.cs-gr__i small{display:flex;align-items:center;gap:6px;margin:2px 0 6px;font-size:12px;line-height:16px;color:#8a857d}.cs-gr__i small i{font-style:normal;color:#f5a623;letter-spacing:.5px}.cs-gr__t{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden}.cs-gr__i a{display:inline-flex;align-items:center;gap:6px;margin-top:auto;padding-top:10px;font-size:12px;color:#5f5a53;text-decoration:none}.cs-gr__b{position:absolute;top:50%;width:40px;height:40px;margin-top:-20px;border:1px solid #ddd8d0;border-radius:50%;background:#fff;cursor:pointer;font:400 20px/1 Jost,Arial,sans-serif;color:#1b1a19;z-index:1}.cs-gr__b[disabled]{opacity:0;pointer-events:none}.cs-gr__b.l{left:-14px}.cs-gr__b.r{right:-14px}@media(max-width:767px){.cs-gr__i{flex-basis:84%;padding:16px}.cs-gr__r{gap:10px}.cs-gr__b{display:none}}.cs-gr.w .cs-gr__i{background:#fff}.cs-gr~.cs-prev__list{display:none!important}';D.head.appendChild(st);
function esc(x){return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function card(n,d,t,g,s){return '<div class="cs-gr__i"><b>'+esc(n)+'</b><small><i>'+'★★★★★☆☆☆☆☆'.substr(5-(s||5),5)+'</i>'+esc(d)+'</small><div class="cs-gr__t">'+esc(t)+'</div>'+(g?'<a href="'+U+'" target="_blank" rel="noopener">'+G+T('з Google Карт','из Google Карт')+'</a>':'')+'</div>'}
function site(){try{var o=JSON.parse(sessionStorage.getItem('cs_rev6'+(ru?'ru':'ua'))||'null');return (o&&o.items||[]).map(function(x){return card(x.n,x.d,x.t,0,x.s)}).join('')}catch(e){return ''}}
function put(){if(D.querySelector('.cs-gr'))return;var p=D.querySelector('.cs-prev .cs-prev__top'),k='';if(!p){p=D.querySelector('.csh-rv-sum');k=' w'}if(!p){p=D.querySelector('.product__block--comments .empty-list');if(p){p.style.display='none';k=' m'}}if(!p)return;
 if(k===' w'){var b=p.parentNode.parentNode;[].forEach.call(b.querySelectorAll('.top-reviews__carousel,.recent-reviews__list,.recent-reviews__footer'),function(x){x.style.setProperty('display','none','important')});if(p.parentNode.classList.contains('recent-reviews__header'))p=p.parentNode}
 var w=D.createElement('div');w.className='cs-gr'+k;w.innerHTML='<button type="button" class="cs-gr__b l" aria-label="'+T('Назад','Назад')+'" disabled>‹</button><div class="cs-gr__r" tabindex="0">'+A.map(function(a){return card(a[0],M[a[1]][ru?1:0]+' 2026',a[2],1,a[3])}).join('')+site()+'</div><button type="button" class="cs-gr__b r" aria-label="'+T('Далі','Дальше')+'">›</button>';p.parentNode.insertBefore(w,p.nextSibling);
 var r=w.children[1],l=w.children[0],n=w.children[2];function u(){l.disabled=r.scrollLeft<8;n.disabled=r.scrollLeft+r.clientWidth>r.scrollWidth-8}l.onclick=function(){r.scrollBy({left:-r.clientWidth,behavior:'smooth'})};n.onclick=function(){r.scrollBy({left:r.clientWidth,behavior:'smooth'})};r.addEventListener('scroll',u,{passive:true});u()}
var c=0,t=setInterval(function(){put();if(++c>40)clearInterval(t)},300);put()}catch(e){}})();

/* 27.12.2026 (Артем 22:20, рішення 2501; 22:07, 2483): кольори однієї моделі — маленькі фото над розмірами. Натиснули — фото й слово міняються одразу, сторінка іншого кольору відкривається на тому ж місці. Нова модель = новий рядок у G: артикул, адреса, колір укр/рос, фото */
(function(){try{var D=document,W=window,RU=/^\/ru(\/|$)/.test(location.pathname);
var G=[[['1538O','/overshot-stone-island-/1768/','Сірий','Серый','19/480x480l85nn0/overshot-stone-island-84143095733074'],['1544U','/overshot-stone-island-/2719/','Хакі','Хаки','17/480x480l85nn0/overshot-stone-island-2716-38903179292624']],
/* 28.12: п'ять моделей після «Всё отлично» (2501); пари звірені по фото */
[['9361F2','/zhyletka-c.p.company/6859/','Чорний','Чёрный','10/480x480l85nn0/75433189167935'],['9365I2','/zhyletka-c.p.company/6866/','Графітовий','Графитовый','17/480x480l85nn0/41377561308406'],['9367P2','/zhyletka-c.p.company/6873/','Хакі','Хаки','24/480x480l85nn0/52036724143286'],['9372J2','/zhyletka-c.p.company/6880/','Сірий','Серый','31/480x480l85nn0/50867526853785']],
[['1422D','/kurtka-c.p.-company-/2114/','Чорний','Чёрный','15/480x480l85nn0/11330231314402'],['1417V','/kurtka-c.p.-company-/2034/','Сірий','Серый','35/480x480l85nn0/63561643677016'],['1419Y','/kurtka-c.p.-company-/2792/','Блакитний','Голубой','43/480x480l85nn0/kurtka-c.p.-company-2792-66971627714336'],['1420V','/kurtka-c.p.-company-/2778/','Синій','Синий','29/480x480l85nn0/86097590958267'],['1421A','/kurtka-c.p.-company-/2797/','Хакі','Хаки','48/480x480l85nn0/94384629584963']],
[['1790A','/futbolka-stone-island/926/','Чорний','Чёрный','27/427x640l85nn0/69123747282504'],['1787W','/futbolka-polo-c.p.company/914/','Білий','Белый','15/427x640l85nn0/futbolka-stone-island-97854372257966'],['1791Q','/futbolka-stone-island/7010/','Антрацитовий','Антрацитовый','11/480x480l85nn0/futbolka-stone-island-94581775402212'],['1789A','/futbolka-stone-island/922/','Графітовий','Графитовый','23/427x640l85nn0/futbolka-stone-island-42600511299149'],['1893A','/futbolka-stone-island/1740/','Хакі','Хаки','41/427x640l85nn0/futbolka-stone-island-61404454902858'],['7667V1','/futbolka-stone-island/6214/','Ментоловий','Ментоловый','15/427x640l85nn0/68328514670552'],['1788A','/futbolka-stone-island/918/','Блакитний','Голубой','19/427x640l85nn0/futbolka-stone-island-74561525303741'],['1869P','/futbolka-stone-island/2623/','Рожевий','Розовый','24/480x480l85nn0/futbolka-stone-island-55405478086928']],
[['9456U1','/vitrivka-stone-island/7688/','Сірий','Серый','39/480x480l85nn0/vtrvka-stone-island-34213085699509'],['9449Z1','/vitrivka-stone-island/7695/','Хакі','Хаки','46/480x480l85nn0/vtrvka-stone-island-35150857655920']],
[['11785T2','/shtany-sportyvni-jordan-siri/','Сірий','Серый','1/480x480l85nn0/35387582702142'],['11791V2','/shtany-sportyvni-jordan-chorni/','Чорний','Чёрный','8/480x480l85nn0/70979389100505']],
/* 28.12: решта моделей (2501, 2507); кожна пара звірена по фото */
[['1220O','/zhyletka-stone-island/1671/','Чорний','Чёрный','22/480x480l85nn0/zhyletka-stone-island1671-24317168778112'],['1216U','/zhyletka-stone-island/2017/','Хакі','Хаки','18/480x480l85nn0/zhyletka-stone-island2017-15679056402414']],
[['1199V','/zhyletka-c.p.company/2053/','Чорний','Чёрный','4/480x480l85nn0/zhiletka-c.p.-company-47612646226783'],['1210T','/zhyletka-c.p.company/2065/','Сірий','Серый','16/480x480l85nn0/zhyletka-c.p.company2065-12260113707142']],
[['1213U','/zhyletka-stone-island/3509/','Синій','Синий','10/480x480l85nn0/zhyletka-stone-island3509-69569622128898'],['1217F','/zhyletka-stone-island/6843/','Хакі','Хаки','44/480x480l85nn0/26628466556406'],['1221E','/zhyletka-stone-island/7731/','Чорний','Чёрный','32/480x480l85nn0/zhyletka-stone-island7731-83835705217802'],['9721B1','/zhyletka-stone-island/8165/','Графітовий','Графитовый','16/480x480l85nn0/69042948907253']],
[['1406F','/kurtka-c.p.-company/','Чорний','Чёрный','37/480x480l85nn0/kurtka-c.p.-company-99060312618729'],['1405B','/kurtka-c.p.-company-/1693/','Блакитний','Голубой','44/480x480l85nn0/kurtka-c.p.-company-1693-92949755587511'],['1400A','/kurtka-c.p.-company-/1697/','Зелений','Зелёный','48/480x480l85nn0/kurtka-c.p.-company-1697-56893177772570']],
[['1399A','/kurtka-stone-island-/2773/','Чорний','Чёрный','24/480x480l85nn0/79305139759357'],['1394H','/kurtka-stone-island-/3476/','Графітовий','Графитовый','27/480x480l85nn0/20647257382330']],
[['1428T','/kurtka-stone-island-/563/','Чорний','Чёрный','14/480x480l85nn0/23757829797793'],['1426R','/kurtka-stone-island-nylon-metal/1208/','Блакитний','Голубой','9/480x480l85nn0/90542251379947']],
[['1418U','/kurtka-stone-island-/562/','Сірий','Серый','13/480x480l85nn0/kurtka-stone-island-562-24218141683153'],['1425J','/kurtka-stone-island-nylon-metal/','Синій','Синий','30/480x480l85nn0/kurtka-stone-island-nylon-metal-94916755215415']],
[['1964G','/overshot-c.p.company/','Чорний','Чёрный','50/480x480l85nn0/overshot-c.p.company-46359643624481'],['1533B','/overshot-c.p.company/2228/','Сірий','Серый','29/480x480l85nn0/overshot-c.p.company2228-79694875203797']],
[['1903V','/futbolka-c.p.company/','Чорний','Чёрный','46/427x640l85nn0/futbolka-c.p.-company-87588476618092'],['1892T','/futbolka-c.p.company/1863/','Хакі','Хаки','14/427x640l85nn0/futbolka-c.p.-company-67992787511047']],
[['1852B','/futbolka-c.p.company/4019/','Синій','Синий','20/480x480l85nn0/futbolka-c.p.-company-59204380684046'],['1853N','/futbolka-c.p.company/7241/','Чорний','Чёрный','42/480x480l85nn0/futbolka-c.p.-company-63358430619800']],
[['1889W','/futbolka-c.p.company/939/','Синій','Синий','40/427x640l85nn0/futbolka-c.p.-company-28864937364876'],['1913B','/futbolka-c.p.company/6491/','Чорний','Чёрный','42/480x480l85nn0/futbolka-c.p.-company-13718564836898']],
[['1924A','/futbolka-c.p.company/1038/','Чорний','Чёрный','39/427x640l85nn0/futbolka-c.p.-company-19808677188367'],['1884E','/futbolka-c.p.company/3797/','Сірий','Серый','48/427x640l85nn0/futbolka-c.p.-company-39605087232884']],
[['1897A','/futbolka-c.p.company/1726/','Чорний','Чёрный','27/427x640l85nn0/futbolka-c.p.-company-25509150754031'],['1794I','/futbolka-c.p.-company/','Білий','Белый','32/480x480l85nn0/futbolka-c.p.-company-44998911217168']],
[['1829A','/futbolka-c.p.company/1792/','Бежевий','Бежевый','43/427x640l85nn0/futbolka-c.p.-company-14012226052809'],['1830T','/futbolka-c.p.company/3562/','Блакитний','Голубой','13/427x640l85nn0/futbolka-c.p.-company-99068004510838']],
[['1899N','/futbolka-c.p.company/1873/','Чорний','Чёрный','24/427x640l85nn0/futbolka-c.p.-company-48301565209110'],['1795Q','/futbolka-c.p.-company/3068/','Білий','Белый','19/480x480l85nn0/25467886906690']],
[['1911P','/futbolka-stone-island/1929/','Чорний','Чёрный','30/480x480l85nn0/futbolka-stone-island-20963563422287'],['1803E','/futbolka-c.p.-company/3090/','Білий','Белый','41/480x480l85nn0/52348596020771']],
[['1834I','/futbolka-stone-island/1960/','Хакі','Хаки','11/432x640l85nn0/futbolka-stone-island-26740297261719'],['1832H','/futbolka-stone-island/1965/','Сірий','Серый','16/427x640l85nn0/futbolka-stone-island-48553842532132']],
[['1896D','/futbolka-stone-island/1970/','Чорний','Чёрный','21/427x640l85nn0/futbolka-stone-island-60483518762305'],['1878A','/futbolka-stone-island/3791/','Сірий','Серый','42/427x640l85nn0/futbolka-stone-island-50750275451016'],['1867P','/futbolka-stone-island/3801/','Оливковий','Оливковый','2/427x640l85nn0/futbolka-stone-island-86899619848054']],
[['1816G','/futbolka-stone-island/3094/','Білий','Белый','45/480x480l85nn0/71367009457232'],['1837J','/futbolka-stone-island/7094/','Чорний','Чёрный','45/480x480l85nn0/futbolka-stone-island-57645261525064']],
[['1831J','/futbolka-stone-island/3098/','Білий','Белый','49/480x480l85nn0/78860354987957'],['1833A','/futbolka-stone-island/7045/','Сірий','Серый','46/480x480l85nn0/futbolka-stone-island-50329905145371'],['1835A','/futbolka-stone-island/7087/','Чорний','Чёрный','38/480x480l85nn0/futbolka-stone-island-88605066685259']],
[['1841H','/futbolka-stone-island/1942/','Блакитний','Голубой','43/433x640l85nn0/futbolka-stone-island-31957329108428'],['1842A','/futbolka-stone-island/1946/','Графітовий','Графитовый','47/429x640l85nn0/futbolka-stone-island-43180132240880'],['1840C','/futbolka-stone-island/1950/','Білий','Белый','1/427x640l85nn0/futbolka-stone-island-60220902662329'],['1843R','/futbolka-stone-island/1954/','Чорний','Чёрный','5/427x640l85nn0/futbolka-stone-island-87897964779414']]];
function art(){var e=D.querySelector('.product-header__code')||[].filter.call(D.querySelectorAll('.product-meta__item'),function(x){return /Артикул/.test(x.textContent)})[0];return e?e.textContent.replace(/^[^:]*:\s*/,'').trim():''}
if(/жіноч|женск/i.test((D.querySelector('.breadcrumbs')||{textContent:''}).textContent))return;/* жіноча копія: ті самі артикули */
var a=art(),g=a&&G.filter(function(m){return m.some(function(c){return c[0]===a})})[0];if(!g)return;
function img(p,big){return '/content/images/'+(big?p.replace('480x480l85nn0','1000x1000l95nn0').replace(/\d{3}x640l85nn0/,'1000x1500l95mc0'):p)+'.webp'}
function row(){var w=D.createElement('span');w.className='cs-cv';g.forEach(function(c){var x=D.createElement('a'),i=new Image(56,56),n=RU?c[3]:c[2],y=(W.__csN||{})[c[1]],o=(y===undefined?(W.__csA||{})[c[0]]:y)===0;x.href=(RU?'/ru':'')+c[1];x.title=n+(o?(RU?' · под заказ':' · під замовлення'):'');x.setAttribute('aria-label',x.title);x.className=(c[0]===a?'on':'')+(o?' ord':'');i.alt='';i.decoding='async';if(/\dx640/.test(c[4]))i.style.cssText='object-fit:cover;object-position:50% 38%';i.src=img(c[4]);x.appendChild(i);
 if(c[0]===a){x.setAttribute('aria-current','true');x.onclick=function(e){e.preventDefault()}}else{var warm=function(){if(x.__w)return;x.__w=1;var l=D.createElement('link');l.rel='prefetch';l.href=x.href;D.head.appendChild(l);new Image().src=img(c[4],1)};x.addEventListener('pointerenter',warm);x.addEventListener('touchstart',warm,{passive:true});
 x.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();[].forEach.call(w.children,function(y){y.classList.toggle('on',y===x)});var nm=w.parentNode.querySelector('.cs-cname')||w.parentNode.querySelector('span:not(.product-meta__label):not(.cs-cv)');if(nm)nm.textContent=n;
  var b=[].filter.call(D.querySelectorAll('.gallery__photo-img,.gallery img'),function(z){var r=z.getBoundingClientRect();return r.width>200&&r.right>0&&r.left<innerWidth})[0];if(b){b.removeAttribute('srcset');b.src=img(c[4],1)}
  try{sessionStorage.setItem('cs_cv',JSON.stringify({y:Math.round(pageYOffset),t:Date.now()}))}catch(z){}location.replace(x.href)})}
 w.appendChild(x)});if(g.length>4&&innerWidth<768)w.style.cssText='flex:1 0 100%;margin:10px 0 0';return w}
function put(){var h=D.querySelector('.product__block--modifications')?D.querySelector('.cs-col'):null;if(!h){var it=D.querySelector('.modification__item--color');h=it&&it.parentNode}if(!h||h.querySelector('.cs-cv'))return;h.classList.add('cs-hascv');if(g.length>4)h.style.flexWrap='wrap';h.appendChild(row())}
put();var q=0;new MutationObserver(function(){if(!q)q=setTimeout(function(){q=0;put()},60)}).observe(D.querySelector('.product')||D.body,{childList:true,subtree:true})}catch(e){}})();

/* ===== 28.12.2026 (решение 2518): в тексте раздела ссылка на пустой раздел скрыта, а запятая оставалась — убираем вместе ===== */
try{(function(){var D=document;function go(){[].forEach.call(D.querySelectorAll('p a[href]'),function(a){if(a.__cm)return;a.__cm=1;if(getComputedStyle(a).display!=='none')return;var n=a.nextSibling,p=a.previousSibling;if(!n||!p||n.nodeType!==3||p.nodeType!==3)return;if(/^\s*,/.test(n.nodeValue)){n.nodeValue=n.nodeValue.replace(/^\s*,\s*/,'');}else if(/^\s*\./.test(n.nodeValue))p.nodeValue=p.nodeValue.replace(/\s*,\s*$/,'');});}
if(D.readyState==='complete')go();else window.addEventListener('load',go);})();}catch(e){}

/* ===== 28.12 (Артем, «Главный · 226»): телефон, карточка товара — круглая кнопка Telegram меньше и ниже (шапка сайта), поверх размеров, цвета и своей же кнопки не стоит ===== */
try{(function(){var D=document;if(!(matchMedia&&matchMedia('(max-width:767px)').matches)||!D.querySelector('.modification,.product-card__purchase'))return;var q=0;
function chk(){q=0;var b=D.querySelector('.cs2-tg');if(!b)return;var i=b.querySelector('.cs2-tg__ic')||b,r=i.getBoundingClientRect(),h=0;
 [].forEach.call(D.querySelectorAll('.modification__body,.cs-asktg,.cs-model,.cs-sz-msg'),function(e){var t=e.getBoundingClientRect();if(t.height&&t.bottom>r.top-6&&t.top<r.bottom+6&&t.right>r.left-6)h=1;});
 b.classList.toggle('cs-tg-hid',!!h);}
function go(){if(!q){q=1;requestAnimationFrame(chk);}}
addEventListener('scroll',go,{passive:true});addEventListener('resize',go);var n=0,iv=setInterval(function(){go();if(++n>20)clearInterval(iv);},500);chk();
new MutationObserver(go).observe(D.body,{childList:true});})();}catch(e){window.console&&console.warn('cs-tg226',e)}

/* ===== 2423 (Артем «Да, на все образы» 27.12.2026): сума комплекту на сторінці образу; у списках — підпис замість «Ціну уточнюйте» ===== */
try{(function(){if(window.__csObr2423)return;window.__csObr2423=1;var D=document,H=D.documentElement;
var ru=/^\/ru\//.test(location.pathname),Q=/Ціну уточнюйте|Цену уточняйте|Уточняйте цену/i;
function word(n){var a=n%10,b=n%100;if(ru)return a===1&&b!==11?'вещь':(a>1&&a<5&&(b<12||b>14)?'вещи':'вещей');return a===1&&b!==11?'річ':(a>1&&a<5&&(b<12||b>14)?'речі':'речей')}
/* сума — з блоку «комплект» цієї ж сторінки; якщо ціни речей не дають підсумку — нічого не чіпаємо */
window.__csObrSum=function(text){var m=(text.replace(/\u00a0/g,' ').match(/\d{1,3}(?: \d{3})*(?= ?грн)/g)||[]).map(function(s){return +s.replace(/\D/g,'')}),s=0;for(var i=0;i<m.length;i++){if(i>1&&s===m[i])return {sum:s,n:i};s+=m[i]}return null};
function own(e){return [].map.call(e.childNodes,function(n){return n.nodeType===3?n.data:''}).join('')}
function page(){if(!/-obrazy\/\d+\//.test(location.pathname))return;var k=D.querySelector('.product-set');if(!k)return;
 var t=[].filter.call(k.querySelectorAll('*'),function(e){return /\d\s*грн/.test(own(e))&&!/^(SCRIPT|STYLE)$/.test(e.tagName)}).map(own).join(' ; '),r=window.__csObrSum(t.replace(/\s+/g,' '));if(!r)return;
 [].forEach.call(D.querySelectorAll('.product-price__item,.product-card__price'),function(p){if(!Q.test(own(p))||p.closest('.product-set,.catalog-card,.catalogCard'))return;
  [].forEach.call(p.childNodes,function(n){if(n.nodeType===3&&Q.test(n.data))n.data=String(r.sum).replace(/\B(?=(\d{3})+$)/g,' ')+' грн '});
  var s=D.createElement('span');s.className='cs-obr-n';s.textContent=(ru?'за '+r.n+' '+word(r.n)+' комплекта':'за '+r.n+' '+word(r.n)+' комплекту');p.appendChild(s)})}
function list(){[].forEach.call(D.querySelectorAll('.catalogCard-price,.productsSlider-price,.catalog-card__price'),function(p){if(p.__o||!Q.test(own(p)))return;var b=p.closest('.catalogCard,.productsSlider-i,.catalog-card,.goods__item,li'),a=b&&b.querySelector('a[href*="obrazy/"]');if(!a)return;p.__o=1;p.classList.add('cs-obr-l');p.textContent=ru?'Цена комплекта — внутри':'Ціна комплекту — всередині'})}
function run(){try{page();list()}catch(e){}H.classList.add('cs-obr-ok')}
if(D.readyState!=='loading')run();else D.addEventListener('DOMContentLoaded',run);
var q=0;new MutationObserver(function(){if(q)return;q=1;setTimeout(function(){q=0;list()},60)}).observe(D.body||H,{childList:true,subtree:true})})();}catch(e){window.console&&console.warn('cs-obr',e)}

/* ===== __csAllBr (решение 2385, п. 2): под кнопками товара — «Усі куртки Nike ACG» ===== */
try{
(function(){
 if(window.__csAllBr)return;window.__csAllBr=true;
 var D=document,ru=(D.documentElement.lang||'').indexOf('ru')===0,P=ru?'/ru':'';
 /* страницы «вид + бренд», где 1–2 вещи: ссылку не показываем */
 var X='shapky:emporio-armani the-north-face arcteryx dickies burberry polo-ralph-lauren supreme prada lacoste calvin-klein loro-piana nike-acg on;kepky:the-north-face arcteryx nike loro-piana;rukavytsi:stone-island the-north-face nike;sharfy:stone-island carhartt burberry;riukzaky:stone-island c.p.-company carhartt;futbolky:chrome-hearts patagonia balenciaga;kofty:palm-angels amiri the-north-face off-white;shtany:palm-angels chrome-hearts carhartt manto the-north-face jordan nike calvin-klein;shorty:under-armour the-north-face nike hugo-boss tommy-hilfiger big-boy;kaptsi:new-balance jordan nike louis-vuitton dior;panamy:nike;zhyletky:stussy the-north-face moncler polo-ralph-lauren palace nike-acg;krosivky:asics jordan dior;remeni:stone-island coach the-north-face dickies calvin-klein;hamantsi:dickies goyard lacoste calvin-klein;okuliary:burberry;zip-khudi:nike off-white;svetry:stussy polo-ralph-lauren nike-acg;khudi:c.p.-company the-north-face;olimpiiky:palm-angels stone-island;sportyvni-shtany:palm-angels the-north-face jordan;neilonovi-shtany:manto;dzhynsy:chrome-hearts carhartt calvin-klein;sumky:karl-lagerfeld trapstar bape new-balance;maiky:c.p.-company;zymovi-shtany:nike;kofty-na-flisi:amiri the-north-face nike;sorochky:stone-island c.p.-company;balaklavy:stone-island supreme'.split(';');
 var J=' the-north-face nike carhartt nike-acg c.p.-company stone-island ';
 function mk(){
  var b=D.querySelectorAll('.breadcrumbs a[href]'),a=b.length&&b[b.length-1];if(!a)return null;
  var u=a.getAttribute('href').replace(/^https?:\/\/[^\/]+/,''),m=u.match(/^(?:\/ru)?\/([a-z0-9.\-]+)\/$/);if(!m||b.length<4)return null;
  var s=m[1],n=a.textContent.replace(/\s+/g,' ').trim(),i,c,k;
  var j=s.match(/^(?:(?:zymovi-|demisezonni-|dzhynsovi-)?kurtky|vitrivky|anoraky|overshoty)-(.+)$/);
  if(j){if(J.indexOf(' '+j[1]+' ')<0)return null;
   n=(ru?'куртки ':'куртки ')+n.replace(/^[^A-Za-z]+/,'');u=P+'/kurtky-'+j[1]+'/';}
  else{
   for(i=0;i<X.length;i++){c=X[i].split(':');k=' '+c[1]+' ';
    if(s.indexOf(c[0]+'-')===0&&k.indexOf(' '+s.slice(c[0].length+1)+' ')>=0)return null;
    if(s.slice(-c[0].length-1)==='-'+c[0]&&k.indexOf(' '+s.slice(0,-c[0].length-1)+' ')>=0)return null;}
   if(!/[A-Za-z]/.test(n)||!/[А-Яа-яІіЇїЄєҐґ]/.test(n))return null;
   m=n.match(/^([^А-Яа-яІіЇїЄєҐґ]+) ([А-Яа-яІіЇїЄєҐґ].*)$/);if(m)n=m[2]+' '+m[1];
   n=n.charAt(0).toLowerCase()+n.slice(1);
  }
  return [u,(ru?'Все ':'Усі ')+n];
 }
 var R;
 function run(){
  if(D.querySelector('.cs-allbr'))return;
  var t=D.querySelector('.cs-asktg');if(!t)return;
  if(R===undefined)R=mk();if(!R)return;
  if(!D.getElementById('cs-allbr-css')){var y=D.createElement('style');y.id='cs-allbr-css';
   y.textContent='.cs-allbr{grid-column:1/-1;order:10;flex:0 0 100%;margin:10px 0 0!important;font-size:14px;line-height:1.35}.cs-allbr a{display:inline-block;padding:4px 0;color:#111!important;text-decoration:underline;text-underline-offset:3px}.cs-allbr a:hover{text-decoration:none}';D.head.appendChild(y);}
  var e=D.createElement('div'),a=D.createElement('a');e.className='cs-allbr';a.href=R[0];a.textContent=R[1]+' ›';e.appendChild(a);
  var q=D.querySelector('.cs-model');q=q&&q.parentNode===t.parentNode?q:t;q.parentNode.insertBefore(e,q.nextSibling);
 }
 run();new MutationObserver(run).observe(D.documentElement,{childList:true,subtree:true});
})();
}catch(e){window.console&&console.warn('cs-bottom allbr',e)}

/* ===== __csOnly222 («Главный · 222» / 2426 п. 1, «Да» 28.12): фільтр «Тільки в наявності», ПК і телефон ===== */
try{
(function(){
 if(window.__csOnly)return;window.__csOnly=1;
 var D=document,W=window,H=D.documentElement,ru=(H.lang||'').indexOf('ru')===0;
 function T(u,r){return ru?r:u;}
 function norm(p){return p.replace(/^\/ru\//,'/');}
 function base(){return norm(location.pathname).replace(/filter\/.*$/,'');}
 var KEY='cs_only',on=false,tries=0,stamp='';
 try{on=sessionStorage.getItem(KEY)===base();}catch(e){}
 function grid(){return D.querySelector('.catalog-grid')||D.querySelector('.goods__list,.j-catalog-list')||(D.querySelector('li.goods__item.j-catalog-card')||{}).parentNode;}
 function items(){return [].slice.call(D.querySelectorAll('.catalog-grid > .catalog-grid__item, main li.goods__item.j-catalog-card')).filter(function(x){return !x.closest('.cs-pv,.viewed,.recent,[class*=slider],[class*=carousel]')&&!x.querySelector('.__brand');});}
 function panel(){return D.querySelector('section.filter')||D.querySelector('.filter-panel .filter');}
 function sizes(){var o=[];[].forEach.call(D.querySelectorAll('section.filter .filter-section, .filter-panel .filter-group'),function(g){
   if(!/^\s*(Розмір|Размер)/.test(g.textContent))return;
   [].forEach.call(g.querySelectorAll('.filter-check.__active, .filter-item.is-active'),function(a){var t=((a.querySelector('.filter-title,.filter-item__text')||a).textContent||'').replace(/\s+/g,' ').trim(),q=a.querySelector('.filter-item__quantity,.filter-quantity');if(q)t=t.replace(q.textContent.trim(),'').trim();t=t.replace(/^(3[5-9]|4\d)\d{1,4}$/,'$1').replace(/^(\d?X{0,3}[SML]L?)\d+$/,'$1');if(t)o.push(t.toUpperCase());});});
  return o;}
 function state(it,sz){var N=W.__csN;if(!N)return -1;var a=it.querySelector('.catalogCard-title a[href], a.catalog-card__image, a[href]');if(!a)return -1;
  var p=norm(a.pathname),k=a.__csO||p,v=N[k];if(v===undefined)v=N[p];
  var l=it.querySelector('.cs-nal,.catalog-card__presence'),s=l?l.textContent:'',L=/замовлен|заказ/i.test(s)?0:/наявн|наличи/i.test(s)&&!/Немає|Нет/i.test(s)?1:-1;
  if(typeof v==='string'&&v&&sz.length){var h=v.toUpperCase().split(' ');return sz.some(function(x){return h.indexOf(x)>=0;})?1:0;}
  if(v===0)return 0;if(v)return 1;return L;}
 function css(){if(D.getElementById('cs-only-css'))return;var y=D.createElement('style');y.id='cs-only-css';
  y.textContent='.cs-only{display:flex;align-items:center;justify-content:space-between;width:100%;box-sizing:border-box;margin:0;padding:13px 0;border:0;border-bottom:1px solid #ececec;background:none;font:inherit;font-size:13px;font-weight:500;color:#111;text-align:left;cursor:pointer}.cs-only i{flex:0 0 40px;position:relative;height:22px;border-radius:11px;background:#cfcfcf;transition:background .18s}.cs-only i:after{content:"";position:absolute;left:2px;top:2px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .18s}.cs-only[aria-checked=true] i{background:#17924e}.cs-only[aria-checked=true] i:after{transform:translateX(18px)}.cs-only:focus-visible{outline:2px solid #111;outline-offset:2px}'
  +'.cs-only-chip{display:inline-flex;align-items:center;gap:7px;margin:0;padding:6px 12px;border:0;border-radius:14px;background:#efefef;font:inherit;font-size:12px;line-height:16px;color:#111;cursor:pointer;white-space:nowrap}.cs-only-chip b{font-weight:400;font-size:15px;line-height:12px}.cs-only-line{padding:10px 16px 4px}'
  +'html.cs-only-in .cs-only-0{display:none!important}html.cs-only-end .pagination-container,html.cs-only-end main .pager{display:none!important}'
  +'.cs-only-no{padding:36px 16px;text-align:center;font-size:15px;line-height:1.5;color:#333}.cs-only-no button{display:inline-block;margin-top:14px;padding:11px 20px;border:1px solid #111;border-radius:2px;background:#fff;font:inherit;font-size:14px;color:#111;cursor:pointer}';
  D.head.appendChild(y);}
 function set(v){on=v;tries=0;try{v?sessionStorage.setItem(KEY,base()):sessionStorage.removeItem(KEY);}catch(e){}paint();}
 function cls(c,v){if(H.classList.contains(c)!==v)H.classList.toggle(c,v);}
 function mark(){var f=panel(),g=items();if(!f||!g.length)return;css();
  var b=f.querySelector('.cs-only');if(!b){b=D.createElement('button');b.type='button';b.className='cs-only';b.setAttribute('role','switch');b.innerHTML='<span>'+T('Тільки в наявності','Только в наличии')+'</span><i></i>';b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();set(!on);});
   var s=f.querySelector('.filter-section,.filter-group');s.parentNode.insertBefore(b,s);}
  if(b.getAttribute('aria-checked')!==String(on))b.setAttribute('aria-checked',String(on));}
 function chip(){var c=D.querySelector('.cs-only-chip');if(!on){if(c){var w=c.closest('.cs-only-line');(w||c).remove();}return;}
  if(c)return;c=D.createElement('button');c.type='button';c.className='cs-only-chip';c.innerHTML=T('Тільки в наявності','Только в наличии')+' <b>×</b>';c.addEventListener('click',function(){set(false);});
  var bar=D.querySelector('.cs-bh21-bar'),f=bar&&bar.querySelector('.cs-fbtn');
  if(f){var q=bar.querySelector('.csd-chips');bar.insertBefore(c,(q||f).nextSibling);c.style.marginRight='auto';if(q)q.style.marginRight='10px';return;}
  var g=grid();if(!g)return;var l=D.createElement('div');l.className='cs-only-line';l.appendChild(c);g.parentNode.insertBefore(l,g);}
 function pc(){ /* після вибору фільтра сайт перемальовує список: повертаємо кнопку «Показати ще» і обрані фільтри в рядок */
  if(!H.classList.contains('csd'))return;if(W.__csMoreAdd&&!D.querySelector('.cs-more a'))W.__csMoreAdd();
  var bar=D.querySelector('.cs-bh21-bar'),f=bar&&bar.querySelector('.cs-fbtn'),q=[].filter.call(D.querySelectorAll('.csd-chips'),function(x){return !bar||!bar.contains(x);})[0];
  if(f&&q&&q.querySelector('a')){[].forEach.call(bar.querySelectorAll('.csd-chips'),function(x){x.remove();});bar.insertBefore(q,f.nextSibling);}
  else if(f&&!/\/filter\/.*=/.test(location.pathname)&&bar.querySelector('.csd-chips'))bar.querySelector('.csd-chips').remove();}
 function paint(){pc();mark();var g=items();if(!g.length||!panel())return;
  cls('cs-only-in',on);chip();
  var no=D.querySelector('.cs-only-no');if(!on){cls('cs-only-end',false);if(no)no.remove();return;}
  if(!W.__csN)return;
  var st=location.pathname+location.search;if(st!==stamp){stamp=st;tries=0;}
  var sz=sizes(),vis=0,tail=0;g.forEach(function(x){var s=state(x,sz);if(x.classList.contains('cs-only-0')!==(s===0))x.classList.toggle('cs-only-0',s===0);if(s===0)tail++;else{vis++;tail=0;}});
  var end=tail>=8,m=D.querySelector('.cs-more a, .j-catalog-load-more-btn');cls('cs-only-end',end);
  if(!end&&m&&vis<12&&tries<8&&!m.__busy){tries++;setTimeout(function(){if(on)m.click();},60);}
  var z=vis===0&&(end||!m||tries>=8);if(z&&!no){no=D.createElement('div');no.className='cs-only-no';no.innerHTML='<div>'+T('Зараз у цьому розділі все під замовлення, 3–20 днів.','Сейчас в этом разделе всё под заказ, 3–20 дней.')+'</div><button type="button">'+T('Показати всі','Показать все')+'</button>';no.querySelector('button').addEventListener('click',function(){set(false);});var gr=grid();gr.parentNode.insertBefore(no,gr.nextSibling);}else if(!z&&no)no.remove();
  var ok=D.querySelector('.filter-panel .btn--primary');if(ok){var x=T('Показати в наявності','Показать в наличии'),e=ok.querySelector('.btn__text')||ok;if(e.textContent.trim()!==x&&e.children.length===0)e.textContent=x;}}
 function start(){if(!items().length)return;paint();var q=0;new MutationObserver(function(){if(q)return;q=1;setTimeout(function(){q=0;paint();},120);}).observe(D.body,{childList:true,subtree:true});[400,1200,2600].forEach(function(t){setTimeout(paint,t);});}
 if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
})();
}catch(e){window.console&&console.warn('cs-bottom only',e)}
