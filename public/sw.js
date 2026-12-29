self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return
e.respondWith(caches.open('islahh-v2').then(c=>fetch(q).then(r=>{if(r.ok)c.put(q,r.clone());return r}).catch(()=>c.match(q).then(m=>m||Response.error()))))})
