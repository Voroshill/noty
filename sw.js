const CACHE='noty-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','fonts/fonts.css',
'fonts/Caveat-700-cyrillic.woff2','fonts/Caveat-700-latin.woff2','fonts/NotoMusic-400-music.woff2','fonts/NotoMusic-400-latin.woff2',
'fonts/Rubik-400-cyrillic.woff2','fonts/Rubik-400-latin.woff2','fonts/Rubik-500-cyrillic.woff2','fonts/Rubik-500-latin.woff2','fonts/Rubik-700-cyrillic.woff2','fonts/Rubik-700-latin.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
