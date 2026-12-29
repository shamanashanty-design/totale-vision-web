(function(){
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
  var installed = window.matchMedia('(display-mode: standalone)').matches;
  var ask = null;
  var box = document.createElement('div');
  box.style.cssText = 'max-width:420px;margin:12px auto;text-align:center';
  function button(label, action){
    var b = document.createElement('button');
    b.textContent = label; b.onclick = action;
    b.style.cssText = 'display:block;width:100%;margin:8px 0;padding:14px;border:0;border-radius:12px;background:#5b8cff;color:#fff;font-weight:700;font-size:1rem';
    box.appendChild(b);
  }
  button('🔄 Actualiser l’application Web', function(){ location.reload(); });
  if (!installed) button('📲 Installer l’application Web', function(){
    if (ask) { ask.prompt(); ask = null; return; }
    alert(/iPhone|iPad/i.test(navigator.userAgent)
      ? 'Dans Safari : bouton Partager, puis « Sur l’écran d’accueil ».'
      : 'Dans Google Chrome : menu ⋮, puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».');
  });
  if (!installed && /Android/i.test(navigator.userAgent)) button('🌐 Ouvrir avec Google Chrome', function(){
    location.href = 'intent://' + location.host + location.pathname + '#Intent;scheme=https;package=com.android.chrome;end';
  });
  if (/Android/i.test(navigator.userAgent)) button('⬆️ Mise à jour Android (github.com)', function(){ location.href = 'https://github.com/shamanashanty-design/totale-vision-web/raw/main/totale-vision.apk'; });
  window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); ask = e; });
  document.body.appendChild(box);
})();
