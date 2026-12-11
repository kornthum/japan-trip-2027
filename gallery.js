/* v11 · แกลเลอรีความทรงจำ (ส่วนตัว เฉพาะเราสองคน)
   ภาพเก็บใน S3 ที่ปิดสาธารณะ · เบราว์เซอร์ได้แค่ลิงก์ชั่วคราว (1 ชม.) หลังใส่รหัสถูก
   ย่อภาพในเครื่องก่อนส่ง (ขนาดเว็บ 2048px + ภาพเล็ก 480px) และส่งไฟล์ต้นฉบับเต็มเก็บไว้ด้วย */
(function(){
"use strict";
var API=(window.GAL_API||"").replace(/\/$/,"");
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var $=function(s,r){return (r||document).querySelector(s)};
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var LS={get:function(k,d){try{var v=localStorage.getItem("t27g."+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{if(v==null)localStorage.removeItem("t27g."+k);else localStorage.setItem("t27g."+k,JSON.stringify(v))}catch(e){}}};
var WHO={heart:"Heart",partner:"แฟน"};
var DAYN={14:"โตเกียว",15:"ฟูจิ",16:"ชินจูกุ",17:"GALA",18:"Disney",19:"ฮาราจูกุ",20:"กินซ่า · โอไดบะ",21:"วันกลับ"};

var S={tok:LS.get("tok",null),who:LS.get("who",null),photos:null,at:0,loading:null,err:""};
if(S.tok&&S.tok.exp*1000<Date.now()){S.tok=null;LS.set("tok",null)}

/* ---------- API ---------- */
function api(path,body){
  if(!API)return Promise.reject(new Error("noapi"));
  var h={"content-type":"application/json"};if(S.tok)h.authorization="Bearer "+S.tok.token;
  return fetch(API+path,{method:"POST",headers:h,body:JSON.stringify(body||{})}).then(function(r){
    return r.json().catch(function(){return{}}).then(function(j){
      if(r.status===401&&path!=="/login"){logout();throw new Error("login")}
      if(!r.ok){var e=new Error(j.error||("http"+r.status));e.status=r.status;throw e}
      return j})});
}
function logout(){S.tok=null;S.photos=null;LS.set("tok",null);if(isMem())rerender()}
function load(force){
  if(!S.tok)return Promise.resolve();
  if(!force&&S.photos&&Date.now()-S.at<45*60e3)return Promise.resolve();
  if(S.loading)return S.loading;
  S.loading=api("/list").then(function(j){S.photos=j.photos||[];S.at=Date.now();S.err="";sortAll()}).catch(function(e){S.err=e.message}).then(function(){S.loading=null});
  return S.loading;
}
function sortAll(){S.photos.sort(function(a,b){return (a.taken||0)-(b.taken||0)||(a.id<b.id?-1:1)})}

/* ---------- ข้อมูลทริป: วัน/สถานที่ ---------- */
function dayObj(d){for(var i=0;i<DAYS.length;i++)if(DAYS[i].d===d)return DAYS[i];return null}
function stopById(id){for(var i=0;i<DAYS.length;i++)for(var k=0;k<DAYS[i].stops.length;k++)if(DAYS[i].stops[k].id===id)return DAYS[i].stops[k];return null}
function placeName(p){if(!p.place)return"ที่อื่น ๆ";var s=stopById(p.place);return s?s.n:p.place}
function jstParts(ms){var d=new Date(ms+9*3600e3);return{y:d.getUTCFullYear(),m:d.getUTCMonth()+1,d:d.getUTCDate(),hh:d.getUTCHours(),mm:d.getUTCMinutes()}}
function p2(n){return(n<10?"0":"")+n}
function autoDay(ms){if(!ms)return 0;var j=jstParts(ms);if(j.y===2027&&j.m===2){if(j.d===13)return 14;if(j.d>=14&&j.d<=21)return j.d}return 0}
function km(a,b,c,d){var R=6371,x=(c-a)*Math.PI/180,y=(d-b)*Math.PI/180,s=Math.sin(x/2)*Math.sin(x/2)+Math.cos(a*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin(y/2)*Math.sin(y/2);return 2*R*Math.asin(Math.sqrt(s))}
function autoPlace(day,ms,lat,lng){
  var D=dayObj(day);if(!D)return"";
  var st=D.stops.filter(function(s){return s.ll&&s.ll.length===2});
  if(lat!=null&&lng!=null&&st.length){var best=null,bd=1e9;st.forEach(function(s){var k=km(lat,lng,s.ll[0],s.ll[1]);if(k<bd){bd=k;best=s}});if(best&&bd<2.5)return best.id}
  if(ms){var c=null;D.stops.forEach(function(s){var t=Date.parse(D.date+"T"+s.h+":00+09:00");if(t<=ms+15*60e3)c=s});return(c||D.stops[0]).id}
  return"";
}
function byDay(){var m={};(S.photos||[]).forEach(function(p){var d=p.day||0;(m[d]=m[d]||[]).push(p)});return m}

/* ---------- EXIF (เวลา + GPS) จาก JPEG ---------- */
function readExif(file){
  return file.slice(0,256*1024).arrayBuffer().then(function(buf){
    var v=new DataView(buf),o={};if(v.byteLength<4||v.getUint16(0)!==0xFFD8)return o;
    var i=2;while(i+4<v.byteLength){var mk=v.getUint16(i),len=v.getUint16(i+2);
      if(mk===0xFFE1&&v.getUint32(i+4)===0x45786966){parseTiff(v,i+10,o);break}
      if((mk&0xFF00)!==0xFF00)break;i+=2+len}
    return o}).catch(function(){return{}});
}
function parseTiff(v,t,o){
  var le=v.getUint16(t)===0x4949;
  function u16(p){return v.getUint16(p,le)}function u32(p){return v.getUint32(p,le)}
  function str(p,n){var s="";for(var k=0;k<n;k++){var c=v.getUint8(p+k);if(!c)break;s+=String.fromCharCode(c)}return s}
  function ifd(off,cb){var p=t+off;if(p+2>v.byteLength)return;var n=u16(p);for(var k=0;k<n;k++){var e=p+2+k*12;if(e+12>v.byteLength)return;cb(u16(e),u16(e+2),u32(e+4),e+8)}}
  function val(type,cnt,vp){var p=(type===2&&cnt>4)||(type===5||type===10)?t+u32(vp):vp;return p}
  function rat(p,n){var a=[];for(var k=0;k<n;k++){var d=u32(p+k*8+4);a.push(d?u32(p+k*8)/d:0)}return a}
  var exifOff=0,gpsOff=0;
  try{
    ifd(u32(t+4),function(tag,type,cnt,vp){if(tag===0x8769)exifOff=u32(vp);if(tag===0x8825)gpsOff=u32(vp)});
    if(exifOff)ifd(exifOff,function(tag,type,cnt,vp){
      if(tag===0x9003)o.dt=str(val(type,cnt,vp),cnt);
      if(tag===0x9011)o.off=str(val(type,cnt,vp),cnt)});
    if(gpsOff){var g={};ifd(gpsOff,function(tag,type,cnt,vp){
      if(tag===1)g.latR=String.fromCharCode(v.getUint8(vp));if(tag===3)g.lngR=String.fromCharCode(v.getUint8(vp));
      if(tag===2)g.lat=rat(val(type,cnt,vp),3);if(tag===4)g.lng=rat(val(type,cnt,vp),3)});
      if(g.lat&&g.lng){var la=g.lat[0]+g.lat[1]/60+g.lat[2]/3600,ln=g.lng[0]+g.lng[1]/60+g.lng[2]/3600;if(g.latR==="S")la=-la;if(g.lngR==="W")ln=-ln;if(la||ln){o.lat=+la.toFixed(6);o.lng=+ln.toFixed(6)}}}
  }catch(e){}
  if(o.dt){var m=o.dt.match(/^(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)/);if(m){var off=/^[+-]\d\d:\d\d$/.test(o.off||"")?o.off:"+09:00";var ms=Date.parse(m[1]+"-"+m[2]+"-"+m[3]+"T"+m[4]+":"+m[5]+":"+m[6]+off);if(!isNaN(ms))o.taken=ms}}
}

/* ---------- ย่อภาพในเครื่อง ---------- */
function loadImg(file){return new Promise(function(res,rej){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){res({im:im,u:u})};im.onerror=function(){URL.revokeObjectURL(u);rej(new Error("decode"))};im.src=u})}
function scaleTo(im,max,q){
  var w=im.naturalWidth,h=im.naturalHeight,k=Math.min(1,max/Math.max(w,h)),cw=Math.max(1,Math.round(w*k)),ch=Math.max(1,Math.round(h*k));
  var c=document.createElement("canvas");c.width=cw;c.height=ch;var x=c.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(im,0,0,cw,ch);
  return new Promise(function(res,rej){c.toBlob(function(b){b?res(b):rej(new Error("encode"))},"image/jpeg",q)});
}
function typeOf(f){var t=(f.type||"").toLowerCase();if(t)return t==="image/jpg"?"image/jpeg":t;var n=(f.name||"").toLowerCase();if(/\.jpe?g$/.test(n))return"image/jpeg";if(/\.heic$/.test(n))return"image/heic";if(/\.png$/.test(n))return"image/png";return"image/jpeg"}
function postS3(p,blob){var fd=new FormData();Object.keys(p.fields).forEach(function(k){fd.append(k,p.fields[k])});fd.append("file",blob);
  return fetch(p.url,{method:"POST",body:fd}).then(function(r){if(!r.ok)throw new Error("s3_"+r.status)})}

/* ---------- อัปโหลด ---------- */
var U=null; // {items:[{file,thumbUrl,state,pct}], day:"auto"|n, done, fail}
function openUpload(files,day){
  files=[].slice.call(files||[]).filter(function(f){return /^image\//.test(typeOf(f))});
  if(!files.length)return;
  U={items:files.map(function(f){return{file:f,state:"wait",u:URL.createObjectURL(f)}}),day:day||"auto",run:false,done:0,fail:0};
  Promise.all(U.items.map(function(it){return readExif(it.file).then(function(x){it.x=x;it.taken=x.taken||it.file.lastModified||Date.now()})})).then(function(){drawUpload()});
  drawUpload();
}
function itDay(it){return U.day==="auto"?autoDay(it.taken):+U.day}
function drawUpload(){
  var el=$("#gu");if(!el){el=document.createElement("div");el.id="gu";el.className="gu";document.body.appendChild(el)}
  if(!U){el.hidden=true;el.innerHTML="";document.body.classList.remove("g-lock");return}
  el.hidden=false;document.body.classList.add("g-lock");
  var n=U.items.length,ok=U.done,run=U.run,fin=run&&ok+U.fail===n;
  var days={},gps=0;U.items.forEach(function(it){if(!it.x)return;var d=itDay(it);days[d]=(days[d]||0)+1;if(it.x.lat!=null)gps++});
  var dk=Object.keys(days),dtxt=dk.length===0?"กำลังอ่านข้อมูลภาพ…":dk.map(function(d){return(+d?d+" ก.พ.":"อื่น ๆ")+(dk.length>1?" ("+days[d]+")":"")}).join(" · ");
  var h='<div class="gu-dim" data-gx></div><div class="gu-sh" role="dialog" aria-modal="true" aria-labelledby="gu-t"><div class="gu-grab"></div>'+
   '<h2 id="gu-t">'+(fin?(U.fail?"อัปโหลดแล้ว "+ok+" จาก "+n+" ภาพ":"อัปโหลดครบ "+n+" ภาพแล้ว"):"เพิ่ม "+n+" ภาพ")+'</h2>'+
   '<p class="gu-s">'+(fin?(U.fail?"มี "+U.fail+" ภาพที่ส่งไม่สำเร็จ แตะ ลองใหม่ ได้เลย":"เก็บไว้ในแกลเลอรีของเราแล้ว"):run?"อัปโหลดแล้ว "+ok+" จาก "+n+" · เปิดหน้านี้ไว้จนกว่าจะเสร็จ":"ระบบจัดวันและสถานที่ให้จากข้อมูลในรูป")+'</p><div class="gu-th">';
  U.items.forEach(function(it,i){h+='<div class="gu-i '+it.state+'"><img src="'+it.u+'" alt="">'+(it.state==="ok"?'<span class="gu-ok" aria-label="เสร็จ">✓</span>':it.state==="up"?'<span class="gu-pr"><i></i></span>':it.state==="err"?'<span class="gu-er" aria-label="ไม่สำเร็จ">!</span>':'')+'</div>'});
  h+='</div><div class="gu-kv"><label><span>วันที่</span><select id="gu-day"'+(run?" disabled":"")+'><option value="auto"'+(U.day==="auto"?" selected":"")+'>อัตโนมัติ · '+esc(dtxt)+'</option>';
  DAYS.forEach(function(D){h+='<option value="'+D.d+'"'+(String(U.day)===String(D.d)?" selected":"")+'>'+D.d+' ก.พ. · '+esc(DAYN[D.d]||D.title)+'</option>'});
  h+='<option value="0"'+(String(U.day)==="0"?" selected":"")+'>อื่น ๆ (ไม่ใช่วันในทริป)</option></select></label>'+
   '<div><span>สถานที่</span><b>'+(U.items[0]&&U.items[0].x?(gps?"จาก GPS ในรูป ("+gps+"/"+n+")":"จากเวลาในรูปเทียบกับแผน"):"…")+'</b></div>'+
   '<div><span>เก็บไฟล์ต้นฉบับเต็ม</span><b>เปิดอยู่</b></div></div>';
  if(fin)h+='<div class="gu-b">'+(U.fail?'<button class="g-btn" data-gretry>ลองใหม่ '+U.fail+' ภาพ</button>':'')+'<button class="g-btn'+(U.fail?' ghost':'')+'" data-gx>เสร็จแล้ว</button></div>';
  else if(run)h+='<div class="gu-b"><button class="g-btn wait" disabled>กำลังอัปโหลด…</button></div>';
  else h+='<div class="gu-b"><button class="g-btn ghost" data-gx>ยกเลิก</button><button class="g-btn" data-gup>อัปโหลด '+n+' ภาพ</button></div>';
  el.innerHTML=h+'</div>';
}
function closeUpload(){if(U&&U.run&&U.done+U.fail<U.items.length)return;if(U)U.items.forEach(function(it){URL.revokeObjectURL(it.u)});U=null;drawUpload();rerender()}
function startUpload(){
  if(!U||U.run)return;U.run=true;U.done=U.items.filter(function(i){return i.state==="ok"}).length;U.fail=0;
  var q=U.items.filter(function(i){return i.state!=="ok"});q.forEach(function(i){i.state="wait"});drawUpload();
  var idx=0;
  function next(){if(idx>=q.length)return Promise.resolve();var it=q[idx++];return one(it).then(function(){U.done++},function(){it.state="err";U.fail++}).then(function(){drawUpload();return next()})}
  Promise.all([next(),next()]).then(function(){rerender()});
}
function one(it){
  it.state="up";drawUpload();var t=typeOf(it.file),x=it.x||{},day=itDay(it),sig,img;
  return api("/sign",{types:[t]}).then(function(j){sig=j.items[0];return loadImg(it.file)}).then(function(r){img=r;
    return Promise.all([scaleTo(img.im,2048,.86),scaleTo(img.im,480,.8)])}).then(function(b){
    var w=img.im.naturalWidth,h=img.im.naturalHeight;URL.revokeObjectURL(img.u);
    return Promise.all([postS3(sig.post.web,b[0]),postS3(sig.post.th,b[1]),postS3(sig.post.orig,it.file)]).then(function(){return{w:w,h:h}})}).then(function(d){
    var meta={taken:it.taken,day:day,place:autoPlace(day,it.taken,x.lat,x.lng),w:d.w,h:d.h,bytes:it.file.size,ext:sig.ext};
    if(x.lat!=null){meta.lat=x.lat;meta.lng=x.lng}
    return api("/save",{id:sig.id,meta:meta})}).then(function(j){it.state="ok";if(S.photos){S.photos.push(j.photo);sortAll()}});
}

/* ---------- หน้าจอ ---------- */
function isMem(){return /^#\/mem/.test(location.hash)}
function rerender(){if(isMem())window.dispatchEvent(new HashChangeEvent("hashchange"))}
function ph(p,cls,big){return'<button class="g-ph '+(cls||"")+'" data-gp="'+esc(p.id)+'" aria-label="ดูภาพ '+esc(placeName(p))+'"><img loading="lazy" src="'+esc(big?p.web:p.th)+'" alt="">'+(p.fav?'<span class="g-fv" aria-hidden="true">♥</span>':'')+'</button>'}
function viewLogin(){
  var who=S.who||"heart";
  return'<section class="g-login"><div class="g-pol"><div class="g-pc a">'+(V9.cover?V9.cover(15):"")+'</div><div class="g-pc b">'+(V9.cover?V9.cover(14):"")+'</div></div>'+
   '<h1>ความทรงจำของเรา<br>ญี่ปุ่น 2027</h1><p>แกลเลอรีส่วนตัวของเราสองคน</p>'+
   '<form id="g-lf" class="g-lf" autocomplete="on"><div class="g-who" role="radiogroup" aria-label="ใครกำลังใช้เครื่องนี้"><button type="button" role="radio" data-gwho="heart" aria-checked="'+(who==="heart")+'">Heart</button><button type="button" role="radio" data-gwho="partner" aria-checked="'+(who==="partner")+'">แฟน</button></div>'+
   '<label class="g-fld"><span>รหัสผ่านของเรา</span><input id="g-pw" name="password" type="password" autocomplete="current-password" autocapitalize="none" spellcheck="false" required></label>'+
   '<p class="g-err" id="g-le" role="alert">'+(API?"":"ยังไม่ได้เชื่อมที่เก็บภาพ")+'</p><button class="g-btn" type="submit">เข้าแกลเลอรี</button><p class="g-hint">เครื่องนี้จะจำไว้ 90 วัน ไม่ต้องพิมพ์ใหม่ทุกครั้ง</p></form></section>';
}
function viewHome(){
  if(!S.photos)return'<section class="g-wrap"><div class="g-top"><div><small>14–21 ก.พ. 2027</small><h1>ความทรงจำ</h1></div></div>'+(S.err?'<div class="g-card"><p>โหลดภาพไม่สำเร็จ ตรวจสัญญาณเน็ตแล้วลองใหม่</p><button class="g-btn" data-greload>ลองใหม่</button></div>':'<div class="g-skel"><i></i><i></i><i></i><i></i></div>')+'</section>';
  var all=S.photos,m=byDay(),favs=all.filter(function(p){return p.fav}),hero=favs.length?favs[Math.floor(Date.now()/864e5)%favs.length]:all[all.length-1];
  var h='<section class="g-wrap"><div class="g-top"><div><small>14–21 ก.พ. 2027 · '+all.length+' ภาพ</small><h1>ความทรงจำ</h1></div>'+addBtn()+'</div>';
  if(!all.length)return h+'<div class="g-card g-empty"><h2>ยังไม่มีภาพ</h2><p>เริ่มเพิ่มภาพแรกของทริปได้เลย ระบบจะจัดเข้าแต่ละวันให้เอง</p><label class="g-btn">เลือกภาพจากอัลบั้ม<input type="file" accept="image/*" multiple data-gfile hidden></label></div>'+foot()+'</section>';
  h+='<button class="g-hero" data-gp="'+esc(hero.id)+'"><img src="'+esc(hero.web)+'" alt=""><span class="g-tag">'+(hero.fav?"ภาพโปรดของเรา":"ภาพล่าสุด")+'</span><span class="g-ov"><b>'+esc(hero.cap||placeName(hero))+'</b><span>'+whenTxt(hero)+'</span></span></button><div class="g-days">';
  DAYS.forEach(function(D){h+=dayCard(D.d,m[D.d]||[])});
  if(m[0])h+=dayCard(0,m[0]);
  return h+'</div>'+foot()+'</section>';
}
function addBtn(day){return'<label class="g-fab" aria-label="เพิ่มภาพ"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><input type="file" accept="image/*" multiple data-gfile'+(day!=null?' data-gday="'+day+'"':'')+' hidden></label>'}
function foot(){return'<p class="g-foot">ภาพเก็บแบบส่วนตัว เปิดได้เฉพาะคนที่มีรหัส · ใช้ในชื่อ '+esc(WHO[S.tok&&S.tok.who]||"")+' · <button class="g-link" data-gout>ออกจากระบบเครื่องนี้</button></p>'}
function dayCard(d,arr){
  var lbl=d?d+" ก.พ. · "+(DAYN[d]||""):"อื่น ๆ";
  if(!arr.length)return'<a class="g-day empty" href="#/mem/d/'+d+'"><span class="g-m"><span>ยังไม่มีภาพ</span></span><b>'+esc(lbl)+'</b><small>แตะเพื่อเพิ่ม</small></a>';
  var pick=arr.filter(function(p){return p.fav}).concat(arr.filter(function(p){return!p.fav})).slice(0,3),pl={};arr.forEach(function(p){pl[p.place||"-"]=1});
  return'<a class="g-day" href="#/mem/d/'+d+'"><span class="g-m n'+pick.length+'">'+pick.map(function(p){return'<img loading="lazy" src="'+esc(p.th)+'" alt="">'}).join("")+'</span><b>'+esc(lbl)+'</b><small>'+arr.length+' ภาพ · '+Object.keys(pl).length+' ที่</small></a>';
}
function whenTxt(p){if(!p.taken)return"";var j=jstParts(p.taken);return j.d+" ก.พ. · "+p2(j.hh)+":"+p2(j.mm)+(p.who?" · "+esc(WHO[p.who]||""):"")}
var dayFilter={};
function viewDay(d){
  if(!S.photos)return viewHome();
  var D=dayObj(d),arr=byDay()[d]||[],f=dayFilter[d]||"";
  var h='<section class="g-wrap"><a class="g-back" href="#/mem">‹ ความทรงจำ</a><div class="g-top"><div><small>'+(D?esc(D.wd)+" · ":"")+arr.length+' ภาพ</small><h1>'+(d?d+" ก.พ. · "+esc(D?D.title:""):"ภาพอื่น ๆ")+'</h1></div>'+addBtn(d)+'</div>';
  if(!arr.length)return h+'<div class="g-card g-empty"><h2>ยังไม่มีภาพของวันนี้</h2><p>เลือกภาพจากอัลบั้ม แล้วระบบจะจัดเข้าสถานที่ในแผนให้</p><label class="g-btn">เลือกภาพจากอัลบั้ม<input type="file" accept="image/*" multiple data-gfile data-gday="'+d+'" hidden></label></div>'+dayNav(d)+'</section>';
  var groups=[],gm={};
  (D?D.stops:[]).forEach(function(s){gm[s.id]={id:s.id,n:s.n,ps:[]};groups.push(gm[s.id])});
  arr.forEach(function(p){var k=p.place&&gm[p.place]?p.place:"_";if(!gm[k]){gm[k]={id:"_",n:"ที่อื่น ๆ",ps:[]};groups.push(gm[k])}gm[k].ps.push(p)});
  groups=groups.filter(function(g){return g.ps.length});
  if(groups.length>1){h+='<div class="g-chips" role="group" aria-label="กรองตามสถานที่"><button class="g-chip" data-gf="" aria-pressed="'+(!f)+'">ทุกที่</button>';groups.forEach(function(g){h+='<button class="g-chip" data-gf="'+esc(g.id)+'" data-gd="'+d+'" aria-pressed="'+(f===g.id)+'">'+esc(g.n)+'</button>'});h+='</div>'}
  var col=(window.V9&&V9.COL&&V9.COL[d])||"#ff9e8f";
  groups.forEach(function(g,gi){if(f&&f!==g.id)return;
    h+='<div class="g-place"><span class="g-pin" style="--c:'+col+'"><span>'+(gi+1)+'</span></span><b>'+esc(g.n)+'</b><small>'+g.ps.length+' ภาพ</small></div><div class="g-grid">';
    g.ps.forEach(function(p,i){h+=ph(p,(i%7===0&&g.ps.length>2)?"big":"",i%7===0&&g.ps.length>2)});
    h+='</div>';
    g.ps.filter(function(p){return p.cap}).slice(0,2).forEach(function(p){h+='<button class="g-note" data-gp="'+esc(p.id)+'">'+esc(p.cap)+'<small>— '+esc(WHO[p.who]||"")+' · '+whenTxt(p).split(" · ")[1]+'</small></button>'});
  });
  return h+dayNav(d)+'</section>';
}
function dayNav(d){if(!d)return"";var pv=d>14?d-1:null,nx=d<21?d+1:null;return'<nav class="g-pn">'+(pv?'<a href="#/mem/d/'+pv+'">← '+pv+' ก.พ.</a>':'<span></span>')+(nx?'<a href="#/mem/d/'+nx+'">'+nx+' ก.พ. →</a>':'<span></span>')+'</nav>'}

/* ---------- ดูภาพเต็มจอ ---------- */
var VW=null; // {list, i, confirmDel}
function openViewer(id){
  var p=find(id);if(!p)return;var d=p.day||0,list=(byDay()[d]||[]).slice(),f=dayFilter[d];
  if(isMem()&&/\/d\//.test(location.hash)&&f)list=list.filter(function(x){return(x.place&&x.place===f)||(f==="_"&&!stopById(x.place))});
  VW={list:list,i:Math.max(0,list.indexOf(p)),del:false,edit:false,last:document.activeElement};drawViewer();
}
function find(id){var a=S.photos||[];for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null}
function drawViewer(){
  var el=$("#gv");if(!el){el=document.createElement("div");el.id="gv";el.className="gv";document.body.appendChild(el)}
  if(!VW||!VW.list.length){el.hidden=true;el.innerHTML="";document.body.classList.remove("g-lock");if(VW&&VW.last&&VW.last.focus)try{VW.last.focus()}catch(e){}VW=null;return}
  el.hidden=false;document.body.classList.add("g-lock");
  var p=VW.list[VW.i],D=dayObj(p.day||0);
  var h='<div class="gv-in" role="dialog" aria-modal="true" aria-label="ดูภาพ"><div class="gv-bar"><button class="gv-x" data-gvx aria-label="ปิด">✕</button><span>'+(VW.i+1)+' / '+VW.list.length+'</span><button class="gv-fav'+(p.fav?" on":"")+'" data-gvfav aria-pressed="'+(!!p.fav)+'" aria-label="ภาพโปรด">♥</button></div>'+
   '<div class="gv-img"><img src="'+esc(p.web)+'" alt="'+esc(placeName(p))+'">'+(VW.i>0?'<button class="gv-nav l" data-gvp aria-label="ภาพก่อนหน้า">‹</button>':'')+(VW.i<VW.list.length-1?'<button class="gv-nav r" data-gvn aria-label="ภาพถัดไป">›</button>':'')+'</div>'+
   '<div class="gv-info"><p class="gv-meta"><b>'+esc(placeName(p))+'</b> · '+whenTxt(p)+'</p>'+
   '<label class="gv-cap"><span class="sr">คำบรรยาย</span><textarea id="gv-cap" rows="2" maxlength="500" placeholder="เขียนความรู้สึกตอนนั้นสั้น ๆ">'+esc(p.cap||"")+'</textarea></label>';
  if(VW.edit){
    h+='<div class="gv-edit"><label><span>วัน</span><select id="gv-day">';DAYS.forEach(function(x){h+='<option value="'+x.d+'"'+(x.d===p.day?" selected":"")+'>'+x.d+' ก.พ.</option>'});h+='<option value="0"'+(!p.day?" selected":"")+'>อื่น ๆ</option></select></label><label><span>สถานที่</span><select id="gv-pl">'+placeOpts(p.day||0,p.place)+'</select></label><button class="g-btn" data-gvsave>บันทึก</button></div>';
  }
  h+='<div class="gv-act"><button class="g-btn ghost" data-gvedit>'+(VW.edit?"ปิดการย้าย":"ย้ายวัน/ที่")+'</button><button class="g-btn ghost" data-gvorig>ไฟล์ต้นฉบับ</button><button class="g-btn ghost danger" data-gvdel>'+(VW.del?"แตะอีกครั้งเพื่อลบ":"ลบภาพนี้")+'</button></div></div></div>';
  el.innerHTML=h;
  var x=$("[data-gvx]",el);if(x&&!el.contains(document.activeElement))x.focus();
}
function placeOpts(d,cur){var D=dayObj(d),h='<option value="">ที่อื่น ๆ</option>';if(D)D.stops.forEach(function(s){h+='<option value="'+esc(s.id)+'"'+(s.id===cur?" selected":"")+'>'+esc(s.n)+'</option>'});return h}
function closeViewer(){if(!VW)return;var c=$("#gv-cap");if(c)saveCap(c);VW.list=[];drawViewer();rerender()}
function step(k){if(!VW)return;var c=$("#gv-cap");if(c)saveCap(c);var n=VW.i+k;if(n<0||n>=VW.list.length)return;VW.i=n;VW.del=false;VW.edit=false;drawViewer()}
function patch(p,body){body.id=p.id;return api("/update",body).then(function(j){var q=j.photo;Object.keys(q).forEach(function(k){p[k]=q[k]});if(!("cap" in q))delete p.cap;if(!q.fav)delete p.fav})}
function saveCap(t){if(!VW)return;var p=VW.list[VW.i],v=t.value.trim();if(v===(p.cap||""))return;p.cap=v;patch(p,{cap:v}).catch(function(){toast("บันทึกคำบรรยายไม่สำเร็จ")})}
function toast(m){var t=$("#gt");if(!t){t=document.createElement("div");t.id="gt";t.className="gt";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=m;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(function(){t.hidden=true},2600)}

/* ---------- เหตุการณ์ ---------- */
document.addEventListener("submit",function(e){
  if(e.target.id!=="g-lf")return;e.preventDefault();
  var pw=$("#g-pw").value,er=$("#g-le"),b=e.target.querySelector("[type=submit]");if(!pw)return;
  b.disabled=true;b.textContent="กำลังตรวจ…";er.textContent="";
  api("/login",{pass:pw,who:S.who||"heart"}).then(function(j){S.tok={token:j.token,exp:j.exp,who:j.who};LS.set("tok",S.tok);S.photos=null;pullKv();return load(true)}).then(rerender).catch(function(x){
    er.textContent=x.message==="wrong_pass"?"รหัสไม่ถูก ลองอีกครั้ง":x.message==="locked_today"?"ใส่รหัสผิดหลายครั้งเกินไป ลองใหม่พรุ่งนี้":"เชื่อมต่อไม่ได้ ตรวจสัญญาณเน็ตแล้วลองใหม่";b.disabled=false;b.textContent="เข้าแกลเลอรี"});
});
document.addEventListener("click",function(e){
  var t=e.target,c=function(s){return t.closest&&t.closest(s)};
  var w=c("[data-gwho]");if(w){S.who=w.getAttribute("data-gwho");LS.set("who",S.who);[].forEach.call(document.querySelectorAll("[data-gwho]"),function(b){b.setAttribute("aria-checked",b===w)});return}
  var gp=c("[data-gp]");if(gp&&!c("#gv")){openViewer(gp.getAttribute("data-gp"));return}
  var gf=c("[data-gf]");if(gf){var dd=+gf.getAttribute("data-gd")||+(location.hash.match(/d\/(\d+)/)||[0,0])[1];dayFilter[dd]=gf.getAttribute("data-gf");rerender();return}
  if(c("[data-greload]")){S.err="";load(true).then(rerender);rerender();return}
  if(c("[data-gout]")){logout();return}
  if(c("[data-gx]")){closeUpload();return}
  if(c("[data-gup]")){startUpload();return}
  if(c("[data-gretry]")){U.run=false;startUpload();return}
  if(c("[data-gvx]")){closeViewer();return}
  if(c("[data-gvp]")){step(-1);return}
  if(c("[data-gvn]")){step(1);return}
  if(!VW)return;var p=VW.list[VW.i];
  if(c("[data-gvfav]")){var nv=!p.fav;if(nv)p.fav=true;else delete p.fav;drawViewer();patch(p,{fav:nv}).catch(function(){toast("บันทึกไม่สำเร็จ")});return}
  if(c("[data-gvedit]")){VW.edit=!VW.edit;VW.del=false;drawViewer();return}
  if(c("[data-gvsave]")){var nd=+$("#gv-day").value,np=$("#gv-pl").value;patch(p,{day:nd,place:np}).then(function(){toast("ย้ายแล้ว");if(nd!==(VW.list[VW.i].day||0)){}VW.edit=false;drawViewer()}).catch(function(){toast("ย้ายไม่สำเร็จ")});return}
  if(c("[data-gvorig]")){var win=null;api("/orig",{id:p.id}).then(function(j){location.href=j.url}).catch(function(){toast("เปิดไฟล์ต้นฉบับไม่สำเร็จ")});return}
  if(c("[data-gvdel]")){if(!VW.del){VW.del=true;drawViewer();return}
    api("/delete",{id:p.id}).then(function(){S.photos=S.photos.filter(function(x){return x!==p});VW.list.splice(VW.i,1);if(VW.i>=VW.list.length)VW.i=VW.list.length-1;VW.del=false;toast("ลบแล้ว");drawViewer();if(!VW)rerender()}).catch(function(){toast("ลบไม่สำเร็จ")});return}
});
document.addEventListener("change",function(e){
  var t=e.target;
  if(t.hasAttribute&&t.hasAttribute("data-gfile")){var d=t.getAttribute("data-gday");openUpload(t.files,d!=null?(+d):"auto");t.value="";return}
  if(t.id==="gu-day"&&U){U.day=t.value==="auto"?"auto":+t.value;drawUpload();return}
  if(t.id==="gv-day"){$("#gv-pl").innerHTML=placeOpts(+t.value,"");return}
});
document.addEventListener("focusout",function(e){if(e.target.id==="gv-cap")saveCap(e.target)});
document.addEventListener("keydown",function(e){
  if(VW){if(e.key==="Escape")closeViewer();else if(e.target.tagName!=="TEXTAREA"&&e.target.tagName!=="SELECT"){if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)}
    if(e.key==="Tab"){var f=document.querySelectorAll("#gv button,#gv textarea,#gv select"),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}}
  else if(U&&e.key==="Escape")closeUpload();
});
var tx=null,ty=null;
document.addEventListener("touchstart",function(e){if(!VW||!e.target.closest||!e.target.closest(".gv-img")||e.touches.length!==1)return tx=null;tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
document.addEventListener("touchend",function(e){if(tx==null)return;var dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;tx=null;
  if(Math.abs(dy)>110&&Math.abs(dy)>Math.abs(dx)*1.5&&dy>0){closeViewer();return}
  if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.4)step(dx<0?1:-1)},{passive:true});

/* ---------- แชร์โน้ตและติ๊กรายการจองระหว่างสองเครื่อง ---------- */
var Q=LS.get("q",[]),pulling=false;
function rawGet(k,d){try{var v=localStorage.getItem("t27."+k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function rawSet(k,v){try{localStorage.setItem("t27."+k,JSON.stringify(v))}catch(e){}}
function kvSet(ns,key,val){Q=Q.filter(function(o){return!(o.ns===ns&&o.key===key)});Q.push({ns:ns,key:key,val:ns==="bk"?(val?"1":""):String(val||"")});LS.set("q",Q);flush()}
function flush(){
  if(!S.tok||!API||!Q.length||!navigator.onLine)return Promise.resolve();
  var o=Q[0];
  return api("/kv",{ns:o.ns,key:o.key,val:o.val}).then(function(st){Q=Q.filter(function(x){return x!==o});LS.set("q",Q);if(!Q.length)applyKv(st);return flush()}).catch(function(e){if(e.status===400){Q.shift();LS.set("q",Q)}});
}
function applyKv(st){
  var notes={},bk={};
  Object.keys(st.notes||{}).forEach(function(k){notes[k]=st.notes[k].v});
  Object.keys(st.bk||{}).forEach(function(k){bk[k]=true});
  Q.forEach(function(o){if(o.ns==="notes"){if(o.val)notes[o.key]=o.val;else delete notes[o.key]}if(o.ns==="bk"){if(o.val)bk[o.key]=true;else delete bk[o.key]}});
  var ch=JSON.stringify(notes)!==JSON.stringify(rawGet("notes",{}))||JSON.stringify(bk)!==JSON.stringify(rawGet("bk",{}));
  rawSet("notes",notes);rawSet("bk",bk);
  var a=document.activeElement;
  if(ch&&/^#\/(book|d\/\d+|trip)?$/.test(location.hash||"#/")&&!(a&&a.tagName==="TEXTAREA"))window.dispatchEvent(new HashChangeEvent("hashchange"));
}
function pullKv(){
  if(!S.tok||!API||pulling||!navigator.onLine)return;pulling=true;
  // ครั้งแรกที่เครื่องนี้เชื่อม: ส่งโน้ต/ติ๊กเดิมในเครื่องขึ้นไปก่อน ไม่ให้หาย
  if(!LS.get("seeded",false)){var n=rawGet("notes",{}),b=rawGet("bk",{});Object.keys(n).forEach(function(k){if(n[k])Q.push({ns:"notes",key:k,val:String(n[k]).slice(0,1000)})});Object.keys(b).forEach(function(k){if(b[k])Q.push({ns:"bk",key:k,val:"1"})});LS.set("q",Q);LS.set("seeded",true)}
  flush().then(function(){return fetch(API+"/kv",{headers:{authorization:"Bearer "+S.tok.token}})}).then(function(r){if(r.status===401){logout();return null}return r.ok?r.json():null}).then(function(st){if(st&&!Q.length)applyKv(st)}).catch(function(){}).then(function(){pulling=false});
}
window.addEventListener("online",function(){flush().then(pullKv)});
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")pullKv()});
setTimeout(pullKv,300);

/* ---------- เชื่อมกับ router ของ app.js ---------- */
window.G27={
  html:function(r){
    if(!S.tok)return viewLogin();
    var m=r.match(/^\/mem\/d\/(\d+)$/);
    if(!S.photos&&!S.loading&&!S.err)load().then(rerender);
    return m?viewDay(+m[1]):viewHome();
  },
  after:function(){if(S.tok&&S.photos&&Date.now()-S.at>45*60e3)load(true).then(rerender)},
  token:function(){return S.tok&&S.tok.exp*1000>Date.now()?S.tok.token:null},
  who:function(){return S.tok?S.tok.who:null},
  api:api,
  kvSet:kvSet
};
})();
