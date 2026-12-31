;(function(){
var box,cv,me,watch,size=250,last=0,prev=null,manual=false,closed=false;
function el(t,css,txt,p){var e=document.createElement(t);e.style.cssText=css;if(txt)e.textContent=txt;(p||document.body).appendChild(e);return e}
function say(t){if(window.speechSynthesis){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';speechSynthesis.speak(u)}}
function measure(){var t=window.telPos;if(!me||!t||t.lat==null)return null;
  var k=Math.PI/180,a=me.latitude*k,b=t.lat*k,l=(t.lng-me.longitude)*k;
  var d=6371000*Math.acos(Math.min(1,Math.sin(a)*Math.sin(b)+Math.cos(a)*Math.cos(b)*Math.cos(l)));
  return {d:d,cap:Math.atan2(Math.sin(l)*Math.cos(b),Math.cos(a)*Math.sin(b)-Math.sin(a)*Math.cos(b)*Math.cos(l))}}
var full=true;
function resize(){box.style.width=full?'100%':size+'px';box.style.height=full?'100%':'auto';box.style.left=full?'0':'10px';box.style.top=full?'0':'90px';box.style.borderRadius=full?'0':'12px';if(cv){cv.style.width='100%';cv.style.height=full?'calc(100% - 44px)':'auto'}}
function build(){
  box=el('div','position:fixed;z-index:5000;display:none;background:#041812;border-radius:12px;overflow:hidden;touch-action:none');
  var bar=el('div','display:flex','',box)
  full=true;[['−',function(){if(full){full=false;size=330}else size=Math.max(180,size-50);resize()}],['+',function(){if(size>=330)full=true;else size+=50;resize()}],
   ['⛶',function(){full=!full;resize()}],['✕',close]].concat(/Android/.test(navigator.userAgent)?[['Bluetooth',function(){var c=new URLSearchParams(location.search).get('code')||(document.getElementById('codeInput')||{}).value||'';location.href='intent://radar?c='+encodeURIComponent(c.trim().toUpperCase())+'#Intent;scheme=totalevision;package=com.shamanchooz.totalevision;end'}]]:[]).forEach(function(x){el('button','flex:1;height:44px;margin:0;padding:0',x[0],bar).onclick=x[1]});
  cv=el('canvas','display:block;object-fit:contain','',box);cv.width=400;cv.height=480;
  var dx,dy,drag=false;
  cv.onpointerdown=function(e){drag=true;dx=box.offsetLeft-e.clientX;dy=box.offsetTop-e.clientY;cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=function(e){if(drag&&!full){box.style.left=e.clientX+dx+'px';box.style.top=e.clientY+dy+'px'}};
  cv.onpointerup=function(){drag=false}}
var synced=false,arrived=false,count=0;
function dot(c,x,y,col,name){c.fillStyle=col;c.beginPath();c.arc(x,y,15,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.stroke();c.fillStyle='#fff';c.font='16px sans-serif';c.fillText(name,x,y+32)}
function km(d){return d<1000?Math.round(d)+' m':(d/1000).toFixed(1)+' km'}
function num(v){return v.toFixed(5).replace('.',' virgule ')}
function draw(){
  var c=cv.getContext('2d'),m=measure(),s=Date.now()/600%(2*Math.PI),i,now=Date.now();
  c.fillStyle='#041812';c.fillRect(0,0,400,480);c.strokeStyle='#288c5a';c.lineWidth=2;
  for(i=1;i<5;i++){c.beginPath();c.arc(200,240,i*45,0,7);c.stroke()}
  c.fillStyle='rgba(60,255,140,.25)';c.beginPath();c.moveTo(200,240);c.arc(200,240,180,s,s+.8);c.fill();
  c.fillStyle='#fff';c.textAlign='center';c.font='bold 22px sans-serif';
  if(!m){var w=!window.telPos?'Attente du téléphone recherché…':'Activez votre localisation';c.fillText(w,200,245);synced=false;if(now-last>10000){say(w);last=now}return}
  var t=window.telPos,age=t.ts?Math.max(0,Math.round((now-t.ts)/60000)):0,live=age<=2,
    range=[30,100,500,2000,10000].filter(function(v){return m.d<=v*.95})[0]||m.d*1.1,
    near=live&&m.d<=8,r=m.d/range*180,x=200+r*Math.sin(m.cap),y=240-r*Math.cos(m.cap);
  c.fillText(near?'✅ TÉLÉPHONE TROUVÉ':live?'✅ Synchronisation réussie':'Dernière position : il y a '+age+' min',200,26);
  c.font='16px sans-serif';c.fillText('Radar GPS · Nord en haut · cercle '+km(range),200,50);
  c.font='bold 26px sans-serif';c.fillText('≈ '+km(m.d),200,446);
  c.font='16px sans-serif';c.fillText('GPS '+(+t.lat).toFixed(5)+', '+(+t.lng).toFixed(5)+' (±'+Math.round(t.acc||0)+' m)',200,472);
  if(near)dot(c,200,240,'#19d44b','Trouvé');
  else{c.strokeStyle='#fff';c.beginPath();c.moveTo(200,240);c.lineTo(x,y);c.stroke();dot(c,200,240,'#1e78ff','Vous');dot(c,x,y,'#ff2d2d','Recherché')}
  var coords='Coordonnées GPS : latitude '+num(+t.lat)+', longitude '+num(+t.lng)+'. ';
  if(live&&!synced){synced=true;say('Synchronisation réussie entre votre appareil et le téléphone recherché. '+coords+'Distance, environ '+Math.round(m.d)+' mètres.');last=now+5000;prev=m.d;return}
  if(near&&!arrived){arrived=true;say('Téléphone trouvé. Il est juste à côté de vous, regardez autour de vous.');last=now;return}
  if(m.d>15)arrived=false;
  if(now-last>(window.speechSynthesis&&speechSynthesis.speaking?22000:9000)){
    var deg=(m.cap*180/Math.PI+360)%360,
      go='Dirigez-vous vers '+['le nord','le nord-est','l’est','le sud-est','le sud','le sud-ouest','l’ouest','le nord-ouest'][Math.round(deg/45)%8]+'. ';
    if(me.speed>0.7&&me.heading!=null){var rel=(deg-me.heading+540)%360-180;go=Math.abs(rel)<30?'Continuez tout droit. ':Math.abs(rel)>150?'Faites demi-tour. ':rel>0?'Tournez à droite. ':'Tournez à gauche. '}
    var info=((document.getElementById('info')||{}).textContent||'').split('·'),lieu=info.length>2?info[info.length-1].trim():'';
    say((live?'':'Attention, position reçue il y a '+age+' minutes. ')+(m.d<prev-4?'Vous vous rapprochez. ':m.d>prev+4?'Vous vous éloignez. ':'')+
      'Environ '+Math.round(m.d)+' mètres. '+go+(lieu?'Lieu : '+lieu+'. ':'')+(count++%4==3?coords:'')+(t.battery!=null?'Batterie '+t.battery+' pour cent.':''));
    last=now;prev=m.d}}
var timer;
function open(){if(!box)build();box.style.display='block';full=true;resize();closed=false;clearInterval(timer);timer=setInterval(draw,80);locate()}
function close(){box.style.display='none';closed=true;clearInterval(timer);if(window.speechSynthesis)speechSynthesis.cancel()}
function locate(){if(watch==null&&navigator.geolocation)watch=navigator.geolocation.watchPosition(function(p){me=p.coords},function(){},{enableHighAccuracy:true})}
window.ouvrirRadar=open;
var row=document.getElementById('layers'),b;
function button(css,parent){b=el('button',css,'📡 Radar',parent);b.onclick=function(e){e.stopPropagation();open()}}
if(row){button('flex:0 0 auto;white-space:nowrap',row);row.insertBefore(b,row.firstChild)}
// Autres pages : le bouton est posé sur la carte GPS elle-même, jamais sur l'accueil
else setInterval(function(){if(!b&&window.laCarte&&window.laCarte())button('position:absolute;right:8px;bottom:28px;z-index:1000;width:auto;height:40px;margin:0;padding:0 14px;border-radius:20px',window.laCarte().getContainer())},1000);
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
// Ouverture automatique quand un téléphone est recherché et qu'il est à moins de 60 m
setInterval(function(){if(!window.telPos)return;locate();var m=measure();if(m&&m.d<60&&!closed&&(!box||box.style.display=='none'))open()},3000);
})();
// Le dernier code recherché est gardé sur cet appareil : plus besoin de le retaper
;(function(){
  var url=(new URLSearchParams(location.search).get('code')||'').toUpperCase(),saved='';
  try{saved=localStorage.getItem('tv_dernier')||''}catch(e){}
  if(/carte\.html$/.test(location.pathname)&&!url&&saved){location.replace('carte.html?code='+saved);return}
  var field=document.getElementById('codeInput');
  if(field&&!field.value&&saved)field.value=saved;
  setInterval(function(){
    var c=(new URLSearchParams(location.search).get('code')||(window.telPos&&field&&field.value)||'').trim().toUpperCase();
    if(window.telPos&&/^[A-Z0-9]{6}$/.test(c))try{localStorage.setItem('tv_dernier',c)}catch(e){}
  },2000);
})();
// Android : ouvrir la recherche dans l'application si elle est installée, sinon rester sur le web
;(function(){
  if(!/Android/.test(navigator.userAgent))return;
  function app(c){
    var web=location.origin+location.pathname.replace(/[^\/]*$/,'')+'carte.html?code='+c+'&web=1';
    location.href='intent://radar?c='+c+'#Intent;scheme=totalevision;package=com.shamanchooz.totalevision;S.browser_fallback_url='+encodeURIComponent(web)+';end';
  }
  var p=new URLSearchParams(location.search),c=(p.get('code')||'').toUpperCase(),ok=/^[A-Z0-9]{6}$/;
  if(/carte\.html$/.test(location.pathname)){
    if(!ok.test(c)||p.get('web'))return;
    var box=document.createElement('div');
    box.style.cssText='position:fixed;inset:0;z-index:9000;background:#0b1020;display:flex;flex-direction:column;justify-content:center;gap:16px;padding:24px';
    [['🔎 Lancer la recherche',function(){box.remove();app(c)}],['Continuer sur le web',function(){box.remove()}]].forEach(function(x){
      var b=document.createElement('button');b.textContent=x[0];b.style.cssText='padding:18px;font-size:18px;border-radius:14px';b.onclick=x[1];box.appendChild(b)});
    document.body.appendChild(box);
  }else{
    var f=document.getElementById('codeInput'),old=window.startLocating;
    if(f&&old)window.startLocating=function(){var v=f.value.trim().toUpperCase();if(ok.test(v))app(v);else old()};
  }
})();
