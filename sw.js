const PRE="t27-pre-16c9eb4c01",TILE="t27-tiles";
const LIST=["app.js", "coast.js", "credits.js", "data.js", "fonts/NotoSansThai-latin.woff2", "fonts/NotoSansThai-thai.woff2", "fonts/NotoSerifThai-latin.woff2", "fonts/NotoSerifThai-thai.woff2", "fonts/fonts.css", "icons/icon-192.png", "icons/icon-512.png", "img/ameyoko.jpg", "img/gala.jpg", "img/hero.jpg", "img/kawaguchi.jpg", "img/maihama.jpg", "img/omoide.jpg", "img/shibuya.jpg", "img/towerday.jpg", "img/tsukiji.jpg", "index.html", "manifest.webmanifest", "style.css", "vendor/maplibre-gl.css", "vendor/maplibre-gl.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(PRE).then(c=>c.addAll(LIST.concat(["./"]))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("t27-pre")&&k!==PRE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()).then(()=>self.clients.matchAll().then(cs=>cs.forEach(c=>c.postMessage("ready")))))});
async function trim(c,max){const ks=await c.keys();for(let i=0;i<ks.length-max;i++)await c.delete(ks[i])}
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin===location.origin){
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).catch(()=>r.mode==="navigate"?caches.match("index.html"):Response.error())));return}
 if(u.hostname==="tiles.openfreemap.org"){
  e.respondWith(caches.open(TILE).then(async c=>{const m=await c.match(r);const n=fetch(r).then(x=>{if(x.ok){c.put(r,x.clone());trim(c,400)}return x}).catch(()=>m);return m||n}))}
});
