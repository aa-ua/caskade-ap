(function(){window.__csPz=0;var s=document.createElement('style');s.textContent=".catalogCard-info{position:relative}.cs-nal{position:absolute;left:0;right:0;top:calc(100% - 12px);text-align:center;font-size:12px;line-height:18px;font-weight:500;color:#6b6660;white-space:nowrap;pointer-events:none}.cs-nal:before{content:\"\";display:inline-block;width:7px;height:7px;margin-right:6px;border-radius:50%;box-sizing:border-box;border:1.5px solid #a39c92;vertical-align:1px}.cs-nal--in{color:#17924e}.cs-nal--in:before{background:#17b260;border-color:#17b260}";document.head.appendChild(s);})();
(function(){if(window.__csPz)return;window.__csPz=1;var D=document,R=D.documentElement,W=window;
var U='https://aa-ua.github.io/caskade-ap/cs/instock.json',K='cs_pz2',M=null,N=null,V=0,ru=/^ru/.test(R.lang||'')||/^\/ru\//.test(location.pathname);
function done(){R.classList.add('cs-pz-ready');}
setTimeout(done,2500);
function norm(p){return p.replace(/^\/ru\//,'/');}
function cardOf(a){return a.closest('li,.catalog-card,.catalogCard,.j-catalog-card');}
/* 27.12: адреса без номера могла вести на ІНШИЙ товар; зі старою картою міняємо лише коли номери товару поруч */
function okT(a,np,t){if(V>1||/\/\d+\/$/.test(np))return true;var c=cardOf(a),q=c&&c.querySelector('[data-id]'),i=q?+q.getAttribute('data-id'):0,x=+((t.match(/\/(\d+)\/$/)||[])[1]||0);return !!(i&&x&&Math.abs(i-x)<=12);}
/* підпис на плитці (комп'ютер): до заміни посилань */
var Q=[],B=0,C={};try{C=JSON.parse(sessionStorage.getItem('cs_nal')||'{}');}catch(e){}
function put(c,s){var i=c.querySelector('.catalogCard-info');if(!i||i.querySelector('.cs-nal'))return;var e=D.createElement('div');e.className='cs-nal'+(s?' cs-nal--in':'');e.textContent=s?(ru?'В наличии':'В наявності'):(ru?'Под заказ':'Під замовлення');i.appendChild(e);}
function pump(){if(B>2||!Q.length)return;var x=Q.shift();B++;fetch(x.u,{credentials:'same-origin'}).then(function(r){return r.text();}).then(function(t){var e=new DOMParser().parseFromString(t,'text/html').querySelector('.product-header__availability,.presence-status'),s=e?e.textContent:'';if(/замовлен|заказ/i.test(s))s=0;else if(/наявн|наличи/i.test(s)&&!/Немає|Нет/i.test(s))s=1;else s=-1;if(s>=0){C[x.k]=s;try{sessionStorage.setItem('cs_nal',JSON.stringify(C));}catch(e){}put(x.c,s);}}).catch(function(){}).then(function(){B--;pump();});pump();}
var IO='IntersectionObserver' in W?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){IO.unobserve(e.target);var x=e.target.__csQ;if(x){Q.push(x);pump();}}});},{rootMargin:'200px'}):null;
function lab(root){if(!M)return;var r=root||D,cs=[].slice.call(r.querySelectorAll('.catalogCard'));if(r.matches&&r.matches('.catalogCard'))cs.push(r);
 cs.forEach(function(c){if(c.__csL||c.classList.contains('__brand'))return;var a=c.querySelector('.catalogCard-title a[href]');if(!a)return;c.__csL=1;var u;try{u=new URL(a.getAttribute('href'),location.href);}catch(e){return;}
  var k=a.__csO||norm(u.pathname);if(N&&k in N){put(c,N[k]);return;}var t=M[k];if(t&&t!==k){if(okT(a,k,t))put(c,1);return;}if(k in C){put(c,C[k]);return;}if(/-obrazy\//.test(k))return;if(IO){c.__csQ={u:u.pathname,k:k,c:c};IO.observe(c);}});}
function fix(root){if(!M)return;lab(root);var as=(root||D).querySelectorAll('a[href]');
 for(var i=0;i<as.length;i++){var a=as[i];if(a.__csPz)continue;var h=a.getAttribute('href');if(!h||h.charAt(0)==='#'||/^javascript/i.test(h))continue;
  var u;try{u=new URL(h,location.href);}catch(e){continue;}if(u.host!==location.host)continue;
  var isRu=/^\/ru\//.test(u.pathname),np=norm(u.pathname),t=(np.replace(/\//g,'').length>2)?M[np]:0;if(!t||t===np||a.closest('header,.header,.breadcrumbs')||!okT(a,np,t))continue;a.__csPz=1;a.__csO=np;
  u.pathname=(isRu?'/ru':'')+t;a.setAttribute('href',u.pathname+u.search+u.hash);
  var c=cardOf(a);var p=c&&c.querySelector('.catalog-card__presence');
  if(p&&!/наявн|наличи/i.test(p.textContent)&&!/Немає|Нет в наличии/i.test(p.textContent)){p.textContent=ru?'В наличии':'В наявності';p.style.color='#17b260';p.classList.add('cs2-ok','cs-pz');}}}
function run(){fix(D);done();try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++)for(var j=0;j<ms[i].addedNodes.length;j++){var n=ms[i].addedNodes[j];if(n.nodeType===1)fix(n);}}).observe(D.body,{childList:true,subtree:true});}catch(e){}}
function ready(f){if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',f);else f();}
function take(j){M=j.m;N=j.n||null;V=j.v||1;}
var c=null;try{localStorage.removeItem('cs_pz1');c=JSON.parse(localStorage.getItem(K)||'null');}catch(e){}
if(c&&c.j&&c.j.m){take(c.j);ready(run);}
if(!c||Date.now()-c.t>36e5){fetch(U+'?v='+Math.floor(Date.now()/9e5),{cache:'no-cache'}).then(function(r){return r.json();}).then(function(j){var first=!M;take(j);try{localStorage.setItem(K,JSON.stringify({t:Date.now(),j:j}));}catch(e){}if(first)ready(run);else fix(D);}).catch(function(){done();});}
})();