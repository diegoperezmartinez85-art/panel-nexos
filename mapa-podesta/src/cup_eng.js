/* NX Engage: racha diaria, misiones, nivel, cofre gratis, avisos premium */
(function(){
  const K='nx_eng_v1', DAY=864e5, CHEST_MS=4*3600e3;
  const REW=[25,40,60,80,100,150,300];
  const POOL=[
    {id:'gol5',  t:'Marcá 5 goles',            ev:'gol',   n:5,  c:40},
    {id:'gol12', t:'Marcá 12 goles',           ev:'gol',   n:12, c:80},
    {id:'palo',  t:'Hacé un gol pegando en el palo', ev:'palo', n:1, c:60},
    {id:'win1',  t:'Ganá 1 partido',           ev:'win',   n:1,  c:50},
    {id:'win3',  t:'Ganá 3 partidos',          ev:'win',   n:3,  c:120},
    {id:'play3', t:'Jugá 3 partidos',          ev:'play',  n:3,  c:45},
    {id:'onl1',  t:'Jugá 1 partido online',    ev:'onl',   n:1,  c:70},
    {id:'onw1',  t:'Ganá 1 partido online',    ev:'onw',   n:1,  c:110}
  ];
  const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
  const dayNum=s=>{const p=s.split('-').map(Number);return Math.round(new Date(p[0],p[1]-1,p[2]).getTime()/DAY)};
  let S;try{S=JSON.parse(localStorage.getItem(K))||{}}catch(e){S={}}
  S.xp=S.xp||0;S.lvl=S.lvl||1;S.streak=S.streak||0;S.last=S.last||'';S.chest=S.chest||0;
  const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
  const need=l=>100+l*60;
  function coins(n){try{const c=(window.obtenerMonedasActuales?window.obtenerMonedasActuales():0)+n;window.guardarMonedasActuales&&window.guardarMonedasActuales(c);}catch(e){}}
  function snd(k){try{typeof playSound==='function'&&playSound(k)}catch(e){}}
  function hap(k){try{typeof triggerHaptic==='function'&&triggerHaptic(k)}catch(e){}}

  function missions(){
    const t=today();
    if(!S.m||S.m.d!==t){
      let seed=dayNum(t)*9301+49297;const r=()=>((seed=(seed*9301+49297)%233280)/233280);
      const pool=POOL.slice(),pick=[];
      while(pick.length<3){const i=Math.floor(r()*pool.length);const m=pool.splice(i,1)[0];if(pick.some(x=>x.ev===m.ev))continue;pick.push(m)}
      S.m={d:t,l:pick.map(m=>({id:m.id,p:0,ok:0}))};save();
    }
    return S.m.l.map(x=>Object.assign({},POOL.find(p=>p.id===x.id),x));
  }
  function addXp(n){
    S.xp+=n;let up=0;
    while(S.xp>=need(S.lvl)){S.xp-=need(S.lvl);S.lvl++;up++;}
    save();
    if(up){const premio=S.lvl*20;coins(premio);toast('¡Subiste a nivel '+S.lvl+'!','Premio: +'+premio+' monedas','lvl');snd('success');hap('success');}
    hub();
  }

  // ── eventos del juego ──
  window.__nxEv=function(ev,d){
    d=d||{};const evs=[];
    if(ev==='gol'){evs.push('gol');if(d.palo)evs.push('palo');addXp(10);}
    if(ev==='fin'){evs.push('play');if(d.win)evs.push('win');if(d.mode==='online'){evs.push('onl');if(d.win)evs.push('onw');}addXp(d.win?45:15);}
    const t=today();missions();let done=0;
    S.m.l.forEach(x=>{const m=POOL.find(p=>p.id===x.id);if(!m||x.ok)return;if(evs.includes(m.ev)){x.p=Math.min(m.n,x.p+1);if(x.p>=m.n&&!x.done){x.done=1;done++;toast('Misión cumplida','"'+m.t+'": reclamá +'+m.c+' monedas','mis');}}});
    save();hub();
  };

  // ── estilos ──
  const css=`
  #nxe-hub{display:flex;flex-direction:column;gap:8px;margin:10px 14px 4px;font-family:'Outfit',system-ui,sans-serif}
  #nxe-hub .row{display:flex;gap:8px}
  #nxe-hub button{flex:1;position:relative;display:flex;align-items:center;justify-content:center;gap:6px;height:42px;border-radius:14px;border:1px solid rgba(255,255,255,.10);background:linear-gradient(180deg,rgba(30,41,59,.85),rgba(15,23,42,.92));color:#e2e8f0;font:800 11px 'Outfit',system-ui,sans-serif;letter-spacing:.2px;white-space:nowrap;padding:0 6px;min-width:0;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.06);transition:transform .12s}
  #nxe-hub button:active{transform:scale(.96)}
  #nxe-hub button b{font-weight:900}
  #nxe-hub .hot{border-color:rgba(251,191,36,.6);box-shadow:0 0 0 1px rgba(251,191,36,.25),0 0 18px rgba(251,191,36,.28),0 6px 16px rgba(0,0,0,.35);animation:nxeGlow 1.6s ease-in-out infinite}
  #nxe-hub .dot{position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:#ef4444;color:#fff;font:900 10px/18px 'Outfit',sans-serif;box-shadow:0 0 10px rgba(239,68,68,.7)}
  #nxe-lv{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:14px;background:linear-gradient(90deg,rgba(76,29,149,.35),rgba(8,47,73,.35));border:1px solid rgba(167,139,250,.25)}
  #nxe-lv .n{font:900 12px 'Outfit',sans-serif;color:#c4b5fd;letter-spacing:1px;white-space:nowrap}
  #nxe-lv .bar{flex:1;height:8px;border-radius:5px;background:rgba(255,255,255,.08);overflow:hidden}
  #nxe-lv .bar i{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#a855f7,#22d3ee);box-shadow:0 0 10px rgba(34,211,238,.6);transition:width .6s cubic-bezier(.2,.9,.3,1)}
  #nxe-lv .x{font:800 10px 'Outfit',sans-serif;color:#94a3b8;white-space:nowrap}
  @keyframes nxeGlow{50%{box-shadow:0 0 0 1px rgba(251,191,36,.45),0 0 26px rgba(251,191,36,.45),0 6px 16px rgba(0,0,0,.35)}}
  #nxe-m{position:fixed;inset:0;z-index:100002;display:none;align-items:flex-end;justify-content:center;background:rgba(2,6,23,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
  #nxe-m.on{display:flex}
  #nxe-m .sh{width:100%;max-width:440px;max-height:88vh;overflow:auto;border-radius:26px 26px 0 0;padding:22px 18px calc(22px + env(safe-area-inset-bottom));background:radial-gradient(120% 60% at 50% 0%,rgba(124,58,237,.30),transparent 60%),linear-gradient(180deg,#111827,#0b1020);border:1px solid rgba(255,255,255,.08);border-bottom:0;box-shadow:0 -20px 60px rgba(0,0,0,.6);color:#f1f5f9;font-family:'Outfit',system-ui,sans-serif;animation:nxeUp .38s cubic-bezier(.2,.9,.3,1)}
  @keyframes nxeUp{from{transform:translateY(40px);opacity:0}}
  #nxe-m h3{margin:0 0 4px;font:900 22px 'Outfit',sans-serif;text-align:center;letter-spacing:.5px;background:linear-gradient(90deg,#fde68a,#f59e0b);-webkit-background-clip:text;background-clip:text;color:transparent}
  #nxe-m .sub{text-align:center;color:#94a3b8;font-size:12.5px;margin-bottom:16px}
  #nxe-m .x{position:absolute;right:18px;top:16px;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#cbd5e1;font-size:18px;cursor:pointer}
  .nxe-days{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
  .nxe-day{border-radius:14px;padding:10px 4px;text-align:center;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);font-weight:800}
  .nxe-day small{display:block;font-size:9.5px;color:#94a3b8;letter-spacing:1px;margin-bottom:4px}
  .nxe-day .v{font-size:15px;color:#fde68a}
  .nxe-day.got{opacity:.45}
  .nxe-day.now{background:linear-gradient(180deg,rgba(245,158,11,.25),rgba(245,158,11,.08));border-color:rgba(251,191,36,.7);box-shadow:0 0 20px rgba(251,191,36,.3);transform:scale(1.04)}
  .nxe-day.big{grid-column:span 2}
  .nxe-cta{display:block;width:100%;margin-top:16px;height:52px;border:0;border-radius:16px;font:900 16px 'Outfit',sans-serif;letter-spacing:.8px;color:#1a1204;background:linear-gradient(180deg,#fde047,#f59e0b);box-shadow:0 10px 24px rgba(245,158,11,.35),inset 0 -3px 0 rgba(0,0,0,.18);cursor:pointer}
  .nxe-cta:disabled{background:#334155;color:#94a3b8;box-shadow:none}
  .nxe-mis{display:flex;align-items:center;gap:12px;padding:12px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);margin-bottom:10px}
  .nxe-mis .i{flex:1}
  .nxe-mis .t{font-weight:800;font-size:13.5px}
  .nxe-mis .pb{height:6px;border-radius:4px;background:rgba(255,255,255,.08);margin-top:7px;overflow:hidden}
  .nxe-mis .pb i{display:block;height:100%;background:linear-gradient(90deg,#22d3ee,#a855f7)}
  .nxe-mis .s{font-size:10.5px;color:#94a3b8;margin-top:4px}
  .nxe-mis button{min-width:84px;height:38px;border-radius:12px;border:0;font:900 12px 'Outfit',sans-serif;background:linear-gradient(180deg,#fde047,#f59e0b);color:#1a1204;cursor:pointer}
  .nxe-mis button:disabled{background:rgba(255,255,255,.06);color:#64748b}
  .nxe-mis.ok{opacity:.5}
  .nxe-chest{font-size:84px;text-align:center;margin:8px 0 4px;filter:drop-shadow(0 0 24px rgba(251,191,36,.55))}
  .nxe-chest.shake{animation:nxeShake .5s ease-in-out 2}
  .nxe-chest.open{animation:nxePop .45s cubic-bezier(.2,1.6,.4,1)}
  @keyframes nxeShake{20%{transform:rotate(-9deg)}40%{transform:rotate(8deg)}60%{transform:rotate(-6deg)}80%{transform:rotate(4deg)}}
  @keyframes nxePop{from{transform:scale(.6)}to{transform:scale(1)}}
  .nxe-win{text-align:center;font:900 40px 'Outfit',sans-serif;color:#fde68a;text-shadow:0 0 22px rgba(251,191,36,.6)}
  #nxe-t{position:fixed;left:50%;top:calc(12px + env(safe-area-inset-top));transform:translateX(-50%);z-index:100003;display:flex;flex-direction:column;gap:8px;width:min(92vw,420px);pointer-events:none}
  .nxe-to{pointer-events:auto;display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:16px;background:linear-gradient(180deg,rgba(17,24,39,.96),rgba(11,16,32,.96));border:1px solid rgba(255,255,255,.10);box-shadow:0 14px 34px rgba(0,0,0,.5);color:#e2e8f0;font:600 13px/1.35 'Outfit',system-ui,sans-serif;white-space:pre-line;animation:nxeIn .35s cubic-bezier(.2,.9,.3,1)}
  .nxe-to b{display:block;font-weight:900;font-size:13.5px;color:#fff;margin-bottom:2px}
  .nxe-to .ic{width:30px;height:30px;flex:0 0 30px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px;background:rgba(34,211,238,.15)}
  .nxe-to.lvl .ic{background:rgba(168,85,247,.25)} .nxe-to.mis .ic{background:rgba(245,158,11,.22)}
  .nxe-to.out{opacity:0;transform:translateY(-8px);transition:all .3s}
  @keyframes nxeIn{from{opacity:0;transform:translateY(-12px)}}
  .locked-player .stat-upgrade-btn{display:none!important}
  .player-lock-overlay{background:linear-gradient(180deg,rgba(2,6,23,.30),rgba(2,6,23,.80))!important;backdrop-filter:blur(2.5px) saturate(.75)!important;-webkit-backdrop-filter:blur(2.5px) saturate(.75)!important}
  .nxe-shop{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;margin-bottom:12px;margin-top:0;background:linear-gradient(90deg,rgba(124,58,237,.22),rgba(14,165,233,.16));border:1px solid rgba(167,139,250,.35);font-family:'Outfit',sans-serif;color:#f1f5f9;text-align:left}
  .nxe-shop .e{font-size:30px}.nxe-shop .i{flex:1}.nxe-shop .t{font-weight:900;font-size:15px}.nxe-shop .s{font-size:11px;color:#a5b4fc;margin-top:2px}
  .nxe-shop button{height:38px;padding:0 14px;border-radius:12px;border:0;font:900 13px 'Outfit',sans-serif;background:linear-gradient(180deg,#a78bfa,#7c3aed);color:#fff;cursor:pointer;box-shadow:0 6px 16px rgba(124,58,237,.4)}
  .nxe-shop button:disabled{background:rgba(255,255,255,.08);color:#94a3b8;box-shadow:none}
  `;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  // ── avisos premium (reemplaza los alert del juego) ──
  const tb=document.createElement('div');tb.id='nxe-t';document.body.appendChild(tb);
  const tq=[];
  setInterval(()=>{if(tq.length&&!(window.__nxQuiet&&window.__nxQuiet())){const x=tq.shift();toast(x[0],x[1],x[2]);}},700);
  function toast(title,body,kind){
    if(window.__nxQuiet&&window.__nxQuiet()){tq.push([title,body,kind]);if(tq.length>4)tq.shift();return;}
    const ic={lvl:'⬆',mis:'★'}[kind]||'i';
    const el=document.createElement('div');el.className='nxe-to '+(kind||'');
    el.innerHTML='<div class="ic">'+ic+'</div><div>'+(title?'<b></b>':'')+'<span></span></div>';
    if(title)el.querySelector('b').textContent=title;el.querySelector('span').textContent=body||'';
    el.onclick=()=>kill();tb.appendChild(el);while(tb.children.length>3)tb.firstChild.remove();
    const ms=Math.min(7000,2600+((title||'')+(body||'')).length*35);let t=setTimeout(kill,ms);
    function kill(){clearTimeout(t);el.classList.add('out');setTimeout(()=>el.remove(),320)}
  }
  window.nxToast=toast;
  window.alert=function(msg){
    msg=String(msg==null?'':msg).trim();const lines=msg.split(/\n+/);let title='',body=msg;
    if(lines.length>1&&lines[0].length<60){title=lines[0];body=lines.slice(1).join('\n')}
    toast(title,body);
  };

  // ── modal ──
  const md=document.createElement('div');md.id='nxe-m';md.innerHTML='<div class="sh" style="position:relative"></div>';document.body.appendChild(md);
  md.addEventListener('click',e=>{if(e.target===md)close()});
  function open(html){md.querySelector('.sh').innerHTML='<button class="x" aria-label="Cerrar">×</button>'+html;md.querySelector('.x').onclick=close;md.classList.add('on');snd('pop');}
  function close(){md.classList.remove('on');hub();}

  // ── racha diaria ──
  function dailyState(){
    const t=today();if(S.last===t)return{can:false,idx:(S.streak-1)%7};
    const gap=S.last?dayNum(t)-dayNum(S.last):99;const streak=gap===1?S.streak:0;
    return{can:true,idx:streak%7,streak};
  }
  function openDaily(){
    const ds=dailyState();
    let h='<h3>Premio diario</h3><div class="sub">Entrá todos los días: el 7.º día te espera un cofre grande.</div><div class="nxe-days">';
    REW.forEach((v,i)=>{const cls=(i<ds.idx||(!ds.can&&i===ds.idx))?'got':(ds.can&&i===ds.idx?'now':'');h+='<div class="nxe-day '+cls+(i===6?' big':'')+'"><small>DÍA '+(i+1)+'</small><div class="v">'+(i===6?'🎁 ':'🪙 ')+v+'</div></div>'});
    h+='</div><button class="nxe-cta" '+(ds.can?'':'disabled')+'>'+(ds.can?'RECLAMAR +'+REW[ds.idx]:'VOLVÉ MAÑANA')+'</button>';
    open(h);
    const b=md.querySelector('.nxe-cta');if(ds.can)b.onclick=()=>{
      const v=REW[ds.idx];S.streak=(ds.streak||0)+1;S.last=today();save();coins(v);addXp(20);snd('success');hap('success');
      b.disabled=true;b.textContent='+'+v+' MONEDAS';md.querySelector('.nxe-day.now')&&md.querySelector('.nxe-day.now').classList.replace('now','got');
      setTimeout(close,900);
    };
  }
  // ── misiones ──
  function openMis(){
    const l=missions();
    let h='<h3>Misiones de hoy</h3><div class="sub">Se renuevan cada día. Cada misión suma monedas y experiencia.</div>';
    l.forEach((m,i)=>{h+='<div class="nxe-mis '+(m.ok?'ok':'')+'"><div class="i"><div class="t"></div><div class="pb"><i style="width:'+Math.round(100*m.p/m.n)+'%"></i></div><div class="s">'+m.p+' / '+m.n+' · +'+m.c+' 🪙</div></div><button data-i="'+i+'" '+(m.p>=m.n&&!m.ok?'':'disabled')+'>'+(m.ok?'LISTO':(m.p>=m.n?'RECLAMAR':'EN CURSO'))+'</button></div>'});
    open(h);
    md.querySelectorAll('.nxe-mis .t').forEach((el,i)=>el.textContent=l[i].t);
    md.querySelectorAll('.nxe-mis button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;const x=S.m.l[i];const m=l[i];if(x.ok||x.p<m.n)return;x.ok=1;save();coins(m.c);addXp(50);snd('success');hap('success');b.textContent='+'+m.c;b.disabled=true;b.closest('.nxe-mis').classList.add('ok');hub();});
  }
  // ── cofre gratis ──
  function chestLeft(){return Math.max(0,(S.chest||0)+CHEST_MS-Date.now())}
  function fmt(ms){const s=Math.ceil(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':':'')+String(m).padStart(2,'0')+':'+String(x).padStart(2,'0')}
  function openChest(){
    const left=chestLeft();
    open('<h3>Cofre gratis</h3><div class="sub">Se recarga cada 4 horas. Puede traer de 30 a 250 monedas.</div><div class="nxe-chest">🎁</div><div class="nxe-win" style="min-height:48px"></div><button class="nxe-cta" '+(left?'disabled':'')+'>'+(left?'DISPONIBLE EN '+fmt(left):'ABRIR COFRE')+'</button>');
    const b=md.querySelector('.nxe-cta'),ch=md.querySelector('.nxe-chest'),w=md.querySelector('.nxe-win');
    if(!left)b.onclick=()=>{
      b.disabled=true;S.chest=Date.now();save();ch.classList.add('shake');hap('medium');snd('tap');
      const r=Math.random();const v=r<.03?250:r<.15?120:r<.45?70:r<.8?45:30;
      setTimeout(()=>{ch.classList.remove('shake');ch.textContent='💰';ch.classList.add('open');snd('success');hap('success');
        let c=0;const step=Math.max(1,Math.round(v/24));const iv=setInterval(()=>{c=Math.min(v,c+step);w.textContent='+'+c;if(c>=v){clearInterval(iv);coins(v);addXp(15);b.textContent='¡LISTO!';setTimeout(close,1100)}},28);
      },1000);
    };
  }
  window.nxModal=open;window.nxModalClose=close;window.nxCoins=coins;
  window.nxAbrirPremioDiario=openDaily;window.nxAbrirMisiones=openMis;window.nxAbrirCofre=openChest;

  // ── barra de progreso en el menú ──
  function hub(){
    const host=document.getElementById('mundial-seleccion');if(!host)return;
    let el=document.getElementById('nxe-hub');
    if(!el){
      el=document.createElement('div');el.id='nxe-hub';
      el.innerHTML='<div class="row"><button id="nxe-b1"></button><button id="nxe-b2"></button><button id="nxe-b3"></button></div><div id="nxe-lv"><span class="n"></span><div class="bar"><i></i></div><span class="x"></span></div>';
      const anchor=[...host.querySelectorAll('*')].find(n=>n.children.length===0&&/SELECCION[AÁ] TU CABEZ/i.test(n.textContent||''));
      if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(el,anchor);else host.insertBefore(el,host.firstChild);
      el.querySelector('#nxe-b1').onclick=openDaily;el.querySelector('#nxe-b2').onclick=openMis;el.querySelector('#nxe-b3').onclick=openChest;
    }
    const ds=dailyState();const l=missions();const claim=l.filter(m=>m.p>=m.n&&!m.ok).length;const done=l.filter(m=>m.ok).length;const left=chestLeft();
    const b1=el.querySelector('#nxe-b1'),b2=el.querySelector('#nxe-b2'),b3=el.querySelector('#nxe-b3');
    b1.innerHTML='🔥 <b>Racha '+(ds.can?(ds.streak||0):S.streak)+'</b>'+(ds.can?'<span class="dot">1</span>':'');b1.classList.toggle('hot',ds.can);
    b2.innerHTML='🎯 <b>Misiones '+done+'/3</b>'+(claim?'<span class="dot">'+claim+'</span>':'');b2.classList.toggle('hot',!!claim);
    b3.innerHTML='🎁 <b>'+(left?fmt(left):'Cofre listo')+'</b>';b3.classList.toggle('hot',!left);
    el.querySelector('.n').textContent='NIVEL '+S.lvl;el.querySelector('.bar i').style.width=Math.round(100*S.xp/need(S.lvl))+'%';el.querySelector('.x').textContent=S.xp+' / '+need(S.lvl)+' XP';
    shopRow();
  }
  function shopRow(){
    const m=document.getElementById('modal-tienda-monedas');if(!m)return;
    const ad=document.getElementById('btn-admob-recompensa-tienda');
    let row=document.getElementById('nxe-shop');
    if(!row){
      const anchorEl=ad?ad.closest('div[style*="border-radius"]')||ad.parentNode:null;
      if(!anchorEl||!anchorEl.parentNode)return;
      row=document.createElement('div');row.id='nxe-shop';row.className='nxe-shop';
      row.innerHTML='<div class="e">🎁</div><div class="i"><div class="t">Cofre gratis</div><div class="s"></div></div><button></button>';
      anchorEl.parentNode.insertBefore(row,anchorEl);
      row.querySelector('button').onclick=()=>{try{cerrarTiendaMonedas()}catch(e){}openChest();};
    }
    const left=chestLeft();row.querySelector('.s').textContent=left?'Se recarga en '+fmt(left):'Listo para abrir: hasta 250 monedas';
    const b=row.querySelector('button');b.disabled=!!left;b.textContent=left?fmt(left):'ABRIR';
  }
  setInterval(()=>{const h=document.getElementById('nxe-hub');if(h&&h.offsetParent)hub();else{const m=document.getElementById('modal-tienda-monedas');if(m&&m.style.display==='flex')shopRow();}},1000);

  // aparece el premio diario la primera vez que se ve el menú en el día
  let shown=false;
  const watch=setInterval(()=>{
    const host=document.getElementById('mundial-seleccion');
    if(!host||!host.offsetParent)return;
    if(!document.getElementById('nxe-hub'))hub();
    if(shown)return;
    if(md.classList.contains('on'))return;
    try{if(sessionStorage.getItem('nx_reto'))return}catch(e){}
    const hb=document.getElementById('nxe-hub');if(!hb)return;const r=hb.getBoundingClientRect();
    if(r.bottom<0||r.top>innerHeight)return;
    const top=document.elementFromPoint(r.left+r.width/2,Math.max(2,Math.min(innerHeight-2,r.top+r.height/2)));
    if(!top||!host.contains(top))return;
    shown=true;if(dailyState().can)setTimeout(openDaily,700);
  },1200);
})();
