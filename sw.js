// Garde l'application disponible sans internet. Les échanges avec le tableau ne sont pas interceptés.
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin&&u.host!=='cdn.jsdelivr.net')return;
  e.respondWith(caches.open('asct-1').then(async c=>{
    try{const r=await fetch(e.request);c.put(e.request,r.clone());return r}
    catch(x){return (await c.match(e.request))||Response.error()}
  }));
});
