(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)};
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var LS={get:function(k,d){try{var v=localStorage.getItem("t27."+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem("t27."+k,JSON.stringify(v))}catch(e){}}};
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* ---------- เวลา (Asia/Tokyo) + ?now= ---------- */
var QS=new URLSearchParams(location.search);
var OVR=QS.get("now"); var OVR_MS=null;
if(OVR){var o=OVR;if(!/[zZ]|[+-]\d\d:?\d\d$/.test(o))o+=(o.length<=16?":00":"")+"+09:00";var t=Date.parse(o);if(!isNaN(t))OVR_MS=t}
var T0=Date.now();
function nowMs(){return OVR_MS!=null?OVR_MS+(Date.now()-T0):Date.now()}
function jst(ms){var d=new Date(ms+9*3600e3);return{y:d.getUTCFullYear(),m:d.getUTCMonth()+1,d:d.getUTCDate(),hh:d.getUTCHours(),mm:d.getUTCMinutes()}}
function p2(n){return (n<10?"0":"")+n}
function dstr(j){return j.y+"-"+p2(j.m)+"-"+p2(j.d)}
var TRIP_START=Date.parse(ARRIVE_JST), TRIP_END=Date.parse("2027-02-21T17:00:00+09:00");
var FLAT=[];
DAYS.forEach(function(D){D.stops.forEach(function(s,i){s.day=D;s.i=i;s.ts=Date.parse(D.date+"T"+s.h+":00+09:00");FLAT.push(s)})});
FLAT.sort(function(a,b){return a.ts-b.ts});
function phase(ms){ms=ms==null?nowMs():ms;if(ms<TRIP_START)return"before";if(ms>TRIP_END+3600e3)return"after";return"during"}
function curNext(ms){var c=null,n=null;for(var i=0;i<FLAT.length;i++){if(FLAT[i].ts<=ms)c=FLAT[i];else{n=FLAT[i];break}}return{c:c,n:n}}
function dayOf(ms){var k=dstr(jst(ms));for(var i=0;i<DAYS.length;i++)if(DAYS[i].date===k)return DAYS[i];return null}
function fmtDur(ms){var m=Math.max(0,Math.round(ms/60000));var d=Math.floor(m/1440),h=Math.floor(m%1440/60);m=m%60;return d>0?d+" วัน "+h+" ชม.":h>0?h+" ชม. "+m+" นาที":m+" นาที"}
function navUrl(s){return"https://www.google.com/maps/dir/?api=1&travelmode=transit&destination="+encodeURIComponent(s.q||s.n)}
function worst(s){var o=["book","unv","tent","ok"];for(var i=0;i<o.length;i++)if(s.s.indexOf(o[i])>=0)return o[i];return"ok"}

/* ---------- โหมด ---------- */
var mode=LS.get("mode",null);
function applyMode(){var m=mode||(phase()==="during"?"trip":"plan");document.body.classList.toggle("trip",m==="trip");$("#mPlan").setAttribute("aria-pressed",m==="plan");$("#mTrip").setAttribute("aria-pressed",m==="trip");return m}
$("#mPlan").onclick=function(){mode="plan";LS.set("mode",mode);applyMode();route()};
$("#mTrip").onclick=function(){mode="trip";LS.set("mode",mode);applyMode();route()};
function isTrip(){return document.body.classList.contains("trip")}

/* ---------- แท็บ ---------- */
function buildTabs(){
  var h='<a href="#/" data-r="/">ภาพรวม</a>';
  DAYS.forEach(function(D){h+='<a href="#/d/'+D.d+'" data-r="/d/'+D.d+'"><b>'+D.d+'</b><i>'+D.wd.slice(0,3)+'</i></a>'});
  h+='<a href="#/book" data-r="/book">จอง</a><a href="#/tools" data-r="/tools">เครื่องมือ</a>';
  $("#tabs").innerHTML=h;
}
function markTab(r){var a=$("#tabs").querySelectorAll("a");for(var i=0;i<a.length;i++){var on=a[i].getAttribute("data-r")===r;if(on){a[i].setAttribute("aria-current","page");try{a[i].scrollIntoView({inline:"center",block:"nearest"})}catch(e){}}else a[i].removeAttribute("aria-current")}}

/* ---------- แถบ ตอนนี้/ถัดไป ---------- */
function renderNow(){
  var el=$("#now"),ms=nowMs(),ph=phase(ms),h="";
  if(ph==="before"){
    var left=TRIP_START-ms, fo=Date.parse(FLIGHT_OUT)-ms;
    var t=fo>0?"อีก "+fmtDur(fo)+" ถึงเที่ยวบิน ZG052":"อยู่ระหว่างเดินทางไปนาริตะ";
    h='<div class="now-t"><small>ก่อนออกเดินทาง</small><b>'+esc(t)+'</b></div><a class="go sec" href="#/book">รายการจอง</a>';
  }else if(ph==="after"){
    h='<div class="now-t"><small>จบทริป</small><b>ขอบคุณที่ไปด้วยกัน ขอให้ถึงบ้านโดยสวัสดิภาพ</b></div><a class="go sec" href="#/">ดูย้อนหลัง</a>';
  }else{
    var cn=curNext(ms),c=cn.c,n=cn.n;
    var tgt=n||c;
    h='<div class="now-t">'+
      (c?'<small>ตอนนี้ · '+esc(c.t)+'</small><b>'+esc(c.n)+'</b>':'<small>ตอนนี้</small><b>ยังไม่เริ่มกำหนดการ</b>')+
      (n?'<span class="nx">ถัดไป '+esc(n.t)+' · '+esc(n.n)+(n.go&&n.go.min?' · '+esc(n.go.m)+' ~'+esc(n.go.min)+' นาที':'')+'</span>':'')+
      '</div>'+(tgt?'<a class="go" href="'+esc(navUrl(tgt))+'" target="_blank" rel="noopener">นำทาง</a>':'');
  }
  el.innerHTML=h;
  var inner=el.firstElementChild; document.body.style.setProperty("--nowh",el.offsetHeight+"px");
}

/* ---------- ป้ายสถานะ ---------- */
function badge(k,full){
  if(k==="ok")return'<span class="bd ok">'+ST.ok+'</span>';
  return'<span class="bd '+k+'">'+ST[k]+'</span>';
}
function stBadges(s){
  var w=worst(s),out="";
  if(w==="book")out+=badge("book");
  else if(w==="unv")out+=badge("unv");
  else if(w==="tent")out+='<span class="bd tent">'+ST.tent+'</span>';
  else out+=badge("ok");
  if(w==="book"&&s.s.indexOf("unv")>=0)out+=badge("unv");
  return out;
}

/* ---------- ภาพ ---------- */
function photo(k,cls){var c=CREDITS[k];if(!c)return"";return'<img class="'+(cls||"")+'" src="img/'+c.file+'" width="'+c.w+'" height="'+c.h+'" alt="'+esc(c.alt)+'" decoding="async">'}
function credit(k){var c=CREDITS[k];return c?esc(c.author)+" · "+esc(c.lic):""}

/* ---------- หน้าภาพรวม ---------- */
function nextDinner(ms){
  for(var i=0;i<FLAT.length;i++){var s=FLAT[i];if(s.food&&s.h>="18:00"&&s.ts>ms-3600e3)return s}
  return null;
}
function viewHome(){
  var ms=nowMs(),ph=phase(ms),h="";
  var dayNow=dayOf(ms),tmr=null;
  if(ph==="before")tmr=DAYS[0];
  else if(ph==="during"){var k=dstr(jst(ms+86400e3));DAYS.forEach(function(D){if(D.date===k)tmr=D})}
  if(isTrip()&&ph==="during"&&dayNow){location.replace("#/d/"+dayNow.d);return null}
  h+='<section class="hero"><div class="hero-ph">'+photo("hero","")+'</div><div class="hero-tx"><p class="kick">13–21 ก.พ. 2027</p><h1>ญี่ปุ่น<br>หน้าหนาว</h1>';
  if(ph==="before"){var fo=Date.parse(FLIGHT_OUT)-ms;h+='<p class="cnt" id="cnt">'+(fo>0?fmtDur(fo):"บินแล้ว")+'</p><p class="cap">ถึงเที่ยวบิน ZG052 · 13 ก.พ. 23:45 เวลาไทย</p>'}
  else if(ph==="during")h+='<p class="cnt">'+(dayNow?"วันที่ "+(DAYS.indexOf(dayNow)+1)+" ของทริป":"ระหว่างทริป")+'</p>';
  else h+='<p class="cnt">จบทริปแล้ว</p><p class="cap">ขอบคุณที่ไปด้วยกัน</p>';
  h+='</div><p class="pc">ภาพ '+credit("hero")+'</p></section>';
  if(tmr){
    h+='<section class="blk"><h2>'+(ph==="before"?"วันแรก":"พรุ่งนี้")+' · '+tmr.d+' ก.พ. '+esc(tmr.wd)+'</h2><p class="lede">'+esc(tmr.title)+'</p><ol class="mini">';
    tmr.stops.slice(0,4).forEach(function(s){h+='<li><time>'+esc(s.t)+'</time> '+esc(s.n)+'</li>'});
    h+='</ol><a class="btn" href="#/d/'+tmr.d+'">ดูแผนวันนี้เต็ม ๆ</a></section>';
  }
  var dn=nextDinner(ms);
  if(dn){
    h+='<section class="blk dn"><h2>มื้อเย็นถัดไป</h2><p class="lede">'+dn.day.d+' ก.พ. · '+esc(dn.t)+' · '+esc(dn.n)+'</p>';
    h+='<p class="addr">'+(dn.a?esc(dn.a):'<span class="warn">ที่อยู่ร้านยังไม่ยืนยัน รอ Japan Food Scout</span>')+'</p>';
    if(dn.food&&dn.food.length)h+='<p class="fine">ตัวเลือก: '+dn.food.map(function(f){return esc(f.n)}).join(" · ")+'</p>';
    h+='<div class="act"><a class="btn" target="_blank" rel="noopener" href="'+esc(navUrl(dn))+'">นำทาง</a><button class="btn ghost" data-copy="'+esc(dn.a||dn.q)+'">คัดลอก'+(dn.a?"ที่อยู่":"ชื่อร้าน")+'</button></div></section>';
  }
  var nb=nextBooking(ms);
  if(nb)h+='<section class="blk"><h2>ต้องลงมือถัดไป</h2><p class="lede">'+esc(nb.t)+'</p><p class="fine">'+esc(nb.lbl)+' '+badge(nb.s)+'</p><a class="btn ghost" href="#/book">ดูรายการจองทั้งหมด</a></section>';
  h+='<section class="blk"><h2>เจ็ดวัน เจ็ดช่วงเวลา</h2><ol class="days">';
  DAYS.forEach(function(D){h+='<li><a href="#/d/'+D.d+'"><span class="n">'+D.d+'</span><span class="t"><b>'+esc(D.title)+'</b><small>'+esc(D.wd)+' · '+esc(D.money.n)+'</small></span></a></li>'});
  h+='</ol></section>';
  h+='<section class="blk"><h2>ที่ยืนยันแล้ว</h2><dl class="fl"><div><dt>ขาไป</dt><dd><b>ZG052</b> BKK → NRT · 13 ก.พ. 23:45 → 14 ก.พ. 07:30</dd></div><div><dt>ขากลับ</dt><dd><b>ZG051</b> NRT → BKK · 21 ก.พ. 17:00 → 22:15</dd></div>';
  ["okachimachi","noborisaka","ueno"].forEach(function(k,i){var H=HOTELS[k];h+='<div><dt>'+["14–15 ก.พ.","15–16 ก.พ.","16–21 ก.พ."][i]+'</dt><dd><b>'+esc(H.n)+'</b><br><span class="fine">'+esc(H.a)+'</span></dd></div>'});
  h+='</dl><p class="fine">'+badge("ok")+' เที่ยวบินและที่พัก · ราคาและเวลาอื่นเป็นค่าประมาณ ไม่มีเลขจองหรือข้อมูลส่วนตัวบนหน้านี้</p></section>';
  h+='<p class="foot"><a href="#/credits">เครดิตภาพและแผนที่</a></p>';
  return h;
}
function nextBooking(ms){var done=LS.get("bk",{});for(var i=0;i<BOOKINGS.length;i++){var b=BOOKINGS[i];if(!done[b.id]&&Date.parse(b.at)>ms-86400e3*3)return b}return null}

/* ---------- หน้าวัน ---------- */
var curMap=null;
function viewDay(n){
  var D=null;DAYS.forEach(function(x){if(x.d===n)D=x});if(!D)return'<p class="blk">ไม่พบวันนี้ <a href="#/">กลับ</a></p>';
  var ms=nowMs(),cn=curNext(ms),focus=(phase(ms)==="during"&&dayOf(ms)===D&&cn.n&&cn.n.day===D)?cn.n:null;
  var h='<section class="dayhd">'+(isTrip()?"":'<div class="dph">'+photo(D.hero,"")+'<p class="pc">ภาพ '+credit(D.hero)+' · ภาพตัวอย่างสถานที่ ถ่ายต่างปี</p></div>')+
   '<div class="dtx"><p class="kick">'+D.d+' ก.พ. 2027 · '+esc(D.wd)+'</p><h1>'+esc(D.title)+'</h1><p class="en" lang="en">'+esc(D.en)+'</p></div></section>';
  h+='<section class="money"><p class="kick">ช่วงเวลาสำคัญของวัน</p><h2>'+esc(D.money.n)+'</h2><p class="when">'+esc(D.money.time)+'</p><p class="wx"><b>แผนสำรองถ้าอากาศไม่ดี</b> '+esc(D.money.wx)+'</p></section>';
  if(!isTrip()&&D.note)h+='<p class="note">'+esc(D.note)+'</p>';
  h+='<section class="mapw"><div class="map" id="map"><svg id="svgmap" class="svgmap" role="img" aria-label="แผนที่เส้นทางของวัน (ภาพวาดออฟไลน์)"></svg><div id="gl" class="gl"></div></div><p class="mapc" id="mapc"></p></section>';
  h+='<ol class="stops" id="stops">';
  var lastBlock=null;
  D.stops.forEach(function(s,i){
    var w=worst(s),open=(focus&&focus===s);
    h+='<li class="stop st-'+w+(s.star?' star':'')+'" id="s-'+s.id+'" data-i="'+i+'">'+
     (s.go&&(s.go.m||s.go.min)&&i>0?'<p class="leg"><span>'+esc(s.go.m||"")+(s.go.min?' · ~'+esc(s.go.min)+' นาที':'')+'</span></p>':'')+
     '<button class="row" aria-expanded="'+(open?"true":"false")+'" aria-controls="x-'+s.id+'"><span class="tm">'+esc(s.t)+'</span><span class="nm"><b>'+esc(s.n)+'</b>'+(s.jp?'<i lang="ja">'+esc(s.jp)+'</i>':'')+'</span><span class="sb">'+stBadges(s)+'</span></button>'+
     '<div class="det" id="x-'+s.id+'"'+(open?"":" hidden")+'>'+stopDetail(s)+'</div></li>';
  });
  h+='</ol>';
  var prev=n>14?n-1:null,next=n<21?n+1:null;
  h+='<nav class="pn">'+(prev?'<a href="#/d/'+prev+'">← '+prev+' ก.พ.</a>':'<span></span>')+(next?'<a href="#/d/'+next+'">'+next+' ก.พ. →</a>':'<a href="#/book">รายการจอง →</a>')+'</nav>';
  return h;
}
function stopDetail(s){
  var h='<p class="dt">'+esc(s.d)+'</p>';
  if(s.a)h+='<p class="addr">'+esc(s.a)+'</p>';
  if(s.food&&s.food.length){h+='<ul class="fd">';s.food.forEach(function(f){h+='<li><b>'+esc(f.n)+'</b> '+esc(f.x||"")+'</li>'});h+='</ul><p class="fine">ชื่อร้านเป็นตัวเลือกที่ยังไม่ตรวจสอบ ที่อยู่รอ Japan Food Scout</p>'}
  if(s.bk)h+='<p class="bk"><b>แผนสำรอง</b> '+esc(s.bk)+'</p>';
  var notes=LS.get("notes",{});
  h+='<div class="act"><a class="btn" target="_blank" rel="noopener" href="'+esc(navUrl(s))+'">นำทาง</a><button class="btn ghost" data-copy="'+esc(s.a||s.q||s.n)+'">คัดลอก'+(s.a?'ที่อยู่':'ชื่อสถานที่')+'</button><button class="btn ghost" data-map="'+s.id+'">ดูบนแผนที่</button></div>';
  h+='<label class="nt"><span>โน้ตของเรา (เก็บในเครื่องนี้)</span><textarea data-note="'+s.id+'" rows="2" placeholder="เช่น เปลี่ยนเวลา ร้านที่เลือก">'+esc(notes[s.id]||"")+'</textarea></label>';
  return h;
}

/* ---------- แผนที่ ---------- */
var MAPST={};
function bounds(D){var a=[999,999,-999,-999];D.stops.forEach(function(s){a[0]=Math.min(a[0],s.ll[0]);a[1]=Math.min(a[1],s.ll[1]);a[2]=Math.max(a[2],s.ll[0]);a[3]=Math.max(a[3],s.ll[1])});return a}
var SVGNS="http://www.w3.org/2000/svg";
function initSvgMap(D,sel){
  var svg=$("#svgmap");if(!svg)return;
  var K=COAST.k,b=bounds(D);
  function X(lon){return lon*K*100}function Y(lat){return -lat*100}
  var x0=X(b[1]),x1=X(b[3]),y0=Y(b[2]),y1=Y(b[0]);
  var w=Math.max(x1-x0,40),hh=Math.max(y1-y0,40);
  var padx=w*0.28+6,pady=hh*0.28+6;
  var W=svg.parentNode.clientWidth||340,H=svg.parentNode.clientHeight||240;
  var vw=w+padx*2,vh=hh+pady*2;
  var asp=W/H;if(vw/vh<asp)vw=vh*asp;else vh=vw/asp;
  var cx=(x0+x1)/2,cy=(y0+y1)/2;
  svg.setAttribute("viewBox",(cx-vw/2)+" "+(cy-vh/2)+" "+vw+" "+vh);
  var sc=vw/W;
  var h='<rect x="'+(cx-vw/2)+'" y="'+(cy-vh/2)+'" width="'+vw+'" height="'+vh+'" class="sea"/><path d="'+COAST.d+'" class="land"/>';
  var pts=D.stops.map(function(s){return X(s.ll[1]).toFixed(1)+","+Y(s.ll[0]).toFixed(1)}).join(" ");
  h+='<polyline id="rl" points="'+pts+'" class="rline" style="stroke-width:'+(3*sc)+'px"/>';
  D.stops.forEach(function(s,i){
    h+='<g class="mk" data-id="'+s.id+'" transform="translate('+X(s.ll[1]).toFixed(1)+','+Y(s.ll[0]).toFixed(1)+')"><circle r="'+(11*sc)+'" class="mc st-'+worst(s)+'"/><text y="'+(4*sc)+'" style="font-size:'+(11*sc)+'px" text-anchor="middle">'+(i+1)+'</text></g>';
  });
  svg.innerHTML=h;
  var rl=$("#rl");
  if(rl&&!RM&&rl.getTotalLength){var L=rl.getTotalLength();rl.style.strokeDasharray=L;rl.style.strokeDashoffset=L;rl.getBoundingClientRect();rl.style.transition="stroke-dashoffset 1.4s ease-out";requestAnimationFrame(function(){rl.style.strokeDashoffset=0})}
  svg.onclick=function(e){var g=e.target.closest&&e.target.closest(".mk");if(g)selectStop(g.getAttribute("data-id"),true)};
  MAPST.svg=svg;MAPST.D=D;
}
function initGl(D){
  var box=$("#gl");if(!box||!navigator.onLine)return;
  loadScript("vendor/maplibre-gl.js",function(){
    if(!window.maplibregl||!box.isConnected)return;
    var css=document.createElement("link");css.rel="stylesheet";css.href="vendor/maplibre-gl.css";document.head.appendChild(css);
    var b=bounds(D),map;
    try{
      map=new maplibregl.Map({container:box,style:"https://tiles.openfreemap.org/styles/positron",bounds:[[b[1],b[0]],[b[3],b[2]]],fitBoundsOptions:{padding:40,maxZoom:14},attributionControl:{compact:true,customAttribution:""},cooperativeGestures:true});
    }catch(e){return}
    var ok=false;
    map.on("load",function(){
      ok=true;box.classList.add("on");map.resize();map.fitBounds([[b[1],b[0]],[b[3],b[2]]],{padding:40,maxZoom:14,duration:0});
      map.addSource("r",{type:"geojson",data:{type:"Feature",geometry:{type:"LineString",coordinates:D.stops.map(function(s){return[s.ll[1],s.ll[0]]})}}});
      map.addLayer({id:"rl",type:"line",source:"r",paint:{"line-color":"#c8402a","line-width":3,"line-opacity":.85}});
      D.stops.forEach(function(s,i){var e=document.createElement("button");e.className="glm st-"+worst(s);e.textContent=i+1;e.setAttribute("aria-label",s.n);e.onclick=function(ev){ev.stopPropagation();selectStop(s.id,true)};new maplibregl.Marker({element:e}).setLngLat([s.ll[1],s.ll[0]]).addTo(map)});
    });
    map.on("error",function(){if(!ok)box.classList.remove("on")});
    setTimeout(function(){if(!ok){box.classList.remove("on")}},8000);
    curMap=map;MAPST.gl=map;
  });
}
function loadScript(src,cb){if(window.maplibregl)return cb();var s=document.createElement("script");s.src=src;s.onload=cb;s.onerror=function(){};document.head.appendChild(s)}
function destroyMap(){if(curMap){try{curMap.remove()}catch(e){}curMap=null}MAPST={}}
function selectStop(id,scroll){
  var D=MAPST.D;if(!D)return;var s=null;D.stops.forEach(function(x){if(x.id===id)s=x});if(!s)return;
  $("#mapc").textContent=(D.stops.indexOf(s)+1)+". "+s.n+" · "+s.t+(s.a?" · "+s.a:"");
  var gs=document.querySelectorAll("#svgmap .mk");for(var i=0;i<gs.length;i++)gs[i].classList.toggle("sel",gs[i].getAttribute("data-id")===id);
  if(MAPST.gl&&$("#gl").classList.contains("on"))MAPST.gl.easeTo({center:[s.ll[1],s.ll[0]],zoom:Math.max(MAPST.gl.getZoom(),11),duration:RM?0:700});
  if(scroll){var el=$("#s-"+id);if(el){toggleStop(el,true);el.scrollIntoView({block:"center",behavior:RM?"auto":"smooth"})}}
}
function toggleStop(li,force){
  var b=$(".row",li),d=$(".det",li),open=force!=null?force:b.getAttribute("aria-expanded")!=="true";
  b.setAttribute("aria-expanded",open);d.hidden=!open;
}

/* ---------- จอง ---------- */
function viewBook(){
  var done=LS.get("bk",{}),ms=nowMs(),n=0;BOOKINGS.forEach(function(b){if(done[b.id])n++});
  var h='<section class="blk"><h1>รายการจอง</h1><p class="lede">เวลาเป็นเวลาไทย · ติ๊กเองได้ จำไว้ในเครื่องนี้เท่านั้น <b id="bc">'+n+'/'+BOOKINGS.length+'</b></p><p class="fine">แอปนี้ไม่ได้จองหรือจ่ายเงินให้ ต้องไปทำเองที่เว็บไซต์ทางการ</p><ul class="bkl">';
  var nextId=null;BOOKINGS.forEach(function(b){if(!nextId&&!done[b.id]&&Date.parse(b.at)>ms-86400e3*3)nextId=b.id});
  BOOKINGS.forEach(function(b){
    var late=!done[b.id]&&Date.parse(b.at)<ms-86400e3*3;
    h+='<li class="'+(done[b.id]?"done ":"")+(b.id===nextId?"next ":"")+(late?"late":"")+'"><label><input type="checkbox" data-bk="'+b.id+'"'+(done[b.id]?" checked":"")+'><span class="ck"></span><span class="bt"><b>'+esc(b.t)+'</b><small>'+esc(b.lbl)+(b.x?' · '+esc(b.x):'')+'</small></span></label>'+(done[b.id]?'':badge(b.s))+(b.id===nextId?'<em class="nx">ถัดไป</em>':'')+(late?'<em class="lt">เลยกำหนด</em>':'')+'</li>';
  });
  return h+'</ul></section>';
}

/* ---------- เครื่องมือ ---------- */
var passSel=LS.get("pass",[15,16,17]);
function viewTools(){
  var h='<section class="blk"><h1>เครื่องมือหน้างาน</h1></section><section class="blk"><h2>แสดงให้พนักงานดู</h2><p class="fine">แตะการ์ดเพื่อขยายเต็มจอ ประโยคภาษาญี่ปุ่นยังไม่ได้ให้เจ้าของภาษาตรวจ '+badge("unv")+'</p><ul class="cards">';
  CARDS.forEach(function(c,i){h+='<li><button data-card="'+i+'"><span class="th">'+esc(c.th)+'</span><span class="jp" lang="ja">'+esc(c.jp)+'</span></button></li>'});
  h+='</ul></section><section class="blk" id="pass"><h2>JR TOKYO Wide Pass คุ้มไหม</h2><p class="fine">ราคาบัตร ¥16,000 ยืนยันแล้ว ราคาตั๋วแยกเป็นค่าประมาณ '+badge("unv")+' เลือกได้ 3 วันติดกัน</p><div class="pd" role="group" aria-label="เลือกวันที่ใช้บัตร">';
  DAYS.forEach(function(D){h+='<label><input type="checkbox" data-pd="'+D.d+'"'+(passSel.indexOf(D.d)>=0?" checked":"")+'><span>'+D.d+'<small>'+D.wd.slice(0,3)+'</small></span></label>'});
  h+='</div><div id="pres"></div></section><section class="blk"><h2>ติดตั้งและออฟไลน์</h2><p class="fine" id="offs">กำลังตรวจสถานะแคช</p></section>';
  return h;
}
function calcPass(){
  var sel=passSel.slice().sort(function(a,b){return a-b}),el=$("#pres");if(!el)return;
  var consec=sel.every(function(d,i){return i===0||d===sel[i-1]+1});
  if(!sel.length){el.innerHTML='<p class="fine">เลือกวันที่จะใช้บัตร</p>';return}
  if(sel.length>3||!consec){el.innerHTML='<p class="warn">บัตรใช้ได้ 3 วันติดกันเท่านั้น เลือกไม่เกิน 3 วันที่ต่อกัน</p>';return}
  var lo=0,hi=0,rows="";sel.forEach(function(d){var p=PASS.days[d];lo+=p.lo;hi+=p.hi;rows+='<li><span>'+d+' ก.พ.</span><span>¥'+p.lo.toLocaleString()+'–'+p.hi.toLocaleString()+'</span><small>'+esc(p.x)+'</small></li>'});
  var sl=lo-PASS.price,sh=hi-PASS.price;
  var v=sh<0?"ไม่คุ้ม":sl>=0?"คุ้ม":"อาจคุ้มหรือไม่คุ้ม";
  el.innerHTML='<ul class="pl">'+rows+'</ul><p class="pr"><span>ตั๋วแยกรวม (ประมาณ)</span><b>¥'+lo.toLocaleString()+'–'+hi.toLocaleString()+'</b></p><p class="pr"><span>บัตร Wide Pass</span><b>¥'+PASS.price.toLocaleString()+'</b></p><p class="pv '+(sl>=0?"yes":"no")+'">'+v+' · ส่วนต่าง '+(sl>=0?"ประหยัด ":"เสียเพิ่ม ")+'¥'+Math.abs(sl).toLocaleString()+' ถึง ¥'+Math.abs(sh).toLocaleString()+'</p><p class="fine">ประมาณการเท่านั้น ราคา/เวลาจริงตรวจที่เว็บไซต์ JR ก่อนซื้อ ไม่รวม Skyliner และรถไฟใต้ดินที่บัตรไม่ครอบคลุม</p>';
}

/* ---------- เครดิต ---------- */
function viewCredits(){
  var h='<section class="blk"><h1>เครดิต</h1><h2>ภาพถ่าย</h2><ul class="cr">';
  Object.keys(CREDITS).forEach(function(k){var c=CREDITS[k];h+='<li><a href="'+esc(c.page)+'" target="_blank" rel="noopener">'+esc(c.title)+'</a> โดย '+esc(c.author)+' · '+esc(c.lic)+' (Wikimedia Commons) ปรับโทนสี/ขนาดแล้ว</li>'});
  h+='</ul><p class="fine">ภาพเป็นตัวอย่างสถานที่ ถ่ายต่างปี/ต่างฤดู ไม่ใช่ภาพของทริปนี้</p><h2>แผนที่</h2><p class="fine">แผนที่หลัก: © OpenFreeMap, OpenMapTiles, ข้อมูล © ผู้ร่วมสร้าง OpenStreetMap (ODbL) · MapLibre GL JS (BSD-3-Clause) · แผนที่วาดออฟไลน์จากเส้นชายฝั่ง Natural Earth (สาธารณสมบัติ) · ฟอนต์ Noto (SIL OFL) · ตำแหน่งบนแผนที่เป็นค่าประมาณ ปุ่มนำทางค้นหาจากชื่อ/ที่อยู่</p></section>';
  return h;
}

/* ---------- Router ---------- */
var view=$("#view"),lastR=null;
function route(){
  destroyMap();
  var r=location.hash.replace(/^#/,"")||"/",m,h="",after=null;
  if(r==="/"){h=viewHome();if(h==null)return}
  else if(m=r.match(/^\/d\/(\d+)$/)){var n=+m[1];h=viewDay(n);after=function(){var D=DAYS.filter(function(x){return x.d===n})[0];if(!D)return;initSvgMap(D);initGl(D);var ms=nowMs(),cn=curNext(ms);selectStopQuiet(D,cn)}}
  else if(r==="/book")h=viewBook();
  else if(r==="/tools"){h=viewTools();after=function(){calcPass();offStatus()}}
  else if(r==="/credits")h=viewCredits();
  else h=viewHome();
  var same=lastR===r;lastR=r;
  view.innerHTML=h;view.classList.remove("in");void view.offsetWidth;if(!RM)view.classList.add("in");
  markTab(r.indexOf("/d/")===0?r:r==="/credits"?"/":r);
  if(!same)window.scrollTo(0,0);
  if(after)after();
  renderNow();
}
function selectStopQuiet(D,cn){var s=cn.n&&cn.n.day===D?cn.n:D.stops[0];$("#mapc").textContent=(D.stops.indexOf(s)+1)+". "+s.n+" · "+s.t}

/* ---------- Events ---------- */
document.addEventListener("click",function(e){
  var t=e.target;
  var row=t.closest&&t.closest(".stop .row");if(row){var li=row.parentNode;toggleStop(li);var D=MAPST.D;if(D)selectStop(li.id.slice(2),false);return}
  var cp=t.closest&&t.closest("[data-copy]");if(cp){copyText(cp.getAttribute("data-copy"),cp);return}
  var mp=t.closest&&t.closest("[data-map]");if(mp){selectStop(mp.getAttribute("data-map"),false);var mm=$(".mapw");if(mm)mm.scrollIntoView({block:"center",behavior:RM?"auto":"smooth"});return}
  var cd=t.closest&&t.closest("[data-card]");if(cd){showCard(+cd.getAttribute("data-card"));return}
  if(t.id==="sheet"||(t.closest&&t.closest(".sheet .x"))){closeCard()}
});
document.addEventListener("change",function(e){
  var t=e.target;
  if(t.hasAttribute("data-bk")){var d=LS.get("bk",{});d[t.getAttribute("data-bk")]=t.checked;LS.set("bk",d);var li=t.closest("li");li.classList.toggle("done",t.checked);if(!RM&&t.checked){li.classList.add("pop");setTimeout(function(){li.classList.remove("pop")},500)}var n=0;BOOKINGS.forEach(function(b){if(d[b.id])n++});$("#bc").textContent=n+"/"+BOOKINGS.length;renderNow()}
  if(t.hasAttribute("data-pd")){var v=+t.getAttribute("data-pd");var i=passSel.indexOf(v);if(t.checked&&i<0)passSel.push(v);if(!t.checked&&i>=0)passSel.splice(i,1);LS.set("pass",passSel);calcPass()}
  if(t.hasAttribute("data-note")){var nn=LS.get("notes",{});nn[t.getAttribute("data-note")]=t.value;LS.set("notes",nn)}
});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeCard()});
function copyText(txt,btn){
  var done=function(){var o=btn.textContent;btn.textContent="คัดลอกแล้ว";setTimeout(function(){btn.textContent=o},1400)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done,function(){fb()});else fb();
  function fb(){var ta=document.createElement("textarea");ta.value=txt;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done()}catch(e){}ta.remove()}
}
function showCard(i){var c=CARDS[i],s=$("#sheet");s.hidden=false;s.innerHTML='<div class="big" role="dialog" aria-modal="true" aria-label="การ์ดแสดงพนักงาน"><p class="jp" lang="ja">'+esc(c.jp)+'</p><p class="ro">'+esc(c.ro)+'</p><p class="th">'+esc(c.th)+'</p><p class="fine">ยังไม่ได้ให้เจ้าของภาษาตรวจ</p><button class="btn x">ปิด</button></div>'}
function closeCard(){var s=$("#sheet");s.hidden=true;s.innerHTML=""}

/* swipe ระหว่างวัน */
var sx=null,sy=null;
view.addEventListener("touchstart",function(e){if(e.touches.length!==1||(e.target.closest&&e.target.closest(".map,textarea")))return sx=null;sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
view.addEventListener("touchend",function(e){
  if(sx==null)return;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;
  if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.6)return;
  var m=location.hash.match(/^#\/d\/(\d+)$/);if(!m)return;var n=+m[1]+(dx<0?1:-1);if(n>=14&&n<=21)location.hash="#/d/"+n;
},{passive:true});

/* ออฟไลน์ */
function netChip(){var c=$("#net"),on=navigator.onLine;c.textContent=on?(c.dataset.ready?"พร้อมใช้ออฟไลน์":"ออนไลน์"):"ออฟไลน์";c.className="chip "+(on?(c.dataset.ready?"ready":"on"):"off")}
function offStatus(){var el=$("#offs");if(!el)return;el.textContent=$("#net").dataset.ready?"บันทึกแผน แผนที่วาด ภาพ และฟอนต์ไว้ในเครื่องแล้ว ใช้ได้แม้ไม่มีสัญญาณ (แผนที่ละเอียดต้องออนไลน์ ถ้าไม่มีสัญญาณจะใช้แผนที่วาดแทน) บนมือถือ เลือก 'เพิ่มไปยังหน้าจอหลัก' เพื่อติดตั้ง":"ยังไม่ได้บันทึกไว้ใช้ออฟไลน์ (ต้องเปิดผ่านเว็บ https ก่อนหนึ่งครั้ง)"}
window.addEventListener("online",netChip);window.addEventListener("offline",netChip);
if("serviceWorker" in navigator&&location.protocol!=="file:"){
  navigator.serviceWorker.register("sw.js").catch(function(){});
  navigator.serviceWorker.ready.then(function(){
    return caches.keys().then(function(ks){var k=ks.filter(function(x){return x.indexOf("t27-pre")===0})[0];return k&&caches.open(k).then(function(c){return c.match("index.html")||c.match("./")})})
  }).then(function(r){if(r){$("#net").dataset.ready="1";netChip();offStatus()}}).catch(function(){});
  navigator.serviceWorker.addEventListener("message",function(e){if(e.data==="ready"){$("#net").dataset.ready="1";netChip();offStatus()}});
}

/* init */
buildTabs();applyMode();netChip();
window.addEventListener("hashchange",route);
route();
setInterval(function(){renderNow();var c=$("#cnt");if(c&&phase()==="before"){var fo=Date.parse(FLIGHT_OUT)-nowMs();c.textContent=fo>0?fmtDur(fo):"บินแล้ว"}},30000);
window.addEventListener("resize",function(){renderNow()});
window.__t27={nowMs:nowMs,phase:phase,curNext:curNext,FLAT:FLAT};
})();
