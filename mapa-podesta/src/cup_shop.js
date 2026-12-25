/* NX Tienda y Leyenda: precio claro antes de guardar, un solo pago, sin cobros dobles */
(function(){
  const g=id=>document.getElementById(id);
  const coinsNow=()=>{try{return window.obtenerMonedasActuales()}catch(e){return 0}};
  function getPaid(){
    try{const p=JSON.parse(localStorage.getItem('nx_legend_paid')||'null');if(p)return p}catch(e){}
    try{const l=JSON.parse(localStorage.getItem('nx_futbol_custom_legend')||'null');if(l)return [l.fuerza||76,l.comba||76,l.precision||76]}catch(e){}
    return [76,76,76];
  }
  window.__nxLegendCost=function(){
    const paid=getPaid();
    const cur=['fuerza','curva','precision'].map(k=>parseInt((g('slider-'+k)||{}).value||76));
    const stats=cur.reduce((a,v,i)=>a+Math.max(0,v-Math.max(76,paid[i]||76)),0)*15;
    const pat=(g('editor-jersey-pattern')||{}).value||'lisa';
    let kits=['lisa'];try{kits=getUnlockedKits()}catch(e){}
    const kit=(pat!=='lisa'&&!kits.includes(pat))?pat:null;
    const mk=(g('editor-mask-type')||{}).value||'none';
    let masks=['none'];try{masks=getUnlockedMasks()}catch(e){}
    const mask=(mk!=='none'&&!masks.includes(mk))?mk:null;
    return {stats,kit,mask,cur,paid,total:stats+(kit?200:0)+(mask?250:0)};
  };
  window.__nxLegendPaid=function(c){
    try{const p=c.paid.map((v,i)=>Math.max(v||76,c.cur[i]));localStorage.setItem('nx_legend_paid',JSON.stringify(p))}catch(e){}
  };
  window.nxFaltanMonedas=function(n){
    window.nxToast&&nxToast('Te faltan '+n+' monedas','Abrí el cofre gratis, cumplí misiones o desafiá a un amigo para ganar más.');
    setTimeout(()=>{try{window.abrirTiendaMonedas()}catch(e){}},500);
  };

  // ── botón GUARDAR con el precio a la vista ──
  const css=`#nxs-sum{display:none;margin:0 0 8px;padding:9px 12px;border-radius:12px;background:rgba(250,204,21,.08);border:1px solid rgba(250,204,21,.3);color:#fde68a;font:700 11.5px 'Outfit',sans-serif;line-height:1.35}
  #nxs-sum b{color:#fff}
  .nxs-short{background:linear-gradient(135deg,#f97316,#ea580c)!important;box-shadow:0 4px 15px rgba(234,88,12,.35)!important}
  .nxs-web .nxs-app{display:inline-block}
  .nxs-app{display:none;margin-left:6px;padding:2px 7px;border-radius:7px;background:rgba(148,163,184,.18);color:#cbd5e1;font:900 9px 'Outfit',sans-serif;letter-spacing:.8px;vertical-align:middle}
  .nxs-web [onclick^="comprarMonedas"]{opacity:.55}
  #mundial-modo-title,.game-modes-container,#leyenda-upgrade-cost{display:none!important}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  let saveBtn=null,sum=null;
  function findSave(){
    if(saveBtn&&document.contains(saveBtn))return saveBtn;
    saveBtn=[...document.querySelectorAll('#futbol-editor-overlay [onclick^="guardarLeyendaPersonalizada"]')][0]||null;
    if(saveBtn&&!g('nxs-sum')){sum=document.createElement('div');sum.id='nxs-sum';const row=saveBtn.parentNode;row.parentNode.insertBefore(sum,row);}
    return saveBtn;
  }
  setInterval(()=>{
    const ov=g('futbol-editor-overlay');if(!ov||getComputedStyle(ov).display==='none')return;
    const b=findSave();if(!b)return;
    const c=window.__nxLegendCost(),have=coinsNow();
    const parts=[];if(c.stats)parts.push('Mejoras <b>🪙'+c.stats+'</b>');if(c.kit)parts.push('Camiseta <b>🪙200</b>');if(c.mask)parts.push('Máscara <b>🪙250</b>');
    sum.style.display=c.total?'block':'none';
    if(c.total)sum.innerHTML=parts.join(' · ')+'<br>Total <b>🪙'+c.total+'</b> · Tenés <b>🪙'+have+'</b>';
    const txt=!c.total?'GUARDAR LEYENDA':(c.total>have?'TE FALTAN 🪙'+(c.total-have):'GUARDAR · 🪙'+c.total);
    if(b.textContent!==txt)b.textContent=txt;
    b.classList.toggle('nxs-short',c.total>have);
  },400);

  // ── tienda clara en la web ──
  const web=!(window.AndroidBillingBridge&&window.AndroidBillingBridge.buyProduct)&&!window.store;
  function marcarTienda(){
    const m=g('modal-tienda-monedas');if(!m)return;
    m.classList.toggle('nxs-web',web);
    if(!web)return;
    m.querySelectorAll('[onclick^="comprarMonedas"]').forEach(el=>{
      if(el.querySelector('.nxs-app'))return;
      const t=[...el.querySelectorAll('*')].find(n=>n.children.length===0&&/(Bolsa|Cofre|B[oó]veda)/i.test(n.textContent||''));
      if(t){const s=document.createElement('span');s.className='nxs-app';s.textContent='EN LA APP';t.appendChild(s);}
    });
  }
  const _abrir=window.abrirTiendaMonedas;
  if(typeof _abrir==='function')window.abrirTiendaMonedas=function(){const r=_abrir.apply(this,arguments);try{marcarTienda();const m=g('modal-tienda-monedas');if(m)m.style.zIndex='100001'}catch(e){}return r};
})();
