// copa-liga: ranking semanal de la Liga de amigos de Copa Nexos (D1 nexos-stats, tablas liga_meta y liga)
const ORIG=['https://alerta.nexosmaps.com','https://diegoperezmartinez85-art.github.io'];
const AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const clean=(v,n)=>String(v||'').replace(/[<>"'`\\]/g,'').replace(/\s+/g,' ').trim().slice(0,n);
function week(d=new Date()){const t=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()));const day=(t.getUTCDay()+6)%7;t.setUTCDate(t.getUTCDate()-day+3);const f=new Date(Date.UTC(t.getUTCFullYear(),0,4));return t.getUTCFullYear()+'-W'+String(1+Math.round(((t-f)/864e5-3+((f.getUTCDay()+6)%7))/7)).padStart(2,'0');}
export default{async fetch(req,env){
  const u=new URL(req.url),o=req.headers.get('Origin')||'';
  const H={'Access-Control-Allow-Origin':ORIG.includes(o)?o:ORIG[0],'Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type','Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'};
  const J=(x,st=200)=>new Response(JSON.stringify(x),{status:st,headers:H});
  if(req.method==='OPTIONS')return new Response(null,{headers:H});
  const db=env.STATS;if(!db)return J({ok:false,e:'db'},500);
  await db.batch([db.prepare('CREATE TABLE IF NOT EXISTS liga_meta (c TEXT PRIMARY KEY, name TEXT, ts INTEGER)'),db.prepare('CREATE TABLE IF NOT EXISTS liga (c TEXT, w TEXT, id TEXT, n TEXT, p TEXT, s INTEGER, ts INTEGER, PRIMARY KEY (c,w,id))')]);
  let b={};if(req.method==='POST'){try{const t=await req.text();if(t.length>2000)return J({ok:false,e:'big'},413);b=JSON.parse(t||'{}')}catch(e){return J({ok:false,e:'json'},400)}}
  const code=clean(b.c||u.searchParams.get('c'),8).toUpperCase();
  if(u.pathname==='/liga/nueva'&&req.method==='POST'){
    const name=clean(b.name,24)||'Liga de amigos';let c='';
    for(let k=0;k<6;k++){c='';for(let i=0;i<6;i++)c+=AB[Math.floor(Math.random()*AB.length)];const ex=await db.prepare('SELECT c FROM liga_meta WHERE c=?').bind(c).first();if(!ex)break;}
    await db.prepare('INSERT INTO liga_meta (c,name,ts) VALUES (?,?,?)').bind(c,name,Date.now()).run();return J({ok:true,c,name});}
  if(!/^[A-Z0-9]{6}$/.test(code))return J({ok:false,e:'code'},400);
  const meta=await db.prepare('SELECT name FROM liga_meta WHERE c=?').bind(code).first();if(!meta)return J({ok:false,e:'nolig'},404);
  const w=week();
  if(u.pathname==='/liga/score'&&req.method==='POST'){
    const id=clean(b.id,40);if(!/^[a-zA-Z0-9_-]{6,40}$/.test(id))return J({ok:false,e:'id'},400);
    const n=clean(b.n,16)||'Jugador',p=clean(b.p,20),s=Math.max(0,Math.min(99999,Math.floor(+b.s||0)));
    await db.prepare('INSERT INTO liga (c,w,id,n,p,s,ts) VALUES (?,?,?,?,?,?,?) ON CONFLICT(c,w,id) DO UPDATE SET n=excluded.n, p=excluded.p, s=MAX(liga.s,excluded.s), ts=CASE WHEN excluded.s>liga.s THEN excluded.ts ELSE liga.ts END').bind(code,w,id,n,p,s,Date.now()).run();}
  if(u.pathname==='/liga'||u.pathname==='/liga/score'){
    const r=await db.prepare('SELECT id,n,p,s FROM liga WHERE c=? AND w=? ORDER BY s DESC, ts ASC LIMIT 50').bind(code,w).all();
    return J({ok:true,c:code,name:meta.name,w,rows:(r.results||[])});}
  return J({ok:false,e:'ruta'},404);
}};
