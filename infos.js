(function(){
var M,p,cle='',dit='',info={},pres=[],son=true,timer,der=0,panneau;
function E(s){var d=document.createElement('div');d.textContent=s==null?'':s;return d.innerHTML}
function bouton(t,css,f){var b=document.createElement('button');b.textContent=t;b.style.cssText=css;b.onclick=f;document.body.appendChild(b);return b}
var onglet=bouton('📍 Toutes les informations et coordonnées GPS','position:fixed;left:6px;width:calc(100% - 70px);top:calc(6px + env(safe-area-inset-top,0px));height:46px;margin:0;z-index:3000;padding:2px 8px;font-size:13px;border:0;border-radius:10px;background:#2563eb;color:#fff;font-weight:700',function(){panneau.style.display='block';afficher()});
onglet.style.display='none';
panneau=document.createElement('div');panneau.style.cssText='display:none;position:fixed;inset:0;z-index:3500;overflow:auto;background:#0b1020;color:#eef1fb;padding:14px;font-family:sans-serif';document.body.appendChild(panneau);
function dire(t){if(!son||!window.speechSynthesis)return;speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';u.rate=.9;speechSynthesis.speak(u)}
function nom(){var a=info.address||{},z=M.getZoom(),v=a.city||a.town||a.village;
var l=z>=17?[info.name,a.amenity||a.shop||a.building,a.house_number,a.road,a.neighbourhood||a.suburb,v]:z>=15?[a.road,a.neighbourhood||a.quarter,a.suburb,v]:z>=12?[a.suburb||a.city_district,v]:z>=9?[v,a.county,a.state]:[a.state,a.country];
return l.filter(function(x,i){return x&&l.indexOf(x)===i}).join(', ')}
function dms(v,a,b){var x=Math.abs(v),d=Math.floor(x),m=Math.floor((x-d)*60);return d+'° '+m+"' "+((x-d-m/60)*3600).toFixed(1)+'" '+(v<0?b:a)}
function lignes(){var c=p.lat.toFixed(6)+', '+p.lng.toFixed(6);return [['Lieu exact',info.display_name||'recherche…'],['Latitude, longitude',c],['Degrés, minutes, secondes',dms(p.lat,'N','S')+' '+dms(p.lng,'E','O')],['Précision',p.acc?Math.round(p.acc)+' m':'inconnue'],['Date et heure (Abidjan)',p.ts?new Date(p.ts).toLocaleString('fr-FR',{timeZone:'Africa/Abidjan'}):'inconnue'],['Batterie',p.battery!=null?p.battery+' %':'inconnue'],['En charge',p.charging==null?'inconnu':p.charging?'oui':'non'],['Réseau',p.provider||'inconnu'],['Lieux proches',pres.join(' • ')||'aucun nom trouvé']].concat(Object.keys(info.address||{}).map(function(k){return [k,info.address[k]]}))}
function afficher(){if(!p)return;var c=p.lat+','+p.lng,L1=lignes();
panneau.innerHTML='<button id="ix">✕ Fermer</button> <button id="ic">📋 Copier tout</button><h3>Téléphone localisé</h3>'+L1.map(function(x){return '<p><small style="color:#3dd6a3">'+E(x[0])+'</small><br>'+E(x[1])+'</p>'}).join('')+'<p><a style="color:#5b8cff" target="_blank" href="https://www.google.com/maps/search/?api=1&query='+c+'">🗺️ Ouvrir ce point dans Google Maps</a></p><p><a style="color:#5b8cff" target="_blank" href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+c+'">👁️ Voir le lieu (Street View)</a></p>';
panneau.querySelector('#ix').onclick=function(){panneau.style.display='none'};
panneau.querySelector('#ic').onclick=function(){navigator.clipboard.writeText(L1.map(function(x){return x[0]+' : '+x[1]}).join('\n')).then(function(){alert('Copié.')})}}
function chercher(){clearTimeout(timer);timer=setTimeout(function(){
var z=Math.max(5,Math.min(18,Math.round(M.getZoom()))),k=p.lat.toFixed(4)+p.lng.toFixed(4)+'/'+z;
if(k===cle)return;if(Date.now()-der<1200){chercher();return}cle=k;der=Date.now();
fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&accept-language=fr&zoom='+z+'&lat='+p.lat+'&lon='+p.lng).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(k!==cle)return;info=j;var n=nom();if(n&&n!==dit){dit=n;dire('Le téléphone est ici : '+n)}if(panneau.style.display!=='none')afficher()}).catch(function(){cle=''})},800)}
var vu='';
function proches(){var k=p.lat.toFixed(4)+p.lng.toFixed(4);if(k===vu)return;vu=k;
fetch('https://overpass-api.de/api/interpreter?data='+encodeURIComponent('[out:json][timeout:15];nwr(around:150,'+p.lat+','+p.lng+')[name];out tags 15;')).then(function(r){return r.json()}).then(function(j){pres=j.elements.map(function(e){return e.tags.name}).filter(function(x,i,a){return a.indexOf(x)===i});if(panneau.style.display!=='none')afficher()}).catch(function(){vu=''})}
var voix=bouton('🔊','position:fixed;right:6px;top:calc(6px + env(safe-area-inset-top,0px));margin:0;padding:0;z-index:3000;width:52px;height:46px;border:0;border-radius:50%',function(){son=!son;voix.textContent=son?'🔊':'🔇';if(!son)speechSynthesis.cancel();else{dit='';cle='';if(p)chercher()}});
voix.style.display='none';
setInterval(function(){var t=window.telPos;if(!t||t.lat==null)return;
if(!M){M=window.laCarte();if(!M)return;M.on('zoomend',function(){if(p)chercher()});onglet.style.display=voix.style.display='block';var css=document.createElement('style');css.textContent=document.getElementById('side')?'#info,#side{top:calc(60px + env(safe-area-inset-top,0px))!important}#side{gap:4px!important}#side button{height:44px!important}':'body{padding-top:56px}';document.head.appendChild(css);M.invalidateSize()}
p=t;chercher();proches()},3000);
})();
