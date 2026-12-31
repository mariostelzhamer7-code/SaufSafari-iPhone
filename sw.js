const CACHE='saufsafari-iphone-v1.4.5';
const VERSION='1.4.5';
const ASSETS=['./v14.js','./','./index.html','./manifest.webmanifest','./icon.svg','./saufsafari-icon-180.png'];

// Dateien, die der Update-Button bereits heruntergeladen hat, werden wiederverwendet.
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    for(const asset of ASSETS){
      if(!(await cache.match(asset)))await cache.add(asset);
    }
    await self.skipWaiting();
  })());
});

// Niemals Cache-Daten anderer Apps unter derselben GitHub-Pages-Domain löschen.
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const names=await caches.keys();
    await Promise.all(names.filter(name=>name.startsWith('saufsafari-iphone-')&&name!==CACHE)
      .map(name=>caches.delete(name)));
    await self.clients.claim();
  })());
});

// Der Button darf den aktivierten Versionsstand abfragen.
self.addEventListener('message',event=>{
  if(event.data?.type==='SAUFSAFARI_GET_VERSION'&&event.ports?.[0])
    event.ports[0].postMessage({version:VERSION});
});

self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
  if(req.mode==='navigate'){
    event.respondWith(fetch(req).then(res=>{
      if(res.ok){
        const copy=res.clone();
        caches.open(CACHE).then(cache=>cache.put(req,copy)).catch(()=>{});
      }
      return res;
    }).catch(()=>caches.match(req).then(saved=>saved||caches.match('./index.html'))));
    return;
  }
  event.respondWith(caches.match(req).then(saved=>saved||fetch(req).then(res=>{
    if(res.ok){
      const copy=res.clone();
      caches.open(CACHE).then(cache=>cache.put(req,copy)).catch(()=>{});
    }
    return res;
  })));
});
