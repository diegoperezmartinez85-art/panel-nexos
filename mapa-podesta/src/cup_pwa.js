/* Copa Nexos: instalable + actualizaciones */
(function(){
  const VER='1.9.8';
  window.NX_CUP_VER=VER;
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  let deferred=null;
  const css=`#nxp-bar{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:100004;display:none;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;background:linear-gradient(180deg,rgba(17,24,39,.97),rgba(8,12,26,.97));border:1px solid rgba(251,191,36,.45);box-shadow:0 0 24px rgba(251,191,36,.2),0 16px 40px rgba(0,0,0,.55);font-family:'Outfit',system-ui,sans-serif;color:#f1f5f9;max-width:460px;margin:0 auto;animation:nxeUp .38s cubic-bezier(.2,.9,.3,1)}
  #nxp-bar.on{display:flex}#nxp-bar img{width:44px;height:44px;border-radius:12px}
  #nxp-bar .i{flex:1;min-width:0}#nxp-bar .t{font-weight:900;font-size:14.5px}#nxp-bar .s{font-size:11.5px;color:#94a3b8;margin-top:2px;line-height:1.3}
  #nxp-bar .go{height:40px;padding:0 16px;border:0;border-radius:12px;font:900 13px 'Outfit',sans-serif;color:#1a1204;background:linear-gradient(180deg,#fde047,#f59e0b);cursor:pointer;white-space:nowrap}
  #nxp-bar .no{width:30px;height:30px;border-radius:50%;border:0;background:rgba(255,255,255,.06);color:#94a3b8;font-size:16px;cursor:pointer;flex:0 0 30px}
  #pwa-guia-instalacion{display:none!important}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const bar=document.createElement('div');bar.id='nxp-bar';
  bar.innerHTML='<img src="cup-icon2-192.png" alt=""><div class="i"><div class="t"></div><div class="s"></div></div><button class="go"></button><button class="no" aria-label="Cerrar">×</button>';
  document.addEventListener('DOMContentLoaded',()=>document.body.appendChild(bar));if(document.body)document.body.appendChild(bar);
  let mode='';
  function show(m,t,s,btn){mode=m;bar.querySelector('.t').textContent=t;bar.querySelector('.s').textContent=s;const g=bar.querySelector('.go');g.textContent=btn||'';g.style.display=btn?'':'none';bar.classList.add('on');}
  function hide(){bar.classList.remove('on')}
  bar.querySelector('.no').onclick=()=>{hide();if(mode==='inst')try{localStorage.setItem('nx_cup_inst_later',Date.now())}catch(e){}};
  bar.querySelector('.go').onclick=async()=>{
    if(mode==='upd'){try{const r=await navigator.serviceWorker.getRegistration();if(r&&r.waiting)r.waiting.postMessage('skip')}catch(e){}setTimeout(()=>location.reload(),300);return}
    if(mode==='inst'&&deferred){hide();deferred.prompt();try{const c=await deferred.userChoice;if(c.outcome==='accepted')localStorage.setItem('nx_cup_installed','1')}catch(e){}deferred=null;}
  };

  // ── servicio sin conexión ──
  if('serviceWorker' in navigator){
    window.addEventListener('load',()=>{
      navigator.serviceWorker.register('cup-sw.js',{scope:'./onlinecup.html'}).then(reg=>{
        setInterval(()=>reg.update().catch(()=>{}),30*60e3);
        document.addEventListener('visibilitychange',()=>{if(!document.hidden)reg.update().catch(()=>{})});
      }).catch(()=>{});
    });
  }

  // ── aviso de versión nueva ──
  const enPartido=()=>{try{return typeof gameMode!=='undefined'&&document.getElementById('mundial-estadio')&&document.getElementById('mundial-estadio').style.display==='flex'}catch(e){return false}};
  let pend=null;
  let first=true;
  function check(){const wasFirst=first;first=false;
    fetch('cup-version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(d=>{
      const nv=x=>String(x).split('.').map(n=>+n||0),gt=(a,b)=>{a=nv(a);b=nv(b);for(let i=0;i<3;i++){if((a[i]||0)!==(b[i]||0))return (a[i]||0)>(b[i]||0)}return false};
      if(d&&d.v&&gt(d.v,VER)&&wasFirst&&!enPartido()){try{if(sessionStorage.getItem('nx_heal')!==d.v){const u0=location.pathname+'?v='+d.v+'&t='+Date.now();fetch(u0,{cache:'no-store'}).then(r=>r.text()).then(t=>{if(t.indexOf("VER='"+d.v+"'")<0){first=true;setTimeout(check,20000);return;}sessionStorage.setItem('nx_heal',d.v);window.nxToast&&nxToast('Actualizando','Cargando la versión '+d.v+'…');
        Promise.resolve().then(async()=>{try{const r=await navigator.serviceWorker.getRegistration();if(r)await r.update()}catch(e){}try{const ks=await caches.keys();await Promise.all(ks.filter(k=>/^cup-v/.test(k)).map(k=>caches.delete(k)))}catch(e){}location.replace(u0);});}).catch(()=>{first=true;setTimeout(check,20000);});return;}}catch(e){}}
      if(d&&d.v&&gt(d.v,VER)){pend=d.v;if(!enPartido())show('upd','Nueva versión '+d.v,'Mejoras y arreglos listos. Tarda un segundo.','ACTUALIZAR');}
    }).catch(()=>{});
  }
  setTimeout(check,1500);setInterval(check,20*60e3);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
  setInterval(()=>{if(pend&&!enPartido()&&!bar.classList.contains('on'))show('upd','Nueva versión '+pend,'Mejoras y arreglos listos. Tarda un segundo.','ACTUALIZAR')},5000);

  // ── instalar ──
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;offer();});
  window.addEventListener('appinstalled',()=>{try{localStorage.setItem('nx_cup_installed','1')}catch(e){}hide();window.nxToast&&nxToast('¡Listo!','Copa Nexos quedó instalada en tu pantalla de inicio.');});
  function offer(){
    if(standalone)return;
    try{if(localStorage.getItem('nx_cup_installed'))return;const l=+localStorage.getItem('nx_cup_inst_later')||0;if(Date.now()-l<3*864e5)return;}catch(e){}
    const wait=setInterval(()=>{
      const host=document.getElementById('mundial-seleccion');const m=document.getElementById('nxe-m');
      if(!host||!host.offsetParent||(m&&m.classList.contains('on'))||bar.classList.contains('on'))return;
      clearInterval(wait);
      if(deferred)show('inst','Instalá Copa Nexos','Jugá desde tu pantalla de inicio, a pantalla completa y sin barra del navegador.','INSTALAR');
      else if(ios)show('inst','Instalá Copa Nexos','En Safari tocá Compartir y después "Agregar a inicio".','');
    },1500);
  }
  if(ios)setTimeout(offer,3000);
  // ── listo: sacar la pantalla de carga ──
  function bootOff(){const b=document.getElementById('nx-boot');if(b&&window.__nxErr&&__nxErr.length&&!b.dataset.err){b.dataset.err=1;b.querySelector('.t').textContent='Algo falló al cargar';b.querySelector('small').textContent='Error: '+__nxErr.slice(0,2).join(' | ');const k=document.createElement('button');k.textContent='REINTENTAR';k.onclick=()=>location.replace(location.pathname+'?v='+Date.now());const c=document.createElement('button');c.textContent='Seguir igual';c.style.background='rgba(255,255,255,.12)';c.style.color='#fff';c.onclick=()=>b.remove();b.querySelector('.bar').remove();b.appendChild(k);b.appendChild(c);return;}if(b&&!b.dataset.err){b.style.transition='opacity .3s';b.style.opacity='0';setTimeout(()=>b.remove(),320);}}
  if(document.readyState==='complete')setTimeout(bootOff,150);else window.addEventListener('load',()=>setTimeout(bootOff,150));setTimeout(bootOff,4000);
  window.nxInstalarCup=()=>{if(deferred){mode='inst';bar.querySelector('.go').click()}else if(ios)show('inst','Instalá Copa Nexos','En Safari tocá Compartir y después "Agregar a inicio".','');else show('inst','Instalá Copa Nexos','Abrí el menú del navegador (⋮) y elegí "Instalar aplicación".','');};
})();
