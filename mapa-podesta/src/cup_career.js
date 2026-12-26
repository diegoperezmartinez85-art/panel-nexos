/* NX Modo Carrera: de la cantera a la cima, fichajes, selección y Balón Dorado */
(function(){
  const K='nx_career_v1';
  // tier: 1 Reserva, 2 Primera Argentina, 3 Brasil/MLS, 4 Europa, 5 Europa grandes
  const CL=[
    ['xen','Xeneizes de La Ribera','AR',2,'#0b3d91','#f7c600'],['mil','Millonarios de Núñez','AR',2,'#ffffff','#e1001a'],
    ['aca','Académicos de Avellaneda','AR',2,'#6cb4ee','#ffffff'],['dia','Diablos Rojos de Avellaneda','AR',2,'#d0021b','#ffffff'],
    ['cue','Cuervos de Boedo','AR',2,'#1d3a8a','#c8102e'],['can','Canallas del Parque','AR',2,'#0a3a8c','#f6c500'],
    ['lep','Leprosos del Parque','AR',2,'#d0021b','#111111'],['pin','Pinchas de La Plata','AR',2,'#d0021b','#ffffff'],
    ['lob','Lobos del Bosque','AR',2,'#ffffff','#0b2a6f'],['for','Fortineros de Liniers','AR',2,'#ffffff','#0b3d91'],
    ['gra','Granates del Sur','AR',2,'#7a1730','#ffffff'],['bic','Bichos de La Paternal','AR',2,'#d0021b','#ffffff'],
    ['fla','Rubro-Negro da Gávea','BR',3,'#c8102e','#111111'],['ver','Verdão Paulista','BR',3,'#006437','#ffffff'],
    ['tri','Tricolor do Morumbi','BR',3,'#ffffff','#e1001a'],['tim','Timão do Parque','BR',3,'#111111','#ffffff'],
    ['pei','Peixe da Vila','BR',3,'#ffffff','#111111'],['gal','Galo Mineiro','BR',3,'#111111','#ffffff'],
    ['gar','Garzas Rosas de Miami','US',3,'#f7b5cd','#111111'],['glx','Galaxias de Los Ángeles','US',3,'#00245d','#ffd200'],
    ['dor','Dorados de Hollywood','US',3,'#111111','#c39e6d'],['tor','Toros de Nueva York','US',3,'#ffffff','#d0021b'],
    ['leo','Leones de Bilbao','EU',4,'#d0021b','#ffffff'],['par','Partenopeos de Nápoles','EU',4,'#12a0d7','#ffffff'],
    ['art','Artilleros de Londres','EU',4,'#e1001a','#ffffff'],['blu','Azules de Londres','EU',4,'#034694','#ffffff'],
    ['ros','Rossoneri de Milán','EU',4,'#d0021b','#111111'],['bav','Bávaros de Múnich','EU',4,'#dc052d','#ffffff'],
    ['mer','Merengues de Madrid','EU',5,'#ffffff','#c9a227'],['cul','Culés de Barcelona','EU',5,'#a50044','#004d98'],
    ['col','Colchoneros de Madrid','EU',5,'#cb3524','#ffffff'],['ciu','Ciudadanos Celestes','EU',5,'#6cabdd','#ffffff'],
    ['roj','Rojos de Anfield','EU',5,'#c8102e','#ffffff'],['nez','Neroazzurri de Milán','EU',5,'#0068a8','#111111'],
    ['vec','Vecchia Signora de Turín','EU',5,'#111111','#ffffff'],['psg','Parisinos del Parque','EU',5,'#004170','#da291c'],
    ['man','Diablos de Mánchester','EU',4,'#da291c','#ffffff'],['tot','Gallos del Norte de Londres','EU',4,'#ffffff','#132257'],
    ['new','Urracas de Newcastle','EU',4,'#111111','#ffffff'],['avl','Villanos de Birmingham','EU',4,'#670e36','#95bfe5'],
    ['val','Che de Valencia','EU',4,'#ffffff','#ee3524'],['bet','Béticos de Sevilla','EU',4,'#00954c','#ffffff'],
    ['rso','Txuri-Urdin de San Sebastián','EU',4,'#0067b1','#ffffff'],['sub','Submarino Amarillo','EU',4,'#ffe667','#005187'],
    ['rom','Lobos de Roma','EU',4,'#8e1f2f','#f0bc42'],['laz','Águilas de Roma','EU',4,'#87d8f7','#ffffff'],
    ['fio','Viola de Florencia','EU',4,'#592c82','#ffffff'],['ata','Diosa de Bérgamo','EU',4,'#1e71b8','#111111'],
    ['bvb','Negro-Amarillos de Dortmund','EU',4,'#fde100','#111111'],['lev','Farmacéuticos de Leverkusen','EU',4,'#e32221','#111111'],
    ['rbl','Toros de Leipzig','EU',4,'#ffffff','#dd0741'],['sge','Águilas de Fráncfort','EU',4,'#111111','#e1000f'],
    ['vfb','Suabos de Stuttgart','EU',4,'#ffffff','#e32219'],
    ['mar','Olímpicos de Marsella','EU',4,'#ffffff','#2faee0'],['lyo','Leones de Lyon','EU',4,'#ffffff','#da0812'],
    ['lil','Dogos de Lille','EU',4,'#e01e13','#20325f'],['mon','Monegascos del Principado','EU',4,'#e51b22','#ffffff'],
    ['len','Sangre y Oro de Lens','EU',4,'#fff200','#ec1c24']
  ].map(a=>({id:a[0],n:a[1],lg:a[2],t:a[3],c1:a[4],c2:a[5]}));
  // camisetas: patrón (lisa, bastones, franja-horizontal, banda, mitades) y color del short
  const KIT={xen:['franja-horizontal','#0b3d91'],mil:['banda','#111111'],aca:['bastones','#111111'],dia:['lisa','#0b2a6f'],cue:['bastones','#1d3a8a'],can:['bastones','#ffffff'],
    lep:['mitades','#111111'],pin:['bastones','#111111'],lob:['franja-horizontal','#ffffff'],for:['banda','#ffffff'],gra:['lisa','#7a1730'],bic:['lisa','#ffffff'],
    fla:['franja-horizontal','#ffffff'],ver:['lisa','#ffffff'],tri:['franja-horizontal','#ffffff'],tim:['lisa','#111111'],pei:['lisa','#ffffff'],gal:['bastones','#111111'],
    gar:['lisa','#111111'],glx:['franja-horizontal','#ffffff'],dor:['lisa','#111111'],tor:['lisa','#ffffff'],leo:['bastones','#111111'],par:['lisa','#ffffff'],
    art:['lisa','#ffffff'],blu:['lisa','#034694'],ros:['bastones','#ffffff'],bav:['lisa','#dc052d'],mer:['lisa','#ffffff'],cul:['bastones','#004d98'],
    col:['bastones','#1d3a8a'],ciu:['lisa','#ffffff'],roj:['lisa','#c8102e'],nez:['bastones','#111111'],vec:['bastones','#111111'],psg:['franja-horizontal','#004170'],
    man:['lisa','#ffffff'],tot:['lisa','#132257'],new:['bastones','#111111'],avl:['lisa','#ffffff'],val:['lisa','#111111'],bet:['bastones','#ffffff'],rso:['bastones','#ffffff'],sub:['lisa','#ffe667'],
    rom:['lisa','#ffffff'],laz:['lisa','#ffffff'],fio:['lisa','#ffffff'],ata:['bastones','#111111'],bvb:['lisa','#111111'],lev:['lisa','#111111'],rbl:['lisa','#ffffff'],sge:['lisa','#111111'],vfb:['franja-horizontal','#ffffff'],
    mar:['lisa','#ffffff'],lyo:['lisa','#ffffff'],lil:['lisa','#20325f'],mon:['mitades','#ffffff'],len:['franja-horizontal','#111111']};
  const NKIT={ar:['bastones','#6cb4ee','#ffffff','#111111'],br:['lisa','#facc15','#16a34a','#1d4ed8'],uy:['lisa','#6cb4ee','#ffffff','#111111'],co:['lisa','#facc15','#1d3a8a','#1d3a8a'],
    cl:['lisa','#d0021b','#ffffff','#1d3a8a'],mx:['lisa','#166534','#ffffff','#ffffff'],py:['bastones','#d0021b','#ffffff','#1d3a8a'],es:['lisa','#c8102e','#facc15','#1d3a8a'],
    fr:['lisa','#1d3a8a','#ffffff','#ffffff'],it:['lisa','#1d6fd6','#ffffff','#ffffff'],de:['lisa','#ffffff','#111111','#111111'],en:['lisa','#ffffff','#1d3a8a','#1d3a8a'],
    pt:['lisa','#9f1239','#166534','#166534'],us:['lisa','#ffffff','#1d3a8a','#1d3a8a']};
  const GKN=['El Pulpo','La Muralla','El Gato','Paredón','El Muro','La Araña','El Halcón','Cerrojo'];
  const FN={AR:['Tomás','Facundo','Nahuel','Agustín','Franco','Lautaro','Matías','Gonzalo','Ezequiel','Leandro','Cristian','Marcos','Julián','Bruno','Iván','Santiago','Ramiro','Germán'],
    BR:['Thiago','Rafael','Lucas','Weverton','Everson','Cássio','Fábio','Diego','Bruno','Hugo','Gabriel','Matheus'],
    US:['Matt','Brad','Zack','Sean','Tyler','Ethan','Kyle','Chris','Jake','Drake','Josh','Andre'],
    en:['Jack','Harry','Sam','Tom','Aaron','Jordan','James','Ben','Callum','Dean','Luke','Ollie'],es:['Álex','Unai','Iñaki','David','Sergio','Pau','Jon','Rubén','Joan','Diego','Adrián','Marc'],
    it:['Gianluca','Marco','Alessio','Davide','Federico','Matteo','Simone','Lorenzo','Andrea','Pietro','Nicolò','Luca'],de:['Lukas','Jonas','Leon','Florian','Kevin','Niklas','Tim','Moritz','Jan','Felix','Marvin','Oliver'],
    fr:['Hugo','Lucas','Mathis','Théo','Benoît','Alban','Mike','Kévin','Steve','Brice','Yann','Rémi']};
  const SN={en:['Pickford','Walsh','Henderson','Fletcher','Bennett','Hughes','Pope','Ramsdale','Carter','Shaw','Wright','Morris'],es:['Remiro','Iturbe','Sánchez','Garrido','Llorente','Ortega','Soler','Arrizabalaga','Herrero','Villar','Martín','Agirre'],
    it:['Rossi','Ferrari','Esposito','Bianchi','Romano','Ricci','Marino','Greco','Bruno','Galli','Conti','Caruso'],de:['Müller','Schmidt','Becker','Hoffmann','Wagner','Schulz','Koch','Richter','Krüger','Wolf','Zimmermann','Braun'],
    fr:['Moreau','Lefebvre','Dubois','Laurent','Girard','Bonnet','Fournier','Mercier','Lambert','Faure','Rousseau','Blanc']};
  const SUR={AR:['Ferreyra','Godoy','Benítez','Ríos','Cardozo','Olmedo','Sosa','Villalba','Quiroga','Acosta','Ledesma','Peralta','Rossi','Lanzini','Medina','Herrera','Aguirre','Molina','Domínguez','Paredes','Romero','Ibáñez','Correa','Ojeda'],BR:['Souza','Lima','Ribeiro','Barbosa','Carvalho','Teixeira','Moura','Pires','Santos','Oliveira','Alves','Rocha','Nascimento','Araújo','Mendes','Costa'],
    US:['Miller','Walker','Brooks','Turner','Ramírez','Carter','Hayes','Reyes','Johnson','Bennett','Cooper','Morgan','Parker','Steffen','Horvath','Zimmerman'],EU:['Rossi','Müller','Moreau','García','Novak','Bianchi','Lindqvist','Duarte','Kovač','Martens']};
  const SKIN=['#ffedd5','#fde2c4','#f5d0a9','#e0ac69','#c68642','#8d5524','#5c3a21'],HAIRC=['#18181b','#18181b','#2b1a0a','#2b1a0a','#3f2a1d','#5c4033'],HAIRB=['#a16207','#c8a165'];
  const HAIRT=['corto-despeinado','corto-despeinado','buzz','rapado-oscuro','rulos-cortos','corto-despeinado','buzz','calvo'];
  const GKC=['#22c55e','#f97316','#a855f7','#facc15','#06b6d4','#ec4899','#84cc16'];
  const GST=['dibu','curpua','neube','malisson'];
  const hsh=t=>{let h=7;for(const ch of String(t))h=(h*31+ch.charCodeAt(0))>>>0;return h};
  function person(seed,lg,kit,goalie){
    const h=hsh(seed),pick=(a,k)=>a[(h>>>k)%a.length];
    const ctry=String(lg).length===2&&lg===lg.toLowerCase()?lg:null;const L=ctry?'EU':lg;
    const sur=ctry&&SN[ctry]?SN[ctry]:(SUR[L]||SUR.AR),fn=FN[ctry||L]||FN.AR;
    const skin=pick(SKIN,7),dark=SKIN.indexOf(skin)>=4;
    const ht=dark&&(h>>>21)%3===0?'afro-short':pick(HAIRT,11);
    const hc=(ctry==='de'||ctry==='en'||L==='US')&&!dark&&(h>>>23)%4===0?pick(HAIRB,25):pick(HAIRC,9);
    const nm=goalie?((h>>>27)%5===0?pick(GKN,1)+' '+pick(sur,5):pick(fn,1)+' '+pick(sur,5)):pick(sur,3);
    const o={id:'nxc_'+seed,nombre:nm,pais:'',skin,hair:hc,hairType:ht,beard:(h>>>13)%3===0?hc:null,beardType:(h>>>13)%3===0?'beard':'none'};
    if(goalie){const c=pick(GKC,17);o.jersey=[c,c];o.jerseyPattern='lisa';o.shortColor='#111111';o.nxStyle=pick(GST,19);}
    else{o.jersey=[kit[1],kit[2]];o.jerseyPattern=kit[0];o.shortColor=kit[3];}
    return o;
  }
  const clubKit=c=>{const k=KIT[c.id]||['lisa',c.c1];return [k[0],c.c1,c.c2,k[1]]};
  const natKit=id=>NKIT[id]||NKIT.ar;
  function rivalOf(m){
    if(m.opp.flag){const n=NAC.find(x=>x[1]===m.opp.n)||NAC[0];const L={ar:'AR',br:'BR',us:'US',mx:'AR',uy:'AR',co:'AR',cl:'AR',py:'AR',pt:'es'}[n[0]]||n[0];return {lg:L,kit:natKit(n[0]),key:'nat_'+n[0]+'_e'+Math.floor(((C&&C.temp)||1)/3)};}
    return {lg:m.opp.lg==='EU'?(EUC[m.opp.id]||'es'):m.opp.lg,kit:clubKit(m.opp),key:m.opp.id+'_e'+Math.floor(((C&&C.temp)||1)/3)};
  }
  window.__nxCareerGk=function(m){const r=rivalOf(m);return person(r.key+'_gk',r.lg,r.kit,true)};
  const LIGA={1:'Reserva · Liga Argentina',2:'Primera · Liga Argentina',3:'Brasileirão / MLS',4:'Europa',5:'Europa · Elite'};
  const LG={AR:'Liga Argentina',BR:'Brasileirão',US:'MLS',EU:'Europa'};
  const NAC=[['ar','Argentina','🇦🇷'],['br','Brasil','🇧🇷'],['uy','Uruguay','🇺🇾'],['co','Colombia','🇨🇴'],['cl','Chile','🇨🇱'],['mx','México','🇲🇽'],['py','Paraguay','🇵🇾'],['es','España','🇪🇸'],['fr','Francia','🇫🇷'],['it','Italia','🇮🇹'],['de','Alemania','🇩🇪'],['en','Inglaterra','🏴'],['pt','Portugal','🇵🇹'],['us','Estados Unidos','🇺🇸']];
  const club=id=>CL.find(c=>c.id===id);
  const nac=id=>NAC.find(n=>n[0]===id)||NAC[0];
  const FECHAS=6;
  // situaciones: m=modo del juego, s=tiros, need=goles, tm=segundos
  const SIT={
    tl1:{m:'clasico',s:1,need:1,t:"Minuto 90, van 1 a 1",d:'Tiro libre al borde del área. Si la metés, ganan.'},
    tl2:{m:'clasico',s:2,need:1,t:'Último ataque',d:'Tenés 2 tiros libres para meter el gol del triunfo.'},
    tl3:{m:'clasico',s:2,need:2,t:'Hay que dar vuelta el partido',d:'Van perdiendo 1 a 0: metés los 2 tiros libres y lo ganan.'},
    ta:{m:'timeattack',tm:25,need:3,t:'Asedio final',d:'Quedan 25 segundos: hacé 3 goles.'},
    pen:{m:'penales',t:'Definición por penales',d:'Pateás y atajás. Ganá la tanda.'},
    pen1:{m:'clasico',s:1,need:1,set:['penal'],t:'¡Penal en el último minuto!',d:'Te hicieron falta en el área. Un solo penal para ganar.'},
    mano:{m:'clasico',s:2,need:1,set:['mano'],t:'Mano a mano',d:'Quedaste solo frente al arquero, que sale a achicar. 2 chances para definir.'},
    mano1:{m:'clasico',s:1,need:1,set:['mano'],t:'Contraataque letal',d:'Último contraataque: mano a mano y una sola chance.'},
    ang:{m:'clasico',s:2,need:1,set:['ang'],t:'Tiro libre de costado',d:'Falta cerca del área, bien escorada. 2 intentos para clavarla.'},
    bomba:{m:'clasico',s:2,need:1,set:['bomba'],t:'Bombazo de 30 metros',d:'Lejos y con barrera. Hay que pegarle con todo: 2 intentos.'},
    corner:{m:'clasico',s:2,need:1,set:['corner'],t:'Córner al área',d:'Centro desde el córner: cabeceala al arco antes que el defensor. 2 chances.'},
    combo:{m:'clasico',s:2,need:1,set:['mano','penal'],t:'Partido de ida y vuelta',d:'Primero un mano a mano; si no entra, tenés un penal. Con un gol ganan.'},
    pend:{m:'clasico',s:1,need:1,set:['penal'],t:'Penal decisivo',d:'Todo se define en un penal. Si lo metés, son campeones.'}
  };
  const POOL=['mano','mano1','pen1','corner','corner','combo','ang','tl1','mano','corner'];
  const NOM={corner:'CÓRNER',penal:'PENAL',mano:'MANO A MANO',ang:'TIRO LIBRE DE COSTADO',bomba:'BOMBAZO DE LEJOS',tl:'TIRO LIBRE'};
  function plan(){const p=['corner','mano','pen1',rnd(['corner','mano1']),rnd(['ang','tl1','combo'])].sort(()=>Math.random()-.5);p.push(rnd(['combo','tl1','mano1']));return p;}
  const PLAN=['tl2','tl1','tl3','ta','tl1','tl3','ta','pen'];
  let C=null;try{C=JSON.parse(localStorage.getItem(K))}catch(e){}
  const save=()=>{try{localStorage.setItem(K,JSON.stringify(C))}catch(e){}};
  const rnd=a=>a[Math.floor(Math.random()*a.length)];
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const coins=n=>{try{window.nxCoins&&window.nxCoins(n)}catch(e){}};
  const snd=k=>{try{typeof playSound==='function'&&playSound(k)}catch(e){}};
  const hap=k=>{try{typeof triggerHaptic==='function'&&triggerHaptic(k)}catch(e){}};
  const ABX={blu:'AZL',art:'ART',psg:'PAR',pin:'PIN',mer:'MER',col:'COL'};const ab=c=>ABX[c.id]||c.n.split(' ').filter(w=>w.length>2&&!/^(de|del|da|do|los|las)$/i.test(w)).map(w=>w[0]).join('').slice(0,3).toUpperCase();
  const badge=(c,sz)=>'<span class="nxc-bd" style="width:'+sz+'px;height:'+sz+'px;font-size:'+Math.round(sz*.32)+'px;background:linear-gradient(135deg,'+c.c1+' 0 50%,'+c.c2+' 50% 100%)"><b>'+ab(c)+'</b></span>';
  const player=()=>{try{return selectedPlayer?selectedPlayer.nombre:'Tu leyenda'}catch(e){return 'Tu leyenda'}};

  const css=`#nxc{position:fixed;inset:0;z-index:99990;display:none;overflow:auto;background:radial-gradient(120% 50% at 50% 0%,#1b2550 0%,#070b18 60%);color:#f1f5f9;font-family:'Outfit',system-ui,sans-serif;padding:calc(14px + env(safe-area-inset-top)) 14px calc(110px + env(safe-area-inset-bottom))}
  #nxc.on{display:block}#nxc .w{max-width:480px;margin:0 auto}
  .nxc-top{display:flex;align-items:center;gap:10px;margin-bottom:14px}.nxc-top h2{flex:1;margin:0;font:900 20px 'Outfit',system-ui,sans-serif;letter-spacing:1px;background:linear-gradient(90deg,#fde68a,#f59e0b);-webkit-background-clip:text;background-clip:text;color:transparent}
  body.nxc-lock #mundial-seleccion,body.nxc-lock #mundial-seleccion *{pointer-events:none!important}
  .nxc-x{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#cbd5e1;font-size:18px;cursor:pointer}
  .nxc-bd{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;border:2px solid rgba(255,255,255,.85);box-shadow:0 4px 12px rgba(0,0,0,.4);flex:0 0 auto}
  .nxc-bd b{color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.9),0 0 2px #000;font-weight:900;letter-spacing:.5px}
  .nxc-card{border-radius:20px;padding:14px;margin-bottom:12px;background:linear-gradient(180deg,rgba(30,41,59,.85),rgba(15,23,42,.92));border:1px solid rgba(255,255,255,.08)}
  .nxc-me{display:flex;align-items:center;gap:12px}.nxc-me .i{flex:1;min-width:0}.nxc-me .n{font-weight:900;font-size:16px}.nxc-me .s{font-size:11.5px;color:#94a3b8;margin-top:2px}
  .nxc-ov{width:62px;height:62px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:conic-gradient(#fbbf24 calc(var(--p)*1%),rgba(255,255,255,.08) 0);position:relative}
  .nxc-ov:before{content:'';position:absolute;inset:5px;border-radius:50%;background:#0f172a}.nxc-ov b,.nxc-ov small{position:relative}.nxc-ov b{font-size:20px;color:#fde68a}.nxc-ov small{font-size:7.5px;color:#94a3b8;letter-spacing:1px}
  .nxc-next .k{font-size:10.5px;color:#22d3ee;font-weight:900;letter-spacing:1.5px}.nxc-vs{display:flex;align-items:center;justify-content:space-between;margin:12px 0}
  .nxc-vs .t{flex:1;text-align:center;font-weight:800;font-size:12px}.nxc-vs .t div{margin-top:6px}.nxc-vs .v{font:900 18px 'Outfit',system-ui,sans-serif;color:#64748b}
  .nxc-sit{padding:10px 12px;border-radius:14px;background:rgba(251,191,36,.08);border:1px solid rgba(251,191,36,.28)}.nxc-sit b{display:block;color:#fde68a;font-size:14px}.nxc-sit span{font-size:12px;color:#e2e8f0}
  .nxc-go{display:block;width:100%;height:58px;margin-top:12px;border:0;border-radius:18px;font:900 19px 'Outfit',system-ui,sans-serif;letter-spacing:1.5px;color:#06210f;background:linear-gradient(180deg,#4ade80,#16a34a);box-shadow:0 12px 28px rgba(22,163,74,.4);cursor:pointer}
  .nxc-go.gold{color:#1a1204;background:linear-gradient(180deg,#fde047,#f59e0b);box-shadow:0 12px 28px rgba(245,158,11,.4)}
  .nxc-h{font-size:10.5px;font-weight:900;letter-spacing:1.5px;color:#94a3b8;margin:0 0 8px}
  .nxc-tb{width:100%;border-collapse:collapse;font-size:12.5px}.nxc-tb td{padding:6px 4px;border-top:1px solid rgba(255,255,255,.06)}.nxc-tb tr.me td{color:#fde68a;font-weight:900}.nxc-tb td:last-child{text-align:right;font-weight:900}
  .nxc-dots{display:flex;gap:5px;margin-top:8px}.nxc-dots i{flex:1;height:6px;border-radius:3px;background:rgba(255,255,255,.08)}.nxc-dots i.w{background:#22c55e}.nxc-dots i.l{background:#ef4444}.nxc-dots i.n{background:#fbbf24}
  .nxc-vit{display:flex;gap:10px;flex-wrap:wrap}.nxc-vit span{padding:7px 10px;border-radius:12px;background:rgba(255,255,255,.05);font-size:12px;font-weight:800}
  .nxc-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .nxc-opt{display:flex;align-items:center;gap:10px;padding:10px;border-radius:16px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.04);color:#f1f5f9;text-align:left;cursor:pointer;font:800 12px 'Outfit',system-ui,sans-serif}
  .nxc-opt:active{transform:scale(.97)}.nxc-opt.sel{border-color:#4ade80;box-shadow:0 0 0 1px #4ade80}
  .nxc-offer{display:flex;align-items:center;gap:12px;padding:12px;border-radius:18px;margin-bottom:10px;background:linear-gradient(110deg,rgba(14,165,233,.16),rgba(124,58,237,.16));border:1px solid rgba(56,189,248,.35)}
  .nxc-offer .i{flex:1}.nxc-offer .n{font-weight:900;font-size:14px}.nxc-offer .s{font-size:11px;color:#a5b4fc;margin-top:2px}
  .nxc-offer button{height:40px;padding:0 14px;border-radius:12px;border:0;font:900 12px 'Outfit',system-ui,sans-serif;background:linear-gradient(180deg,#4ade80,#16a34a);color:#06210f;cursor:pointer}
  .nxc-big{text-align:center;padding:18px 8px}.nxc-big .e{font-size:76px;filter:drop-shadow(0 0 26px rgba(251,191,36,.6));animation:nxcPop .6s cubic-bezier(.2,1.6,.4,1)}
  .nxc-big h3{margin:8px 0 4px;font:900 24px 'Outfit',system-ui,sans-serif;color:#fde68a}.nxc-big p{margin:0;color:#cbd5e1;font-size:13px}
  @keyframes nxcPop{from{transform:scale(.3);opacity:0}}
  .nxc-link{display:block;width:100%;margin-top:8px;background:none;border:0;color:#94a3b8;font:700 12px 'Outfit',system-ui,sans-serif;text-decoration:underline;cursor:pointer}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const ov=document.createElement('div');ov.id='nxc';ov.innerHTML='<div class="w"></div>';document.body.appendChild(ov);
  const W=()=>ov.querySelector('.w');
  function show(html){W().innerHTML=html;ov.classList.add('on');ov.scrollTop=0;const x=ov.querySelector('.nxc-x');if(x)x.onclick=()=>{document.body.classList.remove('nxc-lock');close();};}
  function close(){ov.classList.remove('on');}
  const top=t=>'<div class="nxc-top"><h2>'+t+'</h2><button class="nxc-x" aria-label="Cerrar">×</button></div>';

  // ── alta de carrera ──
  let pickClub=null,pickNac=null,pickNum=10,pickFoot='d';
  function wizard(){
    const ar=CL.filter(c=>c.lg==='AR');
    let h=top('MODO CARRERA')+'<div class="nxc-card"><div class="nxc-h">1. ELEGÍ EL CLUB DONDE NACISTE</div><div class="nxc-grid">';
    ar.forEach(c=>h+='<button class="nxc-opt'+(pickClub===c.id?' sel':'')+'" data-c="'+c.id+'">'+badge(c,34)+'<span>'+esc(c.n)+'</span></button>');
    h+='</div></div><div class="nxc-card"><div class="nxc-h">2. ELEGÍ TU SELECCIÓN</div><div class="nxc-grid">';
    NAC.forEach(n=>h+='<button class="nxc-opt'+(pickNac===n[0]?' sel':'')+'" data-n="'+n[0]+'"><span style="font-size:22px">'+n[2]+'</span><span>'+n[1]+'</span></button>');
    h+='</div></div><div class="nxc-card"><div class="nxc-h">3. TU NÚMERO Y TU PIE</div><div style="display:flex;flex-wrap:wrap;gap:6px">'+[7,8,9,10,11,14,19,21,30].map(n=>'<button class="nxc-opt'+(pickNum===n?' sel':'')+'" data-num="'+n+'" style="flex:0 0 auto;min-width:48px;padding:8px 10px;font:900 16px Outfit,Arial">'+n+'</button>').join('')+'</div><div style="display:flex;gap:8px;margin-top:8px">'+[['d','🦶 Diestro'],['z','🦶 Zurdo']].map(f=>'<button class="nxc-opt'+(pickFoot===f[0]?' sel':'')+'" data-foot="'+f[0]+'" style="flex:1;padding:10px">'+f[1]+'</button>').join('')+'</div></div>';
    h+='<div class="nxc-card" style="font-size:12px;color:#cbd5e1;line-height:1.5">Arrancás a los 17 años en la Reserva con <b>'+esc(player())+'</b>. Cada fecha es una jugada decisiva: si la resolvés, ganan. Subí tu valoración, recibí ofertas de clubes más grandes, jugá con tu selección y peleá el <b style="color:#fde68a">Balón Dorado</b>.</div>';
    const H=hof();if(H.length){h+='<div class="nxc-card"><div class="nxc-h">🏛️ SALÓN DE LA FAMA · +'+bonusIni()+' DE VALORACIÓN INICIAL</div><table class="nxc-tb">';H.slice(0,5).forEach((e,i)=>{const T=e.tit||{};h+='<tr><td>'+(i+1)+'</td><td>'+esc(e.n)+'<div style="font-size:10.5px;color:#94a3b8">'+e.path.map(id=>esc((club(id)||{n:''}).n.split(' ')[0])).join(' → ')+'</div></td><td>'+((T.liga||0)+(T.copa||0)+(T.cont||0)+(T.campeones||0)+(T.nac||0))+' 🏆'+((T.bd||0)?' · '+T.bd+' 🟡':'')+'</td></tr>';});h+='</table></div>';}
    h+='<button class="nxc-go" '+(pickClub&&pickNac?'':'disabled style="opacity:.45"')+'>EMPEZAR CARRERA ▶</button>';
    show(h);
    W().querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{pickClub=b.dataset.c;hap('light');wizard()});
    W().querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{pickNac=b.dataset.n;hap('light');wizard()});
    W().querySelectorAll('[data-num]').forEach(b=>b.onclick=()=>{pickNum=+b.dataset.num;hap('light');wizard()});
    W().querySelectorAll('[data-foot]').forEach(b=>b.onclick=()=>{pickFoot=b.dataset.foot;hap('light');wizard()});
    const g=W().querySelector('.nxc-go');if(pickClub&&pickNac)g.onclick=()=>{
      C={pid:(selectedPlayer&&selectedPlayer.id)||null,age0:17,num:pickNum,foot:pickFoot,fans:50,seasons:[],firstWin:0,hitos:[{t:1,ic:'🌱',txt:'Debutó a los 17 años en la Reserva de '+club(pickClub).n}],news:[],stats:{pj:0,pg:0,gt:0},v:45+bonusIni(),club:pickClub,tier:1,nac:pickNac,temp:1,fecha:0,res:[],pts:0,riv:{},phase:'liga',sel:null,tit:{liga:0,nac:0,campeones:0,bd:0},hist:[{t:1,club:pickClub,tier:1}],conv:false};
      seedRivals();save();snd('success');hap('success');hub();
    };
  }
  const EUC={leo:'es',col:'es',mer:'es',cul:'es',val:'es',bet:'es',rso:'es',sub:'es',art:'en',blu:'en',ciu:'en',roj:'en',man:'en',tot:'en',new:'en',avl:'en',par:'it',ros:'it',nez:'it',vec:'it',rom:'it',laz:'it',fio:'it',ata:'it',bav:'de',bvb:'de',lev:'de',rbl:'de',sge:'de',vfb:'de',psg:'fr',mar:'fr',lyo:'fr',lil:'fr',mon:'fr',len:'fr'};
  const EUN={es:['Liga Española','Copa del Rey'],en:['Liga Inglesa','Copa de Inglaterra'],it:['Liga Italiana','Copa Italia'],de:['Liga Alemana','Copa de Alemania'],fr:['Liga Francesa','Copa de Francia']};
  function comps(){
    const me=club(C.club);
    if(me.lg==='AR')return C.tier===1?{liga:'Torneo de Reserva',copa:'Copa de Reserva',cont:null}:{liga:'Torneo local',copa:'Copa Argentina',cont:'Copa Libertad',cp:['AR','BR']};
    if(me.lg==='BR')return {liga:'Brasileirão',copa:'Copa do Brasil',cont:'Copa Libertad',cp:['AR','BR']};
    if(me.lg==='US')return {liga:'Liga MLS',copa:'Copa de EE.UU.',cont:'Copa Norteamericana',cp:['US']};
    const e=EUN[EUC[me.id]]||EUN.es;return {liga:e[0],copa:e[1],cont:'Copa de Campeones',cp:['EU']};
  }
  const CLAS={xen:'mil',mil:'xen',aca:'dia',dia:'aca',can:'lep',lep:'can',pin:'lob',lob:'pin',ver:'tim',tim:'ver',tri:'tim',mer:'cul',cul:'mer',col:'mer',ros:'nez',nez:'ros',art:'blu',blu:'art',glx:'dor',dor:'glx',roj:'ciu',ciu:'roj',fla:'gal',gal:'fla',for:'gra',gra:'for',cue:'bic',bic:'cue',pei:'tri',gar:'tor',tor:'gar',vec:'nez',leo:'rso',rso:'leo',par:'rom',man:'ciu',tot:'art',bet:'val',rom:'laz',laz:'rom',fio:'vec',bav:'bvb',bvb:'bav',psg:'mar',mar:'psg',lyo:'mar',lil:'len',len:'lil',sge:'vfb',vfb:'sge'};
  const isClasico=(a,b)=>CLAS[a]===b||CLAS[b]===a;
  const CUPR=['Octavos de final','Cuartos de final','Semifinal','Final'],CONR=['Cuartos de final','Semifinal','Final'];
  function stageK(st){return st==='Final'?rnd(['pend','combo','mano1']):st==='Semifinal'?rnd(['combo','mano1','corner']):rnd(['mano','corner','pen1','mano1','ang'])}
  function buildCal(){
    const cp=comps();const lp=plan();const qual=!!cp.cont&&(C.qual||C.tier>=5);
    const cupPool=CL.filter(c=>c.id!==C.club&&c.lg===club(C.club).lg&&(c.lg!=='EU'||EUC[c.id]===EUC[C.club]));
    const contPool=cp.cont?CL.filter(c=>c.id!==C.club&&cp.cp.includes(c.lg)&&c.t>=Math.min(4,C.tier)):[];
    const lg=Object.keys(C.riv);let li=0,ci=0,ki=0;
    const L=()=>({c:'liga',k:lp[li],opp:lg[(li++ +1)%lg.length]});
    const Cu=()=>{const st=CUPR[ci++];return {c:'copa',st,k:stageK(st),opp:rnd(cupPool).id}};
    const Ko=()=>{const st=CONR[ki++];return {c:'cont',st,k:stageK(st),opp:rnd(contPool.length?contPool:cupPool).id}};
    const cal=[L(),Cu(),L()];const cr=CLAS[C.club];if(cr&&C.riv[cr]!==undefined){/* el clásico va en la fecha 4 */}if(qual)cal.push(Ko());cal.push(L(),Cu(),L());if(qual)cal.push(Ko());cal.push(Cu(),L());if(qual)cal.push(Ko());cal.push(Cu(),L());
    const cr2=CLAS[C.club];if(cr2&&C.riv[cr2]!==undefined){const ls=cal.filter(x=>x.c==='liga');const tgt=ls[3]||ls[ls.length-1];const cur=ls.find(x=>x.opp===cr2);if(cur&&tgt&&cur!==tgt){cur.opp=tgt.opp;}if(tgt)tgt.opp=cr2;}
    return cal;
  }
  function leagueClubs(){
    const me=club(C.club);let pool=CL.filter(c=>c.id!==C.club&&(C.tier<=2&&me.lg==='AR'?c.lg==='AR':(me.lg==='EU'?c.lg==='EU'&&EUC[c.id]===EUC[me.id]:c.lg===me.lg)));
    if(pool.length<5)pool=CL.filter(c=>c.id!==C.club&&Math.abs(c.t-C.tier)<=1);
    return pool;
  }
  function seedRivals(){let p=leagueClubs().sort(()=>Math.random()-.5);const cr=CLAS[C.club];if(cr&&p.some(c=>c.id===cr))p=[club(cr)].concat(p.filter(c=>c.id!==cr));p=p.slice(0,5);C.riv={};p.forEach(c=>C.riv[c.id]=0);C.out={};C.cups={};C.cal=buildCal();C.ci=0;}

  // ── pantalla principal ──
  function lockPlayer(){if(!C)return;try{if(!C.pid&&selectedPlayer){C.pid=selectedPlayer.id;save();}const p=(window.MUNDIAL_JUGADORES||[]).find(x=>x.id===C.pid);if(p&&selectedPlayer!==p){selectedPlayer=window.selectedPlayer=p;try{renderPlayersList()}catch(e){}}}catch(e){}}
  function hub(){
    if(!C)return wizard();
    lockPlayer();
    {const me=club(C.club);const bad=id=>{const c=club(id);return !c||(me.lg==='EU'&&(c.lg!=='EU'||EUC[id]!==EUC[me.id]));};
     if(me.lg==='EU'){const same=CL.filter(c=>c.id!==C.club&&!bad(c.id)).map(c=>c.id);let ch=0;(C.cal||[]).forEach((sl,i)=>{if(sl.c==='copa'&&i>=(C.ci||0)&&bad(sl.opp)&&same.length){sl.opp=rnd(same);ch=1;}});if(ch)save();}
     if(C.riv&&Object.keys(C.riv).some(bad)){const pool=leagueClubs().filter(c=>!(c.id in C.riv)&&!bad(c.id)).map(c=>c.id).sort(()=>Math.random()-.5);const map={};const nr={};
       Object.keys(C.riv).forEach(id=>{if(bad(id)&&pool.length){const n=pool.shift();map[id]=n;nr[n]=C.riv[id];}else nr[id]=C.riv[id];});C.riv=nr;
       (C.cal||[]).forEach(sl=>{if(sl.c==='liga'&&map[sl.opp])sl.opp=map[sl.opp];});save();}}
    if(C.phase==='liga'&&C.cal&&!nextMatch()){closeLiga();save();}
    if(C.phase==='fin')return seasonEnd();
    if(C.ev&&C.phase==='liga')return showEv(hub);
    backfill();trackVal();
    if(C.phase==='liga'&&(!C.riv||!Object.keys(C.riv).length)){seedRivals();save();}
    if(C.phase==='liga'&&!C.cal){const done=C.fecha||0;C.cal=buildCal();C.out={};C.cups={};let n=0,i=0;while(i<C.cal.length&&n<done){if(C.cal[i].c==='liga')n++;i++;}C.cal.forEach((x,j)=>{if(j<i&&x.c!=='liga')x.skip=1});C.ci=i;save();}
    const me=club(C.club),n=nac(C.nac);
    let h=top('MODO CARRERA');
    h+='<div class="nxc-card nxc-me">'+badge(me,52)+'<div class="i"><div class="n">'+esc(me.n)+'</div><div class="s">'+(C.tier===1?'Reserva · ':'')+LG[me.lg]+' · Temporada '+C.temp+'</div><div class="s">'+n[2]+' '+n[1]+(C.conv?' · <b style="color:#22c55e">Convocado</b>':'')+'</div><div class="s">'+age()+' años · #'+(C.num||10)+' · '+(C.foot==='z'?'Zurdo':'Diestro')+' · <b style="color:#4ade80">'+money(mval())+'</b></div><div class="s">🧡 Hinchada <b style="color:'+((C.fans==null?50:C.fans)>=70?'#fb923c':(C.fans==null?50:C.fans)<35?'#f87171':'#e2e8f0')+'">'+(C.fans==null?50:C.fans)+'%</b>'+(C.inj>0?' · <b style="color:#f87171">🤕 Lesionado ('+C.inj+')</b>':'')+'</div>'+(FORM[formOf()]?'<div class="s" style="color:'+FORM[formOf()][2]+';font-weight:900">'+FORM[formOf()][0]+' '+FORM[formOf()][1]+(formOf()>0?' · el arquero te cuesta menos':' · el arquero se agranda')+'</div>':'')+'</div><div class="nxc-ov" style="--p:'+C.v+'"><b>'+C.v+'</b><small>VALOR.</small></div></div>';
    let m=nextMatch();
    if(m){
      const opp=m.opp,s=SIT[m.k];
      h+='<div class="nxc-card nxc-next"'+(m.cl?' style="border-color:rgba(239,68,68,.55);box-shadow:0 0 22px rgba(239,68,68,.2)"':'')+'><div class="k">'+(m.cl?'<span style="background:#ef4444;color:#fff;padding:2px 7px;border-radius:6px;margin-right:6px">🔥 CLÁSICO</span>':'')+esc(m.lbl)+'</div><div class="nxc-vs"><div class="t">'+(m.self?'<span class="nxc-bd" style="width:46px;height:46px;font-size:22px;background:#0f172a">'+n[2]+'</span>':badge(me,46))+'<div>'+esc(m.self?n[1]:me.n)+'</div></div><div class="v">VS</div><div class="t">'+(opp.flag?'<span class="nxc-bd" style="width:46px;height:46px;font-size:22px;background:#0f172a">'+opp.flag+'</span>':badge(opp,46))+'<div>'+esc(opp.n)+'</div></div></div>';
      const gk0=window.__nxCareerGk(m);h+='<div class="nxc-sit"><b>'+s.t+'</b><span>'+s.d+'</span><span style="display:block;margin-top:6px;color:#94a3b8;font-size:11px">🧤 Ataja '+esc(gk0.nombre)+'</span></div>'+(C.inj>0?'<button class="nxc-go" id="nxc-injgo" style="background:linear-gradient(180deg,#475569,#334155);color:#fff">🤕 EL EQUIPO JUEGA SIN VOS ▶</button><div style="text-align:center;font-size:11.5px;color:#94a3b8;margin-top:6px">Estás lesionado: te faltan '+C.inj+' partido'+(C.inj>1?'s':'')+'</div>':'<button class="nxc-go'+(m.final||m.cl?' gold':'')+'">JUGAR ▶</button>'+(canSim(m)?'<div style="display:flex;gap:8px;margin-top:8px"><button class="nxc-go" id="nxc-sim1" style="margin:0;height:46px;font-size:14px;background:linear-gradient(180deg,#334155,#1e293b);color:#fff">⚡ SIMULAR</button><button class="nxc-go" id="nxc-simN" style="margin:0;height:46px;font-size:13px;background:linear-gradient(180deg,#334155,#1e293b);color:#fff">⚡⚡ HASTA EL PRÓXIMO CLAVE</button></div>':''))+'</div>';
    }
    if(C.phase==='liga'){
      const cp=comps();
      h+='<div class="nxc-card"><div class="nxc-h">'+cp.liga.toUpperCase()+' · FECHA '+Math.min(C.fecha+1,FECHAS)+' DE '+FECHAS+'</div><table class="nxc-tb">';
      table().forEach((r,i)=>h+='<tr class="'+(r.me?'me':'')+'"><td>'+(i+1)+'</td><td>'+esc(r.n)+'</td><td>'+r.p+' pts</td></tr>');
      h+='</table><div class="nxc-dots">';for(let i=0;i<FECHAS;i++){const r=C.res[i];h+='<i class="'+(r===1?'w':r===0?'l':'')+'"></i>';}h+='</div></div>';
      const cupLine=(key,name)=>{if(!name)return '';const all=C.cal.filter(x=>x.c===key&&!x.skip);if(!all.length)return '';const st=C.cups[key];let t;
        if(st==='win')t='<b style="color:#fde68a">🏆 ¡Campeón!</b>';else if(C.out[key])t='<span style="color:#f87171">Eliminado en '+esc(C.outAt[key]||'')+'</span>';else{const nx=C.cal.slice(C.ci).find(x=>x.c===key);t=nx?'Próximo: '+nx.st:'—';}
        return '<tr><td>'+(key==='copa'?'🏆':'⭐')+'</td><td>'+esc(name)+'</td><td style="font-weight:700">'+t+'</td></tr>';};
      const cl=cupLine('copa',cp.copa)+cupLine('cont',cp.cont);
      if(cl)h+='<div class="nxc-card"><div class="nxc-h">COPAS</div><table class="nxc-tb">'+cl+'</table></div>';
    }
    if(C.news&&C.news.length){const n0=C.news[0];h+='<div class="nxc-card" style="background:#f4efe2;color:#1b1712;border:0;font-family:Georgia,serif"><div style="font:900 10px Georgia,serif;letter-spacing:2px;border-bottom:2px solid #1b1712;padding-bottom:3px">ÚLTIMAS NOTICIAS · EL CABEZÓN DEPORTIVO</div><div style="font:900 19px/1.1 Georgia,serif;margin:7px 0 4px;text-transform:uppercase">'+esc(n0.h)+'</div><div style="font:13px/1.35 Georgia,serif;color:#3b342b">'+esc(n0.s)+'</div>'+C.news.slice(1,4).map(n=>'<div style="border-top:1px solid #cfc6b0;margin-top:7px;padding-top:6px;font:700 12.5px Georgia,serif">'+esc(n.h)+' <span style="font-weight:400;color:#6b6252">· '+esc(n.f)+'</span></div>').join('')+'</div>';}
    if(C.hitos&&C.hitos.length){h+='<div class="nxc-card"><div class="nxc-h">TU HISTORIA</div>'+C.hitos.slice(-6).reverse().map(x=>'<div style="display:flex;gap:10px;align-items:center;padding:6px 0;border-top:1px solid rgba(255,255,255,.06);font-size:12.5px"><span style="font-size:18px">'+x.ic+'</span><span style="flex:1">'+esc(x.txt)+'</span><span style="color:#64748b;font-size:10.5px;font-weight:800">T'+x.t+'</span></div>').join('')+'</div>';}
    {const T=totals(true);h+='<div class="nxc-card"><div class="nxc-h">ESTADÍSTICAS DE CARRERA</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center">'+[[T.pj,'PARTIDOS'],[T.g,'GOLES'],[T.a,'ASIST.'],[money(C.vmax||mval()),'VALOR MÁX.']].map(a=>'<div style="background:rgba(255,255,255,.05);border-radius:12px;padding:8px 2px"><div style="font:900 '+(String(a[0]).length>6?14:19)+'px Outfit,Arial">'+a[0]+'</div><div style="font:800 9px Outfit,Arial;color:#94a3b8;letter-spacing:1px">'+a[1]+'</div></div>').join('')+'</div></div>';}
    h+='<div class="nxc-card"><div class="nxc-h">VITRINA</div><div class="nxc-vit"><span>🏆 Ligas '+C.tit.liga+'</span><span>🌍 Copas de Naciones '+C.tit.nac+'</span>'+(C.tit.mund?'<span style="color:#fde68a">🏆 Mundiales '+C.tit.mund+'</span>':'')+'<span>🏆 Copas nacionales '+(C.tit.copa||0)+'</span><span>⭐ Copa Libertad / Norteamericana '+(C.tit.cont||0)+'</span><span>⭐ Copa de Campeones '+C.tit.campeones+'</span><span>🔥 Clásicos '+(C.tit.clas||0)+'</span><span style="color:#fde68a">🟡 Balón Dorado '+C.tit.bd+'</span></div></div>';
    h+='<button class="nxc-go" id="nxc-share" style="background:linear-gradient(180deg,#fb923c,#ea580c);color:#fff;height:50px;font-size:15px;box-shadow:0 10px 24px rgba(234,88,12,.35)">📲 COMPARTIR MI CARRERA</button>';
    h+=(age()>=30?'<button class="nxc-link" id="nxc-leg" style="color:#fde68a">🏛️ Retirarme como leyenda (salón de la fama)</button>':'')+'<button class="nxc-link" id="nxc-ret">Abandonar esta carrera</button>';
    show(h);
    const g=W().querySelector('.nxc-next .nxc-go:not([id])');if(g)g.onclick=()=>presentar(m,()=>playMatch(m));
    const ij=W().querySelector('#nxc-injgo');if(ij)ij.onclick=()=>simulate(m,true);
    const s1=W().querySelector('#nxc-sim1');if(s1)s1.onclick=()=>simulate(m,false);
    const sN=W().querySelector('#nxc-simN');if(sN)sN.onclick=simUntil;
    const sh=W().querySelector('#nxc-share');if(sh)sh.onclick=()=>resumen(false);
    const lg=W().querySelector('#nxc-leg');if(lg)lg.onclick=()=>{if(lg.dataset.ok)retire();else{lg.dataset.ok=1;lg.textContent='Tocá de nuevo para retirarte y entrar al salón de la fama';}};
    W().querySelector('#nxc-ret').onclick=()=>{if(W().querySelector('#nxc-ret').dataset.ok){C=null;try{localStorage.removeItem(K)}catch(e){}pickClub=pickNac=null;wizard();}else{const b=W().querySelector('#nxc-ret');b.dataset.ok=1;b.textContent='Tocá de nuevo para confirmar: se borra esta carrera';b.style.color='#f87171';}};
  }
  function table(){
    const rows=Object.keys(C.riv).map(id=>({n:club(id).n,p:C.riv[id]}));rows.push({n:club(C.club).n,p:C.pts,me:1});
    return rows.sort((a,b)=>b.p-a.p||(b.me?1:-1));
  }
  function nextMatch(){
    if(C.phase==='liga'){
      while(C.ci<C.cal.length&&(C.cal[C.ci].skip||C.out[C.cal[C.ci].c]))C.ci++;
      const sl=C.cal[C.ci];if(!sl)return null;const cp=comps();
      const name=sl.c==='liga'?cp.liga:sl.c==='copa'?cp.copa:cp.cont;
      return {k:sl.k,opp:club(sl.opp)||club(Object.keys(C.riv)[0]),lbl:name.toUpperCase()+' · '+(sl.c==='liga'?'FECHA '+(C.fecha+1):sl.st.toUpperCase()),final:sl.st==='Final',slot:sl,cl:isClasico(C.club,sl.opp)};
    }
    if(C.phase==='seleccion'&&isWC()){
      const i=C.sel.i;const st=['FASE DE GRUPOS · FECHA 1','FASE DE GRUPOS · FECHA 2','FASE DE GRUPOS · FECHA 3','OCTAVOS DE FINAL','CUARTOS DE FINAL','SEMIFINAL','FINAL'][i];
      const k=['tl1','mano','corner','corner','mano1','combo','pend'][i];const pool=NAC.filter(x=>x[0]!==C.nac);const o=pool[(C.temp*7+i*3)%pool.length];
      return {k,opp:{n:o[1],flag:o[2]},lbl:'MUNDIAL · '+st,self:1,wc:1,final:i===6};
    }
    if(C.phase==='seleccion'){
      const st=['CUARTOS DE FINAL','SEMIFINAL','FINAL'][C.sel.i];const k=['corner','mano1','pend'][C.sel.i];
      const pool=NAC.filter(x=>x[0]!==C.nac);const o=pool[(C.temp*3+C.sel.i*5)%pool.length];
      return {k,opp:{n:o[1],flag:o[2]},lbl:'COPA DE NACIONES · '+st,self:1,final:C.sel.i===2};
    }
    if(C.phase==='campeones'){
      const o=CL.filter(c=>c.t===5&&c.id!==C.club)[C.temp%6];
      return {k:'pen',opp:o,lbl:'FINAL · COPA DE CAMPEONES',final:1};
    }
    return null;
  }

  // ── jugar una fecha ──
  let active=null;
  const formOf=()=>{const s=C.streak||0;return s>=4?2:s>=2?1:s<=-3?-2:s<=-2?-1:0};
  const FORM={2:['🔥','Encendido','#f97316'],1:['⚡','En racha','#facc15'],0:null,'-1':['😓','Mala racha','#94a3b8'],'-2':['🧊','Crisis','#60a5fa']};
  function diffFor(m){return (.85+C.tier*.08+(m.final?.08:0))*(1-formOf()*.035)}
  function playMatch(m){
    if(!m)return;
    lockPlayer();document.body.classList.add('nxc-lock');
    const s=SIT[m.k];active={m,s,t0:Date.now()};
    window.__nxBigMatch=!!(m.final||m.cl||m.wc);window.__nxKitCols=()=>{const k=m.self?natKit(C.nac):clubKit(club(C.club));return [k[1],k[2]];};
    window.__nxCareerDiff=diffFor(m);
    close();
    try{window.nxModalClose&&nxModalClose()}catch(e){}
    try{gameMode=s.m;document.querySelectorAll('.game-mode-card').forEach(c=>c.classList.remove('selected'))}catch(e){}
    snd('tap');hap('medium');
    setTimeout(()=>{try{
      if(s.m==='penales'){
        // tanda única, sin el torneo de penales
        try{if(torneoPenales)torneoPenales.active=false}catch(e){}
        try{typeof detenerMusicaRetroArcade==='function'&&detenerMusicaRetroArcade();typeof toggleHeaderSalir==='function'&&toggleHeaderSalir(true)}catch(e){}
        try{penalesArqueroCpu=null}catch(e){}
        window.__nxCarPenal=true;
        document.getElementById('mundial-seleccion').style.display='none';
        document.getElementById('mundial-estadio').style.display='flex';
        document.getElementById('gameover-overlay').style.display='none';
        requestAnimationFrame(()=>{initCanvas();iniciarRondaJuego();});
      }else window.iniciarEstadioJuego();
    }catch(e){}},60);
    // ajustar tiros/tiempo apenas arranca la ronda
    const t0=Date.now();const iv=setInterval(()=>{
      if(!active||Date.now()-t0>15000)return clearInterval(iv);
      const est=document.getElementById('mundial-estadio');if(!est||est.style.display!=='flex')return;
      try{
        if(s.m==='clasico'&&remainingShots===5&&!pelota.isShot){remainingShots=s.s;window.__nxShotsMax=s.s;const e=document.getElementById('estadio-tiros');if(e)e.innerText=s.s+'/'+s.s;}
        else if(s.m==='timeattack'&&timeAttackTimeLeft>=55){timeAttackTimeLeft=s.tm;}
        else if(s.m==='penales'){}
        else return;
      }catch(e){return}
      clearInterval(iv);
      /* la presentación ya mostró la jugada */
    },120);
  }
  const _ev=window.__nxEv;
  window.__nxEv=function(ev,d){
    try{_ev&&_ev(ev,d)}catch(e){}
    if(ev!=='fin'||!active)return;
    const a=active;active=null;unwear();if(!a||(d&&d.mode&&d.mode!==a.s.m)){window.__nxCareerDiff=1;window.__nxShotsMax=5;return;}window.__nxCareerDiff=1;window.__nxShotsMax=5;
    let g=0;try{g=goalsScoredInRound||0}catch(e){}
    const win=a.s.m==='penales'?!!(d&&d.win):g>=a.s.need;
    setTimeout(()=>result(a.m,win,g),200);
  };
  // ── Copero: edad, valor de mercado, hinchada, lesiones, temporadas reales ──
  const age=()=>(C.age0||17)+(C.temp||1)-1;
  const deDel=n=>/^(Liga|Copa)/.test(n)?'de la '+n:'del '+n;
  function mval(v0,a0,t0){const v=v0||C.v||45,a=a0||age();const af=a<=21?1.35:a<=25?1.2:a<=29?1:a<=31?.7:a<=33?.45:.25;
    return Math.round(120000*Math.exp((v-45)/7.2)*af*(1+(t0||C.tier||1)*.12)*(1+(C.hype||0)));}
  function money(x){return x>=1e6?'€ '+(x/1e6).toFixed(x>=1e7?0:1).replace('.',',')+' M':'€ '+Math.round(x/1000)+' mil';}
  function trackVal(){const x=mval();C.vmax=Math.max(C.vmax||0,x);return x;}
  // temporada real: partidos, goles y asistencias (las jugadas de la carrera son los momentos clave)
  function simSeason(t,tier,v,info){info=info||{};
    const r=(lo,hi)=>lo+Math.random()*(hi-lo);
    const liga=tier===1?22:tier>=3?38:34;const out=Math.min(liga-4,(info.inj||0)*3);
    let pj=Math.round((liga-out)*(info.starter?r(.93,1):r(.82,.97)));
    pj+=info.copa||Math.round(r(1,4));pj+=info.cont!=null?info.cont:(tier>=4?Math.round(r(6,11)):tier>=3?Math.round(r(0,6)):0);
    const nat=info.conv?Math.round(r(6,11)):0;
    const rate=Math.max(.08,Math.min(.92,.1+(v-45)*.0125))*(tier===1?1.1:1);
    const g=Math.round(pj*rate*r(.85,1.15)),gn=Math.round(nat*rate*r(.6,1));
    const a=Math.round((g+gn)*r(.3,.55));
    return {t,pj:pj+nat,g:g+gn,a,gn,nat};
  }
  function backfill(){C.seasons=C.seasons||[];const have={};C.seasons.forEach(s=>have[s.t]=1);
    for(let t=1;t<C.temp;t++)if(!have[t]){const hh=(C.hist||[]).filter(x=>x.t<=t).pop()||{};const v=Math.round(45+(C.v-45)*Math.min(1,(t/Math.max(1,C.temp))*1.6));
      const s=simSeason(t,hh.tier||Math.min(5,1+Math.floor(t/2)),v,{conv:v>=62});s.club=hh.club||C.club;s.age=(C.age0||17)+t-1;C.seasons.push(s);C.vmax=Math.max(C.vmax||0,mval(v,s.age,hh.tier||1));}
    C.seasons.sort((a,b)=>a.t-b.t);}
  function closeSeasonStats(){C.seasons=C.seasons||[];if(C.seasons.some(s=>s.t===C.temp))return;
    const cupR=(C.cal||[]).filter(x=>x.c==='copa'&&x.done).length,contR=(C.cal||[]).filter(x=>x.c==='cont'&&x.done).length;
    if(C.starter>0)C.starter--;
    const s=simSeason(C.temp,C.tier,C.v,{starter:C.starter>=0&&C.contract==='titular',inj:C.injSeason||0,copa:cupR+Math.round(Math.random()*2),cont:contR?contR*2+6:(C.tier>=4?Math.round(4+Math.random()*4):0),conv:C.conv});
    s.club=C.club;s.age=age();C.seasons.push(s);C.injSeason=0;}
  function totals(live){backfill();const T={pj:0,g:0,a:0,gn:0,nat:0};C.seasons.forEach(s=>{T.pj+=s.pj;T.g+=s.g;T.a+=s.a;T.gn+=s.gn||0;T.nat+=s.nat||0;});
    if(live&&!C.seasons.some(s=>s.t===C.temp)&&C.cal&&C.cal.length){const f=Math.min(1,(C.ci||0)/C.cal.length);const s=simSeason(C.temp,C.tier,C.v,{conv:C.conv});
      if(!C._liveSeed||C._liveSeed.t!==C.temp)C._liveSeed={t:C.temp,s};const L=C._liveSeed.s;T.pj+=Math.round(L.pj*f);T.g+=Math.round(L.g*f);T.a+=Math.round(L.a*f);}
    return T;}
  const ageRange=()=>(C.age0||17)+'–'+age()+' años';

  // ── simular un partido (rápido, sin jugar) ──
  const isWC=()=>C&&C.temp%4===0;
  const canSim=m=>m&&(C.phase==='liga'||(C.phase==='seleccion'&&isWC()&&C.sel&&C.sel.i<3))&&!m.final&&!m.cl&&!(m.slot&&m.slot.st==='Semifinal');
  function simP(m){return Math.max(.2,Math.min(.85,.32+(C.v-45)/70-(C.tier-1)*.05+formOf()*.04-(m&&m.slot&&m.slot.c!=='liga'?.04:0)));}
  function simulate(m,injured){const win=Math.random()<(injured?.42:simP(m));const g=win?1+(Math.random()<.35?1:0):0;
    return result(m,win,injured?0:g,{sim:1,inj:injured});}
  function simUntil(){let n=0,w=0,lines=[];let m=nextMatch();
    while(m&&canSim(m)&&!C.ev&&!(C.inj>0)&&n<12){const r=result(m,Math.random()<simP(m),1,{sim:1,batch:1});n++;if(r.win)w++;lines.push((r.win?'✅ ':'❌ ')+m.opp.n+(r.extra?' · '+r.extra:''));if(C.phase!=='liga')break;m=nextMatch();}
    let h=top('MODO CARRERA')+'<div class="nxc-card nxc-big"><div class="e">⚡</div><h3>'+n+' PARTIDOS SIMULADOS</h3><p>'+w+' ganados · '+(n-w)+' perdidos · Valoración '+C.v+'</p></div><div class="nxc-card" style="font-size:12.5px;line-height:1.7">'+lines.map(esc).join('<br>')+'</div><button class="nxc-go">SEGUIR ▶</button>';
    show(h);snd('success');W().querySelector('.nxc-go').onclick=hub;}

  // ── momentos de decisión (estilo Copero) ──
  const bal=()=>{try{return obtenerMonedasActuales()}catch(e){return 9999}};
  const FAN=n=>{C.fans=Math.max(0,Math.min(100,(C.fans==null?50:C.fans)+n));};
  const EVS=[
    {id:'extra',ic:'🏋️',t:'Doble turno',d:()=>'El preparador físico te propone entrenar doble turno toda la semana.',o:[
      {l:'Entrenar doble turno',s:'Más nivel… si el cuerpo aguanta',f:()=>Math.random()<.7?{txt:'Llegás volando al próximo partido.',v:3}:{txt:'Sobrecarga muscular. Te perdés 2 partidos.',inj:2}},
      {l:'Entrenamiento normal',s:'Cuidás el cuerpo',f:()=>({txt:'Sin riesgos. Seguís igual.'})}]},
    {id:'tatu',ic:'🖋️',ok:()=>C.tat!==C.club,t:'El escudo en la piel',d:()=>'Un tatuador famoso te ofrece tatuarte el escudo de '+club(C.club).n+'.',o:[
      {l:'Tatuarme el escudo',s:'La hinchada te va a amar',f:()=>{C.tat=C.club;return {txt:'Explotan las redes. La hinchada te adora.',fans:15}}},
      {l:'Mejor no',s:'Nunca se sabe dónde vas a terminar',f:()=>({txt:'Piel limpia, cabeza fría.'})}]},
    {id:'dieta',ic:'🥗',t:'Nutricionista privado',d:()=>'Te recomiendan un nutricionista top. Cuesta 🪙150.',o:[
      {l:'Contratarlo (🪙150)',s:'+2 de valoración',dis:()=>bal()<150,f:()=>{coins(-150);return {txt:'Chau facturas. Te sentís más rápido.',v:2}}},
      {l:'Seguir con el asado del domingo',s:'La felicidad también juega',f:()=>Math.random()<.5?{txt:'Te sacan una foto en la parrilla del barrio. La gente lo celebra.',fans:4}:{txt:'Nada cambia.'}}]},
    {id:'familia',ic:'🏠',ok:()=>club(C.club).lg!=='AR'&&C.nac==='ar'&&!C.wantHome,t:'Tu familia te extraña',d:()=>'Tu familia quiere que vuelvas a jugar en Argentina.',o:[
      {l:'Volver al país',s:'Llegan ofertas de los grandes de Argentina',f:()=>{C.wantHome=1;return {txt:'Tu representante ya está llamando a los grandes de Argentina.'}}},
      {l:'Quedarme',s:'Seguir creciendo afuera',f:()=>Math.random()<.6?{txt:'Te adaptás y rendís.',v:1}:{txt:'El desarraigo pesa y se nota en la cancha.',streak:-2}}]},
    {id:'enojo',ic:'📣',ok:()=>(C.streak||0)<=-2,t:'La hinchada está caliente',d:()=>'Después de las derrotas, la hinchada te apunta en las redes.',o:[
      {l:'Pedir disculpas',s:'Calmar las aguas',f:()=>({txt:'Prometés dejar todo. La gente te banca.',fans:10})},
      {l:'Contestar en redes',s:'Polémica asegurada',f:()=>{noticia('¡POLÉMICA!',player()+' les contestó a los hinchas en las redes y el posteo ya tiene miles de comentarios.','Yo no me escondo','Temporada '+C.temp);return Math.random()<.4?{txt:'Te enciende: salís a demostrar.',fans:-12,v:2}:{txt:'Se armó lío. La hinchada no olvida.',fans:-18}}}]},
    {id:'fiesta',ic:'🎉',ok:()=>{const m=nextMatch();return m&&m.cl},t:'Fiesta antes del clásico',d:()=>'Te invitan a una fiesta la noche antes del clásico.',o:[
      {l:'Ir a la fiesta',s:'¿Quién se va a enterar?',f:()=>Math.random()<.5?(noticia('¡ESCÁNDALO!',player()+' fue visto de fiesta la noche anterior al clásico.','Fue un rato nomás','Temporada '+C.temp),{txt:'Te escracharon. Llegás golpeado.',fans:-10,streak:-3}):{txt:'Nadie se enteró… esta vez.'}},
      {l:'Concentrarme',s:'Llegar enchufado',f:()=>({txt:'Dormís 9 horas. Llegás encendido al clásico.',streak:3})}]},
    {id:'mentor',ic:'🧑‍🏫',ok:()=>age()>=29&&!C.mentor,t:'El pibe de las inferiores',d:()=>'Un juvenil que la rompe te pide que seas su mentor.',o:[
      {l:'Ser su mentor',s:'Dejar un legado',f:()=>{const n=person('m'+C.temp,'AR',null,false).nombre||'el pibe';C.mentor=n;hito('🧑‍🏫','Fue mentor del juvenil '+n);return {txt:'El pibe te ve como un ídolo. El club lo valora.',fans:8,v:-1}}},
      {l:'Enfocarme en lo mío',s:'+1 de valoración',f:()=>({txt:'Más horas de entrenamiento para vos.',v:1})}]},
    {id:'prensa',ic:'🎙️',t:'Un periodista te provoca',d:()=>'En la tele dicen que estás "sobrevalorado".',o:[
      {l:'Responderle con todo',s:'Fuego cruzado',f:()=>{noticia('¡FUEGO CRUZADO!',player()+' le respondió en vivo al periodista que lo criticó.','Que hable la cancha','Temporada '+C.temp);return {txt:'La hinchada te banca. La prensa te tiene en la mira.',fans:6}}},
      {l:'Ignorarlo',s:'Que hable la cancha',f:()=>({txt:'Silencio y a entrenar.',v:1})}]},
    {id:'agente',ic:'💼',ok:()=>!C.agent&&C.temp>=2,t:'Un súper representante',d:()=>'Jorge "Billetera" Méndez quiere representarte. Pide 🪙200.',o:[
      {l:'Firmar con él (🪙200)',s:'Mejores ofertas y primas',dis:()=>bal()<200,f:()=>{coins(-200);C.agent=1;return {txt:'Desde ahora llegan ofertas más grandes y mejores primas.'}}},
      {l:'Seguir con mi tío',s:'La familia primero',f:()=>({txt:'Tu tío llora de emoción.',fans:3})}]},
    {id:'nacio',ic:'🛂',ok:()=>!C.conv&&age()>=21&&!C.nat2&&C.v>=54,t:'Otra selección te llama',d:()=>{C._nx=C._nx||rnd(NAC.filter(x=>x[0]!==C.nac))[0];const o=nac(C._nx);return 'Tu selección no te convoca. '+o[2]+' '+o[1]+' te ofrece la ciudadanía para jugar con ellos.'},o:[
      {l:'Aceptar',s:'Jugar ya un torneo internacional',f:()=>{const o=nac(C._nx);C.nac=C._nx;C.conv=true;C.nat2=1;hito('🛂','Se nacionalizó para jugar con '+o[1]);noticia('¡SE NACIONALIZÓ!',player()+' jugará para '+o[1]+'.','Voy a defender esta camiseta con todo','Temporada '+C.temp);return {txt:'¡Convocado con '+o[1]+'!'}}},
      {l:'Esperar a mi selección',s:'Soñar con la camiseta de siempre',f:()=>{C.nat2=1;return {txt:'Seguís soñando. Te motiva.',v:1}}}]},
    {id:'infil',ic:'💉',t:'Molestia en el tobillo',d:()=>'Terminaste el partido con una molestia. El médico duda.',o:[
      {l:'Jugar infiltrado',s:'Riesgo de que se agrave',f:()=>Math.random()<.65?{txt:'Aguantaste. La gente valora el esfuerzo.',fans:4}:{txt:'Se agravó: 3 partidos afuera.',inj:3}},
      {l:'Parar un partido',s:'Prevenir',f:()=>({txt:'Te perdés un partido, pero volvés bien.',inj:1})}]},
    {id:'botin',ic:'👟',t:'Contrato de botines',d:()=>'Una marca local te ofrece 🪙250 por usar sus botines.',o:[
      {l:'Aceptar (🪙+250)',s:'Plata segura',f:()=>{coins(250);return {txt:'Botines nuevos y 🪙250 en el bolsillo.'}}},
      {l:'Esperar una marca top',s:'Solo si tu nivel lo justifica',f:()=>C.v>=70?(coins(600),{txt:'¡Te llamó una marca top! 🪙600.'}):{txt:'No llamó nadie… todavía.'}}]},
    {id:'capi',ic:'©️',ok:()=>(C.fans||50)>=70&&C.temp>=3&&C.capt!==C.club,t:'La cinta de capitán',d:()=>'El técnico quiere que seas el capitán de '+club(C.club).n+'.',o:[
      {l:'Aceptar la cinta',s:'Ser la voz del vestuario',f:()=>{C.capt=C.club;hito('©️','Capitán de '+club(C.club).n);return {txt:'Sos el capitán. Responsabilidad total.',fans:10}}},
      {l:'Que la lleve otro',s:'Jugar suelto',f:()=>({txt:'Seguís concentrado en jugar.'})}]},
    {id:'psico',ic:'🧠',ok:()=>(C.streak||0)<=-2,t:'La cabeza no ayuda',d:()=>'Te cuesta dormir después de las derrotas.',o:[
      {l:'Ir al psicólogo deportivo',s:'Cortar la mala racha',f:()=>({txt:'Volvés a disfrutar del fútbol.',streak:0,v:1,set:1})},
      {l:'Bancármela solo',s:'Puede salir bien… o no',f:()=>Math.random()<.5?{txt:'Lo resolvés solo.',streak:0,set:1}:{txt:'Te sigue pesando.'}}]},
    {id:'viral',ic:'📱',t:'Video viral',d:()=>'Grabaste un freestyle increíble en el entrenamiento.',o:[
      {l:'Subirlo a las redes',s:'Más fama, más valor',f:()=>{C.hype=Math.min(.6,(C.hype||0)+.15);noticia('¡VIRAL!',player()+' rompió las redes con un freestyle que ya tiene millones de vistas.','Solo me divierto','Temporada '+C.temp);return {txt:'Millones de vistas. Tu valor de mercado sube.',fans:5}}},
      {l:'Guardarlo',s:'Perfil bajo',f:()=>({txt:'Perfil bajo, como los grandes.'})}]}
  ];
  function pickEv(){const ok=EVS.filter(e=>(!e.ok||e.ok())&&e.id!==C.lastEv);return ok.length?rnd(ok).id:null;}
  function maybeEv(force){if(C.ev)return;C.evCd=(C.evCd||0)-1;if(!force&&(C.evCd>0||Math.random()>.36))return;const id=pickEv();if(id){C.ev=id;C.evCd=3;}}
  function showEv(then){const e=EVS.find(x=>x.id===C.ev);if(!e){C.ev=null;return then();}
    let h=top('MOMENTO DE DECISIÓN')+'<div class="nxc-card" style="text-align:center;padding:20px 16px;background:radial-gradient(circle at 50% 0%,rgba(250,204,21,.16),transparent 70%),linear-gradient(180deg,#1e293b,#0f172a);border:1px solid rgba(250,204,21,.35);animation:nxdIn .45s cubic-bezier(.2,1.3,.4,1)"><style>@keyframes nxdIn{from{transform:scale(.85);opacity:0}}</style><div style="font-size:44px">'+e.ic+'</div><div style="font:900 11px Outfit,Arial;letter-spacing:3px;color:#facc15;margin-top:4px">'+age()+' AÑOS · TEMPORADA '+C.temp+'</div><div style="font:900 24px/1.1 Outfit,Arial;margin:6px 0">'+esc(e.t)+'</div><div style="font-size:14px;color:#cbd5e1;line-height:1.45">'+esc(e.d())+'</div></div>';
    e.o.forEach((o,i)=>{const dis=o.dis&&o.dis();h+='<button class="nxc-go" data-i="'+i+'" '+(dis?'disabled style="opacity:.4;':'style="')+'height:auto;padding:14px 16px;text-align:left;font-size:16px;letter-spacing:0;text-transform:none;'+(i?'background:linear-gradient(180deg,#334155,#1e293b);color:#fff':'')+'">'+esc(o.l)+'<span style="display:block;font:700 12px Outfit,Arial;opacity:.75;margin-top:3px">'+esc(o.s)+(dis?' · no te alcanzan las monedas':'')+'</span></button>';});
    show(h);snd('tap');hap('medium');
    W().querySelectorAll('[data-i]').forEach(b=>{if(b.disabled)return;b.onclick=()=>{const r=e.o[+b.dataset.i].f()||{};C.lastEv=e.id;C.ev=null;
      if(r.v)C.v=Math.max(30,Math.min(99,C.v+r.v));if(r.fans)FAN(r.fans);if(r.inj){C.inj=(C.inj||0)+r.inj;C.injSeason=(C.injSeason||0)+r.inj;}if(r.set)C.streak=r.streak;else if(r.streak)C.streak=r.streak;
      trackVal();save();
      const chips=[r.v?(r.v>0?'+':'')+r.v+' VALORACIÓN':'',r.fans?(r.fans>0?'+':'')+r.fans+' 🧡 HINCHADA':'',r.inj?'🤕 '+r.inj+' PARTIDO'+(r.inj>1?'S':'')+' AFUERA':'',r.streak>0?'🔥 CONFIANZA':'',r.streak<0?'😓 GOLPEADO':''].filter(Boolean);
      show(top('MOMENTO DE DECISIÓN')+'<div class="nxc-card nxc-big"><div class="e">'+e.ic+'</div><h3 style="font-size:20px">'+esc(r.txt||'')+'</h3><div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px">'+chips.map(c=>'<span style="background:rgba(255,255,255,.08);border-radius:999px;padding:5px 10px;font:900 11px Outfit,Arial;letter-spacing:.5px">'+c+'</span>').join('')+'</div></div><button class="nxc-go">SEGUIR ▶</button>');
      hap(r.inj||r.fans<0?'heavy':'success');W().querySelector('.nxc-go').onclick=then;};});
  }
  function closeLiga(){
    const t=table();const pos=t.findIndex(r=>r.me)+1;C.pos=pos;let ex='';
    if(pos===1){C.tit.liga++;ex='¡SALISTE CAMPEÓN!';hito('🏆','Campeón '+deDel(comps().liga)+' con '+club(C.club).n);noticia('¡CAMPEÓN!',club(C.club).n+' gritó campeón '+deDel(comps().liga)+' y '+player()+' fue la gran figura.','Este título es de todos','Temporada '+C.temp);}
    if(!C.conv&&C.v>=62){hito('🌍','Primera convocatoria a la selección de '+nac(C.nac)[1]);noticia('¡CONVOCADO!',player()+' fue citado por primera vez a la selección de '+nac(C.nac)[1]+'.','Ponerme esta camiseta es un sueño','Temporada '+C.temp);}
    C.conv=C.conv||C.v>=62;C.qual=pos<=3&&C.tier>=2;
    if(C.conv){C.phase='seleccion';C.sel={i:0};}else C.phase='fin';
    return ex;
  }
  function result(m,win,g,opt){opt=opt||{};window.__nxBigMatch=false;window.__nxKitCols=null;
    if(opt.inj&&C.inj>0)C.inj--;
    const gain=opt.inj?0:opt.sim?(win?1:-1):win?(m.final?6:m.cl?4:3):-1;C.v=Math.max(30,Math.min(99,C.v+gain));
    const pay=Math.round((win?Math.round((15+C.tier*10)*(m.final?2:m.cl?1.5:1)):5)*(opt.sim||opt.inj?.5:1));coins(pay);FAN(win?(m.cl?6:2):(m.cl?-6:-2));if(m.slot)m.slot.done=1;
    C.stats=C.stats||{pj:0,pg:0,gt:0};C.stats.pj++;if(win)C.stats.pg++;C.stats.gt+=Math.max(0,g||0);
    if(win&&!C.firstWin&&C.temp<=2&&(C.firstWin=1))hito('⚽','Primer triunfo como profesional, con '+club(C.club).n);
    if(m.cl&&win){C.tit.clas=(C.tit.clas||0)+1;if(C.tit.clas===1)hito('🔥','Ganó su primer clásico ante '+m.opp.n);}
    const f0=formOf();C.streak=win?Math.max(1,(C.streak||0)+1):Math.min(-1,(C.streak||0)-1);const f1=formOf();
    if(f1!==f0&&FORM[f1])setTimeout(()=>{window.nxToast&&nxToast(FORM[f1][0]+' '+FORM[f1][1],f1>0?'Tu jugador está con confianza: el arquero rival te cuesta menos.':'Venís golpeado: el arquero rival se agranda. ¡Cortá la racha!')},900);
    let extra='';
    if(C.phase==='liga'){
      const sl=C.cal[C.ci]||{c:'liga'};const cp=comps();
      if(sl.c==='liga'){
        C.res[C.fecha]=win?1:0;if(win)C.pts+=3;
        Object.keys(C.riv).forEach(id=>{const r=Math.random();C.riv[id]+=r<.45?3:r<.7?1:0});
        if(!win&&C.riv[sl.opp]!==undefined)C.riv[sl.opp]+=3;
        C.fecha++;
      }else{
        const name=sl.c==='copa'?cp.copa:cp.cont;
        if(win&&sl.st==='Final'){C.cups[sl.c]='win';C.tit[sl.c==='copa'?'copa':(name==='Copa de Campeones'?'campeones':'cont')]=(C.tit[sl.c==='copa'?'copa':(name==='Copa de Campeones'?'campeones':'cont')]||0)+1;hito(sl.c==='copa'?'🏆':'⭐','Campeón de la '+name+' con '+club(C.club).n);extra='¡CAMPEÓN DE LA '+name.toUpperCase()+'!';if(sl.c==='cont')C.ucl=1;else C.copaWin=1;}
        else if(win)extra='¡A '+(sl.st==='Semifinal'?'LA FINAL':sl.st==='Cuartos de final'?'SEMIFINALES':'CUARTOS DE FINAL')+' DE LA '+name.toUpperCase()+'!';
        else{C.out[sl.c]=1;C.outAt=C.outAt||{};C.outAt[sl.c]=sl.st;}
      }
      C.ci++;
      while(C.ci<C.cal.length&&(C.cal[C.ci].skip||C.out[C.cal[C.ci].c]))C.ci++;
      if(C.ci>=C.cal.length){extra=closeLiga()||extra;}
    }else if(false){
      {
        const t=table();const pos=t.findIndex(r=>r.me)+1;C.pos=pos;
        if(pos===1){C.tit.liga++;extra='¡SALISTE CAMPEÓN!';}
        C.conv=C.conv||C.v>=62;
        C.qual=pos<=3&&C.tier>=2;
        if(C.conv){C.phase='seleccion';C.sel={i:0};}
        else C.phase='fin';
      }
    }else if(C.phase==='campeones'){
      if(win){C.tit.campeones++;C.ucl=1;extra='¡CAMPEÓN DE LA COPA DE CAMPEONES!';}
      C.phase=C.conv?'seleccion':'fin';if(C.conv)C.sel={i:0};
    }else if(C.phase==='seleccion'&&isWC()){
      const i=C.sel.i;
      if(i<3){C.sel.gp=(C.sel.gp||0)+(win?3:0);C.sel.i++;if(C.sel.i===3){if(C.sel.gp>=4)extra='¡A OCTAVOS DEL MUNDIAL!';else{extra='Eliminados en la fase de grupos';C.phase='fin';}}}
      else if(win){C.sel.i++;if(C.sel.i>=7){C.tit.mund=(C.tit.mund||0)+1;C.natWin=1;C.wcWin=1;hito('🏆','¡Campeón del Mundo con '+nac(C.nac)[1]+'!');noticia('¡CAMPEONES DEL MUNDO!',player()+' levantó la Copa del Mundo con '+nac(C.nac)[1]+'. Un país entero en la calle.','Esto es para todo el país','Mundial '+C.temp);extra='¡CAMPEÓN DEL MUNDO!';C.phase='fin';}else extra=['','','','','¡A CUARTOS!','¡A SEMIS DEL MUNDIAL!','¡A LA FINAL DEL MUNDO!'][C.sel.i]||'';}
      else{C.phase='fin';}
    }else if(C.phase==='seleccion'){
      if(win){C.sel.i++;if(C.sel.i>=3){C.tit.nac++;C.natWin=1;hito('🌍','Campeón de la Copa de Naciones con '+nac(C.nac)[1]);extra='¡CAMPEÓN CON '+nac(C.nac)[1].toUpperCase()+'!';C.phase='fin';}}
      else{C.phase='fin';}
    }
    if(C.phase==='fin')closeSeasonStats();
    trackVal();if(C.phase==='liga')maybeEv();
    save();
    if(opt.quiet||opt.sim&&opt.batch)return {win,gain,pay,extra};
    if(opt.sim||opt.inj){openResult(win,gain,pay,extra,m,opt);return {win,gain,pay,extra};}
    resultScreen(win,gain,pay,extra,m);
  }
  function resultScreen(win,gain,pay,extra,m){window.__nxCarLastM=m;
    // botón del final del partido → volver a la carrera
    const pb=document.getElementById('gameover-btn-primary');
    if(pb){pb.textContent='CONTINUAR CARRERA ▶';pb.setAttribute('onclick','');pb.onclick=e=>{e.preventDefault();try{volverASeleccion()}catch(_){}setTimeout(()=>openResult(win,gain,pay,extra),250)};}
    window.__nxCarPending=[win,gain,pay,extra];
    setTimeout(()=>{const go=document.getElementById('gameover-overlay');if(window.__nxCarPending&&go&&go.style.display==='flex'&&pb&&pb.onclick)pb.onclick({preventDefault(){}});},1400);
  }
  function openResult(win,gain,pay,extra,mm,opt){opt=opt||{};
    window.__nxCarPending=null;const m=mm||window.__nxCarLastM||{};
    let h=top('MODO CARRERA')+'<div class="nxc-card nxc-big"><div class="e">'+(extra&&/Eliminad/.test(extra)?'😢':extra&&!/^¡A /.test(extra)?'🏆':win?'✅':'❌')+'</div><h3>'+(extra||(win?'¡GANARON!':'PERDIERON'))+'</h3><p>'+(opt.inj?'🤕 Jugaron sin vos · ':opt.sim?'⚡ Simulado · ':'')+'Valoración '+(gain>=0?'+':'')+gain+' · +'+pay+' monedas</p></div>'+diario(win,extra,m);
    h+='<button class="nxc-go">SEGUIR ▶</button>';
    show(h);snd(win?'success':'error');hap(win?'success':'heavy');
    const nx=nextMatch();const btnN=W().querySelector('.nxc-go');
    if(nx&&C.phase!=='fin'){
      btnN.textContent='SIGUIENTE: '+nx.lbl.split(' · ').slice(-1)[0]+' ▶';
      let n=4;const tick=()=>{if(!document.contains(btnN)||n>50)return;if(n<=0){go();return;}btnN.textContent='SIGUIENTE ▶ '+n;n--;tm=setTimeout(tick,1000)};let tm=setTimeout(tick,600);
      const go=()=>{clearTimeout(tm);if(C.ev)return showEv(hub);if(C.inj>0||canSim(nx)&&opt.sim)return hub();presentar(nx,()=>playMatch(nx));};
      if(C.ev){n=99;btnN.textContent='📱 MOMENTO DE DECISIÓN ▶';}else if(C.inj>0){n=99;btnN.textContent='🤕 SEGUIR ▶';}else if(opt.sim){n=99;btnN.textContent='SEGUIR ▶';}
      btnN.onclick=go;
      const lk=document.createElement('button');lk.className='nxc-link';lk.textContent='Ver tabla y carrera';lk.onclick=()=>{clearTimeout(tm);hub();};btnN.after(lk);
    }else{btnN.textContent=C.phase==='fin'?'VER FIN DE TEMPORADA ▶':'SEGUIR ▶';btnN.onclick=()=>C.ev?showEv(hub):hub();}
  }

  // ── tapa de diario ──
  function hito(ic,txt){C.hitos=C.hitos||[];C.hitos.push({t:C.temp,ic,txt});if(C.hitos.length>40)C.hitos.shift();}
  function noticia(h,sub,q,f){C.news=C.news||[];C.news.unshift({t:C.temp,f:f||'',h,s:sub,q:q||''});if(C.news.length>12)C.news.pop();try{save()}catch(_){}}
  function retrato(sz,self){
    try{const pl=Object.assign({},selectedPlayer);const k=self?natKit(C.nac):clubKit(club(C.club));pl.jersey=[k[1],k[2]];pl.jerseyPattern=k[0];pl.shortColor=k[3];
      const c=document.createElement('canvas');c.width=sz*3;c.height=sz*3;const x=c.getContext('2d');x.scale(3*sz/120,3*sz/120);
      const g=x.createRadialGradient(60,55,10,60,60,70);g.addColorStop(0,'#fde68a');g.addColorStop(1,'#b45309');x.fillStyle=g;x.fillRect(0,0,120,120);
      x.translate(60,74);x.scale(1.75,1.75);drawCabezonPreview(x,0,0,pl);return c.toDataURL('image/png');}catch(e){return ''}
  }
  function diario(win,extra,m){
    const me=m&&m.self?{n:nac(C.nac)[1]}:club(C.club),pl=player(),opp=(m&&m.opp&&m.opp.n)||'el rival',comp=m&&m.lbl?m.lbl.split(' · ')[0]:'';
    const compT=comp?comp.charAt(0)+comp.slice(1).toLowerCase():'';const tgT=totals(true).g;const mil=Math.floor(tgT/50);const gT=(win&&mil>(C.mil||0)&&mil>0)?(C.mil=mil,mil*50):0;const racha=C.streak||0;
    const kind=m&&m.k?tipo(m.k).replace(/^\S+\s/,'').toLowerCase():'la jugada';
    let t,sub,q;
    if(extra&&/CAMPEÓN DEL MUNDO/.test(extra)){t=rnd(['¡CAMPEONES DEL MUNDO!','¡LA COPA ES NUESTRA!','¡'+pl.toUpperCase()+' ES ETERNO!']);sub=pl+' guió a '+me.n+' a la gloria máxima. El país entero festeja en las calles.';q=rnd(['Soñé esto toda mi vida','Esta copa es de todos'])}
    else if(extra&&/CAMPEÓN/.test(extra)){t=rnd(['¡'+pl.toUpperCase()+' ES LEYENDA!','¡VUELTA OLÍMPICA!','¡NOCHE HISTÓRICA!','¡GLORIA ETERNA!']);sub=pl+' definió la final y le dio a '+(m&&m.self?'la selección':me.n)+' un título que ya es parte de la historia.';q=rnd(['Esto es para mi vieja y para toda la gente','Soñé con este momento desde chico','No tengo palabras, esto es de todos']);}
    else if(m&&m.cl&&win){t=rnd(['¡EL CLÁSICO ES NUESTRO!','¡'+pl.toUpperCase()+' SE ADUEÑÓ DEL CLÁSICO!','¡LOCURA EN EL CLÁSICO!']);sub=me.n+' le ganó a '+opp+' con un '+kind+' de '+pl+'. La hinchada no para de cantar su nombre.';q=rnd(['Los clásicos no se juegan, se ganan','Se lo dedico a los que nunca dejaron de alentar']);}
    else if(m&&m.cl){t=rnd(['DOLOR EN EL CLÁSICO','GOLPE AL CORAZÓN','CLÁSICO PERDIDO']);sub=opp+' se quedó con el clásico. La hinchada pide reacción y '+pl+' promete revancha.';q='Nos duele, pero la revancha va a llegar';}
    else if(extra&&/^¡A /.test(extra)){t=rnd(['¡SIGUE EL SUEÑO!','¡A PASO FIRME!','¡NADIE LOS PARA!']);sub=me.n+' eliminó a '+opp+' en la '+compT+'. '+pl+' fue la figura.';q=rnd(['Vamos partido a partido','Queremos llegar hasta el final']);}
    else if(win&&racha>=4){t='¡IMPARABLE!';sub=pl+' lleva '+racha+' partidos seguidos ganando con '+me.n+'. Todos hablan de su momento.';q='Estoy disfrutando, pero esto recién empieza';}
    else if(win&&gT>0){t='¡'+gT+' GOLES!';sub=pl+' llegó a '+gT+' goles en su carrera con un '+kind+' ante '+opp+'.';q='Los goles son de todo el equipo';}
    else if(win){t=rnd(['¡'+pl.toUpperCase()+' LA CLAVÓ!','¡GANÓ '+me.n.split(' ')[0].toUpperCase()+'!','¡QUÉ DEFINICIÓN!','¡SALVADOR!']);sub=me.n+' superó a '+opp+(compT?' por '+compT:'')+' gracias a un '+kind+' de '+pl+'.';q=rnd(['Hay que seguir así','Contento por el grupo','La gente se lo merecía']);}
    else if(racha<=-3){t='CRISIS';sub=me.n+' perdió otra vez, ahora ante '+opp+'. '+pl+' no encuentra su mejor versión.';q='Hay que levantar la cabeza y trabajar';}
    else{t=rnd(['TARDE PARA EL OLVIDO','SE ESCAPÓ','GOLPE DURO']);sub=opp+' se llevó el partido. '+pl+' tendrá revancha en la próxima.';q='Ya pensamos en lo que viene';}
    const f=(comp?compT+' · ':'')+'Temporada '+C.temp;noticia(t,sub,q,f);
    const img=retrato(120,m&&m.self);
    return '<div class="nxc-card nxd" style="background:#f4efe2;color:#1b1712;border:0;padding:14px;font-family:Georgia,serif;transform:rotate(-1.2deg);box-shadow:0 18px 40px rgba(0,0,0,.55);animation:nxdIn .55s cubic-bezier(.2,1.4,.4,1)"><style>@keyframes nxdIn{from{transform:rotate(-14deg) scale(1.6);opacity:0}}</style>'
      +'<div style="text-align:center;border-bottom:3px double #1b1712;padding-bottom:4px"><div style="font:900 22px Georgia,serif;letter-spacing:1px">El Cabezón Deportivo</div><div style="display:flex;justify-content:space-between;font:700 9.5px Georgia,serif;letter-spacing:1px;margin-top:2px"><span>'+esc(f.toUpperCase())+'</span><span>EDICIÓN ESPECIAL</span></div></div>'
      +'<div style="font:900 30px/1.02 Georgia,serif;margin:10px 0 8px;text-transform:uppercase;letter-spacing:-.5px">'+esc(t)+'</div>'
      +'<div style="display:flex;gap:10px;align-items:flex-start">'+(img?'<img src="'+img+'" style="width:96px;height:96px;flex:0 0 96px;border:2px solid #1b1712;filter:sepia(.25) contrast(1.05)">':'')+'<div><div style="font:15px/1.35 Georgia,serif;color:#3b342b">'+esc(sub)+'</div><div style="font:italic 700 13.5px/1.35 Georgia,serif;margin-top:6px">«'+esc(q)+'»</div></div></div></div>';
  }
  // ── presentación VS antes del partido ──
  function tipo(k){return k==='corner'?'🚩 CÓRNER':/^mano/.test(k)?'🏃 MANO A MANO':/^pen/.test(k)?'🎯 PENAL':k==='combo'?'⚡ MANO A MANO + PENAL':k==='ang'?'📐 TIRO LIBRE CORTO':k==='bomba'?'💣 BOMBAZO':'🧱 TIRO LIBRE'}
  function presentar(m,go){
    const me=club(C.club),n=nac(C.nac),gk=window.__nxCareerGk(m);
    const L=m.self?'<span class="nxc-bd" style="width:86px;height:86px;font-size:44px;background:#0f172a">'+n[2]+'</span>':badge(me,86);
    const Rt=m.opp.flag?'<span class="nxc-bd" style="width:86px;height:86px;font-size:44px;background:#0f172a">'+m.opp.flag+'</span>':badge(m.opp,86);
    const el=document.createElement('div');el.id='nxc-vs';
    el.innerHTML='<style>#nxc-vs{position:fixed;inset:0;z-index:99995;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:radial-gradient(circle at 50% 50%,'+(m.wc?'#a16207':m.cl?'#7f1d1d':'#1e3a8a')+' 0%,#050914 70%);color:#fff;font-family:Outfit,system-ui,sans-serif;animation:nxvIn .25s ease-out}@keyframes nxvIn{from{opacity:0}}#nxc-vs .row{display:flex;align-items:center;gap:22px}#nxc-vs .s{width:120px;text-align:center;font-weight:900;font-size:13px}#nxc-vs .s small{display:block;color:#94a3b8;font-weight:700;margin-top:4px;font-size:11px}#nxc-vs .l{animation:nxvL .5s cubic-bezier(.2,1.4,.4,1)}#nxc-vs .r{animation:nxvR .5s cubic-bezier(.2,1.4,.4,1)}@keyframes nxvL{from{transform:translateX(-120px);opacity:0}}@keyframes nxvR{from{transform:translateX(120px);opacity:0}}#nxc-vs .vs{font:900 44px Outfit,sans-serif;color:#fbbf24;text-shadow:0 0 24px rgba(251,191,36,.7);animation:nxvP .6s cubic-bezier(.2,1.6,.4,1)}@keyframes nxvP{from{transform:scale(3);opacity:0}}</style>'
      +(m.cl?'<div style="background:#ef4444;padding:5px 14px;border-radius:8px;font-weight:900;letter-spacing:2px">🔥 CLÁSICO</div>':'')+(m.wc?'<div style="background:linear-gradient(180deg,#fde047,#d97706);color:#1a1204;padding:6px 16px;border-radius:8px;font-weight:900;letter-spacing:3px">🏆 MUNDIAL</div>':'')
      +'<div style="font-weight:900;letter-spacing:2px;color:#22d3ee;font-size:13px">'+esc(m.lbl)+'</div>'
      +'<div class="row"><div class="s l">'+L+'<div style="margin-top:8px">'+esc(m.self?n[1]:me.n)+'</div><small>'+esc(player())+'</small></div><div class="vs">VS</div><div class="s r">'+Rt+'<div style="margin-top:8px">'+esc(m.opp.n)+'</div><small>🧤 '+esc(gk.nombre)+'</small></div></div>'
      +'<div style="margin-top:12px;font:900 30px Outfit,sans-serif;letter-spacing:1px;color:#fff;text-shadow:0 0 18px rgba(34,211,238,.6)">'+tipo(m.k)+'</div><div style="font-size:12.5px;color:#cbd5e1;max-width:300px;text-align:center">'+esc(SIT[m.k].d)+'</div>';
    document.body.appendChild(el);snd('whistle');hap('medium');
    let done=false;const fin=()=>{if(done)return;done=true;el.remove();go();};
    el.onclick=fin;setTimeout(fin,1700);
  }
  // ── resumen de carrera para compartir ──
  function pathOf(){const path=[];(C.hist||[]).forEach(hh=>{if(!path.length||path[path.length-1]!==hh.club)path.push(hh.club)});if(!path.length)path.push(C.club);return path;}
  function totTit(T){T=T||{};return (T.liga||0)+(T.copa||0)+(T.cont||0)+(T.campeones||0)+(T.nac||0)+(T.mund||0);}
  async function resumen(fin){
    const W_=1080,H_=1920;const cv=document.createElement('canvas');cv.width=W_;cv.height=H_;const x=cv.getContext('2d');
    const me=club(C.club),T=C.tit||{},TT=totals(true),st={pj:TT.pj,gt:TT.g,a:TT.a},path=pathOf();
    const g=x.createLinearGradient(0,0,0,H_);g.addColorStop(0,'#0b1230');g.addColorStop(.55,'#070b1c');g.addColorStop(1,'#020409');x.fillStyle=g;x.fillRect(0,0,W_,H_);
    x.globalAlpha=.18;x.fillStyle=me.c1;x.beginPath();x.moveTo(0,0);x.lineTo(W_,0);x.lineTo(W_,560);x.lineTo(0,760);x.fill();x.globalAlpha=1;
    const F=(w,sz)=>w+' '+sz+'px Outfit, Arial, sans-serif';x.textAlign='center';
    x.fillStyle='#fbbf24';x.font=F(900,34);x.fillText(fin?'F I N   D E   C A R R E R A':'M I   C A R R E R A',540,100);
    // retrato
    const src=retrato(200);if(src){const im=new Image();await new Promise(r=>{im.onload=r;im.onerror=r;im.src=src});x.save();x.beginPath();x.arc(540,330,170,0,7);x.clip();x.drawImage(im,370,160,340,340);x.restore();
      x.lineWidth=10;x.strokeStyle='#fbbf24';x.beginPath();x.arc(540,330,175,0,7);x.stroke();}
    x.fillStyle='#fff';x.font=F(900,96);let nm=player().toUpperCase();while(x.measureText(nm).width>980&&x.font){x.font=F(900,parseInt(x.font.match(/\d+/)[0])-6);} x.fillText(nm,540,610);
    x.fillStyle='#94a3b8';x.font=F(700,34);x.fillText(nac(C.nac)[1]+'  ·  #'+(C.num||10)+'  ·  '+ageRange()+'  ·  Valor máx. '+money(C.vmax||mval()),540,665);
    // stats
    const SS=[[st.pj||0,'PARTIDOS'],[st.gt||0,'GOLES'],[st.a||0,'ASISTENCIAS'],[totTit(T)+(T.bd?'+'+T.bd+'🟡':''),'TÍTULOS']];
    SS.forEach((a,k)=>{const cx=150+k*260;x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.roundRect?x.roundRect(cx-115,720,230,170,28):x.rect(cx-115,720,230,170);x.fill();x.fillStyle=k===3?'#fbbf24':'#fff';x.font=F(900,String(a[0]).length>5?50:String(a[0]).length>3?64:78);x.fillText(String(a[0]),cx,815);x.fillStyle='#94a3b8';x.font=F(800,a[1].length>10?20:24);x.fillText(a[1],cx,860);});
    // recorrido
    x.fillStyle='#22d3ee';x.font=F(900,30);x.fillText('R E C O R R I D O',540,960);
    const shown=path.slice(-5),step=W_/(shown.length+1);
    shown.forEach((id,k)=>{const c=club(id),cx=step*(k+1),cy=1050,r=56;x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.clip();x.fillStyle=c.c1;x.fillRect(cx-r,cy-r,2*r,2*r);x.fillStyle=c.c2;x.beginPath();x.moveTo(cx+r,cy-r);x.lineTo(cx+r,cy+r);x.lineTo(cx-r,cy+r);x.fill();x.restore();
      x.lineWidth=5;x.strokeStyle='#fff';x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();x.fillStyle='#fff';x.font=F(900,34);x.lineWidth=7;x.strokeStyle='rgba(0,0,0,.7)';x.strokeText(ab(c),cx,cy+12);x.fillText(ab(c),cx,cy+12);
      if(k<shown.length-1){x.fillStyle='#fbbf24';x.font='900 38px Arial';x.fillText('›',cx+step/2,cy+12);}});
    // momentos
    x.fillStyle='#22d3ee';x.font=F(900,30);x.fillText('M O M E N T O S',540,1200);
    const hs=(C.hitos||[]).filter(h=>h.ic!=='⚽'||true);const pick=hs.length>6?[hs[0]].concat(hs.slice(-5)):hs;
    x.textAlign='left';pick.forEach((h,k)=>{const y=1265+k*78;x.fillStyle='rgba(255,255,255,.05)';x.beginPath();x.roundRect?x.roundRect(90,y-48,900,66,20):x.rect(90,y-48,900,66);x.fill();
      x.font='40px Arial';x.fillStyle='#fff';x.fillText(h.ic,112,y);x.font=F(700,30);let t=h.txt;while(x.measureText(t).width>720)t=t.slice(0,-2);if(t!==h.txt)t=t.trim()+'…';x.fillText(t,175,y-3);x.fillStyle='#64748b';x.font=F(800,24);x.textAlign='right';x.fillText('T'+h.t,965,y-3);x.textAlign='left';});
    x.textAlign='center';
    x.fillStyle='#4ade80';x.font=F(900,52);x.fillText('¿Llegás más lejos que yo?',540,1800);
    x.fillStyle='#94a3b8';x.font=F(700,32);x.fillText('Copa Nexos · gratis, sin descargar',540,1858);
    const blob=await new Promise(r=>cv.toBlob(r,'image/png'));
    const link=location.origin+location.pathname;const first=club(path[0]).n,last=me.n;
    const text=(fin?'🏁 Terminé mi carrera en Copa Nexos: ':'⚽ Mi carrera en Copa Nexos: ')+(path.length>1?'de '+first+' a '+last:last)+', '+(st.gt||0)+' goles y '+totTit(T)+' títulos'+((T.bd||0)?' + '+T.bd+' Balón Dorado':'')+'. ¿Llegás más lejos?\n'+link;
    try{const f=new File([blob],'mi-carrera-copa-nexos.png',{type:'image/png'});
      if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],text});
      else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='mi-carrera-copa-nexos.png';a.click();if(navigator.share)await navigator.share({title:'Copa Nexos',text});else window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');}
    }catch(e){if(e&&e.name==='AbortError')return;try{await navigator.clipboard.writeText(text);window.nxToast&&nxToast('Copiado','Pegalo en WhatsApp.')}catch(_){}}
    return cv;
  }
  window.__nxCarResumen=resumen;
  // ── video de 15 segundos de la carrera (para historias) ──
  async function videoCarrera(fin){
    if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){window.nxToast&&nxToast('Tu teléfono no graba video','Te paso la imagen de tu carrera.');return resumen(fin);}
    const mime=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'].find(t=>{try{return MediaRecorder.isTypeSupported(t)}catch(e){return false}})||'';
    const W_=720,H_=1280,D=15;const cv=document.createElement('canvas');cv.width=W_;cv.height=H_;const x=cv.getContext('2d');
    const me=club(C.club),T=C.tit||{},TT=totals(true),path=pathOf().slice(-5),tot=totTit(T);
    const hs=(C.hitos||[]).filter(h=>h.ic!=='🏁');const mom=(hs.length>4?hs.slice(-4):hs);
    const img=new Image();const src=retrato(220);if(src)await new Promise(r=>{img.onload=r;img.onerror=r;img.src=src});
    const F=(w,sz)=>w+' '+sz+'px Outfit, Arial, sans-serif';const E=t=>t<0?0:t>1?1:1-Math.pow(1-t,3);
    const cat=(T.bd||0)>=2||tot>=10?'LEYENDA MUNDIAL':(T.bd||0)>=1||tot>=5?'ÍDOLO ETERNO':tot>=2?'GRAN CARRERA':'UN SOÑADOR';
    const ovl=document.createElement('div');ovl.style.cssText='position:fixed;inset:0;z-index:100010;background:rgba(2,6,23,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#fff;font:800 15px Outfit,system-ui';
    cv.style.cssText='width:min(60vw,280px);border-radius:18px;box-shadow:0 20px 60px rgba(0,0,0,.6)';ovl.appendChild(cv);const lab=document.createElement('div');lab.textContent='🎬 Grabando tu video…';ovl.appendChild(lab);document.body.appendChild(ovl);
    function frame(t){const g=x.createLinearGradient(0,0,0,H_);g.addColorStop(0,'#0b1230');g.addColorStop(1,'#020409');x.fillStyle=g;x.fillRect(0,0,W_,H_);
      x.globalAlpha=.16;x.fillStyle=me.c1;x.beginPath();x.moveTo(0,0);x.lineTo(W_,0);x.lineTo(W_,380+Math.sin(t)*20);x.lineTo(0,520);x.fill();x.globalAlpha=1;x.textAlign='center';
      for(let i=0;i<40;i++){const px=(i*97+t*30*(1+i%3))%W_,py=(i*211+t*60)%H_;x.fillStyle='rgba(251,191,36,'+(.08+.1*(i%3))+')';x.fillRect(px,py,3,3);}
      x.fillStyle='#fbbf24';x.font=F(900,24);x.fillText(fin?'F I N   D E   C A R R E R A':'M I   C A R R E R A',360,90);
      if(t<3.2){const a=E(t/0.8);if(img.width){x.save();x.translate(360,420);x.scale(.6+.4*a,.6+.4*a);x.beginPath();x.arc(0,0,170,0,7);x.clip();x.drawImage(img,-170,-170,340,340);x.restore();x.lineWidth=8;x.strokeStyle='#fbbf24';x.beginPath();x.arc(360,420,(170)*(.6+.4*a),0,7);x.stroke();}
        x.globalAlpha=E((t-.5)/.6);x.fillStyle='#fbbf24';x.font=F(900,26);x.fillText(cat,360,680);x.fillStyle='#fff';x.font=F(900,62);x.fillText(player().toUpperCase(),360,750);x.fillStyle='#94a3b8';x.font=F(700,26);x.fillText(nac(C.nac)[1]+' · #'+(C.num||10)+' · '+ageRange(),360,800);x.globalAlpha=1;}
      else if(t<7){const k=E((t-3.2)/2.2);const S=[[TT.pj,'PARTIDOS'],[TT.g,'GOLES'],[TT.a,'ASISTENCIAS'],[money(C.vmax||mval()),'VALOR MÁXIMO']];
        S.forEach((a,i)=>{const y=330+i*210,ap=E((t-3.2-i*.25)/.5);x.globalAlpha=ap;x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.roundRect?x.roundRect(90,y-110,540,170,30):x.rect(90,y-110,540,170);x.fill();
          x.fillStyle=i===3?'#4ade80':'#fff';x.font=F(900,i===3?64:92);x.fillText(typeof a[0]==='number'?String(Math.round(a[0]*k)):a[0],360,y+10);x.fillStyle='#94a3b8';x.font=F(800,24);x.fillText(a[1],360,y+45);x.globalAlpha=1;});}
      else if(t<10){x.fillStyle='#22d3ee';x.font=F(900,28);x.fillText('R E C O R R I D O',360,300);const n=path.length;
        path.forEach((id,i)=>{const ap=E((t-7.2-i*.4)/.5);if(ap<=0)return;const c=club(id),y=400+i*150,r=52;x.globalAlpha=ap;x.save();x.beginPath();x.arc(170,y,r,0,7);x.clip();x.fillStyle=c.c1;x.fillRect(170-r,y-r,2*r,2*r);x.fillStyle=c.c2;x.beginPath();x.moveTo(170+r,y-r);x.lineTo(170+r,y+r);x.lineTo(170-r,y+r);x.fill();x.restore();
          x.lineWidth=4;x.strokeStyle='#fff';x.beginPath();x.arc(170,y,r,0,7);x.stroke();x.textAlign='left';x.fillStyle='#fff';x.font=F(900,32);let nm=c.n;while(x.measureText(nm).width>400)nm=nm.slice(0,-2);x.fillText(nm,250,y+12);x.textAlign='center';x.globalAlpha=1;});}
      else if(t<13){x.fillStyle='#22d3ee';x.font=F(900,28);x.fillText('M O M E N T O S',360,300);
        mom.forEach((h,i)=>{const ap=E((t-10.2-i*.5)/.5);if(ap<=0)return;const y=420+i*170;x.globalAlpha=ap;x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.roundRect?x.roundRect(60,y-80,600,130,26):x.rect(60,y-80,600,130);x.fill();
          x.font='54px Arial';x.fillText(h.ic,130,y+5);x.textAlign='left';x.fillStyle='#fff';x.font=F(800,26);const words=h.txt.split(' ');let l1='',l2='';words.forEach(w=>{if(x.measureText((l1+' '+w).trim()).width<420&&!l2)l1=(l1+' '+w).trim();else l2=(l2+' '+w).trim();});
          x.fillText(l1,190,y-8);if(l2){if(x.measureText(l2).width>420){while(x.measureText(l2+'…').width>420)l2=l2.slice(0,-1);l2+='…';}x.fillText(l2,190,y+26);}x.textAlign='center';x.globalAlpha=1;});}
      else{const a=E((t-13)/.6);x.globalAlpha=a;x.font='150px Arial';x.fillText('🏆',360,470);x.fillStyle='#fde68a';x.font=F(900,110);x.fillText(String(tot),360,640);x.fillStyle='#fff';x.font=F(800,34);x.fillText('TÍTULOS'+((T.bd||0)?' · '+T.bd+' BALÓN DORADO':'')+((T.mund||0)?' · '+T.mund+' MUNDIAL':''),360,700);
        x.fillStyle='#4ade80';x.font=F(900,44);x.fillText('¿Llegás más lejos que yo?',360,900);x.fillStyle='#94a3b8';x.font=F(700,26);x.fillText('Copa Nexos · gratis, sin descargar',360,950);x.globalAlpha=1;}
      x.fillStyle='rgba(255,255,255,.15)';x.fillRect(0,H_-8,W_*(t/D),8);}
    const chunks=[];let rec;try{rec=new MediaRecorder(cv.captureStream(30),mime?{mimeType:mime,videoBitsPerSecond:2500000}:{videoBitsPerSecond:2500000});}catch(e){ovl.remove();return resumen(fin);}
    rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
    const done=new Promise(r=>rec.onstop=r);rec.start(500);const t0=performance.now();
    await new Promise(res=>{const loop=()=>{const t=(performance.now()-t0)/1000;frame(Math.min(t,D));lab.textContent='🎬 Grabando tu video… '+Math.max(0,Math.ceil(D-t))+' s';if(t<D)requestAnimationFrame(loop);else res();};loop();});
    rec.stop();await done;ovl.remove();
    const type=(rec.mimeType||mime||'video/webm').split(';')[0];const ext=type.includes('mp4')?'mp4':'webm';const blob=new Blob(chunks,{type});
    const text=(fin?'🏁 Mi carrera en Copa Nexos':'⚽ Mi carrera en Copa Nexos')+': '+TT.g+' goles y '+tot+' títulos. ¿Llegás más lejos?\n'+location.origin+location.pathname;
    try{const f=new File([blob],'mi-carrera-copa-nexos.'+ext,{type});if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],text});
      else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='mi-carrera-copa-nexos.'+ext;a.click();window.nxToast&&nxToast('Video guardado','Subilo a tu historia.');}}catch(e){}
    return blob;
  }
  window.__nxCarVideo=videoCarrera;

  const HOFK='nx_career_hof';
  const hof=()=>{try{return JSON.parse(localStorage.getItem(HOFK))||[]}catch(e){return []}};
  const bonusIni=()=>Math.min(12,hof().length*3);
  function retire(){
    const path=pathOf();const T=C.tit||{};const tot=totTit(T);const TT=totals(true);const st={pj:TT.pj,gt:TT.g,a:TT.a};
    hito('🏁','Se retiró con '+tot+' títulos y '+(st.gt||0)+' goles');
    const e={n:player(),path,tit:T,v:C.v,temps:C.temp,nac:C.nac,gt:st.gt||0,d:new Date().toLocaleDateString('es-AR')};
    const H=hof();H.unshift(e);try{localStorage.setItem(HOFK,JSON.stringify(H.slice(0,30)))}catch(_){}
    coins(200+tot*50);save();
    const lvl=(T.bd||0)>=2||tot>=10?['LEYENDA MUNDIAL','#fbbf24']:(T.bd||0)>=1||tot>=5?['ÍDOLO ETERNO','#f97316']:tot>=2?['GRAN CARRERA','#22d3ee']:['UN SOÑADOR','#a78bfa'];
    const img=retrato(140);
    const titular=lvl[0]==='LEYENDA MUNDIAL'?'SE VA EL MEJOR DE TODOS':lvl[0]==='ÍDOLO ETERNO'?'ADIÓS A UN ÍDOLO':tot?'GRACIAS, '+e.n.toUpperCase():'EL ÚLTIMO PARTIDO';
    let h=top('FIN DE CARRERA');
    h+='<div class="nxc-card" style="text-align:center;background:radial-gradient(circle at 50% 0%,'+lvl[1]+'33,transparent 70%),#0b1230;border:1px solid '+lvl[1]+'66;animation:nxdIn .7s cubic-bezier(.2,1.3,.4,1)"><style>@keyframes nxdIn{from{transform:scale(1.4);opacity:0}}</style>'
      +(img?'<img src="'+img+'" style="width:120px;height:120px;border-radius:50%;border:4px solid '+lvl[1]+';box-shadow:0 0 30px '+lvl[1]+'88">':'')
      +'<div style="font:900 12px Outfit,Arial;letter-spacing:3px;color:'+lvl[1]+';margin-top:8px">'+lvl[0]+'</div><div style="font:900 26px/1.05 Outfit,Arial;margin:4px 0">'+esc(e.n)+'</div>'
      +'<div style="color:#94a3b8;font-size:12.5px">'+esc(nac(C.nac)[1])+' · #'+(C.num||10)+' · '+ageRange()+' · Valor máx. '+money(C.vmax||mval())+'</div>'
      +'<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-top:12px">'+[[st.pj||0,'PJ'],[st.gt||0,'GOLES'],[st.a||0,'ASIST.'],[tot,'TÍTULOS'],[T.bd||0,'BALONES']].map(a=>'<div style="background:rgba(255,255,255,.06);border-radius:12px;padding:8px 2px"><div style="font:900 22px Outfit,Arial">'+a[0]+'</div><div style="font:800 9.5px Outfit,Arial;color:#94a3b8;letter-spacing:1px">'+a[1]+'</div></div>').join('')+'</div>'
      +'<div style="margin-top:10px;font-size:12px;color:#cbd5e1">'+path.map(id=>esc(club(id).n)).join(' <b style="color:#fbbf24">›</b> ')+'</div></div>';
    h+='<div class="nxc-card" style="background:#f4efe2;color:#1b1712;border:0;font-family:Georgia,serif;transform:rotate(-1deg)"><div style="font:900 10px Georgia,serif;letter-spacing:2px;border-bottom:3px double #1b1712;padding-bottom:3px;text-align:center">EL CABEZÓN DEPORTIVO · EDICIÓN HISTÓRICA</div><div style="font:900 26px/1.03 Georgia,serif;margin:8px 0 5px;text-transform:uppercase">'+esc(titular)+'</div><div style="font:14px/1.4 Georgia,serif;color:#3b342b">'+esc(e.n)+' colgó los botines después de '+e.temps+' temporadas, '+(st.gt||0)+' goles y '+tot+' títulos. '+(path.length>1?'Del debut en '+club(path[0]).n+' a la gloria en '+club(C.club).n+'.':'Toda una vida en '+club(C.club).n+'.')+'</div><div style="font:italic 700 13.5px Georgia,serif;margin-top:6px">«Gracias a todos los que me acompañaron. Lo di todo.»</div></div>';
    if(C.hitos&&C.hitos.length){h+='<div class="nxc-card"><div class="nxc-h">TU HISTORIA</div>'+C.hitos.map(x=>'<div style="display:flex;gap:10px;align-items:center;padding:6px 0;border-top:1px solid rgba(255,255,255,.06);font-size:12.5px"><span style="font-size:18px">'+x.ic+'</span><span style="flex:1">'+esc(x.txt)+'</span><span style="color:#64748b;font-size:10.5px;font-weight:800">T'+x.t+'</span></div>').join('')+'</div>';}
    h+='<div class="nxc-card" style="font-size:12.5px;color:#cbd5e1;line-height:1.5">Entraste al <b style="color:#fbbf24">Salón de la Fama</b>. Tu próxima carrera arranca con <b style="color:#4ade80">+'+Math.min(12,H.length*3)+' de valoración</b> y cobrás <b style="color:#fde68a">🪙'+(200+tot*50)+'</b>.</div>';
    h+='<button class="nxc-go" id="nxc-sh3" style="background:linear-gradient(180deg,#fb923c,#ea580c);color:#fff">📲 COMPARTIR MI CARRERA</button><button class="nxc-go" id="nxc-vid" style="background:linear-gradient(180deg,#a855f7,#7c3aed);color:#fff">🎬 VIDEO DE MI CARRERA</button><button class="nxc-go gold" id="nxc-new">NUEVA CARRERA ▶</button>';
    show(h);snd('success');hap('success');try{window.confetti&&confetti()}catch(_){}
    const done={...C};
    W().querySelector('#nxc-sh3').onclick=()=>{const keep=C;C=done;resumen(true).finally(()=>{C=keep});};
    W().querySelector('#nxc-vid').onclick=()=>{const keep=C;C=done;videoCarrera(true).finally(()=>{C=keep});};
    W().querySelector('#nxc-new').onclick=()=>{C=null;try{localStorage.removeItem(K)}catch(_){}pickClub=pickNac=null;wizard();};
  }

  // ── fin de temporada: Balón Dorado y ofertas ──
  function seasonEnd(){
    if(!C.endDone){
      const sc=C.v+(C.pos===1?12:C.pos<=3?5:0)+(C.wcWin?22:C.natWin?12:0)+(C.ucl?14:0)+(C.copaWin?6:0)+C.res.filter(x=>x===1).length*2;
      const rivals=(typeof MUNDIAL_JUGADORES!=='undefined'?MUNDIAL_JUGADORES:[]).filter(p=>p.id!=='custom_legend').map(p=>p.nombre).sort(()=>Math.random()-.5).slice(0,2);
      C.bdWin=sc>=104&&C.tier>=3;if(C.bdWin){C.tit.bd++;hito('🟡','Ganó el Balón Dorado (temporada '+C.temp+')');noticia('¡BALÓN DORADO!',player()+' es el mejor jugador del mundo. Superó a todos en la votación.','Gracias a mis compañeros, sin ellos no estaría acá','Temporada '+C.temp);}
      C.bdTop=C.bdWin?[player(),rivals[0]||'Orey',rivals[1]||'Maradonuts']:(sc>=92?[rivals[0]||'Orey',player(),rivals[1]||'Maradonuts']:[rivals[0]||'Orey',rivals[1]||'Maradonuts',player()]);
      C.offers=offers();C.endDone=1;save();
      if(C.bdWin)coins(500);
    }
    closeSeasonStats();save();
    const me=club(C.club);const SS=(C.seasons||[]).find(x=>x.t===C.temp)||{pj:0,g:0,a:0};
    let h=top('FIN DE TEMPORADA '+C.temp);
    h+='<div class="nxc-card nxc-big"><div class="e">'+(C.bdWin?'🟡':'🎖️')+'</div><h3>'+(C.bdWin?'¡GANASTE EL BALÓN DORADO!':'Balón Dorado')+'</h3><p>'+C.bdTop.map((n,i)=>(i+1)+'. '+esc(n)).join('   ')+'</p>'+(C.bdWin?'<p style="color:#fde68a;margin-top:6px">+500 monedas</p>':'')+'</div>';
    h+='<div class="nxc-card"><div class="nxc-h">TU TEMPORADA</div><div class="nxc-vit"><span>Puesto '+C.pos+'º</span><span>'+C.res.filter(x=>x===1).length+' de '+FECHAS+' ganadas</span><span>⚽ '+SS.pj+' partidos · '+SS.g+' goles · '+SS.a+' asist.</span><span>Valoración '+C.v+'</span><span>💶 '+money(mval())+'</span>'+(C.natWin?'<span>🌍 Campeón con '+nac(C.nac)[1]+'</span>':'')+(C.copaWin?'<span>🏆 '+esc(comps().copa)+'</span>':'')+(C.ucl?'<span>⭐ '+esc(comps().cont||'Copa internacional')+'</span>':'')+'</div></div>';
    if(age()>=37){
      h+='<div class="nxc-card" style="text-align:center;font-size:13px;color:#cbd5e1">'+age()+' años. Es hora de colgar los botines y entrar al salón de la fama.</div><button class="nxc-go gold" id="nxc-retire">🏛️ RETIRARME COMO LEYENDA</button>';
      show(h);W().querySelector('#nxc-retire').onclick=retire;return;
    }
    h+='<div class="nxc-card"><div class="nxc-h">OFERTAS DE FICHAJE</div>';
    C.offers.forEach(o=>{const c=club(o.id);h+='<div class="nxc-offer">'+badge(c,44)+'<div class="i"><div class="n">'+esc(c.n)+'</div><div class="s">'+flagOf(c)+' '+(o.tier===2&&C.tier===1&&c.lg==='AR'?'Primera división':(c.lg==='EU'?(EUN[EUC[c.id]]||EUN.es)[0]:LG[c.lg]))+' · '+(o.tier>C.tier?'Un salto en tu carrera':'Mismo nivel')+' · 🪙'+o.prima+' de prima</div></div><button data-o="'+o.id+'">FIRMAR</button></div>'});
    h+='<div class="nxc-offer" style="background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.12)">'+badge(me,44)+'<div class="i"><div class="n">Quedarme en '+esc(me.n)+'</div><div class="s">'+(C.tier===1&&C.v>=55?'Subís a Primera con tu club':'Ser ídolo del club')+'</div></div><button data-o="stay" style="background:linear-gradient(180deg,#e2e8f0,#94a3b8)">QUEDARME</button></div></div>';
    h+='<button class="nxc-go" id="nxc-share2" style="background:linear-gradient(180deg,#fb923c,#ea580c);color:#fff;height:50px;font-size:15px">📲 COMPARTIR MI CARRERA</button>';
    show(h);if(C.bdWin){snd('success');hap('success');}
    const s2=W().querySelector('#nxc-share2');if(s2)s2.onclick=()=>resumen(false);
    W().querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>b.dataset.o==='stay'?sign('stay'):negotiate(b.dataset.o));
  }
  const flagOf=c=>c.lg==='AR'?'🇦🇷':c.lg==='BR'?'🇧🇷':c.lg==='US'?'🇺🇸':({es:'🇪🇸',en:'🏴',it:'🇮🇹',de:'🇩🇪',fr:'🇫🇷'}[EUC[c.id]]||'🇪🇺');
  function offers(){
    const v=C.v,wins=C.res.filter(x=>x===1).length,good=wins>=4||C.pos<=2,great=wins>=5||C.pos===1;
    const pick=(f,n)=>CL.filter(c=>c.id!==C.club&&f(c)).sort(()=>Math.random()-.5).slice(0,n);
    let out=[];
    if(C.tier===1){out=pick(c=>c.lg==='AR',good?2:1);if(v>=58)out=out.concat(pick(c=>c.lg==='BR'||c.lg==='US',1));}
    else if(C.tier===2){out=pick(c=>c.lg==='AR',1);if(good||v>=60)out=out.concat(pick(c=>c.t===3,great?2:1));if(v>=70)out=out.concat(pick(c=>c.t===4,1));}
    else if(C.tier===3){out=pick(c=>c.t===3,1);if(good||v>=66)out=out.concat(pick(c=>c.t===4,great?2:1));if(v>=80)out=out.concat(pick(c=>c.t===5,1));}
    else if(C.tier===4){out=pick(c=>c.t===4,1);if(good||v>=72)out=out.concat(pick(c=>c.t===5,great?2:1));}
    else{out=pick(c=>c.t===5,great?3:2);}
    if(C.agent||C.clause)out=out.concat(pick(c=>c.t===Math.min(5,C.tier+1),C.clause?2:1));
    if(C.wantHome){out=pick(c=>c.lg==='AR'&&c.t>=2,2).concat(out);}
    const seen={};out=out.filter(c=>seen[c.id]?0:(seen[c.id]=1));
    return out.slice(0,4).map(c=>({id:c.id,tier:c.lg==='AR'&&C.tier===1?2:c.t,prima:Math.round((60+c.t*60)*(C.agent?1.5:1))}));
  }
  // ── negociar el contrato (estilo Copero) ──
  function negotiate(id){const o=C.offers.find(x=>x.id===id);if(!o)return sign(id);const c=club(id);
    const OPT=[{k:'prima',ic:'💰',l:'Prima grande',s:'🪙'+Math.round(o.prima*1.6)+' de entrada',f:()=>{o.prima=Math.round(o.prima*1.6);}},
      {k:'titular',ic:'⏱️',l:'Titular asegurado',s:'🪙'+Math.round(o.prima*.8)+' · +2 de valoración y más partidos',f:()=>{o.prima=Math.round(o.prima*.8);C.v=Math.min(99,C.v+2);C.starter=2;}},
      {k:'clausula',ic:'🚪',l:'Cláusula de salida',s:'🪙'+o.prima+' · el año que viene te pueden llevar los grandes',f:()=>{C.clause=1;}}];
    let h=top('NEGOCIACIÓN')+'<div class="nxc-card" style="text-align:center">'+badge(c,70)+'<div style="font:900 20px Outfit,Arial;margin-top:8px">'+esc(c.n)+'</div><div style="color:#94a3b8;font-size:12.5px;margin-top:2px">'+esc(flagOf(c))+' Tu representante pide una de estas condiciones</div></div>';
    OPT.forEach((x,i)=>{h+='<button class="nxc-go" data-n2="'+i+'" style="height:auto;padding:14px 16px;text-align:left;letter-spacing:0;text-transform:none;font-size:16px;'+(i?'background:linear-gradient(180deg,#334155,#1e293b);color:#fff':'')+'">'+x.ic+' '+x.l+'<span style="display:block;font:700 12px Outfit,Arial;opacity:.8;margin-top:3px">'+esc(x.s)+'</span></button>';});
    h+='<button class="nxc-link" id="nxc-back">Volver a las ofertas</button>';show(h);snd('tap');
    W().querySelectorAll('[data-n2]').forEach(b=>b.onclick=()=>{const x=OPT[+b.dataset.n2];x.f();C.contract=x.k;sign(id);});
    W().querySelector('#nxc-back').onclick=seasonEnd;}
  function sign(id){
    if(id==='stay'){if(C.tier===1&&C.v>=55)C.tier=2;}
    else{const o=C.offers.find(x=>x.id===id);const from=club(C.club).n;C.club=id;C.tier=o.tier;coins(o.prima);hito('✍️','Fichó por '+club(id).n);noticia('¡BOMBAZO!',player()+' deja '+from+' y firma con '+club(id).n+'. La prima: 🪙'+o.prima+'.','Vengo a ganar todo','Mercado de pases');
      window.nxToast&&nxToast('¡Firmaste con '+club(id).n+'!','Prima de fichaje: +'+o.prima+' monedas.','mis');}
    if(id!=='stay'){C.fans=C.tat===id?70:45;C.capt=null;C.wantHome=0;if(C.contract!=='clausula')C.clause=0;}
    if(C.temp%4===3&&C.conv)noticia('AÑO DE MUNDIAL','Se viene el Mundial y '+player()+' es una de las figuras de '+nac(C.nac)[1]+'.','Quiero esa copa','Pretemporada');
    C.temp++;{const a=age();if(a<=21)C.v=Math.min(99,C.v+2);if(a>=32){const d=Math.min(6,a-31);C.v=Math.max(40,C.v-d);if(a===32)noticia('EL PASO DEL TIEMPO',player()+' cumple 32 y empieza a sentir los años. ¿Cuánto le queda?','Mientras disfrute, sigo','Pretemporada');}}
    C.ev=null;C.evCd=0;
    C.fecha=0;C.res=[];C.pts=0;C.phase='liga';C.sel=null;C.endDone=0;C.natWin=0;C.wcWin=0;C.ucl=0;C.copaWin=0;C.offers=[];C.outAt={};
    C.hist.push({t:C.temp,club:C.club,tier:C.tier});seedRivals();if(Math.random()<.75){const e=pickEv();if(e)C.ev=e;}trackVal();save();snd('success');hap('success');hub();
  }

  // ── cada tiro de la jugada: posición de la pelota, barrera y arquero ──
  let lastSet=null,dyn=null;
  function miss(txt){
    dyn=null;try{bannerTxt=txt;bannerTimer=70;}catch(e){}
    try{typeof playSound==='function'&&playSound('error');typeof triggerHaptic==='function'&&triggerHaptic('heavy')}catch(e){}
    setTimeout(()=>{try{remainingShots=Math.max(0,remainingShots-1);const e=document.getElementById('estadio-tiros');if(e)e.innerText=remainingShots+'/'+(window.__nxShotsMax||5);
      if(remainingShots<=0)finalizarRondaJuego();else resetPelota();}catch(e){}},900);
  }
  // ── cabezazo: apuntás con el dedo una mira dentro del arco y soltás ──
  let hd=null; // {x,y} posición lógica del dedo
  const inHeader=()=>!!(dyn&&dyn.kind==='corner'&&dyn.landed&&active);
  const inCorner=()=>!!(dyn&&dyn.kind==='corner'&&active);
  let pendT=null;
  const clampGoal=pos=>({x:Math.max(114,Math.min(286,pos.x)),y:Math.max(52,Math.min(96,pos.y))});
  const lpos=pt=>{try{return getMousePos({clientX:pt.clientX,clientY:pt.clientY})}catch(e){return null}};
  function hDown(ev){
    if(!inCorner())return;let shot=false;try{shot=pelota.isShot}catch(e){}if(shot)return;
    const pt=ev.touches?ev.touches[0]:ev;const pos=pt&&lpos(pt);if(!pos)return;
    ev.stopImmediatePropagation();if(ev.cancelable)ev.preventDefault();
    hd=clampGoal(pos);
  }
  function hMove(ev){
    if(!hd)return;const pt=ev.touches?ev.touches[0]:ev;const pos=pt&&lpos(pt);if(!pos)return;
    ev.stopImmediatePropagation();if(ev.cancelable)ev.preventDefault();hd=clampGoal(pos);
  }
  function hUp(ev){
    if(!hd)return;ev.stopImmediatePropagation();const T0=hd;hd=null;
    if(inCorner()&&!inHeader()){pendT=T0;return;}
    fireHeader(T0);
  }
  function fireHeader(T0){
    if(!inHeader())return;
    let pr=76;try{pr=selectedPlayer.precision||76}catch(e){}
    const err=(100-pr)/100*16;
    const T={x:Math.max(110,Math.min(290,T0.x+(Math.random()-.5)*2*err)),y:Math.max(50,Math.min(98,T0.y+(Math.random()-.5)*err))};
    try{
      isAiming=true;aimStart.x=0;aimStart.y=0;aimCurrent.x=(T.x<200?14:-14);aimCurrent.y=40;
      onAimEnd();
    }catch(e){return}
    try{if(!pelota.isShot)return;window.ballSpinX=0;window.ballSpinY=0;pelota.superKickType='';
      let mod=1;try{if(selectedBallSkin==='fuego'||rachaActual>=3)mod=1.05}catch(e){}
      const D=24,x0=pelota.x,y0=pelota.y;let vx=(T.x-x0)/D,vy=((T.y-y0)-.13*D*D)/D;
      const sim=(vx,vy)=>{let x=x0,y=y0;for(let i=0;i<D;i++){x+=vx*mod;y+=vy*mod;vy+=.26;const sp=Math.hypot(vx,vy),dr=.0045+sp*.00035;vx*=1-dr;vy*=1-dr*.7;}return [x,y]};
      for(let k=0;k<12;k++){const f=sim(vx,vy);vx+=(T.x-f[0])/D*1.15;vy+=(T.y-f[1])/D*1.15;}
      pelota.vx=vx;pelota.vy=vy;pelota.flightDuration=D;pelota.flightFrame=0;}catch(e){}
  }
  window.addEventListener('touchstart',hDown,{capture:true,passive:false});window.addEventListener('mousedown',hDown,true);
  window.addEventListener('touchmove',hMove,{capture:true,passive:false});window.addEventListener('mousemove',hMove,true);
  window.addEventListener('touchend',hUp,true);window.addEventListener('mouseup',hUp,true);
  window.__nxFirePend=()=>{if(pendT&&inHeader()){const t=pendT;pendT=null;fireHeader(t);}};
  function drawAim(ctx){
    if(!inCorner())return;let p;try{p=pelota}catch(e){return}
    const T=hd||{x:200,y:74};const a=hd?1:.45;
    ctx.save();ctx.globalAlpha=a;ctx.setLineDash([5,5]);ctx.lineWidth=2.5;ctx.strokeStyle='#facc15';ctx.beginPath();ctx.moveTo(p.x,p.y-6);ctx.quadraticCurveTo((p.x+T.x)/2,Math.min(p.y,T.y)-28,T.x,T.y);ctx.stroke();ctx.setLineDash([]);
    ctx.lineWidth=2.5;ctx.strokeStyle='#facc15';ctx.beginPath();ctx.arc(T.x,T.y,9,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(T.x-13,T.y);ctx.lineTo(T.x+13,T.y);ctx.moveTo(T.x,T.y-13);ctx.lineTo(T.x,T.y+13);ctx.stroke();ctx.restore();
  }
  function dynTick(ctx){
    try{drawAim(ctx)}catch(e){}
    if(dyn){const sh=document.getElementById('swipe-hint');if(sh&&sh.style.display!=='none'){sh.style.opacity='0';sh.style.display='none';}}
    if(!dyn||!active)return;let p;try{p=pelota}catch(e){return}
    if(p.isShot){dyn=null;return;}
    const now=performance.now(),t=now-dyn.t0;
    if(t<0){if(dyn.kind==='corner'){p.x=dyn.from[0];p.y=dyn.from[1];}return;}
    if(dyn.kind==='corner'&&t<dyn.arr){const u=t/dyn.arr,f=dyn.from,to=dyn.to,cx=(f[0]+to[0])/2,cy=Math.min(f[1],to[1])-55;p.x=(1-u)*(1-u)*f[0]+2*(1-u)*u*cx+u*u*to[0];p.y=(1-u)*(1-u)*f[1]+2*(1-u)*u*cy+u*u*to[1];return;}
    if(dyn.kind==='corner'&&!dyn.landed){dyn.landed=1;p.x=dyn.to[0];p.y=dyn.to[1];try{isAiming=false}catch(e){}if(window.__nxFirePend){setTimeout(window.__nxFirePend,0);}}
    const left=dyn.dur-(t-dyn.arr),q=Math.max(0,left/dyn.dur);
    if(dyn.kind==='mano'){try{arquero.y=dyn.gy+((dyn.gy2||118)-dyn.gy)*(1-q);}catch(e){}}
    // anillo de tiempo alrededor de la pelota
    try{ctx.save();ctx.lineWidth=3;ctx.strokeStyle=q>.35?'#4ade80':'#ef4444';ctx.beginPath();ctx.arc(p.x,p.y,15,-Math.PI/2,-Math.PI/2+Math.PI*2*q);ctx.stroke();
      ctx.font='900 13px Outfit, sans-serif';ctx.textAlign='center';ctx.fillStyle=q>.35?'#fff':'#fecaca';ctx.strokeStyle='rgba(0,0,0,.8)';ctx.lineWidth=4;const tx=(dyn.kind==='corner'?'APUNTÁ CON LA MIRA · ':'¡DEFINÍ YA! · ')+Math.ceil(left/1000);ctx.strokeText(tx,200,262);ctx.fillText(tx,200,262);
      if(dyn.kind==='corner'){const a=.35+.3*Math.sin(now/120);ctx.lineWidth=3;ctx.strokeStyle='rgba(74,222,128,'+a+')';ctx.setLineDash([6,5]);ctx.strokeRect(108,50,184,50);ctx.setLineDash([]);ctx.fillStyle='rgba(74,222,128,'+(a*.25)+')';ctx.fillRect(108,50,184,50);}ctx.restore();}catch(e){}
    let aiming=!!hd;try{aiming=aiming||!!isAiming}catch(e){}
    if(left<=0&&!aiming)miss(dyn.kind==='corner'?'¡SE TE PASÓ EL CENTRO!':'¡TE LA SACÓ EL ARQUERO!');
  }
  let saved=null;
  function wear(){
    if(!active)return;
    try{
      const m=active.m,r=rivalOf(m);
      const myKit=m.self?natKit(C.nac):clubKit(club(C.club));
      if(selectedPlayer){
        if(!saved||saved.p!==selectedPlayer)saved={p:selectedPlayer,j:selectedPlayer.jersey,jp:selectedPlayer.jerseyPattern,sc:selectedPlayer.shortColor};
        selectedPlayer.jersey=[myKit[1],myKit[2]];selectedPlayer.jerseyPattern=myKit[0];selectedPlayer.shortColor=myKit[3];
      }
      if(!active.gk)active.gk=person(r.key+'_gk',r.lg,r.kit,true);
      if(!active.fp)active.fp=person(r.key+'_fp'+C.temp,r.lg,r.kit,false);
      defensorJugador=active.fp;
      if(gameMode==='penales'&&penalesTurno==='defensa'){cpuTirador=active.fp;if(arqueroJugador){const mine=person(C.club+'_mygk',club(C.club).lg,myKit,true);arqueroJugador.jersey=mine.jersey;}}
      else arqueroJugador=JSON.parse(JSON.stringify(active.gk));
    }catch(e){}
  }
  function unwear(){if(saved&&saved.p){saved.p.jersey=saved.j;saved.p.jerseyPattern=saved.jp;saved.p.shortColor=saved.sc;}saved=null;}
  window.__nxShotSetup=function(){
    lastSet=null;dyn=null;pendT=null;hd=null;window.__nxWallTxt=null;window.__nxManoEase=1;
    wear();
    if(!active||!active.s.set)return;
    try{if(gameMode!=='clasico')return;}catch(e){return}
    const s=active.s;let idx=0;try{idx=remainingShots>=5&&s.s<5?0:Math.max(0,s.s-remainingShots)}catch(e){}
    const kind=s.set[Math.min(idx,s.set.length-1)];lastSet=kind;
    let left=false;try{left=['mesias','yamalisimo','maradonuts','hajalan','lakaka'].includes(selectedPlayer.id)}catch(e){}
    const put=(x,y)=>{pelota.x=x;pelota.y=y;playerX=left?x+18:x-50;playerY=y-18;};
    const wall=(bx,by,n)=>{const o=n===2?[-11,11]:n===3?[-22,0,22]:[-33,-11,11,33];defensores=o.map((d,i)=>({x:bx+d,y:by+(Math.abs(d)>15?5:0),r:8.5,targetY:by+(Math.abs(d)>15?5:0),vy:0,baseX:bx+d}));};
    if(kind==='penal'){put(200,260);defensores=[];}
    else if(kind==='mano'){const x=170+Math.random()*60;put(x,214);defensores=[];arquero.y=88;arquero.x=200+(x-200)*.2;window.__nxManoEase=.6;dyn={kind:'mano',t0:performance.now()+350,arr:0,dur:3700,gy:88,gy2:118};}
    else if(kind==='ang'){const r=Math.random()<.5;put(r?252:148,258);wall(r?233:167,160,2);}
    else if(kind==='corner'){window.__nxWallTxt='¡LA DESPEJÓ EL DEFENSOR!';const lf=Math.random()<.5;const x=lf?172+Math.random()*12:216+Math.random()*12;put(x,208);playerX=x-34;playerY=194;
      defensores=[{x:x+(lf?22:-22),y:176,r:8.5,targetY:176,vy:0,baseX:x+(lf?22:-22)},{x:200+(lf?18:-18),y:150,r:8.5,targetY:150,vy:0,baseX:200+(lf?18:-18)}];arquero.y=82;
      window.__nxFx={from:lf?[6,46]:[394,46],to:[x,208],t0:performance.now()};
      dyn={kind:'corner',t0:performance.now()+350,arr:700,dur:2400,from:lf?[8,46]:[392,46],to:[x,208]};pelota.x=dyn.from[0];pelota.y=dyn.from[1];}
    else if(kind==='bomba'){put(185+Math.random()*30,278);wall(200,172,3);}
    {const mk=active&&active.m&&active.m.k;say(idx===0&&mk&&INTRO[mk]?mk:({penal:'pen1',mano:'mano',corner:'corner',ang:'ang',bomba:'bomba'}[kind]||'tl1'),INTRO);}
    if(s.set.length>1&&idx>0)window.__nxStep={t:(idx+1)+'.ª JUGADA: '+(NOM[kind]||''),until:performance.now()+2200};
  };
  window.__nxFx=null;
  // ── relator en vivo: una línea arriba de la cancha, sin tapar la jugada ──
  const REL={gol:['¡GOOOL de {p}!','¡Adentro! {p} no perdona','¡Qué definición de {p}!','¡Gol, gol, gol!','¡Golazo de {p}!','¡Se infla la red!'],
    ang:['¡A LAS ARAÑAS! ¡{p} la colgó del ángulo!','¡Al ángulo! ¡Imposible para {g}!'],
    palogol:['¡Palo y adentro! ¡Qué categoría, {p}!'],
    ataja:['¡Atajó {g}! ¡Qué manos!','¡Tapadón de {g}!','¡Voló {g} y la sacó!','¡Una muralla, {g}!','¡Qué atajada!'],
    afuera:['¡Afuera! {p} se lo pierde','¡Uff! ¡Por muy poquito!','¡La tiró a la tribuna!','¡Se fue besando el palo!'],
    palo:['¡Palo! ¡Se escuchó en todo el estadio!','¡El travesaño le dijo que no a {p}!'],
    barrera:['¡En la barrera! Bien parados atrás','¡Rebotó en la barrera!'],despeje:['¡Cabezazo… y la saca el defensor!','¡Se anticipó el central y la revoleó!'],
    rival:['¡Gol del rival! Silencio en la tribuna','¡Se la clavaron! Hay que reaccionar']};
  const INTRO={corner:['Córner. ¡Atento {p}!','Va el centro… ¡{p} en el área!'],mano:['¡{p} mano a mano con {g}!','¡Se escapa {p}! Solo contra {g}'],mano1:['¡Última contra! {p} solo'],
    pen:['Penal. {p} frente a {g}'],pen1:['Penal. {p} acomoda la pelota'],pend:['Penal decisivo… ¡silencio!'],
    tl1:['Tiro libre. {p} se acomoda'],tl2:['Libre en la puerta del área'],tl3:['Falta en el 90… ¡la última!'],ta:['Último ataque. ¡Vamos {p}!'],
    ang:['{p} busca el ángulo'],bomba:['{p} prueba de lejos'],combo:['¡Contraataque! Dos chances']};
  let relT=null,lastBanner='';
  function fillRel(t){const g=(arqueroJugador&&arqueroJugador.nombre)||'el arquero';const pn=(selectedPlayer&&selectedPlayer.nombre)||'el 10';const c=C?club(C.club).n:'el equipo';return t.replace(/\{p\}/g,pn).replace(/\{g\}/g,g).replace(/\{c\}/g,c);}
  function say(k,pool){const a=(pool||REL)[k];if(!a)return;let t=fillRel(rnd(a));if(active&&active.m&&(active.m.final||active.m.cl)&&pool===INTRO)t="89' · "+t;relT={t,until:performance.now()+2300,t0:performance.now()};}
  function relWatch(){try{if(typeof gameMode!=='undefined'&&gameMode==='online')return;const b=String(bannerTxt||'');if(b===lastBanner)return;lastBanner=b;if(!b)return;
      if(/GOL DEL RIVAL/.test(b))say('rival');else if(/PALO Y ADENTRO/.test(b))say('palogol');else if(/🕸️/.test(b))say('ang');else if(/GOL|SIU|\+\d+/.test(b)&&!/ATAJ|AFUER|PALO|TRAVES|BARRERA|DESPEJ/.test(b))say('gol');
      else if(/ATAJ/.test(b))say('ataja');else if(/PALO|TRAVES/.test(b))say('palo');else if(/DESPEJ/.test(b))say('despeje');else if(/BARRERA/.test(b))say('barrera');else if(/AFUER/.test(b))say('afuera');}catch(e){}}
  function relDraw(ctx){relWatch();if(!relT)return;const now=performance.now();if(now>relT.until){relT=null;return;}
    const a=Math.min(1,(now-relT.t0)/180,(relT.until-now)/250);try{ctx.save();ctx.globalAlpha=Math.max(0,a);ctx.font='800 9px Outfit, sans-serif';
      const MAX=200;const words=relT.t.split(' ');const lines=[''];words.forEach(wd=>{const tr=(lines[lines.length-1]+' '+wd).trim();if(ctx.measureText(tr).width>MAX&&lines[lines.length-1])lines.push(wd);else lines[lines.length-1]=tr;});
      if(lines.length>2){lines.length=2;lines[1]=lines[1].replace(/\s*\S*$/,'')+'…';}
      const w=Math.max(...lines.map(l=>ctx.measureText(l).width))+30,h=lines.length*11+8,x=200-w/2,y=8;
      ctx.fillStyle='rgba(2,6,23,.84)';ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y,w,h,8):ctx.rect(x,y,w,h);ctx.fill();ctx.strokeStyle='rgba(250,204,21,.55)';ctx.lineWidth=.8;ctx.stroke();
      ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#facc15';ctx.fillText('🎙',x+6,y+h/2);ctx.fillStyle='#fff';lines.forEach((l,k)=>ctx.fillText(l,x+21,y+9.5+k*11));ctx.restore();}catch(e){}}
  window.__nxFxDraw=function(ctx){
    dynTick(ctx);relDraw(ctx);
    const st=window.__nxStep;if(st&&performance.now()<st.until){try{ctx.save();ctx.font='900 10px Outfit, sans-serif';const w=ctx.measureText(st.t).width+18;ctx.fillStyle='rgba(2,6,23,.78)';ctx.beginPath();ctx.roundRect?ctx.roundRect(200-w/2,112,w,20,10):ctx.rect(200-w/2,112,w,20);ctx.fill();ctx.fillStyle='#facc15';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(st.t,200,122.5);ctx.restore();}catch(e){}}
    const f=window.__nxFx;if(!f)return;const t=(performance.now()-f.t0)/900;if(t>1.25){window.__nxFx=null;return;}
    try{ctx.save();const cx=(f.from[0]+f.to[0])/2,cy=Math.min(f.from[1],f.to[1])-55;
      ctx.setLineDash([4,5]);ctx.lineWidth=1.6;ctx.strokeStyle='rgba(255,255,255,'+(0.65*Math.max(0,1.25-t))+')';ctx.beginPath();ctx.moveTo(f.from[0],f.from[1]);ctx.quadraticCurveTo(cx,cy,f.to[0],f.to[1]);ctx.stroke();ctx.setLineDash([]);
      ctx.fillStyle='#facc15';ctx.fillRect(f.from[0]-1,f.from[1]-14,2,14);ctx.fillStyle='#ef4444';ctx.beginPath();ctx.moveTo(f.from[0]+1,f.from[1]-14);ctx.lineTo(f.from[0]+(f.from[0]<200?9:-7),f.from[1]-10);ctx.lineTo(f.from[0]+1,f.from[1]-6);ctx.fill();
      ctx.restore();}catch(e){}
  };
  window.__nxShotPost=function(){
    if(lastSet==='penal'||lastSet==='mano'||lastSet==='corner'){try{vientoActual=0;vientoVisible=0}catch(e){}}
  };
  window.__nxDecisive=function(){try{if(active)return remainingShots<=1||!!active.m.final;if(gameMode==='penales')return !!isDecisiveShot;if(gameMode==='clasico'||gameMode==='dianas')return remainingShots<=1;}catch(e){}return false};
  window.__nxQuiet=function(){if(!active)return false;const e=document.getElementById('mundial-estadio');return !!(e&&e.style.display==='flex')};
  {let idle=0;setInterval(()=>{if(!document.body.classList.contains('nxc-lock'))return idle=0;const go=document.getElementById('gameover-overlay');if(!active&&!ov.classList.contains('on')&&!window.__nxCarPending&&!(go&&go.style.display==='flex')){if(++idle>=3){document.body.classList.remove('nxc-lock');idle=0;}}else idle=0;},1000);}
  window.nxCarrera={open:()=>{hub()},hasCareer:()=>!!C,cancel:()=>{document.body.classList.remove('nxc-lock');active=null;dyn=null;unwear();window.__nxCarPenal=false;window.__nxCareerDiff=1;window.__nxShotsMax=5;}};
  // si se vuelve al menú sin tocar "Continuar", mostrar el resultado igual
  setInterval(()=>{if(window.__nxCarPending){const host=document.getElementById('mundial-seleccion');const go=document.getElementById('gameover-overlay');if(host&&host.offsetParent&&(!go||go.style.display!=='flex')){const p=window.__nxCarPending;openResult(p[0],p[1],p[2],p[3]);}}},800);
})();
