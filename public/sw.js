const C='islahh-v6'
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/offline','/hifz','/salah','/calendar','/tasbeeh','/tools','/browse','/settings','/icon.svg','/mark.svg'])))})
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return
e.respondWith(caches.open(C).then(c=>fetch(q).then(r=>{if(r.ok)c.put(q,r.clone());return r}).catch(()=>c.match(q,{ignoreVary:true}).then(m=>m||(q.mode==='navigate'?c.match('/offline'):Response.error())))))})
