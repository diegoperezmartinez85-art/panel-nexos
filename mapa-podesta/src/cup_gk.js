/* NX Arquero vivo: estilos, lectura del pateador, dificultad que se adapta, vida en pantalla y look de TV */
(function(){
  const STY={
    dibu:    {n:'PROVOCADOR', fake:.78, read:.30, track:1.00, c:'#22c55e'},
    curpua:  {n:'FELINO',     fake:.35, read:.18, track:1.32, c:'#38bdf8'},
    neube:   {n:'MURALLA',    fake:.22, read:.22, track:1.10, c:'#f59e0b'},
    malisson:{n:'ADIVINO',    fake:.45, read:.42, track:1.04, c:'#a78bfa'}
  };
  const DEF={n:'ATAJADOR',fake:.45,read:.25,track:1.05,c:'#22c55e'};
  const sty=()=>{try{return STY[arqueroJugador&&(arqueroJugador.nxStyle||arqueroJugador.id)]||DEF}catch(e){return DEF}};
  const cpuGk=()=>{try{return gameMode!=='dianas'&&gameMode!=='local2p'&&gameMode!=='online'&&!(gameMode==='penales'&&penalesTurno==='defensa')}catch(e){return false}};
  const hist=[];let misses=0,goals=0,lastRead=false;

  window.__nxGkFake=()=>{const s=sty();return Math.min(.92,(s.fake+(goals>=3?.1:0))*(window.__nxCareerDiff||1)*(window.__nxManoEase||1))};
  window.__nxGkTrack=()=>{const s=sty();let k=s.track;if(goals>=3)k*=1.12;if(misses>=2)k*=.85;return k*(window.__nxCareerDiff||1)*(window.__nxManoEase||1)};

  // decide el lado: lee al pateador si repite siempre el mismo palo
  window.__nxGkDecide=function(isLeft,isRight){
    const dir=isLeft?-1:(isRight?1:0);lastRead=false;
    const same=hist.slice(-5).filter(d=>d===dir).length;
    hist.push(dir);if(hist.length>8)hist.shift();
    const s=sty();const tx=dir<0?135:(dir>0?265:200);
    const correcto=Math.abs(window.cpuGoalieTargetX-tx)<1;
    if(!correcto&&same>=3&&Math.random()<s.read+(same-3)*.15){window.cpuGoalieTargetX=tx;lastRead=true;}
    else if(correcto&&misses>=2&&Math.random()<.3){window.cpuGoalieTargetX=dir===0?(Math.random()<.5?135:265):200;} // tras varios errores, una mano al pateador
    else if(!correcto&&goals>=3&&Math.random()<.15){window.cpuGoalieTargetX=tx;}
  };

  // ── vida del arquero ──
  let gx=200,bubble=null,lastStatus='',introKey='';
  const SAVE=['¡Esa es mía!','¡Ni lo sueñes!','¡Acá no pasa nada!','¡Otra vez será!','¡Muy facilito!'];
  const READ=['¡Te leí!','¡Siempre al mismo lado!','¡Ya te conozco!'];
  const GOAL=['¡Uff!','Imparable...','La próxima no entra','¡Qué golazo!'];
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  function say(t,ms){bubble={t,until:performance.now()+(ms||1700)}}

  window.__nxGkLift=function(){
    try{
      const now=performance.now();
      if(pelota.isShot&&!pelota.isSettled){const off=Math.abs(arquero.x-200);return -Math.min(9,off*.12);}
      if(typeof isAiming!=='undefined'&&isAiming)return -Math.abs(Math.sin(now/120))*3.2; // saltitos esperando el tiro
      return Math.sin(now/420)*1.3;
    }catch(e){return 0}
  };
  window.__nxGkPre=function(ctx){ // estela al volar
    try{
      if(pelota.isShot&&!pelota.isSettled&&Math.abs(arquero.x-gx)>1.2){
        ctx.save();ctx.globalAlpha=.22;drawCabezon(ctx,gx,arquero.y+window.__nxGkLift(),arqueroJugador,false,true,false);ctx.restore();
      }
      gx+= (arquero.x-gx)*.35;
    }catch(e){}
  };
  window.__nxGkPost=function(ctx){
    try{window.__nxFxDraw&&window.__nxFxDraw(ctx)}catch(e){}
    try{
      if(!cpuGk()){lastStatus=pelota.status;return}
      const k=(arqueroJugador&&arqueroJugador.id)+'|'+(typeof penalesRondaActual!=='undefined'?(penalesRondaActual<=1):'')+'|'+gameMode;
      if(k!==introKey){introKey=k;say(sty().n.charAt(0)+sty().n.slice(1).toLowerCase()+': ¡vení!',1600);}
      const st=pelota.status;
      if(st!==lastStatus){
        if(st==='bloqueado'){const nearGk=Math.hypot(pelota.x-arquero.x,pelota.y-arquero.y)<38&&!/BARRERA|DESPEJ/i.test(String(typeof bannerTxt!=='undefined'?bannerTxt:''));if(nearGk)say(lastRead?pick(READ):pick(SAVE));misses++;goals=0;}
        else if(st==='gol'){goals++;misses=0;}
        else if(st==='afuera'||st==='palo'){misses++;goals=0;}
        lastStatus=st;
      }
      const s=sty(),x=arquero.x,y=arquero.y;
      // etiqueta de estilo bajo los pies
      ctx.save();ctx.font='900 6.5px Outfit, sans-serif';const lab=s.n;const w=ctx.measureText(lab).width+8;
      ctx.globalAlpha=.85;ctx.fillStyle='rgba(2,6,23,.72)';rr(ctx,x-w/2,y+33,w,10,5);ctx.fill();
      ctx.fillStyle=s.c;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(lab,x,y+38.3);ctx.restore();
      // globo de diálogo
      if(bubble&&performance.now()<bubble.until){
        const left=(bubble.until-performance.now());const a=Math.min(1,left/250);
        ctx.save();ctx.globalAlpha=a;ctx.font='900 9px Outfit, sans-serif';const tw=ctx.measureText(bubble.t).width+14;
        let bx=Math.max(4+tw/2,Math.min(396-tw/2,x+(x<200?28:-28)));const by=Math.max(16,y-48);
        ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.45)';ctx.shadowBlur=6;rr(ctx,bx-tw/2,by-9,tw,18,9);ctx.fill();ctx.shadowBlur=0;
        ctx.beginPath();ctx.moveTo(bx+(x<bx?-6:6),by+8);ctx.lineTo(x+(x<bx?6:-6),y-30);ctx.lineTo(bx+(x<bx?2:-2),by+8);ctx.fill();
        ctx.fillStyle='#0f172a';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(bubble.t,bx,by+.5);ctx.restore();
      }
    }catch(e){}
  };
  function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}

  // ── look de transmisión: viñeta y luz de estadio (pre-renderizado, 2 dibujos por cuadro) ──
  let cv=null,cw=0,ch=0;
  function build(w,h){
    cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');
    const g=c.createRadialGradient(w/2,h*.48,Math.min(w,h)*.30,w/2,h*.5,Math.max(w,h)*.78);
    g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.7,'rgba(2,6,23,.16)');g.addColorStop(1,'rgba(2,6,23,.55)');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    const t=c.createLinearGradient(0,0,0,h*.35);t.addColorStop(0,'rgba(255,244,214,.10)');t.addColorStop(1,'rgba(255,244,214,0)');
    c.fillStyle=t;c.fillRect(0,0,w,h*.35);
    const b=c.createLinearGradient(0,h*.82,0,h);b.addColorStop(0,'rgba(0,0,0,0)');b.addColorStop(1,'rgba(0,0,0,.28)');
    c.fillStyle=b;c.fillRect(0,h*.82,w,h*.18);
    cw=w;ch=h;
  }
  window.__nxGrade=function(ctx){
    try{
      if(window.__nxNoGrade)return;const cn=ctx.canvas;if(!cn.width||!cn.height)return;
      if(!cv||cw!==cn.width||ch!==cn.height)build(cn.width,cn.height);
      ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.drawImage(cv,0,0);ctx.restore();
    }catch(e){}
  };
})();
