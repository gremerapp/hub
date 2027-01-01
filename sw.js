/* GREMER Hub za iPhone: lupina se odpre tudi brez povezave. Klici v bazo gredo mimo. */
const P='gremer-hub-ios-',C=P+'228e92614a',F=['./','manifest.webmanifest','ikona-192.png','ikona-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate')return e.respondWith(fetch(r,{cache:'no-store'}).then(x=>x.ok?x:Promise.reject()).catch(()=>caches.open(C).then(c=>c.match('./'))));
 e.respondWith(caches.open(C).then(c=>c.match(r)).then(m=>m||fetch(r)))});
