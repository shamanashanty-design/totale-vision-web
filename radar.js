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
  cv=el('canvas','display:block;object-fit:contain','',box);cv.width=cv.height=400;
  var dx,dy,drag=false;
  cv.onpointerdown=function(e){drag=true;dx=box.offsetLeft-e.clientX;dy=box.offsetTop-e.clientY;cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=function(e){if(drag&&!full){box.style.left=e.clientX+dx+'px';box.style.top=e.clientY+dy+'px'}};
  cv.onpointerup=function(){drag=false}}
function draw(){
  var c=cv.getContext('2d'),m=measure(),s=Date.now()/600%(2*Math.PI),i;
  c.fillStyle='#041812';c.fillRect(0,0,400,400);c.strokeStyle='#288c5a';c.lineWidth=2;
  for(i=1;i<5;i++){c.beginPath();c.arc(200,200,i*45,0,7);c.stroke()}
  c.fillStyle='rgba(60,255,140,.25)';c.beginPath();c.moveTo(200,200);c.arc(200,200,180,s,s+.8);c.fill();
  c.fillStyle='#fff';c.textAlign='center';c.font='bold 26px sans-serif';
  if(!m){var w=!window.telPos?'Attente du téléphone recherché…':'Activez votre localisation';c.fillText(w,200,205);if(Date.now()-last>10000){say(w);last=Date.now()}return}
  var r=Math.min(1,m.d/200)*180;
  c.fillStyle=m.d<15?'#f33':m.d<60?'#fd0':'#0ef';c.beginPath();c.arc(200+r*Math.sin(m.cap),200-r*Math.cos(m.cap),14,0,7);c.fill();
  c.fillStyle='#fff';c.fillText('≈ '+(m.d<1000?Math.round(m.d)+' m':(m.d/1000).toFixed(1)+' km'),200,370);
  c.font='18px sans-serif';c.fillText('Radar GPS · Nord en haut',200,22);
  if(Date.now()-last>(window.speechSynthesis&&speechSynthesis.speaking?20000:9000)){var t=window.telPos,
    dir=['au nord','au nord-est','à l’est','au sud-est','au sud','au sud-ouest','à l’ouest','au nord-ouest'][Math.round((m.cap*180/Math.PI+360)/45)%8],
    info=((document.getElementById('info')||{}).textContent||'').split('·'),lieu=info.length>2?info[info.length-1].trim():'';
    say((prev==null?'':m.d<prev-4?'Vous vous rapprochez. ':m.d>prev+4?'Attention, vous vous éloignez. ':'Distance stable. ')+
      (m.d<15?'Le téléphone est tout près, regardez autour de vous. ':'')+'Il est à environ '+Math.round(m.d)+' mètres, '+dir+'. '+
      (lieu?'Lieu : '+lieu+'. ':'')+(t.battery!=null?'Batterie '+t.battery+' pour cent. ':'')+
      (t.ts?'Position reçue il y a '+Math.max(0,Math.round((Date.now()-t.ts)/60000))+' minutes. ':'')+'Précision '+Math.round(t.acc||0)+' mètres.');
    last=Date.now();prev=m.d}}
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
  if(field&&!field.value&&saved){field.value=saved;setTimeout(function(){if(window.startLocating)startLocating()},1500)}
  setInterval(function(){
    var c=(new URLSearchParams(location.search).get('code')||(window.telPos&&field&&field.value)||'').trim().toUpperCase();
    if(window.telPos&&/^[A-Z0-9]{6}$/.test(c))try{localStorage.setItem('tv_dernier',c)}catch(e){}
  },2000);
})();
