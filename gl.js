/* แผนที่ 3 มิติแบบหนัง: MapLibre GL + OpenFreeMap + AWS Terrain Tiles
   ถ้า WebGL/ไทล์ใช้ไม่ได้ จะกลับไปใช้แผนที่ SVG ภาพประกอบโดยอัตโนมัติ */
(function(){
"use strict";
var H=window.__home;if(!H)return;if(window.gsap)window.gsap.ticker.lagSmoothing(0);
var QS=new URLSearchParams(location.search),RM=H.RM,gsap=window.gsap,$=function(s){return document.querySelector(s)};
window.__gl={on:false,fail:function(){}};
function webgl(){try{var c=document.createElement("canvas");return !!(c.getContext("webgl2")||c.getContext("webgl"))}catch(e){return false}}
if(QS.get("svg")==="1"||!webgl())return;
/* โหลด MapLibre เมื่อต้องใช้ (ออนไลน์ หรือมีไทล์ในแคชแล้ว) */
(navigator.onLine?Promise.resolve(true):(window.caches?caches.match("https://tiles.openfreemap.org/planet").then(Boolean):Promise.resolve(false))).then(function(ok){if(!ok)return;
  var css=document.createElement("link");css.rel="stylesheet";css.href="vendor/maplibre-gl.css";document.head.appendChild(css);
  var sc=document.createElement("script");sc.src="vendor/maplibre-gl.js";sc.onload=boot;document.head.appendChild(sc)});
function boot(){
var st=document.createElement("style");st.textContent=
"#glmap{position:absolute;inset:0;z-index:1}.mapw.gl #map,.mapw.gl #tint{display:none}.mapw.gl .zb{z-index:6}"+
".pin{display:flex;flex-direction:column;align-items:center;pointer-events:auto;cursor:pointer}.pin b{width:26px;height:26px;border-radius:50%;background:#fff;border:3px solid var(--c);font:800 12px/20px 'Noto Sans Thai',sans-serif;text-align:center;color:#243350;box-shadow:2px 3px 0 rgba(0,0,0,.35)}"+
".pin span{margin-top:3px;max-width:130px;background:#fff;border:1.6px solid #243350;border-radius:6px;padding:0 6px;font:700 11px/16px 'Noto Sans Thai',sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#243350;display:none}.lbls .pin span{display:block}"+
".stk{cursor:pointer;display:flex;flex-direction:column;align-items:center;transition:opacity .4s;transform-origin:50% 100%}.stk svg{display:block;overflow:visible;filter:drop-shadow(2px 3px 0 rgba(20,30,60,.45))}.stk em{font:700 11px/15px 'Noto Sans Thai',sans-serif;background:#fff;border:1.6px solid #243350;border-radius:6px;padding:0 6px;font-style:normal;color:#243350;margin-top:2px;white-space:nowrap}.stk.dim{opacity:.28}"+
".train{width:18px;height:18px;border-radius:50%;background:var(--c);border:3px solid #fff;box-shadow:0 0 0 4px color-mix(in srgb,var(--c) 40%,transparent),0 0 14px var(--c);pointer-events:none}"+
".playrow{display:none;margin:4px 12px 2px;gap:8px}.mapw.gl~.playrow.show{display:flex}.playrow button{min-height:44px;padding:0 18px;border-radius:12px;border:2.5px solid #243350;background:#243350;color:#fff;font:700 .95rem 'Noto Sans Thai',sans-serif;cursor:pointer}.playrow .cap{align-self:center;font-size:.8rem;color:#4b5568}"+
".maplibregl-ctrl-attrib{font-size:10px}.mapw.gl::after{opacity:.35}";
document.head.appendChild(st);

/* ---------- ข้อมูลเส้นทางจริง ---------- */
var COL=H.COL,STOPS=H.STOPS,DAYS=window.DAYS;
function vis(D){var out=[],seen={};D.stops.forEach(function(s){var k=s.ll[0].toFixed(3)+","+s.ll[1].toFixed(3);if(seen[k])return;seen[k]=1;out.push(s)});return out}
function arc(a,b){var dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx*.82,dy);if(L<0.012)return[a,b];var bu=L>0.4?0.06:0.13,mx=(a[0]+b[0])/2-dy*bu,my=(a[1]+b[1])/2+dx*bu*.82,n=Math.min(40,Math.max(8,Math.round(L*140))),out=[];for(var i=0;i<=n;i++){var t=i/n,u=1-t;out.push([u*u*a[0]+2*u*t*mx+t*t*b[0],u*u*a[1]+2*u*t*my+t*t*b[1]])}return out}
var ROUTE={};
DAYS.forEach(function(D){var v=vis(D),pts=[],idx=[];v.forEach(function(s,i){var p=[s.ll[1],s.ll[0]];if(i===0){pts.push(p);idx.push(0);return}var a=arc(pts[pts.length-1],p);for(var k=1;k<a.length;k++)pts.push(a[k]);idx.push(pts.length-1)});
  var cum=[0];for(var i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],(pts[i][1]-pts[i-1][1])));
  ROUTE[D.d]={pts:pts,cum:cum,idx:idx,stops:v,len:cum[cum.length-1]}});
function sliceTo(r,f){var tgt=r.len*Math.max(0,Math.min(1,f)),out=[],i=0;for(;i<r.pts.length&&r.cum[i]<=tgt;i++)out.push(r.pts[i]);if(i<r.pts.length&&i>0){var t=(tgt-r.cum[i-1])/((r.cum[i]-r.cum[i-1])||1);out.push([r.pts[i-1][0]+(r.pts[i][0]-r.pts[i-1][0])*t,r.pts[i-1][1]+(r.pts[i][1]-r.pts[i-1][1])*t])}return out.length<2?[r.pts[0],r.pts[0]]:out}
function posAt(r,f){var s=sliceTo(r,f);return s[s.length-1]}

/* ---------- สไตล์ ---------- */
function hex(c){return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
function mix(a,b,t){var A=hex(a),B=hex(b);return"#"+[0,1,2].map(function(i){var v=Math.round(A[i]+(B[i]-A[i])*t);return(v<16?"0":"")+v.toString(16)}).join("")}
var KF=[
{h:6,land:"#e8d9cc",water:"#9db7cf",green:"#bfcaa9",road:"#fffaf2",bld:"#e9d6c8",shade:"#5a4b6e",sky:"#f2b090",hor:"#fbd9b5",txt:"#5b4a5a",li:.6},
{h:12,land:"#efe9dd",water:"#b4d6e6",green:"#cfe0b8",road:"#ffffff",bld:"#f3eee3",shade:"#6d7a8c",sky:"#7fb9e8",hor:"#e6f2fa",txt:"#3b4658",li:.55},
{h:17,land:"#efd9bf",water:"#b9a4b0",green:"#c4c08f",road:"#fff1de",bld:"#f6d7b0",shade:"#7a4a5a",sky:"#f08a5a",hor:"#ffd0a0",txt:"#5a3a3a",li:.5},
{h:18.6,land:"#6f6380",water:"#3c4a7a",green:"#55607e",road:"#ffd9a0",bld:"#8d7f9c",shade:"#2b2450",sky:"#3a3a78",hor:"#d8805f",txt:"#f4e6d0",li:.35},
{h:20.5,land:"#1d2442",water:"#0f1b3c",green:"#1b2c47",road:"#ffb85c",bld:"#2a3358",shade:"#0a0f25",sky:"#070b22",hor:"#1f2b55",txt:"#e7dcc4",li:.25},
{h:22,land:"#1a2140",water:"#0e1938",green:"#1a2a45",road:"#ffb85c",bld:"#28305a",shade:"#0a0f25",sky:"#060a1f",hor:"#1b264e",txt:"#e7dcc4",li:.25}];
function pal(h){var a=KF[0],b=KF[KF.length-1];for(var i=0;i<KF.length-1;i++)if(h>=KF[i].h&&h<=KF[i+1].h){a=KF[i];b=KF[i+1];break}var t=b.h===a.h?0:(h-a.h)/(b.h-a.h),o={};["land","water","green","road","bld","shade","sky","hor","txt"].forEach(function(k){o[k]=mix(a[k],b[k],t)});o.li=a.li+(b.li-a.li)*t;o.night=Math.max(0,Math.min(1,(h-17.8)/1.7));return o}
var GLY="https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf";
function style(){
  var H0=["coalesce",["get","render_height"],8],B0=["coalesce",["get","render_min_height"],0],M=["floor",["%",["to-number",["coalesce",["get","render_height"],0]],5]];
  var layers=[
  {id:"ne",type:"raster",source:"ne",maxzoom:6,paint:{"raster-opacity":["interpolate",["linear"],["zoom"],3,1,6,0]}},
  {id:"bg",type:"background",paint:{"background-color":"#efe9dd","background-opacity":["interpolate",["linear"],["zoom"],2,0,5,1]}},
  {id:"lc",type:"fill",source:"om","source-layer":"landcover",filter:["match",["get","class"],["wood","grass","farmland","wetland"],true,false],paint:{"fill-color":"#cfe0b8","fill-opacity":.8}},
  {id:"park",type:"fill",source:"om","source-layer":"park",paint:{"fill-color":"#cfe0b8","fill-opacity":.8}},
  {id:"hs",type:"hillshade",source:"dem",paint:{"hillshade-exaggeration":.6,"hillshade-shadow-color":"#6d7a8c","hillshade-highlight-color":"#ffffff","hillshade-accent-color":"#6d7a8c"}},
  {id:"water",type:"fill",source:"om","source-layer":"water",paint:{"fill-color":"#b4d6e6"}},
  {id:"ww",type:"line",source:"om","source-layer":"waterway",paint:{"line-color":"#b4d6e6","line-width":1.2}},
  {id:"rg",type:"line",source:"om","source-layer":"transportation",minzoom:10,filter:["match",["get","class"],["motorway","trunk","primary","secondary","tertiary","minor","rail","transit"],true,false],layout:{"line-cap":"round"},paint:{"line-color":"#ffb85c","line-blur":4,"line-opacity":0,"line-width":["interpolate",["linear"],["zoom"],10,2,16,9]}},
  {id:"rd",type:"line",source:"om","source-layer":"transportation",minzoom:9,filter:["match",["get","class"],["motorway","trunk","primary","secondary","tertiary","minor","service"],true,false],layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":"#fff","line-width":["interpolate",["linear"],["zoom"],9,.4,13,1.6,17,7]}},
  {id:"rl",type:"line",source:"om","source-layer":"transportation",minzoom:9,filter:["match",["get","class"],["rail","transit"],true,false],paint:{"line-color":"#9aa3b5","line-dasharray":[3,2],"line-width":["interpolate",["linear"],["zoom"],9,.6,16,2]}},
  {id:"bd",type:"fill-extrusion",source:"om","source-layer":"building",minzoom:13,paint:{"fill-extrusion-color":"#f3eee3","fill-extrusion-height":H0,"fill-extrusion-base":B0,"fill-extrusion-opacity":.92,"fill-extrusion-vertical-gradient":true}},
  {id:"bn",type:"fill-extrusion",source:"om","source-layer":"building",minzoom:13,paint:{"fill-extrusion-color":["match",M,0,"#ffd27a",1,"#27305c",2,"#ffe9b8",3,"#33396a","#232b52"],"fill-extrusion-height":H0,"fill-extrusion-base":B0,"fill-extrusion-opacity":0,"fill-extrusion-vertical-gradient":true}},
  {id:"pl",type:"symbol",source:"om","source-layer":"place",minzoom:8,filter:["match",["get","class"],["city","town","suburb","neighbourhood","quarter"],true,false],layout:{"text-field":["coalesce",["get","name:latin"],["get","name_en"],["get","name"]],"text-font":["Noto Sans Bold"],"text-size":["interpolate",["linear"],["zoom"],8,12,14,15],"text-letter-spacing":.06,"text-max-width":8},paint:{"text-color":"#3b4658","text-halo-color":"rgba(255,255,255,.7)","text-halo-width":1.4}}];
  return{version:8,glyphs:GLY,projection:{type:["interpolate",["linear"],["zoom"],7,"vertical-perspective",9.5,"mercator"]},
   sources:{om:{type:"vector",url:"https://tiles.openfreemap.org/planet",attribution:"<a href='https://openfreemap.org'>OpenFreeMap</a> © OpenMapTiles Data from OpenStreetMap"},
    ne:{type:"raster",tiles:["https://tiles.openfreemap.org/natural_earth/ne2sr/{z}/{x}/{y}.png"],tileSize:256,maxzoom:6},
    dem:{type:"raster-dem",tiles:["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],encoding:"terrarium",tileSize:256,maxzoom:12,attribution:"Terrain: AWS Terrain Tiles (Mapzen, NASA SRTM, GMTED)"}},
   layers:layers};
}

/* ---------- สร้างแผนที่ ---------- */
var CAM={all:{c:[139.76,35.69],z:11.1,p:45,b:-12},14:{c:[139.765,35.675],z:12.2,p:55,b:-25},15:{c:[139.74,35.69],z:11.7,p:50,b:-15},16:{c:[139.70,35.69],z:12.6,p:58,b:20},17:{c:[139.76,35.70],z:11.7,p:50,b:-10},18:{c:[139.885,35.632],z:13,p:56,b:-15},19:{c:[139.708,35.668],z:13.5,p:60,b:35},20:{c:[139.775,35.655],z:12.4,p:56,b:-30},21:{c:[139.775,35.711],z:13.4,p:55,b:20}};
var OUT={15:{c:[138.765,35.505],z:11.6,p:64,b:195,l:"Kawaguchiko"},16:{c:[138.765,35.505],z:11.6,p:64,b:195,l:"Kawaguchiko"},17:{c:[138.80,36.90],z:11.5,p:62,b:25,l:"GALA Yuzawa"}};
var TB=[[139.30,35.45],[140.02,35.95]],out=false;
function bounds(on){try{map.setMaxBounds(on?TB:null);map.setMinZoom(on?9.6:1.5)}catch(e){}}
function inTB(){var c=map.getCenter();return c.lng>=TB[0][0]&&c.lng<=TB[1][0]&&c.lat>=TB[0][1]&&c.lat<=TB[1][1]}
var box=document.createElement("div");box.id="glmap";var mw=$(".mapw");mw.insertBefore(box,mw.firstChild);
var map,ready=false,failed=false,curDay=null,markers=[],stickers=[],pins=[],train=null,tourT=null,trainTw=null,lite=QS.get("lite")==="1";
function fail(why){if(failed)return;failed=true;window.__gl.on=false;mw.classList.remove("gl");try{map&&map.remove()}catch(e){}box.remove();document.querySelectorAll(".playrow").forEach(function(e){e.classList.remove("show")});console.warn("map fallback:",why);if(window.__fx)__fx.day(H.cur||null)}
window.__gl.fail=fail;
var timer=setTimeout(function(){if(!ready)fail("timeout")},12000);
try{
map=new maplibregl.Map({container:box,style:style(),center:[100.5,13.7],zoom:1.7,pitch:0,bearing:0,maxPitch:66,minZoom:1.5,maxZoom:17,attributionControl:{compact:true},pixelRatio:Math.min(window.devicePixelRatio||1,2),canvasContextAttributes:{preserveDrawingBuffer:true,antialias:!lite},cooperativeGestures:false,fadeDuration:200});
}catch(e){fail(e);return}
map.on("error",function(e){if(!ready&&e&&e.error&&!/tile|Tile|404/.test(String(e.error.message)))fail(e.error&&e.error.message)});
map.getCanvas().addEventListener("webglcontextlost",function(){fail("context lost")});

/* ---------- ชั้นเส้นทาง ---------- */
function addRoutes(){
  DAYS.forEach(function(D){var id="r"+D.d;
    map.addSource(id,{type:"geojson",data:{type:"Feature",geometry:{type:"LineString",coordinates:ROUTE[D.d].pts.slice(0,2)}}});
    map.addLayer({id:id+"g",type:"line",source:id,layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":COL[D.d],"line-width":10,"line-blur":7,"line-opacity":0}});
    map.addLayer({id:id+"c",type:"line",source:id,layout:{"line-cap":"round","line-join":"round"},paint:{"line-color":COL[D.d],"line-width":["interpolate",["linear"],["zoom"],8,2.5,14,5],"line-opacity":0}})});
}
var ROP={};function ropacity(d,o){ROP[d]=o;if(!ready)return;map.setPaintProperty("r"+d+"c","line-opacity",o);map.setPaintProperty("r"+d+"g","line-opacity",o*.55)}
function draw(d,f){var s=map.getSource("r"+d);if(s)s.setData({type:"Feature",geometry:{type:"LineString",coordinates:sliceTo(ROUTE[d],f)}})}
function focusRoutes(d){DAYS.forEach(function(D){ropacity(D.d,d?(D.d===d?.95:.07):.8)})}

/* ---------- แสง/สี ตามเวลา ---------- */
var tPend=null;
function time(h){if(!ready||tPend)return;tPend=requestAnimationFrame(function(){tPend=null;var p=pal(h),sp=function(l,k,v){try{map.setPaintProperty(l,k,v)}catch(e){}};
  sp("bg","background-color",p.land);sp("water","fill-color",p.water);sp("ww","line-color",p.water);sp("lc","fill-color",p.green);sp("park","fill-color",p.green);sp("hs","hillshade-shadow-color",p.shade);sp("hs","hillshade-accent-color",p.shade);
  sp("rd","line-color",p.road);sp("bd","fill-extrusion-color",p.bld);sp("bd","fill-extrusion-opacity",.92*(1-p.night*.98));sp("bn","fill-extrusion-opacity",.95*p.night);sp("rg","line-opacity",p.night*.75);sp("rl","line-color",p.night>.5?"#ff9e6e":"#9aa3b5");
  sp("pl","text-color",p.txt);sp("pl","text-halo-color",p.night>.5?"rgba(10,15,37,.8)":"rgba(255,255,255,.7)");
  try{map.setLight({anchor:"map",color:"#ffffff",intensity:p.li,position:[1.4,90+(Math.max(6,Math.min(20,h))-6)/14*200,30+Math.abs(h-12)*5]})}catch(e){}
  try{map.setSky({"sky-color":p.sky,"horizon-color":p.hor,"fog-color":p.hor,"sky-horizon-blend":.6,"horizon-fog-blend":.7,"fog-ground-blend":.4,"atmosphere-blend":["interpolate",["linear"],["zoom"],0,1,9,1,11,0]})}catch(e){}
  mw.style.setProperty("--nt",p.night)})}

/* ---------- สติกเกอร์ & หมุด ---------- */
var STK=[["14e","tower","Tokyo Tower",60,98],["19e","shibuya","Shibuya",70,84],["19c","torii","Meiji Jingu",70,64],["21a","ameyoko","Ameyoko",64,56],["14c","kami","Asakusa",64,48],["14g","marun","Marunouchi",72,56],["16e","tocho","Tocho",52,66],["20a","tsukiji","Tsukiji",72,48],["20e","odaiba","Odaiba",56,56],["20f","bridge","Rainbow Br.",84,40],["14a","plane","Narita",40,26],["18b","castle","Disneyland",60,78],["17b","GALA","GALA Yuzawa",110,66],["15e","FUJI","ภูเขาไฟฟูจิ 3,776 ม.",0,0]];
var SPOT={"15e":[138.7274,35.3606],"17b":[138.8137,36.8966]};
function artSVG(k,w,h){var A=H.ART,body=k==="FUJI"?H.FUJI:k==="GALA"?H.GALAMT:A[k],vb=k==="FUJI"||k==="GALA"?"-96 -80 192 90":"-48 -82 96 112";return'<svg width="'+w+'" height="'+h+'" viewBox="'+vb+'">'+body+"</svg>"}
function addStickers(){
  STK.forEach(function(a){var s=STOPS[a[0]];if(!s)return;var el=document.createElement("div");el.className="stk";el.dataset.s=a[0];el.dataset.d=s.day.d;el.innerHTML=(a[1]==="FUJI"?"":artSVG(a[1],a[3],a[4]))+"<em>"+a[2]+"</em>";
    el.onclick=function(e){e.stopPropagation();if(navigator.vibrate&&!RM)navigator.vibrate(10);if(a[1]==="FUJI"){map.flyTo({center:[138.74,35.43],zoom:11.3,pitch:66,bearing:195,duration:RM?0:2600});return}H.openCard(a[0])};
    var ll=SPOT[a[0]]||[s.ll[1],s.ll[0]];stickers.push({el:el,ll:ll,m:new maplibregl.Marker({element:el,anchor:"bottom"}).setLngLat(ll).addTo(map)})});
  sizeStickers()}
function sizeStickers(){var z=map.getZoom(),f=Math.max(.28,Math.min(1.1,(z-8.5)/3.6)),show=z>=9.2;stickers.forEach(function(o){o.el.style.transform="scale("+f.toFixed(2)+")";o.el.style.display=show?"flex":"none"});mw.classList.toggle("lbls",z>=12.3)}
function clearPins(){pins.forEach(function(m){m.remove()});pins=[]}
function pinsFor(d){clearPins();if(!d)return;var r=ROUTE[d];r.stops.forEach(function(s,i){var el=document.createElement("div");el.className="pin";el.style.setProperty("--c",COL[d]);el.dataset.s=s.id;el.innerHTML="<b>"+(i+1)+"</b><span>"+(s.n.length>20?s.n.slice(0,19)+"…":s.n)+"</span>";el.onclick=function(e){e.stopPropagation();H.openCard(s.id)};pins.push(new maplibregl.Marker({element:el,anchor:"top"}).setLngLat([s.ll[1],s.ll[0]]).addTo(map))})}
function dimStickers(d){stickers.forEach(function(o){o.el.classList.toggle("dim",!!d&&+o.el.dataset.d!==d)})}

/* ---------- รถไฟวิ่งตามเส้น ---------- */
function stopTrain(){if(trainTw){trainTw.kill();trainTw=null}if(train){train.remove();train=null}}
function startTrain(d){stopTrain();if(!d||RM)return;var r=ROUTE[d],el=document.createElement("div");el.className="train";el.style.setProperty("--c",COL[d]);train=new maplibregl.Marker({element:el}).setLngLat(r.pts[0]).addTo(map);var o={f:0};trainTw=gsap.to(o,{f:1,duration:Math.max(8,Math.min(16,r.len*14)),delay:2.4,ease:"sine.inOut",repeat:-1,repeatDelay:1.2,onUpdate:function(){train.setLngLat(posAt(r,o.f))}})}

/* ---------- กล้อง ---------- */
function cam(k,dur,o){var c=o||CAM[k]||CAM.all;bounds(false);if(RM||!dur){map.jumpTo({center:c.c,zoom:c.z,pitch:c.p,bearing:c.b});if(!out)bounds(true);return}map.flyTo({center:c.c,zoom:c.z,pitch:c.p,bearing:c.b,duration:dur,curve:1.5,essential:true});map.once("moveend",function(){if(!out&&!tourT)bounds(true)})}
function outBtn(){var b=$("#outb");if(!b)return;var o=OUT[curDay];b.style.display=o?"inline-flex":"none";if(o)b.textContent=out?"↩ กลับโตเกียว":"ออกนอกโตเกียว · "+o.l}
function goOut(){var o=OUT[curDay];if(!o)return;stopTour();out=true;cam(null,3200,o);outBtn()}
function goTokyo(){stopTour();out=false;cam(curDay||"all",3000);outBtn()}
function day(d){
  stopTour();out=false;curDay=d;H.cur=d;focusRoutes(d);dimStickers(d);pinsFor(d);startTrain(d);
  document.querySelectorAll(".playrow").forEach(function(e){e.classList.toggle("show",!!d)});
  outBtn();if(d){cam(d,2800);var o={f:0};draw(d,0);if(RM)draw(d,1);else gsap.to(o,{f:1,duration:2.4,delay:.6,ease:"power2.inOut",onUpdate:function(){draw(d,o.f)}});if(window.__fx&&__fx.hour)__fx.hour(H.DG[d])}
  else{cam("all",2200);DAYS.forEach(function(D){draw(D.d,1)})}
}
/* ---------- เล่นวันนี้ ---------- */
function stopTour(){var was=!!tourT;if(tourT){tourT.kill();tourT=null}if(was){if(inTB()&&!out)bounds(true);else{out=true;outBtn()}}var b=$("#play");if(b){b.textContent="▶ เล่นวันนี้";b.dataset.on=""}var c=$("#pcap");if(c)c.textContent=""}
function hourOf(s){var m=/^(\d+):(\d+)/.exec(s.h||"");return m?Math.max(6,Math.min(22,+m[1]+(+m[2])/60)):12}
function play(){
  var d=curDay;if(!d)return;var r=ROUTE[d];stopTour();clearCardSafe();
  var b=$("#play");b.textContent="■ หยุด";b.dataset.on="1";bounds(false);
  var tl=gsap.timeline({onComplete:function(){stopTour();out=false;cam(d,2400);outBtn()}});tourT=tl;
  r.stops.forEach(function(s,i){
    var ll=[s.ll[1],s.ll[0]],f=r.cum[r.idx[i]]/r.len;
    tl.call(function(){if(!tourT)return;$("#pcap").textContent=(i+1)+"/"+r.stops.length+" · "+s.t;map.flyTo({center:ll,zoom:s.id==="15e"||s.id==="17b"?13.2:15.2,pitch:63,bearing:((i*53)%140)-70+(CAM[d].b||0)*.3,duration:RM?0:2600,curve:1.4,essential:true});draw(d,f);if(train&&!RM)train.setLngLat(posAt(r,f));if(window.__fx&&__fx.hour)__fx.hour(hourOf(s))},null,i*6.4);
    tl.call(function(){if(tourT)H.openCard(s.id)},null,i*6.4+3);
    tl.call(function(){clearCardSafe()},null,i*6.4+6.1)});
  tl.to({},{duration:.2},r.stops.length*6.4);
}
function clearCardSafe(){var c=$("#card");if(c)c.classList.remove("open")}
(function(){var row=document.createElement("div");row.className="playrow";row.innerHTML='<button id="play">▶ เล่นวันนี้</button><button id="outb" style="display:none;background:#fff;color:#243350">ออกนอกโตเกียว</button><span class="cap" id="pcap"></span>';mw.parentNode.insertBefore(row,mw.nextSibling);
 $("#play").onclick=function(){if(this.dataset.on)stopTour();else play()};$("#outb").onclick=function(){if(out)goTokyo();else goOut()}})();
map.on("dragstart",function(){if(tourT)stopTour()});

/* ---------- ปุ่มซูม ---------- */
function bindZoom(){var z=document.querySelector(".zb");if(!z)return;$("#zi").onclick=function(){map.zoomIn({duration:300})};$("#zo").onclick=function(){map.zoomOut({duration:300})};$("#zr").onclick=function(){stopTour();if(out&&OUT[curDay])cam(null,1600,OUT[curDay]);else cam(curDay||"all",1600)}}

/* ---------- วัดเฟรม ถ้าช้าลดเอฟเฟกต์ ---------- */
function applyLite(){try{map.setTerrain(null);map.setMaxPitch(48);["bn","bd","hs","snow"].forEach(function(l){if(map.getLayer(l))map.setLayoutProperty(l,"visibility","none")})}catch(e){}}
function doLite(){if(lite)return;lite=true;applyLite()}
function fpsGuard(ms){var n=0,t0=performance.now(),on=true;(function f(){if(!on)return;n++;requestAnimationFrame(f)})();setTimeout(function(){on=false;var fps=n/((performance.now()-t0)/1000);window.__gl.fps=Math.round(fps);if(fps<18&&!QS.get("nolite"))doLite()},ms)}

/* ---------- เริ่ม ---------- */
map.on("load",function(){
  ready=true;clearTimeout(timer);window.__gl.on=true;mw.classList.add("gl");
  try{map.addLayer({id:"snow",type:"color-relief",source:"dem",paint:{"color-relief-color":["interpolate",["linear"],["elevation"],0,"rgba(255,255,255,0)",1900,"rgba(255,255,255,0)",2400,"rgba(250,252,255,.7)",3200,"rgba(255,255,255,.95)"]}},"water")}catch(e){console.warn("no color-relief",e)}
  addRoutes();addStickers();bindZoom();map.on("zoom",sizeStickers);
  DAYS.forEach(function(D){draw(D.d,1);ropacity(D.d,.8)});
  time(H.T.h);if(lite)applyLite();
  var go=function(){if(!lite)try{map.setTerrain({source:"dem",exaggeration:1.5})}catch(e){}};
  var seen=false;try{seen=sessionStorage.getItem("t27open")==="1"}catch(e){}
  if(RM||seen||QS.get("noopen")==="1"){cam("all",0);sizeStickers();go();bounds(true)}
  else{
    try{sessionStorage.setItem("t27open","1")}catch(e){}
    DAYS.forEach(function(D){draw(D.d,0)});
    var sk=document.createElement("button");sk.id="skip";sk.textContent="ข้าม";sk.style.cssText="position:absolute;left:8px;bottom:8px;z-index:7;min-height:44px;padding:0 16px;border-radius:12px;border:2.5px solid #243350;background:#fff;font:700 .9rem 'Noto Sans Thai',sans-serif;cursor:pointer";mw.appendChild(sk);
    var done=false,fin=function(){if(done)return;done=true;sk.remove();go();bounds(true);DAYS.forEach(function(D,i){var q={f:0};gsap.to(q,{f:1,duration:.9,delay:i*.3,ease:"power1.inOut",onUpdate:function(){draw(D.d,q.f)}})});sizeStickers()};
    sk.onclick=function(){map.stop();cam("all",0);fin()};
    box.addEventListener("pointerdown",function(){if(!done){map.stop();cam("all",0);fin()}},{once:true});
    var c=CAM.all;map.flyTo({center:c.c,zoom:c.z,pitch:c.p,bearing:c.b,duration:5000,curve:1.7,essential:true});
    map.once("moveend",fin);
    fpsGuard(4000)}
  window.__gl.map=map;window.__gl.cam=cam;window.__gl.play=play;
});
window.__gl.day=day;window.__gl.time=time;
}
})();
