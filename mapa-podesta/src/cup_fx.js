/* NX FX: cámara en el gol, estela según el tiro, papelitos y festejos */
(function(){
  const FX={t0:0,zx:200,zy:80,paper:[],spark:[],shot:null,cele:null,lastShot:false};
  const now=()=>performance.now();
  const RND=(a,b)=>a+Math.random()*(b-a);
  // ── cámara: zoom corto hacia donde entró la pelota ──
  window.__nxCam=function(ctx){if(!FX.t0)return;const t=(now()-FX.t0)/1000;if(t>0.85){FX.t0=0;return;}
    const k=t<0.12?t/0.12:Math.max(0,1-(t-0.12)/0.73);const s=1+0.075*k;ctx.translate(FX.zx,FX.zy);ctx.scale(s,s);ctx.translate(-FX.zx,-FX.zy);};
  // ── estela según el tiro (solo con la pelota común) ──
  function kind(){const s=FX.shot;if(!s)return null;if(s.dec)return 'oro';if(s.sp>=FX.fast)return 'fuego';if(s.cv>=0.35)return 'curva';return null;}
  FX.fast=8;
  window.__nxTrail=function(ctx,pos,ratio,radius){const k=kind();if(!k)return false;
    if(k==='fuego'){const hue=8+ratio*45;ctx.fillStyle='hsl('+hue+',100%,'+(50+ratio*12)+'%)';ctx.globalAlpha=Math.min(1,ratio*0.75);}
    else if(k==='curva'){ctx.fillStyle='hsl('+(190+ratio*80)+',95%,70%)';ctx.globalAlpha=ratio*0.6;}
    else{ctx.fillStyle='hsl(45,100%,'+(55+ratio*20)+'%)';ctx.globalAlpha=Math.min(1,ratio*0.8);}
    ctx.beginPath();ctx.arc(pos.x,pos.y,radius*(k==='fuego'?1.35:1.15),0,6.283);ctx.fill();return true;};
  // ── papelitos y chispas ──
  function papelitos(n,cols){for(let i=0;i<n;i++)FX.paper.push({x:RND(90,310),y:RND(-60,0),vy:RND(.6,1.4),vx:RND(-.4,.4),r:RND(0,6.28),vr:RND(-.15,.15),w:RND(2.5,4.5),h:RND(1.5,3),c:cols[i%cols.length],life:RND(150,220)});if(FX.paper.length>140)FX.paper.splice(0,FX.paper.length-140);}
  // ── festejos ──
  const FEST=[{id:'puno',n:'¡Vamos!',e:'✊',p:0,d:'Salto con el puño en alto'},{id:'avion',n:'Avioncito',e:'✈️',p:200,d:'Recorre la cancha con los brazos abiertos'},
    {id:'corazon',n:'Corazón',e:'❤️',p:200,d:'Corazones para la hinchada'},{id:'baile',n:'Bailecito',e:'🎵',p:250,d:'Un pasito de baile'},
    {id:'cielo',n:'Al cielo',e:'☝️',p:250,d:'Dedo al cielo con un haz de luz'},{id:'siu',n:'SIUUU',e:'🌀',p:350,d:'Salto, giro y el grito más famoso'},{id:'silencio',n:'Silencio',e:'🤫',p:350,d:'Callás a la tribuna rival'}];
  const own=()=>{try{const a=JSON.parse(localStorage.getItem('nx_fest_own')||'[]');return a.includes('puno')?a:['puno'].concat(a)}catch(e){return ['puno']}};
  const sel=()=>localStorage.getItem('nx_fest_sel')||'puno';
  function drawCele(ctx){const c=FX.cele;if(!c)return;const t=(now()-c.t0)/1000;if(t>1.6){FX.cele=null;return;}
    const a=Math.min(1,t/0.15,(1.6-t)/0.3);let x=200,y=280;try{if(typeof playerX==='number'&&playerX>0){x=playerX;y=playerY;}}catch(e){}const k=c.k;
    ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';ctx.textBaseline='middle';
    // onda en los pies
    const rr=(t%0.6)/0.6;ctx.strokeStyle='rgba(253,224,71,'+(0.6*(1-rr))+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+18,14+rr*26,4+rr*8,0,0,6.283);ctx.stroke();
    if(k==='cielo'){const g=ctx.createLinearGradient(0,0,0,y);g.addColorStop(0,'rgba(255,250,210,0)');g.addColorStop(1,'rgba(255,250,210,.32)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-10,0);ctx.lineTo(x+10,0);ctx.lineTo(x+30,y+10);ctx.lineTo(x-30,y+10);ctx.fill();ctx.font='22px Arial';ctx.fillText('☝️',x+22,y-30-Math.abs(Math.sin(t*6))*6);}
    if(k==='siu'&&t>0.3){const s=1+Math.max(0,0.25-(t-0.3))*2;ctx.font='900 '+Math.round(32*s)+'px Outfit, Arial Black, sans-serif';ctx.lineWidth=5;ctx.strokeStyle='rgba(0,0,0,.6)';ctx.strokeText('SIUUU',200,175);ctx.fillStyle='#fde047';ctx.fillText('SIUUU',200,175);
      ctx.strokeStyle='rgba(253,224,71,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y-4,22,t*12,t*12+4.5);ctx.stroke();}
    if(k==='puno'&&t>0.15){ctx.font='900 22px Outfit, Arial Black, sans-serif';ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.6)';ctx.strokeText('¡VAMOS!',200,178);ctx.fillStyle='#fff';ctx.fillText('¡VAMOS!',200,178);ctx.font='22px Arial';ctx.fillText('✊',x+24,y-28-Math.abs(Math.sin(t*7))*8);}
    if(k==='silencio'){ctx.font='30px Arial';ctx.fillText('🤫',x+26,y-30);if(t>0.3){ctx.font='900 18px Outfit, Arial Black, sans-serif';ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.6)';ctx.strokeText('SHHH…',200,178);ctx.fillStyle='#e2e8f0';ctx.fillText('SHHH…',200,178);}}
    if(k==='avion'){const ax=x-60+Math.min(1,t/1.3)*120,ay=y-40+Math.sin(t*5)*6;ctx.font='22px Arial';ctx.fillText('✈️',ax,ay);ctx.strokeStyle='rgba(255,255,255,.45)';ctx.setLineDash([3,4]);ctx.beginPath();ctx.moveTo(x-60,y-40);ctx.lineTo(ax-12,ay);ctx.stroke();ctx.setLineDash([]);}
    if(k==='corazon'||k==='baile'){const em=k==='corazon'?'❤️':'🎵';ctx.font='15px Arial';for(let i=0;i<6;i++){const tt=(t*1.1+i/6)%1;ctx.globalAlpha=a*(1-tt);ctx.fillText(em,x+Math.sin(i*2.1+t*3)*30,y-16-tt*70);}}
    ctx.restore();}
  // ── dibujo posterior y seguimiento del tiro ──
  window.__nxFxPost=function(ctx){
    try{if(typeof gameMode!=='undefined'&&gameMode==='online'&&!FX.cele&&!FX.paper.length)return;
      const shot=!!(pelota&&pelota.isShot);
      if(shot&&!FX.lastShot){FX.shot={sp:Math.hypot(pelota.vx||0,pelota.vy||0),cv:Math.abs(+pelota.effect||+pelota.curva||0),dec:!!(typeof isDecisiveShot!=='undefined'&&isDecisiveShot)};FX.maxSp=FX.shot.sp;}
      if(shot&&FX.shot){const sp=Math.hypot(pelota.vx||0,pelota.vy||0);if(sp>FX.shot.sp)FX.shot.sp=sp;
        if(FX.shot.dec&&FX.spark.length<40)FX.spark.push({x:pelota.x+RND(-3,3),y:pelota.y+RND(-3,3),vx:RND(-.8,.8),vy:RND(-.8,.4),l:RND(14,24),m:24});}
      if(!shot&&FX.lastShot)setTimeout(()=>{if(!(pelota&&pelota.isShot))FX.shot=null},600);
      FX.lastShot=shot;
      if(FX.spark.length){ctx.save();for(let i=FX.spark.length-1;i>=0;i--){const s=FX.spark[i];s.x+=s.vx;s.y+=s.vy;s.l--;if(s.l<=0){FX.spark.splice(i,1);continue;}ctx.globalAlpha=s.l/s.m;ctx.fillStyle=i%3?'#fde047':'#fff7cc';ctx.fillRect(s.x,s.y,1.8,1.8);}ctx.restore();}
      if(FX.paper.length){ctx.save();for(let i=FX.paper.length-1;i>=0;i--){const p=FX.paper[i];p.y+=p.vy;p.x+=p.vx+Math.sin((p.life+i)*.08)*.35;p.r+=p.vr;p.life--;if(p.life<=0||p.y>330){FX.paper.splice(i,1);continue;}
        ctx.globalAlpha=Math.min(1,p.life/40);ctx.fillStyle=p.c;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h*Math.abs(Math.cos(p.r*1.7)));ctx.restore();}ctx.restore();}
      drawCele(ctx);
    }catch(e){}
  };
  // ── en el gol ──
  const _ev=window.__nxEv;
  window.__nxEv=function(ev,d){try{if(ev==='gol'&&!(typeof gameMode!=='undefined'&&gameMode==='online')){
      FX.t0=now();FX.zx=Math.max(110,Math.min(290,(pelota&&pelota.x)||200));FX.zy=Math.max(50,Math.min(110,(pelota&&pelota.y)||80));
      const dec=FX.shot&&FX.shot.dec,big=dec||(typeof rachaActual!=='undefined'&&rachaActual>=2)||!!window.__nxBigMatch;
      if(big){let cols=['#ffffff','#f1f5f9','#fde047'];try{const k=window.__nxKitCols&&window.__nxKitCols();if(k)cols=['#ffffff'].concat(k)}catch(e){}papelitos(dec||window.__nxBigMatch?90:45,cols);}
      const s=sel();setTimeout(()=>{FX.cele={k:own().includes(s)?s:'puno',t0:now()};},350);}}catch(e){}
    return _ev&&_ev.apply(this,arguments);};
  // ── tienda de festejos ──
  function esc(t){return String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
  function open(){if(!window.nxModal)return;const o=own(),s=sel();let bal=0;try{bal=obtenerMonedasActuales()}catch(e){}
    let h='<h3>🎉 Mis festejos</h3><div class="sub">Elegí cómo festejás tus goles. Tenés 🪙'+bal+'.</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">';
    FEST.forEach(f=>{const has=o.includes(f.id),on=s===f.id;h+='<button data-f="'+f.id+'" style="text-align:left;padding:12px;border-radius:16px;border:1px solid '+(on?'#facc15':'rgba(255,255,255,.12)')+';background:'+(on?'rgba(250,204,21,.14)':'rgba(255,255,255,.05)')+';color:#fff;font:800 14px Outfit,sans-serif"><div style="font-size:26px">'+f.e+'</div>'+esc(f.n)+'<div style="font:600 11px Outfit,sans-serif;color:#94a3b8;margin:3px 0 6px">'+esc(f.d)+'</div><div style="font:900 12px Outfit,sans-serif;color:'+(on?'#facc15':has?'#4ade80':'#fde68a')+'">'+(on?'✓ EN USO':has?'USAR':'🪙 '+f.p)+'</div></button>';});
    h+='</div>';window.nxModal(h);
    document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const f=FEST.find(x=>x.id===b.dataset.f);const o2=own();
      if(!o2.includes(f.id)){let bl=0;try{bl=obtenerMonedasActuales()}catch(e){}if(bl<f.p){window.nxToast&&nxToast('Te faltan '+(f.p-bl)+' monedas','Jugá el desafío del día o la carrera para juntar.');return;}
        window.nxCoins&&nxCoins(-f.p);o2.push(f.id);localStorage.setItem('nx_fest_own',JSON.stringify(o2));window.nxToast&&nxToast('¡Festejo desbloqueado!',f.e+' '+f.n+' ya es tuyo.','mis');}
      localStorage.setItem('nx_fest_sel',f.id);try{typeof playSound==='function'&&playSound('tap')}catch(e){}open();});}
  window.nxFestejos=open;
})();
