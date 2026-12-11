const PRE="home-pre-g48c4ecf";
const LIST=["app/app.js", "app/index.html", "app/style.css", "art.js", "credits.js", "data.js", "fonts/Anuphan-latin.woff2", "fonts/Anuphan-thai.woff2", "fonts/fonts.css", "gallery.css", "gallery.js", "icons/icon-192.png", "icons/icon-512.png", "img/ameyoko.jpg", "img/gala.jpg", "img/hero.jpg", "img/kawaguchi.jpg", "img/maihama.jpg", "img/shibuya.jpg", "img/towerday.jpg", "img/tsukiji.jpg", "index.html", "manifest.webmanifest", "pins.css", "pins.js", "talk.css", "talk.js", "v8-app.css", "v8.css", "v9.css", "v9.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(PRE).then(c=>c.addAll(LIST.concat(["./"]))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>(k.startsWith("home-pre")&&k!==PRE)||k==="home-rt").map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin===location.origin){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).catch(()=>r.mode==="navigate"?caches.match("index.html"):Response.error())));return}});
