// Guarda la app en el móvil para que abra sin cobertura. Si hay red, coge la versión nueva.
const C='micompra-v1',F=['./','manifest.webmanifest','figtree.woff2','gabarito.woff2','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('micompra-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||!r.url.startsWith(registration.scope))return;
  const hit=()=>caches.open(C).then(c=>c.match(r.mode==='navigate'?'./':r));
  if(r.mode!=='navigate'){e.respondWith(hit().then(m=>m||fetch(r)));return}
  const net=fetch(r).then(async a=>{if(a.ok){const c=await caches.open(C);await c.put('./',a.clone())}return a});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,2500))]).catch(async()=>await hit()||net));
});
