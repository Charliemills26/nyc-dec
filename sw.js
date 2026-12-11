const V="nyc-f4b1513646";const CORE=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png",
"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css","https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=="nyc-tiles").map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET")return;
 if(u.hostname.includes("arcgisonline")){e.respondWith(caches.open("nyc-tiles").then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n}))));return}
 if(e.request.mode==="navigate"){e.respondWith(fetch(e.request).then(n=>{const cl=n.clone();caches.open(V).then(c=>c.put("index.html",cl));return n}).catch(()=>caches.match("index.html")));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
