const C='budget-buddy-v1',FILES=["./", "index.html", "config.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js", "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js", "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),own=u.origin===location.origin,lib=/gstatic\.com|fonts\.googleapis\.com/.test(u.host);
 if(e.request.method!=='GET'||!(own||lib))return;
 const net=()=>fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r});
 e.respondWith(own?net().catch(()=>caches.match(e.request,{ignoreSearch:true})):caches.match(e.request).then(m=>m||net()))});
