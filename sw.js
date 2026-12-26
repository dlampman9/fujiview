// Plays offline. Online, the newest version is always tried first.
const C='fujiview-021c6ccceb82',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fujiview-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 if(r.mode!=='navigate'){e.respondWith(caches.match(r).then(m=>m||fetch(r)));return}
 e.respondWith((async()=>{const old=await caches.match('./');const net=fetch(r,{cache:'no-cache'}).then(async n=>{if(n.ok)await (await caches.open(C)).put('./',n.clone());return n});
  if(!old)return net;net.catch(()=>{});return Promise.race([net.then(n=>n.ok?n:old).catch(()=>old),new Promise(k=>setTimeout(()=>k(old),3000))])})())});
