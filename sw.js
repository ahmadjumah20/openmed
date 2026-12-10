const V='om-v7';
const CORE=["./", "index.html", "firebase-config.js", "auth.js", "manifest.webmanifest", "icons/icon-192.png", "units/cases.js", "units/clinical.js", "units/dims.js", "units/endo.js", "units/foundations.js", "units/gi.js", "units/heme.js", "units/images.js", "units/msk.js", "units/neuro.js", "units/pharm.js", "units/renal.js", "units/repro.js", "units/sims.js", "units/ecg.js", "units/osce.js", "units/vp.js", "units/plan.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
if(u.pathname.startsWith('/img/')||u.pathname.startsWith('/icons/')){e.respondWith(caches.match(r).then(c=>c||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(x=>x.put(r,cp))}return res})));return}
e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(x=>x.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(c=>c||caches.match('index.html'))))});
