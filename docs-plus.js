/* Documents pro : saisie et signature en plein écran, champs complets, photos et pièces */
(function(){
function el(tag,parent,css,text){var e=document.createElement(tag);if(css)e.style.cssText=css;if(text)e.textContent=text;if(parent)parent.appendChild(e);return e}
function btn(parent,text,fn,css){var b=el('button',parent,'flex-shrink:0;'+(css||''),text);b.type='button';b.onclick=fn;return b}
function plein(){var d=el('div',document.body,'position:fixed;inset:0;z-index:99999;background:#0b1020;color:#fff;display:flex;flex-direction:column;gap:8px;padding:10px;box-sizing:border-box');return d}
function grandTexte(t){var d=plein(),a=el('textarea',d,'flex:1;width:100%;font-size:18px;line-height:1.5;padding:12px;box-sizing:border-box');a.value=t.value;a.placeholder=t.placeholder;
  btn(d,'✅ Terminer',function(){t.value=a.value;d.remove()});a.focus()}
function signer(cv){
  var d=plein(),traits=[],cur=null;el('div',d,'text-align:center','Signez ci-dessous. Tournez le téléphone en horizontal pour plus de place.');
  var c=el('canvas',d,'flex:1;min-height:0;width:100%;background:#fff;border-radius:8px;touch-action:none'),x=c.getContext('2d'),bar=el('div',d,'display:flex;gap:8px');
  function trace(){x.lineWidth=4;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#000';traits.forEach(function(t){x.beginPath();t.forEach(function(p,i){x[i?'lineTo':'moveTo'](p[0]*c.width,p[1]*c.height)});x.stroke()})}
  function taille(){c.width=c.clientWidth;c.height=c.clientHeight;trace()}
  function pt(e){var r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
  c.onpointerdown=function(e){c.setPointerCapture(e.pointerId);cur=[pt(e)];traits.push(cur)};
  c.onpointermove=function(e){if(cur){cur.push(pt(e));trace()}};c.onpointerup=c.onpointercancel=function(){cur=null};
  function fin(){removeEventListener('resize',taille);try{screen.orientation.unlock()}catch(e){}if(document.fullscreenElement)document.exitFullscreen();d.remove()}
  btn(bar,'Effacer',function(){traits=[];taille()},'flex:1');btn(bar,'Annuler',fin,'flex:1');
  btn(bar,'✅ Valider',function(){
    var all=[].concat.apply([],traits);
    if(all.length>1){var xs=all.map(function(p){return p[0]*c.width}),ys=all.map(function(p){return p[1]*c.height}),
      a=Math.max(0,Math.min.apply(0,xs)-6),b=Math.max(0,Math.min.apply(0,ys)-6),w=Math.max.apply(0,xs)-a+6,h=Math.max.apply(0,ys)-b+6,k=Math.min(600/w,180/h),g=cv.getContext('2d');
      /* prévient l'outil que le document est signé */
      var hors={clientX:-9999,clientY:-9999};cv.onpointerdown(hors);cv.onpointermove(hors);cv.onpointerup();
      g.clearRect(0,0,600,180);g.drawImage(c,a,b,w,h,(600-w*k)/2,(180-h*k)/2,w*k,h*k)}
    fin()},'flex:1');
  var f=d.requestFullscreen&&d.requestFullscreen();if(f)f.then(function(){return screen.orientation.lock('landscape')}).catch(function(){});
  addEventListener('resize',taille);taille();
}
var COMMUN={'Votre entreprise':'Adresse complète,E-mail,Site web,RCCM,N° compte contribuable',
  'Personne concernée':'Nom et prénoms,Date et lieu de naissance,Nationalité,Type et n° de pièce d’identité,Profession,Domicile,Téléphone,E-mail de la personne',
  'Document':'Référence,Objet détaillé,Lieu d’établissement,Date d’effet,Échéance ou validité,Nom du signataire,Fonction du signataire'};
var COMMERCE=['Facture et commande','TVA (%),Remise,Acompte versé,Reste à payer,Conditions de règlement,Délai de livraison,Garantie'];
var EMPLOI=['Emploi','Type de contrat,Poste et qualification,Lieu de travail,Horaires,Période d’essai,Salaire de base,Primes et avantages,N° CNPS,Personne à prévenir'];
function lire(f,suite){var i=new Image(),u=URL.createObjectURL(f);i.onload=function(){var k=Math.min(1,1400/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);suite(c.toDataURL('image/jpeg',.85))};i.onerror=function(){alert('Image illisible : '+f.name)};i.src=u}
/* Appareil photo, galerie ou fichiers, au choix */
function choisir(suite){var d=plein();d.style.justifyContent='center';el('b',d,'text-align:center;font-size:18px','Ajouter depuis');
  [['📷 Appareil photo','image/*','environment'],['🖼️ Galerie','image/*'],['📁 Fichiers du téléphone','']].forEach(function(m){
    var i=el('input',d,'display:none');i.type='file';i.accept=m[1];if(m[2])i.setAttribute('capture',m[2]);else i.multiple=true;
    i.onchange=function(){var fs=[].slice.call(i.files);d.remove();suite(fs)};
    btn(d,m[0],function(){i.click()},'padding:18px;font-size:18px')});
  btn(d,'Annuler',function(){d.remove()},'padding:14px')}
window.TVChoisir=choisir;
function enrichir(){
  var o=document.getElementById('o');if(!o)return;
  o.querySelectorAll('textarea:not([data-plus])').forEach(function(t){t.dataset.plus=1;t.style.minHeight='160px';t.style.flexShrink='0';
    var b=btn(o,'⛶ Écrire en plein écran',function(){grandTexte(t)});t.parentNode.insertBefore(b,t.nextSibling)});
  var cv=document.getElementById('sg'),go=document.getElementById('go1'),wa=document.getElementById('wa');
  if(!cv||!go||cv.dataset.plus)return;cv.dataset.plus=1;cv.style.flexShrink='0';
  var sb=btn(cv.parentNode,'⛶ Signer en plein écran',function(){signer(cv)});cv.parentNode.insertBefore(sb,cv);
  var titre=(o.querySelector('h2')||{}).textContent||'',groupes=Object.keys(COMMUN).map(function(k){return[k,COMMUN[k]]});
  if(/Facture|Devis|Bon |Reçu|Quittance/.test(titre))groupes.push(COMMERCE);
  if(/Contrat|Attestation|Certificat|paie|Promesse|candidat|emploi|CV|mission/i.test(titre))groupes.push(EMPLOI);
  var zone=el('div',null,'display:flex;flex-direction:column;gap:8px;flex-shrink:0'),champs=[];
  groupes.forEach(function(g){var s=el('details',zone,'border:1px solid #445;border-radius:10px;padding:8px');el('summary',s,'font-weight:bold;padding:6px','➕ '+g[0]);
    g[1].split(',').forEach(function(n){var i=el('input',s,'width:100%;box-sizing:border-box;margin-top:6px');i.placeholder=n;champs.push([g[0],i])})});
  var photos=[],s=el('details',zone,'border:1px solid #445;border-radius:10px;padding:8px');el('summary',s,'font-weight:bold;padding:6px','📷 Photos et pièces jointes');
  var vues=el('div',null,'display:flex;flex-wrap:wrap;gap:8px;margin-top:8px');
  function montrer(){vues.innerHTML='';photos.forEach(function(p,n){var v=el('div',vues,'width:90px;text-align:center;font-size:12px');if(p.url)el('img',v,'width:90px;height:90px;object-fit:cover;border-radius:6px').src=p.url;else el('div',v,'height:90px;overflow:hidden;word-break:break-all;border:1px solid #445;border-radius:6px','📄 '+p.nom);el('div',v,'',p.type);btn(v,'✕',function(){photos.splice(n,1);montrer()},'width:100%;padding:4px;min-height:0')})}
  [['🪪 Photo d’identité','Photo d’identité'],['🧍 Photo entière','Photo entière'],['📎 Autres documents','Pièce jointe']].forEach(function(t){
    btn(s,t[0],function(){choisir(function(fs){fs.forEach(function(f){
      if(/^image\//.test(f.type))lire(f,function(url){photos.push({type:t[1],url:url,nom:f.name});montrer()});else{photos.push({type:t[1],file:f,nom:f.name});montrer()}})})},'width:100%;margin-top:6px')});
  s.appendChild(vues);
  go.parentNode.insertBefore(zone,go);
  /* ajoute les champs et les photos au document créé */
  function avec(action){var li=document.getElementById('li'),avant=li.value,dernier='',lignes=[];
    champs.forEach(function(c){var v=c[1].value.trim();if(!v)return;if(c[0]!==dernier){dernier=c[0];lignes.push('— '+dernier.toUpperCase()+' —')}lignes.push((c[1].placeholder+' : '+v).replace(/;/g,','))});
    li.value=lignes.concat(avant).join('\n');try{action()}finally{li.value=avant}}
  var creer=go.onclick,envoyer=wa.onclick;
  go.onclick=function(){var p=window.print;window.print=function(){window.print=p;
      var pp=document.getElementById('pp');photos.forEach(function(f){if(!f.url){var l=document.createElement('p');l.textContent='Pièce jointe à part : '+f.nom;pp.appendChild(l);return}var w=f.type==='Photo d’identité'?'35mm':f.type==='Photo entière'?'80mm':'100%';
        pp.insertAdjacentHTML('beforeend','<div style="display:inline-block;width:'+w+';margin:4mm;vertical-align:top;page-break-inside:avoid"><img style="width:100%" src="'+f.url+'"><div>'+f.type+'</div></div>')});
      setTimeout(function(){p.call(window)},300)};
    avec(creer)};
  wa.onclick=function(){avec(envoyer)};
  btn(s,'📤 Partager les photos et fichiers',function(){
    if(!photos.length)return alert('Ajoutez d’abord une photo.');
    Promise.all(photos.map(function(p,n){return p.file?Promise.resolve(p.file):fetch(p.url).then(function(r){return r.blob()}).then(function(b){return new File([b],p.type.replace(/\W+/g,'-')+'-'+(n+1)+'.jpg',{type:'image/jpeg'})})}))
      .then(function(files){if(!navigator.canShare||!navigator.canShare({files:files}))throw 0;return navigator.share({files:files,title:titre})})
      .catch(function(e){if(!e||e.name!=='AbortError')alert('Partage impossible pour ces fichiers sur cet appareil. Envoyez-les depuis vos fichiers.')})},'width:100%;margin-top:6px');
}
var ancien=window.box;
if(ancien)window.box=function(h){ancien(h);setTimeout(enrichir,0)};
})();
