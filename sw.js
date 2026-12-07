const PRE="home-pre-37d9dca9",RT="home-rt";
const LIST=["app/app.js", "app/coast.js", "app/index.html", "app/style.css", "credits.js", "data.js", "fonts/NotoSansThai-latin.woff2", "fonts/NotoSansThai-thai.woff2", "fonts/NotoSerifThai-latin.woff2", "fonts/NotoSerifThai-thai.woff2", "fonts/fonts.css", "gl.js", "icons/icon-192.png", "icons/icon-512.png", "img/ameyoko.jpg", "img/gala.jpg", "img/grain.png", "img/hero.jpg", "img/kawaguchi.jpg", "img/maihama.jpg", "img/shibuya.jpg", "img/towerday.jpg", "img/tsukiji.jpg", "index.html", "manifest.webmanifest", "vendor/MotionPathPlugin.min.js", "vendor/gsap.min.js", "vendor/maplibre-gl.css", "vendor/maplibre-gl.js"];
const HOSTS=["tiles.openfreemap.org","s3.amazonaws.com"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(PRE).then(c=>c.addAll(LIST.concat(["./"]))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("home-pre")&&k!==PRE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
async function trim(c,max){const ks=await c.keys();for(let i=0;i<ks.length-max;i++)await c.delete(ks[i])}
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin===location.origin){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).catch(()=>r.mode==="navigate"?caches.match("index.html"):Response.error())));return}
 if(HOSTS.includes(u.hostname)){e.respondWith(caches.open(RT).then(async c=>{const m=await c.match(r);if(m)return m;try{const x=await fetch(r);if(x.ok){c.put(r,x.clone());trim(c,700)}return x}catch(err){return Response.error()}}))}});
