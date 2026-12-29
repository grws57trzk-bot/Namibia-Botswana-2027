const CACHE='reisekasse-v35-static-1';
const APP='./reisekasse-offline-test-v35.html';
const FILES=[APP,'./reisekasse-v35.webmanifest'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim());});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 const url=new URL(req.url);
 if(req.mode==='navigate'&&url.pathname.endsWith('reisekasse-offline-test-v35.html')){
   event.respondWith(caches.match(APP).then(hit=>hit||fetch(req).then(resp=>{if(resp.ok){const copy=resp.clone();caches.open(CACHE).then(c=>c.put(APP,copy));}return resp;})));return;
 }
 if(url.pathname.endsWith('reisekasse-v35.webmanifest'))event.respondWith(caches.match(req).then(hit=>hit||fetch(req)));
});
self.addEventListener('message',event=>{if(event.data?.type!=='CACHE_APP')return;
 event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>event.ports[0]?.postMessage({ok:true})).catch(err=>event.ports[0]?.postMessage({ok:false,error:String(err)})));
});