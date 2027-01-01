(function(){var code=(window.tvCodeNew||new URLSearchParams(location.search).get('code')||'').toUpperCase();if(!/^[A-Z0-9]{6}$/.test(code)){
function ch(v){if(typeof v!=='string'){if(window.demanderCode){window.demanderCode(ch);return}v=prompt('Code secret')||''}var c=v.trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(c)){if(c)info('Code à 6 caractères.');return}window.tvCodeNew=window.tvCodeSearch=c;window.__go=1;var s=document.createElement('script');s.src='suivi.js?'+Date.now();document.body.appendChild(s);k.remove();if(z)z.remove()}
var k=btn('tabs','📱 Rechercher',ch),z;k.className='on';$('tabs').insertBefore(k,$('tabs').firstChild);
if(location.hash=='#rechercher'){z=document.createElement('button');z.textContent='🔎 Rechercher un téléphone';z.style.cssText='position:fixed;z-index:2001;left:10%;right:10%;top:52%;padding:22px;background:#dc2626';z.onclick=ch;document.body.appendChild(z)}
return}
var user,t,line=L.polyline([],{color:'#ef4444',weight:5}).addTo(map),acc,mk,last,said=0,adr='',sound=true;
$('side').firstChild.onclick=function(){go('./')};
function age(){var m=Math.round((Date.now()-t.ts)/60000);return m<2?'à l’instant':'il y a '+m+' minutes'}
function text(){return 'Téléphone localisé '+age()+', le '+quand()+', heure d’Abidjan. '+(adr?'Adresse : '+adr+'. ':'')+'Latitude '+t.lat.toFixed(5)+', longitude '+t.lng.toFixed(5)+'. Précision '+Math.round(t.acc||0)+' mètres. Batterie '+(t.battery||'inconnue')+' pour cent. Réseau '+(t.provider||'inconnu')+'.'}
function quand(){return new Date(t.ts).toLocaleString('fr-FR',{timeZone:'Africa/Abidjan',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}
function say(){if(!t){info('Aucune position reçue.');return}var u=new SpeechSynthesisUtterance(text());u.lang='fr-FR';u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u);said=Date.now()}
function show(){info('📱 '+quand()+' (Abidjan) · 🔋 '+(t.battery||'?')+'% · '+(adr||t.lat.toFixed(5)+','+t.lng.toFixed(5)))}
function update(d){if(!d||d.lat==null){info('Code introuvable ou aucune position reçue.');return}t=d;window.telPos=d;window.laCarte=function(){return map};var ll=L.latLng(d.lat,d.lng),moved=!last||last.distanceTo(ll)>40;point=ll;
if(!mk){mk=L.marker(ll,{icon:L.divIcon({className:'',html:'<span style="font-size:40px">📱</span>',iconSize:[40,40],iconAnchor:[20,20]})}).addTo(map);acc=L.circle(ll,{radius:d.acc||30,color:'#ef4444'}).addTo(map);map.setView(ll,18)}
mk.setLatLng(ll);acc.setLatLng(ll).setRadius(d.acc||30);
if(d.history)line.setLatLngs(Object.keys(d.history).sort().map(function(k){return[d.history[k].lat,d.history[k].lng]}));show();
if(moved){last=ll;map.panTo(ll);fetch('https://nominatim.openstreetmap.org/reverse?format=json&lat='+d.lat+'&lon='+d.lng).then(function(r){return r.json()}).then(function(a){adr=a.display_name||'';show();if(sound&&Date.now()-said>30000)say()}).catch(function(){if(sound)say()})}}
function url(p){return user.getIdToken().then(function(k){return ((''.indexOf('https')==0)?'':CFG.databaseURL)+'/devices/'+code+p+'.json?auth='+k})}
function releve(){url('').then(function(u){return fetch(u,{cache:'no-store'})}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(update).catch(function(){info('Connexion au serveur impossible.')})}
function cmd(path,v,ok){url('/'+path).then(function(u){return fetch(u,{method:'PUT',body:JSON.stringify(v)})}).then(function(r){if(!r.ok)throw 0;info(ok)}).catch(function(){info('Échec de l’envoi.')})}
menus['📱 Rechercher']=[['🌐 Rechercher avec Google Localiser',function(){location.href='google.html'}],['🔊 Voix : où est-il ?',say],['Couper ou remettre la voix automatique',function(){sound=!sound;speechSynthesis.cancel();info(sound?'Voix activée.':'Voix coupée.')}],['Centrer sur le téléphone',function(){if(last)map.setView(last,18)}],['📢 Lui parler (message vocal)',function(){var m=prompt('Message qui sera dit et affiché sur le téléphone recherché :');if(m)cmd('alarm',{command:'speak',message:m,ts:Date.now()},'Message envoyé.')}],['🔦 Faire clignoter la lampe',function(){cmd('alarm',{command:'flash',ts:Date.now()},'Lampe demandée.')}],
['🔔 Faire sonner (page rouge)',function(){cmd('alarm',{command:'ring',ts:Date.now()},'Sonnerie demandée.')}],['🔒 Verrouiller + alarme',function(){cmd('alarm',{command:'lock',ts:Date.now()},'Verrouillage demandé.')}],
['📩 Activer les SMS d’alerte',function(){cmd('simAlert',true,'SMS demandés (si le propriétaire l’autorise).')}],['⛔ Arrêter les SMS',function(){cmd('simAlert',false,'Arrêt demandé.')}],
['🚗 Itinéraire vers le téléphone',function(){if(last)route(last.lat+','+last.lng,'driving')}],['📤 Partager sa position',function(){if(last)share('Position du téléphone : https://maps.google.com/?q='+last.lat+','+last.lng)}]];
var b=btn('tabs','📱 Rechercher',function(){sheet('📱 Rechercher')});$('tabs').insertBefore(b,$('tabs').firstChild);b.className='on';
var o=document.createElement('button');o.textContent='🔊 Démarrer la recherche avec la voix';o.style.cssText='position:fixed;z-index:2000;left:10%;right:10%;top:40%;padding:24px;background:#dc2626';document.body.appendChild(o);
var verrou;
function allume(){if('wakeLock' in navigator)navigator.wakeLock.request('screen').then(function(l){verrou=l}).catch(function(){});
document.addEventListener('visibilitychange',function(){if(document.visibilityState=='visible'&&!verrou)allume()})}
o.onclick=function(){var vx=$('vx');if(vx&&vx.textContent=='🔇')vx.click();var g=$('go');if(g)g.remove();o.remove();o.disabled=true;speechSynthesis.speak(new SpeechSynthesisUtterance(''));info('Voix activée.');
demarrer()}
function demarrer(){allume();info('Recherche en cours…');
var f='https://www.gstatic.com/firebasejs/10.12.2/firebase-',n=['app','auth'];(function load(i){if(i<2){var s=document.createElement('script');s.src=f+n[i]+'-compat.js';s.onload=function(){load(i+1)};s.onerror=function(){info('Pas de connexion.')};document.head.appendChild(s);return}
firebase.initializeApp(CFG);firebase.auth().signInAnonymously().then(function(c){user=c.user;releve();setInterval(releve,10000)}).catch(function(){info('Connexion refusée.')})})(0);}
if(window.__go)o.click();
})();

;(function(){var s=document.createElement('script');s.src='infos.js?v=4';document.body.appendChild(s)})();
