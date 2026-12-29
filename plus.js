var S=function(u,f){var s=document.createElement('script');s.src=u;s.onload=f;s.onerror=function(){alert('Connexion nécessaire.')};document.head.appendChild(s)};
var N=function(v){return parseFloat(String(v).replace(',','.'))||0};
function out(t){$('r').textContent=t}
function form(labels,fn){box(labels.map(function(l,i){return '<input id="v'+i+'" placeholder="'+l+'">'}).join('')+'<button id="ok">Valider</button><p id="r" style="white-space:pre-wrap;font-size:1.2rem"></p>');$('ok').onclick=function(){out(fn(labels.map(function(l,i){return $('v'+i).value})))}}
function send(t){if(navigator.share)navigator.share({text:t}).catch(function(){});else go('https://wa.me/?text='+encodeURIComponent(t))}
function cam(face,f){navigator.mediaDevices.getUserMedia({video:{facingMode:face}}).then(function(s){var v=$('v');v.srcObject=s;v.play();window.st=s;if(f)f(v,s)}).catch(function(){alert('Autorisez la caméra.')})}
var oc=close_;close_=function(){if(window.st){st.getTracks().forEach(function(t){t.stop()});window.st=null}window.ondevicemotion=window.ondeviceorientationabsolute=null;if(window.ac){ac.close();window.ac=null}oc()};
function found(t){box('<p style="word-break:break-all">'+'</p><button id="a">Ouvrir</button><button id="b">Partager</button><p id="r"></p>');out(t);$('a').onclick=function(){if(/^(https?:|tel:|mailto:|geo:|sms)/i.test(t))go(t);else navigator.clipboard.writeText(t)};$('b').onclick=function(){send(t)}}
function decode(src,w,h){var c=document.createElement('canvas');var k=Math.min(1,1000/Math.max(w,h));c.width=w*k;c.height=h*k;var x=c.getContext('2d');x.drawImage(src,0,0,c.width,c.height);var d=x.getImageData(0,0,c.width,c.height),q=jsQR(d.data,c.width,c.height);return q&&q.data}
var JQ='https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js',QG='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
function makeQR(t){S(QG,function(){box('<div id="qr" style="background:#fff;padding:16px;margin:auto"></div><p>Faites une capture d’écran pour le garder.</p>');new QRCode($('qr'),{text:unescape(encodeURIComponent(t)),width:240,height:240})})}
function ask(q,f){var v=prompt(q);if(v)f(v)}
function beep(freq){close_();window.ac=new (window.AudioContext||window.webkitAudioContext)();var o=ac.createOscillator();o.frequency.value=freq;o.connect(ac.destination);o.start();box('<p class="big">🔊 '+freq+' Hz</p>')}
function book(key,title){box('<h2>'+title+'</h2><input id="n" placeholder="Nom ou article"><input id="m" inputmode="decimal" placeholder="Montant FCFA"><button id="ok">Ajouter</button><div id="z"></div><p id="r" class="big"></p>');var a;try{a=JSON.parse(localStorage.getItem(key))||[]}catch(e){a=[]}function paint(){$('z').innerHTML='';a.forEach(function(x,i){var b=document.createElement('button');b.textContent=x.n+' : '+x.m+' ✕';b.onclick=function(){if(confirm('Supprimer ?')){a.splice(i,1);paint()}};$('z').appendChild(b)});out('Total : '+a.reduce(function(s,x){return s+x.m},0)+' FCFA');localStorage.setItem(key,JSON.stringify(a))}$('ok').onclick=function(){if($('n').value){a.push({n:$('n').value,m:N($('m').value)});$('n').value=$('m').value='';paint()}};paint()}
var X={
"📷 Scanner et QR":[["Scanner un code QR",function(){S(JQ,function(){box('<video id="v" playsinline style="width:100%"></video>');cam('environment',function(v){timer=setInterval(function(){if(v.videoWidth){var r=decode(v,v.videoWidth,v.videoHeight);if(r){close_();found(r)}}},300)})})}],
["Scanner un QR depuis une photo",function(){S(JQ,function(){box('<input type="file" accept="image/*" id="p">');$('p').onchange=function(){var i=new Image();i.onload=function(){var r=decode(i,i.width,i.height);if(r){close_();found(r)}else alert('Aucun QR lisible.')};i.src=URL.createObjectURL(this.files[0])}})}],
["Créer un QR (texte, lien)",function(){ask('Texte ou lien',makeQR)}],
["QR de mon Wi-Fi",function(){ask('Nom du Wi-Fi',function(n){ask('Mot de passe',function(p){makeQR('WIFI:T:WPA;S:'+n+';P:'+p+';;')})})}],
["QR de mon contact",function(){ask('Nom',function(n){ask('Numéro',function(t){makeQR('BEGIN:VCARD\nVERSION:3.0\nFN:'+n+'\nTEL:'+t+'\nEND:VCARD')})})}],
["QR WhatsApp",function(){ask('Numéro avec 225',function(t){makeQR('https://wa.me/'+t.replace(/\D/g,''))})}],
["QR de ma position",function(){pos(function(c){makeQR('https://maps.google.com/?q='+c.latitude+','+c.longitude)})}]],
"🔎 Outils capteurs":[["Loupe",function(){box('<div style="overflow:hidden"><video id="v" playsinline style="width:100%;transform:scale(2.5)"></video></div>');cam('environment')}],
["Miroir",function(){box('<video id="v" playsinline style="width:100%;transform:scaleX(-1)"></video>');cam('user')}],
["Lampe torche",function(){box('<video id="v" playsinline style="width:1px"></video><p class="big">🔦</p>');cam('environment',function(v,s){s.getVideoTracks()[0].applyConstraints({advanced:[{torch:true}]}).catch(function(){alert('Torche non disponible.')})})}],
["Signal SOS lumineux",function(){box('');var i=0,p='101010001110111011100010101000000';timer=setInterval(function(){$('o').style.background=p[i++%p.length]=='1'?'#fff':'#000'},250)}],
["Sonomètre (indicatif)",function(){box('<p id="r" class="big">…</p>');navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){window.st=s;window.ac=new AudioContext();var a=ac.createAnalyser();ac.createMediaStreamSource(s).connect(a);var d=new Uint8Array(a.fftSize);timer=setInterval(function(){a.getByteTimeDomainData(d);var m=0;d.forEach(function(x){m=Math.max(m,Math.abs(x-128))});out('Bruit : '+Math.round(m/1.28)+' %')},200)})}],
["Niveau à bulle",function(){box('<p id="r" class="big">Posez le téléphone à plat</p>');window.ondevicemotion=function(e){var g=e.accelerationIncludingGravity;if(g)out('↔ '+Math.round(g.x*10)/10+'  ↕ '+Math.round(g.y*10)/10+(Math.abs(g.x)<.3&&Math.abs(g.y)<.3?' ✅':''))}}],
["Boussole",function(){box('<p id="r" class="big">Tournez le téléphone</p>');window.ondeviceorientationabsolute=function(e){if(e.alpha!=null)out('🧭 '+Math.round(360-e.alpha)%360+'°')}}],
["Sifflet d’appel",function(){beep(3000)}],["Test du haut-parleur",function(){beep(440)}]],
"💼 Commerce et argent":[["Carnet de dettes clients",function(){book('dettes','Dettes clients')}],["Dépenses du jour",function(){book('depenses','Dépenses')}],["Liste de courses",function(){book('courses','Courses')}],["Recettes de vente",function(){book('ventes','Ventes')}],
["Monnaie à rendre",function(){form(['Prix','Montant reçu'],function(v){return 'À rendre : '+(N(v[1])-N(v[0]))+' FCFA'})}],
["Compter les billets",function(){form(['Nb 10000','Nb 5000','Nb 2000','Nb 1000','Nb 500'],function(v){return 'Total : '+[10000,5000,2000,1000,500].reduce(function(s,b,i){return s+b*N(v[i])},0)+' FCFA'})}],
["Calcul de remise",function(){form(['Prix','Remise %'],function(v){return 'À payer : '+Math.round(N(v[0])*(1-N(v[1])/100))})}],
["Bénéfice et marge",function(){form(['Prix d’achat','Prix de vente','Quantité'],function(v){var g=(N(v[1])-N(v[0]))*N(v[2]||1);return 'Bénéfice : '+g+(N(v[0])?'\nMarge : '+Math.round((v[1]-v[0])/v[0]*100)+' %':'')})}],
["Partager l’addition",function(){form(['Total','Nombre de personnes'],function(v){return 'Chacun : '+Math.ceil(N(v[0])/(N(v[1])||1))})}],
["Tontine",function(){form(['Cotisation','Membres'],function(v){return 'Cagnotte par tour : '+N(v[0])*N(v[1])+'\nDurée : '+N(v[1])+' tours'})}],
["Objectif d’épargne",function(){form(['Objectif','Épargne par mois'],function(v){return Math.ceil(N(v[0])/(N(v[1])||1))+' mois'})}],
["Mensualité d’un prêt",function(){form(['Montant','Taux annuel %','Mois'],function(v){var m=N(v[0]),t=N(v[1])/1200,n=N(v[2])||1;return 'Par mois : '+Math.round(t?m*t/(1-Math.pow(1+t,-n)):m/n)})}],
["Créer un reçu",function(){form(['Client','Article','Montant FCFA'],function(v){var t='REÇU du '+new Date().toLocaleDateString('fr')+'\nClient : '+v[0]+'\nArticle : '+v[1]+'\nMontant : '+v[2]+' FCFA';send(t);return t})}]],
"✨ Pratique":[["WhatsApp sans enregistrer",function(){ask('Numéro (ex : 2250700000000)',function(t){go('https://wa.me/'+t.replace(/\D/g,''))})}],
["Panneau lumineux",function(){ask('Message à afficher',function(t){box('<marquee scrollamount="14" style="font-size:22vh;margin-top:25vh"></marquee>');$('o').querySelector('marquee').textContent=t})}],
["Mot de passe solide",function(){var c='ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%',a=new Uint32Array(14);crypto.getRandomValues(a);found(Array.from(a,function(x){return c[x%c.length]}).join(''))}],
["Calculer un âge",function(){form(['Naissance (AAAA-MM-JJ)'],function(v){return Math.floor((Date.now()-new Date(v[0]))/31557600000)+' ans'})}],
["Jours entre deux dates",function(){form(['Du (AAAA-MM-JJ)','Au (AAAA-MM-JJ)'],function(v){return Math.round((new Date(v[1])-new Date(v[0]))/86400000)+' jours'})}],
["Convertir des unités",function(){form(['Valeur'],function(v){var x=N(v[0]);return x+' km = '+(x*.6214).toFixed(2)+' miles\n'+x+' kg = '+(x*2.2046).toFixed(2)+' livres\n'+x+' °C = '+(x*9/5+32)+' °F'})}],
["Coût du carburant",function(){form(['Distance km','Litres aux 100 km','Prix du litre'],function(v){return Math.round(N(v[0])*N(v[1])/100*N(v[2]))+' FCFA'})}],
["Compteur de clics",function(){box('<button id="ok" class="big" style="height:200px">0</button>');$('ok').onclick=function(){this.textContent=+this.textContent+1;navigator.vibrate&&navigator.vibrate(30)}}],
["Compter les mots",function(){box('<textarea id="n" rows="8"></textarea><p id="r"></p>');$('n').oninput=function(){out((this.value.match(/\S+/g)||[]).length+' mots, '+this.value.length+' caractères')}}],
["Dictée vocale",function(){var R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){alert('Non disponible sur ce navigateur.');return}var r=new R();r.lang='fr-FR';r.onresult=function(e){found(e.results[0][0].transcript)};r.start();box('<p class="big">🎙️ Parlez…</p>')}],
["État de la batterie",function(){navigator.getBattery?navigator.getBattery().then(function(b){alert(Math.round(b.level*100)+' %'+(b.charging?' en charge':''))}):alert('Non disponible.')}],
["Test de connexion",function(){var t=Date.now();fetch('qr.png?'+t,{cache:'no-store'}).then(function(){alert('Connecté : réponse en '+(Date.now()-t)+' ms')}).catch(function(){alert('Pas de connexion.')})}],
["Pile ou face",function(){alert(Math.random()<.5?'Pile':'Face')}]]};
Object.keys(X).forEach(function(k){D[k]=X[k].map(function(x){var id='x'+Object.keys(T).length;T[id]=x[1];return x[0]+'=@'+id}).join('|')});draw();
