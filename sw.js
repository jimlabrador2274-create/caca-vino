const C='caca-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['index.html','manifest.webmanifest','icon-192.png','icon-512.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
async function swr(p){const c=await caches.open(C);const hit=await c.match(p);
const net=fetch(p,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(p,r.clone());return r}).catch(()=>null);
return hit||await net||Response.error()}
async function netIdx(){const c=await caches.open(C);try{const r=await fetch('index.html',{cache:'no-cache'});if(r.ok){c.put('index.html',r.clone());return r}}catch(e){}return(await c.match('index.html'))||Response.error()}
async function netFirst(req,u){const c=await caches.open(C);const key=u.origin+u.pathname;
try{const r=await fetch(req);if(r.ok)c.put(key,r.clone());return r}catch(e){return(await c.match(key))||Response.error()}}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
const base=new URL('./',self.registration.scope).pathname;const rel=u.pathname.slice(base.length);
if(rel===''||rel==='index.html')e.respondWith(netIdx());
else if(rel.startsWith('posts/'))e.respondWith(netFirst(r,u));
else if(/^(icon-|manifest)/.test(rel))e.respondWith(swr(rel))});
