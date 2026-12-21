// NEXOS · mapa de Costa Esmeralda (funciona sin señal)
const C='nx-mapa-v15';
const PRE=['/mapa-costa/','/mapa-costa/ce-live.js?v=4','/mapa-costa/mapa.webmanifest','/mapa-costa/ce-logo-96.png','/mapa-costa/ce-logo-192.png','/mapa-costa/ce-logo-512.png','/mapa-costa/ce-logo-mask.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(PRE.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('nx-mapa-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function timeout(p,ms){return new Promise((ok,ko)=>{const t=setTimeout(()=>ko(new Error('t')),ms);p.then(r=>{clearTimeout(t);ok(r)},e=>{clearTimeout(t);ko(e)})})}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin||u.searchParams.has('chk')||/\.mp4$/.test(u.pathname)||r.headers.has('range'))return;
 if(r.mode==='navigate'){
  const key=u.pathname;
  e.respondWith(timeout(fetch(r),4500).then(x=>{if(x.ok){const cp=x.clone();caches.open(C).then(c=>c.put(key,cp))}return x})
   .catch(()=>caches.match(key).then(m=>m||caches.match('/mapa-costa/')).then(m=>m||fetch(r))));
  return}
 const key=u.pathname+u.search;
 e.respondWith(caches.match(key).then(m=>{const net=fetch(r).then(x=>{if(x.ok){const cp=x.clone();caches.open(C).then(c=>c.put(key,cp))}return x});if(m){net.catch(()=>{});return m}return net}));
});
