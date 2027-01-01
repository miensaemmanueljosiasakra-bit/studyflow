// Réseau d'abord : chaque ouverture en ligne prend la dernière version ; le cache sert hors connexion.
const CACHE='studyflow-v1';
const PDF='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png',PDF+'pdf.min.js',PDF+'pdf.worker.min.js'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const own=new URL(q.url).origin===location.origin;
e.respondWith(fetch(q,own?{cache:'no-cache'}:{}).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(q,copy)))}return r}).catch(async()=>(await caches.match(q))||(q.mode==='navigate'?caches.match('./'):Response.error())))});
