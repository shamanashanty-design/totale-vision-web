(function(){
var URLB='https://total-vision-27a49-default-rtdb.firebaseio.com';
var CFG={apiKey:'AIzaSyAlk8erCtha79JYeTDZuvlPC5mD7tHcHSk',authDomain:'total-vision-27a49.firebaseapp.com',databaseURL:URLB,projectId:'total-vision-27a49',appId:'1:453229316352:web:0ad239efe658db42f6cbe5'};
var m=document.createElement('div');m.style.cssText='position:fixed;inset:0;z-index:100000;background:#0b1020;color:#eef1fb;padding:24px;text-align:center;font-family:sans-serif';
document.body.appendChild(m);
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function enc(s){return btoa(s.split('').reverse().join(''))}
function dec(s){try{return atob(s).split('').reverse().join('')}catch(e){return ''}}
var a0=(location.hash.match(/a=([A-Za-z0-9+\/=]+)/)||[])[1],c0=(location.hash.match(/c=([A-Za-z0-9]{6})/)||[])[1];
var fromApp=!!(a0||c0),code=(a0?dec(a0):c0||dec(get('tv_k')||'')).toUpperCase();
try{localStorage.removeItem('tv_code');localStorage.removeItem('tv_h')}catch(e){}
if(fromApp)history.replaceState(null,'',location.pathname);
function screen(t){
  m.innerHTML='<h2>🔒 Réservé au suivi validé</h2><p>'+(t||'Faites la demande pour activer le suivi auprès de l’administrateur.')+'</p>'+
    ['07 48 93 56 86','07 49 97 09 18','05 74 53 36 36','01 73 77 39 39'].map(function(n){return '<p><a style="color:#3dd6a3" href="tel:'+n.replace(/ /g,'')+'">📞 '+n+'</a></p>'}).join('')+
    '<div id="zone"></div><p><a style="color:#9aa4c7" href="./">← Retour</a></p>';
  if(fromApp)return;
  var z=document.getElementById('zone');
  z.innerHTML='<button id="deja">Mon suivi est déjà validé</button>';
  document.getElementById('deja').onclick=function(){
    z.innerHTML='<div style="position:relative;max-width:360px;margin:0 auto 10px"><input id="ac" maxlength="6" autocomplete="off" spellcheck="false" placeholder="CODE" style="width:100%;box-sizing:border-box;margin:0;padding-left:52px;padding-right:52px;text-transform:uppercase;text-align:center;font-size:20px"><button id="oe" type="button" style="position:absolute;right:4px;top:50%;transform:translateY(-50%);width:44px;height:44px;min-height:0;margin:0;padding:0;border:0;background:transparent;font-size:22px">🔒</button></div><button id="av">Activer cet appareil</button>';
    var f=document.getElementById('ac'),o=document.getElementById('oe');
    o.onclick=function(){var h=f.style.webkitTextSecurity!='disc';f.style.webkitTextSecurity=h?'disc':'none';o.textContent=h?'👁':'🔒'};
    document.getElementById('av').onclick=function(){code=f.value.trim().toUpperCase();check()};
  };
}
function open_(){m.remove();extras()}
function load(src){return new Promise(function(ok,ko){var s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s)})}
var B='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
function check(){
if(!/^[A-Z0-9]{6}$/.test(code)){screen();return}
m.innerHTML='<p>Vérification…</p>';
var ready=window.firebase?Promise.resolve():load(B+'app-compat.js').then(function(){return load(B+'auth-compat.js')}).then(function(){return load(B+'database-compat.js')});
ready.then(function(){if(!firebase.apps.length)firebase.initializeApp(CFG);return firebase.auth().signInAnonymously()}).then(function(c){
var db=firebase.database(),uid=c.user.uid;
return Promise.all([db.ref('actifs/'+code).get(),db.ref('devices/'+code).get()]).then(function(r){
if(r[0].val()!==true||!r[1].exists())throw 'off';
var a=db.ref('acces/'+code);
return a.get().then(function(s){if(!s.exists())return a.set(uid);if(s.val()!==uid)throw 'autre'})})
}).then(function(){set('tv_k',enc(code));set('tv_ok',Date.now());open_()}).catch(function(e){
if(!navigator.onLine&&enc(code)===get('tv_k')&&Date.now()-get('tv_ok')<6048e5){open_();return}
if(e==='off'||e==='autre')set('tv_ok',0);
screen(e==='off'?'':e==='autre'||(e&&e.code==='PERMISSION_DENIED')?'Ce suivi est lié à un autre appareil. L’administrateur peut le réinitialiser.':'Connexion impossible. Réessayez.')})}
function extras(){
var q=document.getElementById('q');if(!q)return;
var box=document.createElement('div');q.parentNode.insertBefore(box,q);
function btn(t,f){var b=document.createElement('button');b.textContent=t;b.onclick=f;box.appendChild(b)}
btn('🆘 SOS : envoyer ma position par SMS',function(){navigator.geolocation.getCurrentPosition(function(p){location.href='sms:?body='+encodeURIComponent('SOS, voici ma position : https://maps.google.com/?q='+p.coords.latitude+','+p.coords.longitude)},function(){alert('Activez la localisation.')},{enableHighAccuracy:true,timeout:15000})});
var R=window.SpeechRecognition||window.webkitSpeechRecognition;
if(R)btn('🎤 Chercher un usage à la voix',function(){var r=new R();r.lang='fr-FR';r.onresult=function(e){q.value=e.results[0][0].transcript.replace(/\.$/,'');q.dispatchEvent(new Event('input'))};r.start()});
if('BarcodeDetector' in window)btn('📷 Scanner un code QR',scan)}
function scan(){navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}}).then(function(st){
var w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:99999;background:#000';w.innerHTML='<button>✕ Fermer</button><video autoplay playsinline muted style="width:100%"></video>';document.body.appendChild(w);
var v=w.querySelector('video'),d=new BarcodeDetector({formats:['qr_code']});v.srcObject=st;
var t=setInterval(function(){d.detect(v).then(function(r){if(!r.length||!w.parentNode)return;var x=r[0].rawValue;stop();if(/^https?:/i.test(x)){if(confirm('Ouvrir '+x+' ?'))location.href=x}else alert(x)}).catch(function(){})},500);
function stop(){clearInterval(t);st.getTracks().forEach(function(k){k.stop()});w.remove()}
w.querySelector('button').onclick=stop}).catch(function(){alert('Caméra refusée.')})}
check();
})();

