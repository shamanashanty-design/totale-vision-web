(function(){
var C={
'🟢 Débutant':{'Salutations':'Bonjour|Bonsoir|Comment allez-vous ?|Je vais bien, merci|Au revoir|Merci beaucoup','Se présenter':'Je m’appelle Awa|Comment vous appelez-vous ?|J’habite à Abidjan|J’ai vingt ans|Enchanté','Nombres':'Un, deux, trois|Quatre, cinq, six|Sept, huit, neuf, dix|Vingt, trente, cinquante|Cent, mille','Famille':'Mon père|Ma mère|Mon frère et ma sœur|J’ai deux enfants|Voici ma famille','Manger et boire':'J’ai faim|J’ai soif|De l’eau, s’il vous plaît|Le riz est bon|Je voudrais du poisson','Temps':'Aujourd’hui|Demain|Hier|Quelle heure est-il ?|À lundi','Couleurs et corps':'Rouge, bleu, vert|Noir et blanc|La tête et les mains|J’ai mal au ventre'},
'🟡 Intermédiaire':{'Au marché':'Combien coûte ceci ?|C’est trop cher, faites-moi un prix|Avez-vous la monnaie ?|Je vais en prendre deux kilos','Transport':'Où se trouve la gare routière ?|Combien pour aller au Plateau ?|Arrêtez-vous ici, s’il vous plaît|Tournez à gauche après le carrefour','Santé':'J’ai de la fièvre depuis deux jours|Où est la pharmacie la plus proche ?|Combien de fois par jour faut-il le prendre ?|J’ai besoin d’un médecin','Restaurant et hôtel':'Avez-vous une chambre libre ?|L’addition, s’il vous plaît|Que me conseillez-vous ?|La chambre est-elle climatisée ?','Téléphone':'Je ne vous entends pas bien|Pouvez-vous me rappeler plus tard ?|J’ai perdu mon téléphone|Envoyez-moi un message','Urgences':'Aidez-moi, s’il vous plaît|Appelez la police|Il y a eu un accident|On m’a volé mon sac'},
'🟠 Moyen':{'Raconter':'La semaine dernière, je suis allé voir mes parents au village|Quand je suis arrivé, tout le monde était déjà parti|J’ai travaillé ici pendant trois ans','Projets':'L’année prochaine, je voudrais ouvrir un commerce|Si j’avais plus d’argent, je voyagerais|Nous devons en parler avant de décider','Opinions':'À mon avis, c’est une bonne idée|Je ne suis pas d’accord avec vous|Cela dépend de la situation','Emploi':'Je cherche un emploi dans la vente|Quelles sont les missions du poste ?|Je suis disponible immédiatement|J’ai de l’expérience avec les clients','Démarches':'Je voudrais ouvrir un compte bancaire|Quels documents dois-je fournir ?|Combien de temps faut-il attendre ?'},
'🔴 Expert':{'Négocier':'Nous pourrions accepter ces conditions à condition que les délais soient respectés|Votre proposition est intéressante, mais elle mérite d’être précisée|Trouvons un compromis qui satisfasse les deux parties','Débattre':'Bien que cet argument soit solide, il ne tient pas compte de tous les faits|Il convient de distinguer la cause de la conséquence|Pour conclure, les avantages l’emportent sur les risques','Affaires':'Notre chiffre d’affaires a progressé grâce à de nouveaux partenariats|Je vous prie de trouver ci-joint notre offre commerciale|Nous restons à votre disposition pour tout renseignement','Société':'La protection des données personnelles est devenue un enjeu majeur|Le changement climatique affecte directement l’agriculture|L’accès à l’éducation favorise le développement','Sagesse':'Petit à petit, l’oiseau fait son nid|Mieux vaut prévenir que guérir|L’union fait la force'}};
var lire=function(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
function note(k,c,v){var o=lire(k);o[c]=v;try{localStorage.setItem(k,JSON.stringify(o))}catch(e){}}
var player=new Audio(),moteur,micro=window.repete,serie=0;
function attendre(ms){return new Promise(function(r){setTimeout(r,ms)})}
function jouer(src){return new Promise(function(r){player.src=src;player.onended=player.onerror=function(){r()};player.play().catch(function(){st('Touchez 🔊 Écouter.');r()})})}
var ES={'zh-CN':'cmn','zh-TW':'cmn',no:'nb'};
window.robot=function(x,tag){st('Voix de secours…');moteur=moteur||import('./tts/espeak-ng.js').then(function(m){return m.default});
return moteur.then(function(f){return f({arguments:['-w','o.wav','-s',$('lent').checked?'110':'150','-v',ES[tag]||base(tag),x]})}).then(function(e){var w=e.FS.readFile('o.wav');if(w.length<100)throw 0;st('🔊 Voix de secours.');return jouer(URL.createObjectURL(new Blob([w],{type:'audio/wav'})))}).catch(function(){moteur=null;st('Aucune voix gratuite pour '+nom(b.value)+' : utilisez « Enregistrer la prononciation ».')})};
function voix(){return new Promise(function(r){var v=speechSynthesis.getVoices();if(v.length)return r(v);var f=function(){r(speechSynthesis.getVoices())};speechSynthesis.onvoiceschanged=f;setTimeout(f,1200)})}
window.speak=function(){var s=lire('sons')[cle()];if(s){st('🔊 Voix enregistrée.');return jouer(s)}
var x=result();if(!x)return Promise.resolve();var tag=b.value.indexOf('x-')==0?'fr-FR':b.value;
if(window.Moteur){Moteur.parler(x,regions[tag]||tag);return attendre(1500+x.length*90)}
if(!window.speechSynthesis)return robot(x,tag);
return voix().then(function(vs){var p=tag.split('-')[0],v=vs.filter(function(v){return v.lang.toLowerCase().split(/[-_]/)[0]==p}).sort(function(v){return v.lang.replace('_','-')==tag?-1:1})[0];if(!v)return robot(x,tag);
speechSynthesis.cancel();return new Promise(function(res){var m=x.match(/[^.!?;。]+[.!?;。]*/g)||[x],i=0,parti=false,fini=false;
function secourir(){if(fini)return;fini=true;speechSynthesis.cancel();robot(x,tag).then(res)}
function suite(){if(fini)return;if(i>=m.length){fini=true;return res()}var u=new SpeechSynthesisUtterance(m[i++]);u.lang=v.lang;u.voice=v;u.rate=$('lent').checked?.6:.95;u.onstart=function(){parti=true;st('🔊 Lecture en '+nom(b.value))};u.onend=suite;u.onerror=function(e){if(e.error=='canceled'||e.error=='interrupted'){fini=true;res()}else secourir()};speechSynthesis.speak(u)}
setTimeout(suite,150);setTimeout(function(){if(!parti)secourir()},3500)})})};
function traduit(p){if(base(a.value)!='fr')a.value='fr-FR';t.value=p;var k=cle(),c=carnet()[k]||lire('cache')[k];if(c)return Promise.resolve(c);
if(base(b.value)=='fr')return Promise.resolve(p);
if(locales.indexOf(b.value)>=0||b.value.indexOf('x-')==0||!navigator.onLine)return Promise.reject(0);
return fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(p)+'&langpair='+encodeURIComponent('fr|'+base(b.value))).then(function(r){return r.json()}).then(function(d){if(+d.responseStatus!==200||d.quotaFinished)throw 0;var z=document.createElement('textarea');z.innerHTML=d.responseData.translatedText;note('cache',k,z.value);return z.value})}
function une(p){return traduit(p).then(function(x){show(x);st('📖 '+p);note('fait',b.value+'|'+p,1);return speak()}).catch(function(){show(p+'\nPas de traduction ici : bouton Google, ou carnet et enregistrement.',true);st('Traduction indisponible pour cette phrase.')})}
function vider(titre){serie++;$('learn').innerHTML='';var h=document.createElement('h2');h.textContent=titre+' — '+nom(b.value);$('learn').appendChild(h)}
function bouton(x,f){var k=document.createElement('button');k.textContent=x;k.onclick=f;$('learn').appendChild(k)}
function niveaux(titre,f){vider(titre);Object.keys(C).forEach(function(n){bouton(n,function(){f(n)})})}
function toutes(n){return Object.keys(C[n]).map(function(u){return C[n][u]}).join('|').split('|')}
function avance(l){var f=lire('fait');return Math.round(100*l.filter(function(p){return f[b.value+'|'+p]}).length/l.length)+' %'}
function unite(n,u){var l=C[n][u].split('|');vider(u);bouton('▶️ Écouter toute la leçon',function(){var moi=++serie;l.reduce(function(q,p){return q.then(function(){if(moi==serie)return une(p).then(function(){return attendre(900)})})},Promise.resolve())});bouton('⏹️ Arrêter',function(){serie++;speechSynthesis&&speechSynthesis.cancel();player.pause()});l.forEach(function(p){bouton(p,function(){serie++;une(p)})});bouton('⬅️ Autres leçons',function(){cours(n)})}
function cours(n){vider(n+' · '+avance(toutes(n)));Object.keys(C[n]).forEach(function(u){bouton(u+' · '+avance(C[n][u].split('|')),function(){unite(n,u)})})}
var bons=0,total=0;
function question(n){var l=toutes(n).sort(function(){return Math.random()-.5}).slice(0,4),bonne=l[Math.floor(Math.random()*4)];vider('Quiz · '+bons+'/'+total);
traduit(bonne).then(function(x){show(x);bouton('🔊 Réécouter',function(){speak()});l.forEach(function(p){bouton(p,function(){total++;if(p==bonne){bons++;st('✅ Bravo !')}else st('❌ C’était : '+bonne);setTimeout(function(){question(n)},1800)})});speak()}).catch(function(){st('Quiz impossible dans cette langue sans traduction.')})}
function exercice(n){var l=toutes(n),p=l[Math.floor(Math.random()*l.length)];vider('Répéter après moi');bouton('🔊 Écouter encore',function(){speak()});bouton('🎯 Parler maintenant',function(){micro()});bouton('➡️ Phrase suivante',function(){exercice(n)});une(p)}
window.lecon=function(){niveaux('Leçons',cours)};
window.quiz=function(){niveaux('Quiz',function(n){bons=total=0;question(n)})};
window.repete=function(){niveaux('Répéter après moi',exercice)};
window.jour=function(){niveaux('Phrase du jour',function(n){var l=toutes(n);vider('Phrase du jour');une(l[Math.floor(Date.now()/864e5)%l.length])})};
window.__cours={C:C,cours:cours,unite:unite,question:question,exercice:exercice,une:une};
})();
