/* NX Gol de película: cámara lenta en el último metro y clip del golazo para compartir */
(function(){
  let dec=false,slowUntil=0,slowUsed=false,lastShot=false,rec=null,chunks=[],recStop=0,clip=null,clipMode='',btn=null;
  const online=()=>{try{return gameMode==='online'}catch(e){return true}};
  const mime=()=>{if(!window.MediaRecorder)return null;for(const t of ['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm']){try{if(MediaRecorder.isTypeSupported(t))return t}catch(e){}}return null};
  const MT=mime();
  function startRec(cv){
    if(!MT||rec||!cv||!cv.captureStream)return;
    try{const st=cv.captureStream(30);rec=new MediaRecorder(st,{mimeType:MT,videoBitsPerSecond:1200000});chunks=[];
      rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
      rec.onstop=()=>{const keep=rec&&rec._keep;const b=new Blob(chunks,{type:MT.split(';')[0]});rec=null;chunks=[];if(keep&&b.size>20000){clip=b;showBtn();}};
      rec.start(200);}catch(e){rec=null}
  }
  function stopRec(keep){if(!rec)return;rec._keep=keep;try{rec.stop()}catch(e){rec=null}}
  // se llama en cada cuadro dibujado
  window.__nxMovieTick=function(ctx){
    let p;try{p=pelota}catch(e){return}
    const now=performance.now();
    const shot=!!(p&&p.isShot&&!p.isSettled);
    if(shot&&!lastShot){slowUsed=false;dec=false;try{dec=!!(window.__nxDecisive&&window.__nxDecisive())}catch(e){}if(!online()&&dec){stopRec(false);startRec(ctx.canvas);}}
    lastShot=shot;
    // cámara lenta: último metro de un tiro que va al arco
    if(shot&&dec&&!slowUsed&&!online()&&p.y<118&&p.y>48&&(p.vy===undefined||p.vy<0)&&Math.abs(p.x-200)<78){slowUsed=true;slowUntil=now+480;try{typeof triggerHaptic==='function'&&triggerHaptic('light')}catch(e){}}
    const slow=now<slowUntil;window.__nxSlow=slow?0.45:1;
    if(slow){const c=ctx.canvas,h=Math.round(c.height*0.075);ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba(0,0,0,.85)';ctx.fillRect(0,0,c.width,h);ctx.fillRect(0,c.height-h,c.width,h);ctx.restore();}
    // cortar el clip un rato después de que termina la jugada
    if(rec&&p&&p.status==='gol')rec._goal=true;
    if(rec&&!shot&&!recStop){recStop=now+1400;}
    if(rec&&recStop&&now>recStop){recStop=0;stopRec(!!rec._goal);}
    if(!rec)recStop=0;
  };
  // botón flotante para compartir el golazo
  const css=document.createElement('style');css.textContent=`#nxg-btn{position:fixed;right:12px;top:calc(120px + env(safe-area-inset-top));z-index:99980;display:none;align-items:center;gap:8px;height:44px;padding:0 14px;border:0;border-radius:22px;background:linear-gradient(180deg,#fb923c,#ea580c);color:#fff;font:900 13px 'Outfit',system-ui,sans-serif;box-shadow:0 10px 24px rgba(234,88,12,.45);cursor:pointer;animation:nxgIn .4s cubic-bezier(.2,1.5,.4,1)}#nxg-btn.on{display:flex}@keyframes nxgIn{from{transform:scale(.4);opacity:0}}`;document.head.appendChild(css);
  btn=document.createElement('button');btn.id='nxg-btn';btn.textContent='🎬 Compartir golazo';document.body.appendChild(btn);
  let hideT=0;
  function showBtn(){btn.classList.add('on');clearTimeout(hideT);hideT=setTimeout(()=>btn.classList.remove('on'),9000);}
  btn.onclick=async()=>{
    if(!clip)return;const ext=clip.type.includes('mp4')?'mp4':'webm';
    const f=new File([clip],'golazo-copa-nexos.'+ext,{type:clip.type});const link=location.origin+location.pathname;
    const text='⚽ ¡Mirá este golazo en Copa Nexos! ¿Lo podés igualar?\n'+link;
    try{
      if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text});}
      else{const a=document.createElement('a');a.href=URL.createObjectURL(clip);a.download=f.name;document.body.appendChild(a);a.click();a.remove();window.nxToast&&nxToast('Video guardado','Mandalo por WhatsApp junto con el link del juego.');}
    }catch(e){}
    btn.classList.remove('on');
  };
  window.nxGolazoDisponible=()=>!!clip;
})();
