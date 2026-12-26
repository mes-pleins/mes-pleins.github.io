// Permet d'ouvrir l'application sans réseau. Changer le numéro à chaque mise à jour.
const CACHE='mes-pleins-5',F=['./','app/','conditions.html','manifest.webmanifest','icone-192.png','icone-512.png','icone-180.png','ecran-clair.png','ecran-sombre.png','commun.css','commun.js','police.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mes-pleins-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))))});
