/* NX Play: botón JUGAR siempre a mano, selector de modos de un toque, desafíos virales y revancha */
(function(){
  const URL0=location.origin+location.pathname;
  const MODES=[
    {id:'carrera',   e:'⭐', n:'Modo Carrera',      d:'De la cantera a la cima: fichajes, selección y Balón Dorado', u:'fechas'},
    {id:'online',    e:'🌐', n:'Online 1 vs 1',     d:'Penales contra gente real. Apostás 10 🪙', u:'goles'},
    {id:'clasico',   e:'🏆', n:'Copa Clásica',      d:'Tiros libres con barrera. Suma al ranking', u:'puntos', rk:'clasico'},
    {id:'penales',   e:'🧤', n:'Tanda de penales',  d:'Pateás y atajás contra la máquina',        u:'goles',  rk:'nx_futbol_record_penales'},
    {id:'timeattack',e:'⏱️', n:'Contrarreloj',      d:'Todos los goles que puedas a tiempo',      u:'puntos', rk:'nx_futbol_record_timeattack'},
    {id:'survival',  e:'❤️', n:'Supervivencia',     d:'Cada error te saca una vida',              u:'puntos', rk:'nx_futbol_record_survival'},
    {id:'dianas',    e:'🎯', n:'Diana loca',        d:'Rompé las dianas que se mueven',           u:'puntos', rk:'nx_futbol_record_dianas'},
    {id:'local2p',   e:'👥', n:'Duelo en un celu',  d:'Dos jugadores: uno patea, otro ataja',     u:'goles'}
  ];
  const M=id=>MODES.find(m=>m.id===id)||MODES[1];
  const rec=m=>{try{if(m.rk==='clasico')return (typeof mundialRecord!=='undefined'?mundialRecord:0)||0;return m.rk?+(localStorage.getItem(m.rk)||0):null}catch(e){return null}};
  const curMode=()=>{try{return gameMode}catch(e){return 'clasico'}};
  let selCarrera=false;const barMode=()=>selCarrera?'carrera':curMode();

  const css=`
  #nxl-bar{position:fixed;left:0;right:0;bottom:0;z-index:9990;display:none;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:linear-gradient(180deg,rgba(6,11,24,0),rgba(6,11,24,.92) 30%);font-family:'Outfit',system-ui,sans-serif}
  #nxl-bar.on{display:block}
  #nxl-bar .in{display:flex;gap:10px;max-width:520px;margin:0 auto}
  #nxl-mode{flex:1;min-width:0;display:flex;align-items:center;gap:10px;height:62px;padding:0 12px;border-radius:18px;border:1px solid rgba(255,255,255,.12);background:linear-gradient(180deg,rgba(30,41,59,.95),rgba(15,23,42,.97));color:#e2e8f0;text-align:left;cursor:pointer;box-shadow:0 10px 26px rgba(0,0,0,.45)}
  #nxl-mode .e{font-size:26px}
  #nxl-mode .t{font:900 14px 'Outfit',sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #nxl-mode .s{font:700 10.5px 'Outfit',sans-serif;color:#22d3ee;letter-spacing:.5px}
  #nxl-go{flex:0 0 132px;height:62px;border:0;border-radius:18px;font:900 21px 'Outfit',sans-serif;letter-spacing:1.5px;color:#06210f;background:linear-gradient(180deg,#4ade80,#16a34a);box-shadow:0 0 0 2px rgba(74,222,128,.35),0 12px 28px rgba(22,163,74,.45),inset 0 -4px 0 rgba(0,0,0,.18);cursor:pointer;animation:nxlPulse 1.8s ease-in-out infinite}
  #nxl-go:active{transform:scale(.95)}
  @keyframes nxlPulse{50%{box-shadow:0 0 0 7px rgba(74,222,128,.12),0 12px 28px rgba(22,163,74,.55),inset 0 -4px 0 rgba(0,0,0,.18)}}
  #mundial-seleccion{padding-bottom:110px!important}
  #btn-empezar-mundial{display:none!important}
  body.nxl-on #achievement-toast-container{bottom:110px!important}
  .nxl-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .nxl-tile{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-height:112px;padding:12px;border-radius:18px;border:1px solid rgba(255,255,255,.09);background:linear-gradient(180deg,rgba(30,41,59,.8),rgba(15,23,42,.9));color:#f1f5f9;text-align:left;cursor:pointer;font-family:'Outfit',sans-serif;transition:transform .12s}
  .nxl-tile:active{transform:scale(.96)}
  .nxl-tile.big{grid-column:span 2;min-height:96px;background:linear-gradient(110deg,rgba(14,165,233,.30),rgba(124,58,237,.30));border-color:rgba(56,189,248,.5)}
  .nxl-tile.sel{border-color:#4ade80;box-shadow:0 0 0 1px #4ade80,0 0 18px rgba(74,222,128,.25)}
  .nxl-tile .e{font-size:28px;line-height:1}
  .nxl-tile .t{font-weight:900;font-size:15px;margin-top:4px}
  .nxl-tile .d{font-size:11px;color:#94a3b8;line-height:1.3}
  .nxl-tile .r{margin-top:auto;font-size:10.5px;font-weight:800;color:#fde68a}
  .nxl-tile .tag{position:absolute;top:10px;right:10px;padding:3px 8px;border-radius:8px;font:900 9.5px 'Outfit',sans-serif;letter-spacing:.8px;background:#ef4444;color:#fff}
  #gameover-btn-primary{font-size:17px!important;font-weight:900!important;letter-spacing:1px!important;padding:15px!important;max-width:260px!important;width:100%!important;border-radius:16px!important;background:linear-gradient(180deg,#4ade80,#16a34a)!important;color:#06210f!important;border:0!important;box-shadow:0 10px 24px rgba(22,163,74,.4)!important;animation:nxlPulse 1.8s ease-in-out infinite}
  #gameover-btn-share{font-size:14px!important;padding:14px!important;max-width:260px!important;background:linear-gradient(180deg,#fb923c,#ea580c)!important;box-shadow:0 10px 24px rgba(234,88,12,.35)!important}
  .nxl-reto{margin:2px 0 14px;padding:14px;border-radius:18px;background:linear-gradient(110deg,rgba(234,88,12,.25),rgba(124,58,237,.25));border:1px solid rgba(251,146,60,.5);text-align:center}
  .nxl-reto .big{font:900 44px 'Outfit',sans-serif;color:#fde68a;text-shadow:0 0 22px rgba(251,191,36,.5);line-height:1.1}
  .nxl-reto .u{font-size:12px;color:#fed7aa;font-weight:800;letter-spacing:1px}
  `;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  // ── barra JUGAR ──
  const bar=document.createElement('div');bar.id='nxl-bar';
  bar.innerHTML='<div class="in"><button id="nxl-mode"><span class="e"></span><span style="min-width:0"><div class="t"></div><div class="s">CAMBIAR MODO ▾</div></span></button><button id="nxl-go">JUGAR ▶</button></div>';
  document.body.appendChild(bar);
  bar.querySelector('#nxl-mode').onclick=openModes;
  bar.querySelector('#nxl-go').onclick=()=>play(barMode());

  function setMode(id,silent){
    try{
      if(id==='carrera'){selCarrera=true;localStorage.setItem('nx_last_mode',id);paint();return;}
      selCarrera=false;
      if(silent){gameMode=id;document.querySelectorAll('.game-mode-card').forEach(c=>c.classList.remove('selected'));const c=document.getElementById('mode-card-'+id);if(c)c.classList.add('selected');}
      else window.seleccionarModo(id);
      localStorage.setItem('nx_last_mode',id);
    }catch(e){}
    paint();
  }
  function play(id){
    if(id==='carrera'){setMode('carrera',true);try{window.nxModalClose&&window.nxModalClose()}catch(e){}if(window.nxCarrera)window.nxCarrera.open();return;}
    try{window.nxCarrera&&window.nxCarrera.cancel()}catch(e){}
    setMode(id,true);
    try{window.nxModalClose&&window.nxModalClose()}catch(e){}
    try{typeof triggerHaptic==='function'&&triggerHaptic('medium')}catch(e){}
    setTimeout(()=>{try{window.iniciarEstadioJuego()}catch(e){}},60);
  }
  function paint(){
    const m=M(barMode());bar.querySelector('#nxl-mode .e').textContent=m.e;bar.querySelector('#nxl-mode .t').textContent=m.n;
    try{const o=dGet();bar.querySelector('#nxl-mode .s').innerHTML=(!o.done&&o.tries<3?'<b style="color:#fb923c">● DESAFÍO DEL DÍA</b> · ':'')+'CAMBIAR MODO ▾';}catch(e){}
  }
  function flash(){const el=bar.querySelector('#nxl-mode');if(!el)return;el.animate([{transform:'scale(1)'},{transform:'scale(1.05)',borderColor:'#4ade80'},{transform:'scale(1)'}],{duration:350});}
  function openModes(){
    if(!window.nxModal)return;
    const cur=barMode();
    let h='<h3>¿A qué jugás?</h3><div class="sub">Elegí el modo y después tocá JUGAR.</div><div class="nxl-grid">'+dailyTile()+ligaTile()+(window.nxFestejos?'<button class="nxl-tile big" id="nxl-fest"><span class="e">🎉</span><span class="t">Mis festejos</span><span class="d">Elegí cómo festejás tus goles: avioncito, SIUUU, corazón…</span></button>':'');
    MODES.forEach((m,i)=>{const r=rec(m);h+='<button class="nxl-tile'+(i===0?' big':'')+(m.id===cur?' sel':'')+'" data-m="'+m.id+'">'+(i===0?'<span class="tag">NUEVO</span>':i===1?'<span class="tag" style="background:#0ea5e9">EN VIVO</span>':'')+'<span class="e">'+m.e+'</span><span class="t">'+m.n+'</span><span class="d">'+m.d+'</span>'+(r?'<span class="r">Tu récord: '+r+'</span>':'')+'</button>'});
    h+='</div>';
    window.nxModal(h);
    {const dt=document.getElementById('nxl-daily');if(dt)dt.onclick=()=>{try{window.nxModalClose&&window.nxModalClose()}catch(e){}startDaily();};const lt=document.getElementById('nxl-liga');if(lt)lt.onclick=openLiga;const fb=document.getElementById('nxl-fest');if(fb)fb.onclick=()=>window.nxFestejos();}
    document.querySelectorAll('.nxl-tile:not(#nxl-daily):not(#nxl-liga):not(#nxl-fest)').forEach(b=>b.onclick=()=>{setMode(b.dataset.m,true);try{typeof playSound==='function'&&playSound('tap');typeof triggerHaptic==='function'&&triggerHaptic('light')}catch(e){}try{window.nxModalClose&&window.nxModalClose()}catch(e){}flash();});
  }
  window.nxElegirModo=openModes;
  // ── desafío del día: el mismo para todos, 3 intentos, se comparte ──
  const dk=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  function dailyDef(){const k=dk();let h=0;for(const ch of k)h=(h*31+ch.charCodeAt(0))>>>0;const mode='clasico';
    const target=[450,600,600,750,900][(h>>>3)%5];return {k,mode,target,n:k.slice(8)+'/'+k.slice(5,7)};}
  const DST='nx_daily_v1';const dGet=()=>{try{const o=JSON.parse(localStorage.getItem(DST)||'{}');return o.k===dailyDef().k?o:{k:dailyDef().k,tries:0,best:0,done:0,scores:[]}}catch(e){return {k:dailyDef().k,tries:0,best:0,done:0,scores:[]}}};
  const dSet=o=>{try{localStorage.setItem(DST,JSON.stringify(o))}catch(e){}};
  let dailyActive=false,dailyShareNext=false;
  function dailyTile(){const d=dailyDef(),o=dGet(),m=M(d.mode);const left=3-o.tries;
    const st=o.done?'✅ Superado con '+o.best+' · '+(o.scores.length)+'.º intento':left>0?'Te quedan '+left+' intento'+(left>1?'s':'')+(o.tries?' · mejor: '+o.best:''):'❌ Sin intentos · mejor: '+o.best;
    return '<button class="nxl-tile big" id="nxl-daily" style="background:linear-gradient(110deg,rgba(234,88,12,.28),rgba(250,204,21,.18));border-color:rgba(251,191,36,.6)"><span class="tag" style="background:#ea580c">HOY '+d.n+'</span><span class="e">📅</span><span class="t">Desafío del día</span><span class="d">Hacé '+d.target+' '+m.u+' o más en '+m.n+'. El mismo desafío para todos.</span><span class="d" style="color:#fde68a;font-weight:800">'+st+'</span></button>';}
  function startDaily(){const d=dailyDef(),o=dGet();if(o.done||o.tries>=3){shareDaily();return;}dailyActive=true;play(d.mode);}
  function dailyCard(d,o,streak){const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');
    const g=x.createRadialGradient(540,380,80,540,600,900);g.addColorStop(0,o.done?'#3b2a08':'#1e2b52');g.addColorStop(1,'#050914');x.fillStyle=g;x.fillRect(0,0,1080,1350);
    x.textAlign='center';x.fillStyle='#fbbf24';x.font='900 44px Outfit, Arial, sans-serif';x.fillText('D E S A F Í O   D E L   D Í A',540,150);
    x.fillStyle='#cbd5e1';x.font='800 40px Outfit, Arial, sans-serif';x.fillText(d.n+' · '+M(d.mode).n,540,215);
    x.font='120px Arial';x.fillText([0,1,2].map(i=>o.scores[i]==null?'⬜':o.scores[i]>=d.target?'🟩':'🟥').join(' '),540,420);
    x.fillStyle=o.done?'#4ade80':'#f87171';x.font='900 230px Outfit, Arial Black, sans-serif';x.fillText(String(o.best),540,700);
    x.fillStyle='#fed7aa';x.font='900 50px Outfit, Arial, sans-serif';x.fillText('OBJETIVO: '+d.target+' '+M(d.mode).u.toUpperCase(),540,790);
    if(streak>1){x.fillStyle='#fde68a';x.font='800 46px Outfit, Arial, sans-serif';x.fillText('🔥 Racha de '+streak+' días',540,880);}
    x.fillStyle='#4ade80';x.beginPath();x.roundRect?x.roundRect(190,1010,700,130,65):x.rect(190,1010,700,130);x.fill();
    x.fillStyle='#06210f';x.font='900 58px Outfit, Arial, sans-serif';x.fillText('¿VOS LO SUPERÁS?',540,1097);
    x.fillStyle='#94a3b8';x.font='700 34px Outfit, Arial, sans-serif';x.fillText('Copa Nexos · gratis, sin descargar',540,1250);
    return new Promise(r=>c.toBlob(b=>r(b),'image/png'));}
  async function shareDaily(){const d=dailyDef(),o=dGet();const streak=+(localStorage.getItem('nx_daily_streak')||0);
    const row=[0,1,2].map(i=>o.scores[i]==null?'⬜':o.scores[i]>=d.target?'🟩':'🟥').join('');
    const text='📅 Desafío del día '+d.n+' · Copa Nexos\n'+row+' '+(o.done?'✅':'❌')+' '+o.best+'/'+d.target+' '+M(d.mode).u+(streak>1?'\n🔥 Racha: '+streak+' días':'')+'\n¿Lo superás?\n'+URL0+'?d=1';
    try{if(navigator.share){const b=await dailyCard(d,o,streak);const f=b&&new File([b],'desafio-del-dia.png',{type:'image/png'});if(f&&navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],text});else await navigator.share({text});}
      else window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');}catch(e){if(e&&e.name==='AbortError')return;try{await navigator.clipboard.writeText(text);window.nxToast&&nxToast('Copiado','Pegalo en WhatsApp.')}catch(_){}}}
  function checkDaily(){if(!dailyActive)return;const d=dailyDef();if(curMode()!==d.mode){dailyActive=false;return;}
    setTimeout(()=>{dailyActive=false;const o=dGet();if(o.done||o.tries>=3)return;const sc=scoreNow();o.tries++;o.scores.push(sc);o.best=Math.max(o.best,sc);
      if(sc>=d.target){o.done=1;const y=dk(new Date(Date.now()-864e5));const ls=localStorage.getItem('nx_daily_last');let st=+(localStorage.getItem('nx_daily_streak')||0);st=ls===y?st+1:1;
        localStorage.setItem('nx_daily_streak',st);localStorage.setItem('nx_daily_last',d.k);window.nxCoins&&nxCoins(80);window.nxToast&&nxToast('¡Desafío del día superado!','+80 monedas'+(st>1?' · racha de '+st+' días 🔥':'')+'. Compartilo.','mis');}
      else window.nxToast&&nxToast('Desafío del día',sc+' de '+d.target+'. '+(3-o.tries>0?'Te quedan '+(3-o.tries)+' intentos.':'Mañana hay otro.'));
      dSet(o);const sb=document.getElementById('gameover-btn-share');if(sb){sb.textContent='COMPARTIR DESAFÍO DEL DÍA 📅';dailyShareNext=true;}
      const pb=document.getElementById('gameover-btn-primary');if(pb&&!o.done&&o.tries<3){pb.textContent='OTRO INTENTO DEL DESAFÍO ▶';pb.addEventListener('click',()=>{dailyActive=true;},{once:true});}
    },700);}
  window.nxDesafioDia=startDaily;
  // ── liga de amigos: ranking semanal de Copa Clásica (servidor copa-liga) ──
  const LAPI='https://copa-liga.diegoperezmartinez85.workers.dev';let ligaOn=false;
  fetch(LAPI+'/liga?c=AAAAAA',{cache:'no-store'}).then(r=>r.json()).then(j=>{ligaOn=!!(j&&(j.ok||j.e));}).catch(()=>{ligaOn=false});
  const lid=()=>{let v=localStorage.getItem('nx_liga_id');if(!v){v='p'+Math.random().toString(36).slice(2,12)+Date.now().toString(36);localStorage.setItem('nx_liga_id',v);}return v};
  const lcode=()=>localStorage.getItem('nx_liga_code')||'';
  async function lcall(path,body){const r=await fetch(LAPI+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{cache:'no-store'});return r.json();}
  const INP='width:100%;height:46px;border-radius:12px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:#fff;padding:0 12px;box-sizing:border-box;';
  function ligaTile(){if(!ligaOn)return '';const c=lcode();return '<button class="nxl-tile big" id="nxl-liga"><span class="e">👥</span><span class="t">Liga de amigos</span><span class="d">'+(c?'Tu liga: '+esc(localStorage.getItem('nx_liga_name')||c)+'. Ranking semanal de Copa Clásica':'Creá una liga y competí con tus amigos toda la semana')+'</span></button>';}
  async function openLiga(){if(!window.nxModal)return;const c=lcode();
    if(!c){window.nxModal('<h3>Liga de amigos</h3><div class="sub">Cada semana gana el que hace más puntos en Copa Clásica.</div><input id="nxl-ln" maxlength="24" placeholder="Nombre de la liga (ej: Los pibes del barrio)" style="'+INP+'font:700 15px Outfit,sans-serif;margin:10px 0 0"><button class="nxe-cta" id="nxl-lc">CREAR LIGA</button><div style="text-align:center;margin:14px 0 6px;color:#94a3b8;font-size:12px">¿Te pasaron un código?</div><input id="nxl-lj" maxlength="6" placeholder="CÓDIGO" style="'+INP+'font:900 18px Outfit,sans-serif;letter-spacing:4px;text-transform:uppercase;text-align:center"><button class="nxe-cta" id="nxl-lu" style="margin-top:8px;background:linear-gradient(180deg,#334155,#1e293b);color:#fff">UNIRME</button>');
      document.getElementById('nxl-lc').onclick=async()=>{try{const j=await lcall('/liga/nueva',{name:document.getElementById('nxl-ln').value});if(j.ok){localStorage.setItem('nx_liga_code',j.c);localStorage.setItem('nx_liga_name',j.name);openLiga();invitarLiga();}}catch(e){window.nxToast&&nxToast('Sin conexión','Probá de nuevo en un rato.')}};
      document.getElementById('nxl-lu').onclick=()=>joinLiga(document.getElementById('nxl-lj').value);return;}
    let j=null;try{j=await lcall('/liga?c='+encodeURIComponent(c))}catch(e){}
    if(j&&j.e==='nolig'){localStorage.removeItem('nx_liga_code');return openLiga();}
    const rows=(j&&j.rows)||[];const me=lid();
    let h='<h3>👥 '+esc((j&&j.name)||localStorage.getItem('nx_liga_name')||'Mi liga')+'</h3><div class="sub">Ranking de esta semana · Copa Clásica · código <b style="letter-spacing:2px;color:#fde68a">'+esc(c)+'</b></div><div style="margin:10px 0;max-height:46vh;overflow:auto">';
    if(!rows.length)h+='<div style="text-align:center;color:#94a3b8;padding:18px 0">Todavía nadie jugó esta semana. ¡Arrancá vos!</div>';
    rows.forEach((r,i)=>{h+='<div style="display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:12px;margin-bottom:6px;background:'+(r.id===me?'rgba(250,204,21,.14)':'rgba(255,255,255,.05)')+'"><b style="width:26px;text-align:center;font-size:16px">'+(i===0?'🥇':i===1?'🥈':i===2?'🥉':(i+1))+'</b><span style="flex:1;min-width:0"><b>'+esc(r.n)+'</b><span style="display:block;font-size:11px;color:#94a3b8">'+esc(r.p||'')+'</span></span><b style="font-size:17px;color:#fde68a">'+r.s+'</b></div>';});
    h+='</div><button class="nxe-cta" id="nxl-li">INVITAR AMIGOS 📲</button><button class="nxe-cta" id="nxl-lp" style="margin-top:8px;background:linear-gradient(180deg,#22c55e,#15803d);color:#fff">JUGAR COPA CLÁSICA ▶</button><div style="text-align:center;margin-top:10px"><a href="#" id="nxl-lx" style="color:#64748b;font-size:12px">Salir de esta liga</a></div>';
    window.nxModal(h);document.getElementById('nxl-li').onclick=invitarLiga;document.getElementById('nxl-lp').onclick=()=>play('clasico');
    document.getElementById('nxl-lx').onclick=e=>{e.preventDefault();localStorage.removeItem('nx_liga_code');localStorage.removeItem('nx_liga_name');window.nxModalClose&&nxModalClose();};}
  async function joinLiga(code){code=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length!==6){window.nxToast&&nxToast('Código inválido','Son 6 letras o números.');return;}
    try{const j=await lcall('/liga?c='+code);if(j.ok){localStorage.setItem('nx_liga_code',code);localStorage.setItem('nx_liga_name',j.name);window.nxToast&&nxToast('¡Entraste a '+j.name+'!','Jugá Copa Clásica para sumar puntos esta semana.','mis');openLiga();}else window.nxToast&&nxToast('No encontramos esa liga','Revisá el código.');}catch(e){window.nxToast&&nxToast('Sin conexión','Probá de nuevo en un rato.')}}
  async function invitarLiga(){const c=lcode();if(!c)return;const nm=localStorage.getItem('nx_liga_name')||'mi liga';const text='👥 Sumate a "'+nm+'" en Copa Nexos: cada semana gana el que hace más puntos. Código '+c+'\n'+URL0+'?liga='+c;
    try{if(navigator.share)await navigator.share({text});else window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');}catch(e){if(e&&e.name==='AbortError')return;try{await navigator.clipboard.writeText(text);window.nxToast&&nxToast('Link copiado','Pegalo en el grupo de tus amigos.')}catch(_){}}}
  function ligaScore(){const c=lcode();if(!c||!ligaOn||curMode()!=='clasico')return;setTimeout(()=>{const s=scoreNow();if(!s)return;let p='';try{p=selectedPlayer?selectedPlayer.nombre:''}catch(e){}
    lcall('/liga/score',{c,id:lid(),n:nombre(),p,s}).then(j=>{if(j&&j.ok){const i=j.rows.findIndex(r=>r.id===lid());if(i>=0)window.nxToast&&nxToast('Liga de amigos: '+(i+1)+'.º puesto',(j.rows[i].s)+' puntos esta semana en '+j.name+'.','mis');}}).catch(()=>{});},900);}
  window.nxLiga=openLiga;



  const menuVisible=()=>{
    const host=document.getElementById('mundial-seleccion');if(!host||!host.offsetParent)return false;
    const est=document.getElementById('mundial-estadio');if(est&&est.style.display==='flex')return false;
    const t=document.elementFromPoint(innerWidth/2,innerHeight*0.4);return !!(t&&host.contains(t));
  };
  let first=true;
  setInterval(()=>{
    const v=menuVisible();bar.classList.toggle('on',v);document.body.classList.toggle('nxl-on',v);
    if(v&&first){first=false;const last=localStorage.getItem('nx_last_mode');if(last&&MODES.some(m=>m.id===last))setMode(last,true);paint();}
  },500);
  // los modos de la grilla original también recuerdan la elección
  const _sel=window.seleccionarModo;
  if(typeof _sel==='function')window.seleccionarModo=function(m){const t=window.mostrarToastLogro;window.mostrarToastLogro=function(){};try{_sel.apply(this,arguments)}finally{window.mostrarToastLogro=t}try{localStorage.setItem('nx_last_mode',m)}catch(e){}paint();flash();};

  // ── desafíos ──
  const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const dec=s=>{try{s=s.replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(decodeURIComponent(escape(atob(s))))}catch(e){return null}};
  const nombre=()=>{try{return (localStorage.getItem('nx_online_username')||'').trim()||(typeof obtenerOMostrarApodoUniversal==='function'?obtenerOMostrarApodoUniversal():'')||'Un amigo'}catch(e){return 'Un amigo'}};
  function scoreNow(){
    try{const m=curMode();if(m==='penales'||m==='online'||m==='local2p')return penalesGolesFavor||0;
      const el=document.getElementById('gameover-score-val');const n=parseInt(String(el&&el.innerText||'').replace(/[^\d]/g,' ').trim().split(/\s+/)[0]||'0',10);return isNaN(n)?0:n}catch(e){return 0}
  }
  function card(o){
    const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');
    const g=x.createRadialGradient(540,380,80,540,600,900);g.addColorStop(0,'#1e2b52');g.addColorStop(1,'#050914');x.fillStyle=g;x.fillRect(0,0,1080,1350);
    x.fillStyle='rgba(34,197,94,.10)';for(let i=0;i<7;i++)x.fillRect(0,860+i*70,1080,35);
    x.textAlign='center';x.fillStyle='#22d3ee';x.font='900 46px Outfit, Arial, sans-serif';x.fillText('C O P A   N E X O S',540,150);
    x.fillStyle='#fff';x.font='800 50px Outfit, Arial, sans-serif';x.fillText(o.n+' te desafía',540,300);
    x.fillStyle='#fde68a';x.font='900 300px Outfit, Arial Black, sans-serif';x.shadowColor='rgba(251,191,36,.6)';x.shadowBlur=60;x.fillText(String(o.s),540,640);x.shadowBlur=0;
    x.fillStyle='#fed7aa';x.font='900 54px Outfit, Arial, sans-serif';x.fillText(M(o.m).u.toUpperCase()+' · '+M(o.m).n.toUpperCase(),540,740);
    x.fillStyle='#cbd5e1';x.font='700 40px Outfit, Arial, sans-serif';x.fillText('jugando con '+o.p,540,810);
    x.fillStyle='#4ade80';x.beginPath();x.roundRect?x.roundRect(190,1010,700,130,65):x.rect(190,1010,700,130);x.fill();
    x.fillStyle='#06210f';x.font='900 58px Outfit, Arial, sans-serif';x.fillText('¿ME SUPERÁS?',540,1097);
    x.fillStyle='#94a3b8';x.font='700 34px Outfit, Arial, sans-serif';x.fillText('Gratis, sin descargar · nexosmaps.com',540,1250);
    return new Promise(r=>c.toBlob(b=>r(b),'image/png'));
  }
  async function share(o,txt){
    const link=URL0+'?reto='+enc(o);const text=txt+'\n'+link;
    let ok=false;
    try{
      if(navigator.share){
        const b=await card(o);const f=b&&new File([b],'desafio-copa-nexos.png',{type:'image/png'});
        if(f&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text});ok=true;}
        else{await navigator.share({title:'Copa Nexos',text:txt,url:link});ok=true;}
      }else{window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');ok=true;}
    }catch(e){if(e&&e.name==='AbortError')return;try{await navigator.clipboard.writeText(text);window.nxToast&&nxToast('Link copiado','Pegalo en WhatsApp para desafiar a tus amigos.');ok=true}catch(_){}}
    if(ok){const d=new Date().toDateString();if(localStorage.getItem('nx_share_day')!==d){localStorage.setItem('nx_share_day',d);window.nxCoins&&nxCoins(30);window.nxToast&&nxToast('+30 monedas','Premio por desafiar a un amigo (una vez por día).','mis');}}
  }
  window.compartirRondaScore=function(){
    const m=curMode();let p='';try{p=selectedPlayer?selectedPlayer.nombre:''}catch(e){}
    if(m==='online'||m==='local2p')return share({n:nombre(),s:scoreNow(),m:'online',p:p||'Copa Nexos'},'⚽ ¿Te animás a un mano a mano de penales conmigo en Copa Nexos? Entrá y jugamos online:');
    const s=scoreNow();share({n:nombre(),s:s,m:m,p:p||'mi cabezón'},'🔥 Hice '+s+' '+M(m).u+' en '+M(m).n+' de Copa Nexos. ¿Me superás?');
  };
  {const _crs=window.compartirRondaScore;window.compartirRondaScore=function(){if(dailyShareNext){dailyShareNext=false;return shareDaily();}return _crs.apply(this,arguments)};}
  window.nxDesafiar=window.compartirRondaScore;

  // botones del final del partido
  const go=document.getElementById('gameover-overlay');
  if(go){new MutationObserver(()=>{
    if(go.style.display!=='flex')return;
    const pb=document.getElementById('gameover-btn-primary');if(pb&&!/REVANCHA|JUGAR OTRA|CARRERA/.test(pb.textContent))pb.textContent='JUGAR OTRA ▶';
    const sb=document.getElementById('gameover-btn-share');if(sb)sb.textContent=(curMode()==='online'||curMode()==='local2p')?'INVITAR A UN AMIGO 📲':'DESAFIAR A UN AMIGO 🔥';
    if(!dailyActive)dailyShareNext=false;checkReto();checkDaily();ligaScore();
  }).observe(go,{attributes:true,attributeFilter:['style']});}

  // llegada desde un desafío
  const q=new URLSearchParams(location.search).get('reto');
  let reto=q?dec(q):null;
  if(reto&&typeof reto.s!=='number')reto.s=+reto.s||0;
  if(reto){try{sessionStorage.setItem('nx_reto',JSON.stringify(reto));history.replaceState(null,'',URL0)}catch(e){}}
  else{try{reto=JSON.parse(sessionStorage.getItem('nx_reto')||'null')}catch(e){}}
  let retoShown=false,retoActivo=false;
  function esc(t){return String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
  function showReto(){
    if(!reto||retoShown||!window.nxModal)return;retoShown=true;
    const m=M(reto.m);const online=reto.m==='online';
    const bonus=!localStorage.getItem('nx_reto_bonus');
    let h='<h3>'+(online?'¡Te invitaron a jugar!':'¡Te desafiaron!')+'</h3><div class="sub">'+esc(String(reto.n).slice(0,24))+(online?' te espera en Online 1 vs 1.':' jugando con '+esc(String(reto.p).slice(0,20))+'.')+'</div>';
    if(!online)h+='<div class="nxl-reto"><div class="u">LO QUE TENÉS QUE SUPERAR</div><div class="big">'+reto.s+'</div><div class="u">'+m.u.toUpperCase()+' EN '+m.n.toUpperCase()+'</div></div>';
    if(bonus)h+='<div class="sub" style="color:#fde68a;font-weight:800">Regalo de bienvenida: +100 monedas</div>';
    h+='<button class="nxe-cta">'+(online?'JUGAR ONLINE ▶':'ACEPTAR DESAFÍO ▶')+'</button>';
    window.nxModal(h);
    document.querySelector('#nxe-m .nxe-cta').onclick=()=>{
      if(bonus){localStorage.setItem('nx_reto_bonus','1');window.nxCoins&&nxCoins(100);}
      retoActivo=!online;play(reto.m);
    };
  }
  function checkReto(){
    if(!retoActivo||!reto||curMode()!==reto.m)return;
    setTimeout(()=>{
      const s=scoreNow();retoActivo=false;try{sessionStorage.removeItem('nx_reto')}catch(e){}
      const sb=document.getElementById('gameover-btn-share');
      if(s>reto.s){window.nxToast&&nxToast('¡Superaste a '+reto.n+'!',s+' contra '+reto.s+'. Mandale la revancha.','mis');if(sb)sb.textContent='MANDAR REVANCHA A '+String(reto.n).toUpperCase().slice(0,14)+' 🔥';}
      else{window.nxToast&&nxToast('Te faltó poco',reto.n+' sigue arriba: '+reto.s+' contra '+s+'. ¡Otra!');retoActivo=true;}
    },700);
  }
  if(reto){const w=setInterval(()=>{if(menuVisible()&&!(document.getElementById('nxe-m')||{}).classList?.contains('on')){clearInterval(w);showReto();}},700);}
  if(new URLSearchParams(location.search).get('d')==='1'){try{history.replaceState(null,'',URL0)}catch(e){}const w=setInterval(()=>{if(menuVisible()&&!(document.getElementById('nxe-m')||{}).classList?.contains('on')){clearInterval(w);openModes();}},700);}
  {const lq=new URLSearchParams(location.search).get('liga');if(lq){try{history.replaceState(null,'',URL0)}catch(e){}const w=setInterval(()=>{if(menuVisible()&&ligaOn&&!(document.getElementById('nxe-m')||{}).classList?.contains('on')){clearInterval(w);joinLiga(lq);}},800);setTimeout(()=>clearInterval(w),30000);}}
})();