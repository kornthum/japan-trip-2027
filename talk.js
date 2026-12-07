/* v10 · เครื่องแปลภาษาสองฝั่ง ไทย ↔ ญี่ปุ่น
   ฟังเสียง: Web Speech API (Safari ส่งเสียงไปให้ Apple แปลงเป็นข้อความ)
   แปล: Lambda ในบัญชี AWS ของเรา → Amazon Translate (ไม่มีคีย์ในเบราว์เซอร์)
   อ่านออกเสียง: speechSynthesis ในเครื่อง */
(function(){
"use strict";
var API="https://nymo4msrcq2g2pi45vcotpod2q0lvlxj.lambda-url.ap-southeast-1.on.aws/";
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
var TTS=window.speechSynthesis;
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var SIDE={
  th:{lang:"th-TH",code:"th",other:"ja",
      t:{you:"คุณพูด",idle:"แตะปุ่มแล้วพูดภาษาไทย",listen:"กำลังฟัง… แตะอีกครั้งเมื่อพูดจบ",speak:"พูด",type:"พิมพ์",send:"แปล",ph:"พิมพ์ภาษาไทย",wait:"กำลังแปล…",again:"ฟังซ้ำ",
         nomic:"เครื่องนี้ฟังเสียงไม่ได้ ใช้ปุ่มพิมพ์แทน",denied:"ยังไม่ได้อนุญาตไมโครโฟน ใช้ปุ่มพิมพ์แทน หรือเปิดสิทธิ์ใน Settings",heard:"ไม่ได้ยินเสียง ลองใหม่อีกครั้ง",
         off:"ไม่มีสัญญาณเน็ต แปลไม่ได้ ใช้การ์ดประโยคในหน้าเครื่องมือแทน",err:"แปลไม่สำเร็จ ลองอีกครั้ง",cap:"วันนี้แปลครบโควตาแล้ว (กันค่าใช้จ่ายบานปลาย)",long:"ข้อความยาวเกินไป แบ่งพูดเป็นช่วงสั้นๆ"}},
  ja:{lang:"ja-JP",code:"ja",other:"th",
      t:{you:"あなた",idle:"ボタンを押して日本語で話してください",listen:"聞いています… 終わったらもう一度押してください",speak:"話す",type:"入力",send:"翻訳",ph:"日本語で入力",wait:"翻訳中…",again:"もう一度",
         nomic:"音声入力が使えません。入力ボタンを使ってください",denied:"マイクが許可されていません。入力ボタンを使ってください",heard:"聞き取れませんでした。もう一度どうぞ",
         off:"オフラインのため翻訳できません",err:"翻訳できませんでした。もう一度どうぞ",cap:"本日の翻訳上限に達しました",long:"長すぎます。短く区切ってください"}}
};
var st={busy:false,rec:null,recSide:null,last:{th:"",ja:""},auto:true};
try{st.auto=localStorage.getItem("t27.talkAuto")!=="0"}catch(e){}
var root=null,voices={};

function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var IC={
  mic:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  kb:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="3"/><path d="M7 10h.01M11 10h.01M15 10h.01M7 14h10"/></svg>',
  play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>',
  x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};

function half(k){
  var t=SIDE[k].t;
  return '<section class="tk-h tk-'+k+'" data-side="'+k+'" lang="'+SIDE[k].code+'">'+
    '<div class="tk-out" aria-live="polite"><p class="tk-big" data-big></p><p class="tk-src" data-src></p><p class="tk-hint" data-hint>'+esc(t.idle)+'</p></div>'+
    '<form class="tk-type" data-form hidden><label class="sr" for="tk-in-'+k+'">'+esc(t.ph)+'</label><input id="tk-in-'+k+'" data-in type="text" maxlength="300" autocomplete="off" enterkeyhint="send" placeholder="'+esc(t.ph)+'"><button class="tk-send" type="submit">'+esc(t.send)+'</button></form>'+
    '<div class="tk-bar">'+
      '<button type="button" class="tk-round" data-act="type" aria-label="'+esc(t.type)+'">'+IC.kb+'</button>'+
      '<button type="button" class="tk-mic" data-act="mic" aria-pressed="false">'+IC.mic+'<span>'+esc(t.speak)+'</span></button>'+
      '<button type="button" class="tk-round" data-act="again" aria-label="'+esc(t.again)+'" disabled>'+IC.play+'</button>'+
    '</div></section>';
}
function build(){
  root=document.createElement("div");root.className="tk";root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");root.setAttribute("aria-label","แปลภาษา ไทย ญี่ปุ่น");
  root.innerHTML=half("ja")+
    '<div class="tk-mid"><button type="button" class="tk-close" data-act="close" aria-label="ปิดเครื่องแปล">'+IC.x+'</button>'+
    '<span class="tk-pair">ไทย ⇄ 日本語</span>'+
    '<label class="tk-auto"><input type="checkbox" data-act="auto"'+(st.auto?" checked":"")+'><span>อ่านออกเสียง</span></label></div>'+
    half("th");
  document.body.appendChild(root);
  root.addEventListener("click",onClick);
  root.addEventListener("submit",onSubmit);
  root.addEventListener("change",function(e){if(e.target.getAttribute("data-act")==="auto"){st.auto=e.target.checked;try{localStorage.setItem("t27.talkAuto",st.auto?"1":"0")}catch(x){}}});
  root.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
  if(!SR)["th","ja"].forEach(function(k){hint(k,SIDE[k].t.nomic);showType(k,false)});
}
function $s(k,sel){return root.querySelector('.tk-'+k+' '+sel)}
function hint(k,msg,warn){var h=$s(k,"[data-hint]");h.textContent=msg||"";h.classList.toggle("warn",!!warn)}

function onClick(e){
  var b=e.target.closest&&e.target.closest("[data-act]");if(!b||b.tagName==="INPUT")return;
  var a=b.getAttribute("data-act"),sec=b.closest("[data-side]"),k=sec&&sec.getAttribute("data-side");
  if(a==="close")return close();
  if(a==="mic")return toggleMic(k);
  if(a==="type")return showType(k,true);
  if(a==="again")return say(k==="th"?"th":"ja",k==="th"?st.last.th:st.last.ja);
}
function showType(k,focus){
  var f=$s(k,"[data-form]");f.hidden=false;if(focus){var i=$s(k,"[data-in]");try{i.focus()}catch(e){}}
}
function onSubmit(e){
  e.preventDefault();var sec=e.target.closest("[data-side]"),k=sec.getAttribute("data-side"),i=$s(k,"[data-in]"),v=i.value.trim();
  if(!v)return;i.value="";try{i.blur()}catch(x){}translate(k,v);
}

/* ---------- ฟังเสียง ---------- */
function toggleMic(k){
  if(!SR){hint(k,SIDE[k].t.nomic,true);showType(k,true);return}
  if(st.rec){var same=st.recSide===k;try{st.rec.stop()}catch(e){}if(same)return}
  if(TTS)try{TTS.cancel()}catch(e){}
  var r=new SR();r.lang=SIDE[k].lang;r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
  var finalTx="",gotAny=false,errd=false;
  st.rec=r;st.recSide=k;setMic(k,true);hint(k,SIDE[k].t.listen);$s(k,"[data-src]").textContent="";
  r.onresult=function(ev){var s="";finalTx="";for(var i=0;i<ev.results.length;i++){s+=ev.results[i][0].transcript;if(ev.results[i].isFinal)finalTx+=ev.results[i][0].transcript}gotAny=true;$s(k,"[data-src]").textContent=s;if(!finalTx)finalTx=s};
  r.onerror=function(ev){errd=true;var t=SIDE[k].t;hint(k,ev.error==="not-allowed"||ev.error==="service-not-allowed"?t.denied:ev.error==="no-speech"?t.heard:t.err,true);if(ev.error==="not-allowed"||ev.error==="service-not-allowed")showType(k,false)};
  r.onend=function(){if(st.rec===r){st.rec=null;st.recSide=null}setMic(k,false);var v=(finalTx||"").trim();if(v)translate(k,v);else if(!errd&&!gotAny)hint(k,SIDE[k].t.heard,true)};
  try{r.start()}catch(e){st.rec=null;setMic(k,false);hint(k,SIDE[k].t.err,true)}
}
function setMic(k,on){var b=$s(k,'[data-act="mic"]');b.setAttribute("aria-pressed",on?"true":"false");b.classList.toggle("on",on);root.classList.toggle("tk-busy-"+k,on)}

/* ---------- แปล ---------- */
function translate(k,text){
  var o=SIDE[k].other,me=SIDE[k].t,them=SIDE[o].t;
  if(text.length>300){hint(k,me.long,true);return}
  if(!navigator.onLine){hint(k,me.off,true);return}
  $s(k,"[data-src]").textContent=text;$s(k,"[data-big]").textContent="";hint(k,"");
  $s(o,"[data-big]").textContent="";$s(o,"[data-src]").textContent="";hint(o,them.wait);
  root.setAttribute("data-from",k);
  var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},12000);
  fetch(API,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({text:text,from:SIDE[k].code,to:SIDE[o].code}),signal:ctl?ctl.signal:undefined})
  .then(function(r){return r.json().then(function(j){return{ok:r.ok,s:r.status,j:j}})})
  .then(function(x){
    clearTimeout(tm);
    if(!x.ok){var m=x.s===429?"cap":x.s===413?"long":"err";hint(k,me[m],true);hint(o,"");return}
    var out=x.j.text||"";
    $s(o,"[data-big]").textContent=out;hint(o,"");
    $s(k,"[data-big]").textContent="";
    st.last[o]=out;$s(o,'[data-act="again"]').disabled=false;
    pulse(o);
    if(st.auto)say(o,out);
  }).catch(function(){clearTimeout(tm);hint(k,navigator.onLine?me.err:me.off,true);hint(o,"")});
}
function pulse(k){if(RM)return;var el=$s(k,".tk-out");el.classList.remove("pop");void el.offsetWidth;el.classList.add("pop")}

/* ---------- อ่านออกเสียง ---------- */
function pickVoice(lang){
  if(voices[lang])return voices[lang];
  var vs=TTS?TTS.getVoices():[],p=lang.slice(0,2),best=null;
  for(var i=0;i<vs.length;i++){var l=(vs[i].lang||"").replace("_","-");if(l===lang){best=vs[i];break}if(!best&&l.indexOf(p)===0)best=vs[i]}
  return voices[lang]=best;
}
function say(k,text){
  if(!TTS||!text)return;
  try{TTS.cancel();var u=new SpeechSynthesisUtterance(text);u.lang=SIDE[k].lang;var v=pickVoice(SIDE[k].lang);if(v)u.voice=v;u.rate=k==="ja"?.92:1;TTS.speak(u)}catch(e){}
}
if(TTS&&TTS.addEventListener)TTS.addEventListener("voiceschanged",function(){voices={}});

/* ---------- เปิด/ปิด ---------- */
function open(){
  if(!root)build();
  root.hidden=false;document.documentElement.classList.add("tk-open");
  if(!navigator.onLine){hint("th",SIDE.th.t.off,true)}
}
function close(){
  if(st.rec)try{st.rec.abort()}catch(e){}
  if(TTS)try{TTS.cancel()}catch(e){}
  if(root)root.hidden=true;document.documentElement.classList.remove("tk-open");
  if(location.hash==="#/talk")location.hash="#/tools";
}
function sync(){if(location.hash==="#/talk")open();else if(root&&!root.hidden)close()}
window.addEventListener("hashchange",sync);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",sync);else sync();
window.__talk={open:open,close:close,translate:function(k,t){if(!root)build();translate(k,t)}};
})();
