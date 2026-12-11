/* หมุดของฉัน: วางลิงก์ Google Maps ไว้ในแต่ละวัน (เก็บในเครื่องนี้ localStorage "t27.pins") */
(function(){
var KEY="t27.pins";
var KINDS=[["photo","ถ่ายรูป"],["eat","กิน"],["shop","ช้อป"],["other","อื่น ๆ"]];
var ICON={photo:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',eat:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 3-3 7h3v11"/>',shop:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',other:'<path d="M12 21s-6-6.2-6-11a6 6 0 0 1 12 0c0 4.8-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>'};
function e(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function all(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(x){return{}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o));return true}catch(x){return false}}
function ofDay(d){return all()[d]||[]}
function svg(k){return'<svg viewBox="0 0 24 24" aria-hidden="true">'+(ICON[k]||ICON.other)+'</svg>'}

/* อ่านสิ่งที่วางมา: ลิงก์ Google Maps (ข้อความแชร์จากแอปมีชื่อสถานที่นำหน้า) หรือพิกัด "35.65, 139.74" */
var OK_HOST=/^(maps\.app\.goo\.gl|goo\.gl|(www\.)?google\.[a-z.]+|maps\.google\.[a-z.]+)$/i;
function parse(txt){
  txt=String(txt||"").trim();if(!txt)return{err:"ยังไม่ได้วางลิงก์"};
  var m=txt.match(/https?:\/\/[^\s<>"]+/i);
  if(m){
    var u;try{u=new URL(m[0])}catch(x){return{err:"ลิงก์อ่านไม่ออก"}}
    var h=u.hostname,ok=OK_HOST.test(h)&&(h!=="goo.gl"||/^\/maps/.test(u.pathname))&&(!/google\./i.test(h)||/^maps\./i.test(h)||/^\/maps/.test(u.pathname));
    if(!ok)return{err:"ลิงก์นี้ไม่ใช่ Google Maps"};
    var name=txt.replace(m[0],"").replace(/\s+/g," ").trim();
    if(!name){var pm=u.pathname.match(/\/place\/([^/]+)/);if(pm){try{name=decodeURIComponent(pm[1].replace(/\+/g," "))}catch(x){}}}
    return{url:u.href,name:name.slice(0,60)};
  }
  var c=txt.match(/^(-?\d{1,2}\.\d+)\s*[, ]\s*(-?\d{1,3}\.\d+)$/);
  if(c)return{url:"https://www.google.com/maps/search/?api=1&query="+c[1]+","+c[2],name:""};
  return{err:"ไม่พบลิงก์ Google Maps ในข้อความนี้"};
}

function row(d,p){
  return'<li class="pn9" data-pin="'+e(p.id)+'"><span class="pi k-'+e(p.k)+'">'+svg(p.k)+'</span>'+
   '<span class="pt"><b>'+e(p.label)+'</b>'+(p.stop?'<small>ใกล้ '+e(p.stop)+'</small>':'')+(p.note?'<i>'+e(p.note)+'</i>':'')+'</span>'+
   '<span class="pa"><a class="btn" href="'+e(p.url)+'" target="_blank" rel="noopener">เปิดใน Google Maps</a>'+
   '<button class="pdel" type="button" data-pdel="'+d+'|'+e(p.id)+'" aria-label="ลบหมุด '+e(p.label)+'">ลบ</button></span></li>';
}
function form(D){
  var stops='<option value="">ไม่ระบุ</option>';D.stops.forEach(function(s){stops+='<option>'+e(s.n)+'</option>'});
  var kinds="";KINDS.forEach(function(k,i){kinds+='<label class="pk"><input type="radio" name="pk'+D.d+'" value="'+k[0]+'"'+(i?'':' checked')+'><span>'+svg(k[0])+k[1]+'</span></label>'});
  return'<form class="pf" data-pform="'+D.d+'" novalidate>'+
   '<div class="pfl"><label for="pu'+D.d+'">ลิงก์ Google Maps</label><div class="pfr"><input id="pu'+D.d+'" name="u" inputmode="url" autocomplete="off" aria-describedby="ph'+D.d+'" placeholder="https://maps.app.goo.gl/…" required>'+(navigator.clipboard&&navigator.clipboard.readText?'<button class="btn ghost" type="button" data-ppaste>วาง</button>':'')+'</div><small class="ph" id="ph'+D.d+'">ใน Google Maps ปักหมุดหรือเลือกสถานที่ แล้วกด แชร์ › คัดลอกลิงก์</small></div>'+
   '<label class="pfl"><span>ชื่อหมุด</span><input name="n" maxlength="60" placeholder="เช่น มุมถ่ายหอคอยจากบันได Zojoji" required></label>'+
   '<fieldset class="pks"><legend>ประเภท</legend>'+kinds+'</fieldset>'+
   '<label class="pfl"><span>อยู่ใกล้จุดไหนในแผน</span><select name="s">'+stops+'</select></label>'+
   '<label class="pfl"><span>โน้ต (ไม่ใส่ก็ได้)</span><input name="t" maxlength="120" placeholder="เช่น ไปตอนไฟติด ยืนฝั่งซ้ายของประตู"></label>'+
   '<p class="perr" role="alert" hidden></p>'+
   '<div class="act"><button class="btn" type="submit">เพิ่มหมุด</button><button class="btn ghost" type="button" data-pcancel>ยกเลิก</button></div></form>';
}
function section(D){
  var L=ofDay(D.d),h='<section class="pins9" id="pins9"><div class="phd"><h2>หมุดของฉัน</h2><span class="pcn">'+(L.length?L.length+' จุด':'')+'</span></div>';
  h+=L.length?'<ul class="plist">'+L.map(function(p){return row(D.d,p)}).join("")+'</ul>':'<p class="pemp">ยังไม่มีหมุดของวันนี้ เพิ่มจุดที่อยากถ่ายรูป ร้านที่อยากกิน หรือที่ไหนก็ได้ จากลิงก์ Google Maps</p>';
  h+='<button class="btn padd" type="button" data-padd="'+D.d+'">+ เพิ่มหมุดจาก Google Maps</button><div class="pfw" hidden>'+form(D)+'</div>';
  return h+'<p class="fine">เก็บไว้ในเครื่องนี้เท่านั้น สำรองหรือย้ายเครื่องได้ที่แท็บเครื่องมือ</p></section>';
}
function dayOfN(n){for(var i=0;i<DAYS.length;i++)if(DAYS[i].d===+n)return DAYS[i];return null}
function rerender(n,focusAdd){var el=document.getElementById("pins9"),D=dayOfN(n);if(!el||!D)return;el.outerHTML=section(D);if(focusAdd){var b=document.querySelector("[data-padd]");if(b)b.focus()}}

function tools(){
  var o=all(),n=0;Object.keys(o).forEach(function(k){n+=o[k].length});
  var h='<section class="blk pins9t"><h2>หมุดของฉัน · '+n+' จุด</h2>';
  if(n){h+='<ul class="plist">';Object.keys(o).sort().forEach(function(d){o[d].forEach(function(p){h+='<li class="pn9"><span class="pi k-'+e(p.k)+'">'+svg(p.k)+'</span><span class="pt"><b>'+e(p.label)+'</b><small>'+d+' ก.พ.'+(p.stop?' · ใกล้ '+e(p.stop):'')+'</small></span><span class="pa"><a class="btn" href="'+e(p.url)+'" target="_blank" rel="noopener">เปิด</a></span></li>'})});h+='</ul>'}
  h+='<p class="fine">หมุดเก็บในเครื่องนี้ ก่อนลบแอปหรือเปลี่ยนมือถือ กดสำรองแล้ววางเก็บไว้ในโน้ตหรือแชต</p>';
  h+='<div class="act"><button class="btn ghost" type="button" data-pexp>คัดลอกข้อมูลสำรอง</button><button class="btn ghost" type="button" data-pimp>นำเข้าข้อมูลสำรอง</button></div>';
  h+='<div class="pimp" hidden><label class="pfl"><span>วางข้อมูลสำรองที่คัดลอกไว้</span><textarea rows="3"></textarea></label><p class="perr" role="alert" hidden></p><div class="act"><button class="btn" type="button" data-pimpgo>นำเข้า (รวมกับของเดิม)</button></div></div>';
  return h+'</section>';
}

function err(f,msg){var p=f.querySelector(".perr");p.textContent=msg||"";p.hidden=!msg}
function fill(f){var r=parse(f.u.value);if(r.err){if(f.u.value.trim())err(f,r.err+" ลองกด แชร์ › คัดลอกลิงก์ ใน Google Maps แล้ววางใหม่");return}err(f,"");if(r.name&&!f.n.value.trim())f.n.value=r.name}

document.addEventListener("click",function(ev){
  var t=ev.target,c=t.closest&&t.closest.bind(t);if(!c)return;
  var a=c("[data-padd]");if(a){var w=a.nextElementSibling;w.hidden=false;a.hidden=true;w.querySelector("input").focus();return}
  if(c("[data-pcancel]")){var s=c(".pins9");s.querySelector(".pfw").hidden=true;s.querySelector("[data-padd]").hidden=false;s.querySelector("[data-padd]").focus();return}
  var ps=c("[data-ppaste]");if(ps){var f=c("form");navigator.clipboard.readText().then(function(x){f.u.value=x;fill(f);f.n.focus()}).catch(function(){f.u.focus()});return}
  var d=c("[data-pdel]");if(d){
    if(d.dataset.arm!=="1"){d.dataset.arm="1";d.textContent="ลบจริง?";d.classList.add("arm");setTimeout(function(){if(d.isConnected){d.dataset.arm="";d.textContent="ลบ";d.classList.remove("arm")}},3000);return}
    var k=d.getAttribute("data-pdel").split("|"),o=all();o[k[0]]=(o[k[0]]||[]).filter(function(p){return p.id!==k[1]});if(!o[k[0]].length)delete o[k[0]];save(o);rerender(k[0],true);return}
  if(c("[data-pexp]")){var txt=JSON.stringify({v:1,pins:all()});var b=c("[data-pexp]");(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){b.textContent="คัดลอกแล้ว"},function(){b.textContent="คัดลอกไม่ได้"});return}
  if(c("[data-pimp]")){var bx=document.querySelector(".pimp");bx.hidden=!bx.hidden;if(!bx.hidden)bx.querySelector("textarea").focus();return}
  if(c("[data-pimpgo]")){var box=document.querySelector(".pimp"),f2=box;try{var j=JSON.parse(box.querySelector("textarea").value);var inc=j&&j.pins;if(!inc||typeof inc!=="object")throw 0;var o2=all(),add=0;Object.keys(inc).forEach(function(dd){if(!/^(1[4-9]|2[01])$/.test(dd)||!Array.isArray(inc[dd]))return;o2[dd]=o2[dd]||[];inc[dd].forEach(function(p){if(!p||!p.id||!p.url||parse(p.url).err)return;if(o2[dd].some(function(q){return q.id===p.id}))return;o2[dd].push({id:String(p.id),label:String(p.label||"หมุด").slice(0,60),url:parse(p.url).url,k:ICON[p.k]?p.k:"other",stop:String(p.stop||"").slice(0,80),note:String(p.note||"").slice(0,120)});add++})});save(o2);var p=box.querySelector(".perr");p.hidden=false;p.textContent="นำเข้าแล้ว "+add+" จุด";var sec=c(".pins9t");sec.outerHTML=tools()}catch(x){var p2=f2.querySelector(".perr");p2.hidden=false;p2.textContent="ข้อมูลไม่ถูกต้อง ลองคัดลอกจากปุ่มคัดลอกข้อมูลสำรองอีกครั้ง"}return}
});
document.addEventListener("input",function(ev){var f=ev.target.form;if(f&&f.hasAttribute("data-pform")&&ev.target.name==="u")fill(f)});
document.addEventListener("submit",function(ev){
  var f=ev.target;if(!f.hasAttribute("data-pform"))return;ev.preventDefault();
  var r=parse(f.u.value);if(r.err){err(f,r.err+" ลองกด แชร์ › คัดลอกลิงก์ ใน Google Maps แล้ววางใหม่");f.u.focus();return}
  var n=f.n.value.trim()||r.name;if(!n){err(f,"ตั้งชื่อหมุดสั้น ๆ ก่อน");f.n.focus();return}
  var d=f.getAttribute("data-pform"),o=all(),k=(f.querySelector("input[type=radio]:checked")||{}).value||"other";
  o[d]=o[d]||[];o[d].push({id:Date.now().toString(36),label:n.slice(0,60),url:r.url,k:k,stop:f.s.value,note:f.t.value.trim().slice(0,120)});
  if(!save(o)){err(f,"บันทึกไม่ได้ พื้นที่ในเครื่องอาจเต็ม");return}
  rerender(d,true);
});
window.PINS={section:section,tools:tools,parse:parse};
})();
