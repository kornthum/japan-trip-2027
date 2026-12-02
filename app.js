(function(){
"use strict";
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var vh=function(){return window.innerHeight||document.documentElement.clientHeight};

/* ---------- countdown ---------- */
var T0=new Date("2027-02-13T23:45:00+07:00").getTime(),DIS=new Date("2026-12-18T12:00:00+07:00").getTime();
function tick(){var n=Date.now(),s=Math.max(0,Math.floor((T0-n)/1000));
 $("#cd").textContent=Math.floor(s/86400);$("#ch").textContent=Math.floor(s%86400/3600);$("#cm").textContent=Math.floor(s%3600/60);$("#cs").textContent=s%60;
 var x=DIS-n,a=$("#disneyAlert");
 if(x>0){a.textContent="ตั๋วดิสนีย์แลนด์เปิดขายอีก "+Math.floor(x/86400000)+" วัน "+Math.floor(x%86400000/3600000)+" ชม. (18 ธ.ค. 12:00 เวลาไทย)"}else a.textContent=""}
tick();setInterval(tick,1000);

/* ---------- reveal ---------- */
var rvEls=$$(".lede,.stay,.stop,.stopfig,.note,.ql li,.fl>div");
var pending=[];
if(!reduce){rvEls.forEach(function(el){el.classList.add("rv");pending.push(el)})}
function reveal(){var H=vh();pending=pending.filter(function(el){var r=el.getBoundingClientRect();if(r.top<H*.94){el.classList.add("in");return false}return true})}

/* ---------- quest ---------- */
var store={};try{store=JSON.parse(localStorage.getItem("jp27v3")||"{}")}catch(e){}
function qcount(){var n=$$("input[data-q]").filter(function(i){return i.checked}).length;$("#qcount").textContent="· เสร็จแล้ว "+n+"/"+$$("input[data-q]").length}
$$("input[data-q]").forEach(function(i){var li=i.closest("li");i.checked=!!store[i.dataset.q];li.classList.toggle("done",i.checked);
 i.addEventListener("change",function(){store[i.dataset.q]=i.checked?1:0;li.classList.toggle("done",i.checked);try{localStorage.setItem("jp27v3",JSON.stringify(store))}catch(e){}qcount()})});
qcount();

/* ---------- chapters, nav, parallax ---------- */
var chaps=$$(".chapter"),navA=$$(".dnav a"),imgs=$$(".hero>img,.ch-hero img");
var cur=-2,prog=0;
function onScroll(){
 var H=vh(),mid=H*.5,act=-1,p=0;
 chaps.forEach(function(c,i){var r=c.getBoundingClientRect();if(r.top<mid){act=i;p=Math.min(1,Math.max(0,(mid-r.top)/Math.max(1,r.height)))}});
 var q=$("#quest").getBoundingClientRect();if(q.top<mid){act=chaps.length-1;p=1}
 navA.forEach(function(a,i){a.classList.toggle("on",i===act||(act===chaps.length-1&&q.top<mid&&i===navA.length-1))});
 if(!reduce)imgs.forEach(function(im){var r=im.parentNode.getBoundingClientRect();if(r.bottom<-50||r.top>H+50)return;var d=(r.top+r.height/2-H/2)/H;im.style.transform="translate3d(0,"+(d*-9).toFixed(2)+"%,0)"});
 reveal();
 dock.classList.toggle("off",act<0);
 setRoute(act,p);
}
var sched=false;function req(){if(sched)return;sched=true;requestAnimationFrame(function(){sched=false;onScroll()})}
addEventListener("scroll",req,{passive:true});addEventListener("resize",req);

/* ---------- route data ---------- */
var P={NRT:[140.3864,35.772],UENO:[139.7774,35.7141],ASA:[139.7967,35.7148],TOW:[139.7454,35.6586],MARU:[139.764,35.6812],SHJ:[139.6991,35.6896],KAWA:[138.768,35.4994],GALA:[138.8137,36.8966],MAI:[139.8838,35.6358],HARA:[139.7027,35.6702],OMO:[139.7125,35.6654],SHIB:[139.7016,35.658],TSU:[139.7704,35.6655],ODA:[139.7745,35.6301],YUR:[139.7634,35.675]};
var CH=[
 {pts:[P.NRT,P.UENO,P.ASA,P.TOW,P.MARU],cap:"14.02 · TOKYO"},
 {pts:[P.UENO,P.SHJ,P.KAWA],cap:"15.02 · KAWAGUCHIKO"},
 {pts:[P.KAWA,P.SHJ,P.UENO],cap:"16.02 · FUJI → SHINJUKU"},
 {pts:[P.UENO,P.GALA,P.UENO],cap:"17.02 · GALA YUZAWA"},
 {pts:[P.UENO,P.MAI,P.UENO],cap:"18.02 · MAIHAMA"},
 {pts:[P.UENO,P.HARA,P.OMO,P.SHIB,P.UENO],cap:"19.02 · SHIBUYA"},
 {pts:[P.UENO,P.TSU,P.ODA,P.YUR,P.UENO],cap:"20.02 · ODAIBA"},
 {pts:[P.UENO,P.NRT],cap:"21.02 · NARITA"}];
function dist(a,b){var dx=(a[0]-b[0])*Math.cos((a[1]+b[1])*Math.PI/360),dy=a[1]-b[1];return Math.sqrt(dx*dx+dy*dy)}
function partial(pts,p){var tot=0,i,seg=[];for(i=1;i<pts.length;i++){var d=dist(pts[i-1],pts[i]);seg.push(d);tot+=d}
 var want=tot*p,out=[pts[0]],acc=0;
 for(i=1;i<pts.length;i++){if(acc+seg[i-1]<=want){out.push(pts[i]);acc+=seg[i-1]}else{var f=(want-acc)/seg[i-1];out.push([pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f]);break}}
 return out}
function trailFor(act,p){var c=[];if(act<0)return[P.NRT];for(var i=0;i<act;i++)c=c.concat(CH[i].pts);return c.concat(partial(CH[act].pts,p))}
var ALL=[].concat.apply([],CH.map(function(c){return c.pts}));
function bounds(pts){var b=[[180,90],[-180,-90]];pts.forEach(function(p){b[0][0]=Math.min(b[0][0],p[0]);b[0][1]=Math.min(b[0][1],p[1]);b[1][0]=Math.max(b[1][0],p[0]);b[1][1]=Math.max(b[1][1],p[1])});return b}

/* ---------- illustrated map (inline SVG; the host blocks Web Workers, so no WebGL map) ---------- */
var dock=$("#dock"),cap=$("#dockCap"),svg=$("#fb");
var K=COAST.k,NS="http://www.w3.org/2000/svg";
function SX(p){return p[0]*K*100}function SY(p){return-p[1]*100}
var NAMES={};[["NRT","Narita"],["UENO","Ueno"],["ASA","Asakusa"],["TOW","Tokyo Tower"],["MARU","Marunouchi"],["SHJ","Shinjuku"],["KAWA","Kawaguchiko"],["GALA","GALA Yuzawa"],["MAI","Maihama"],["HARA","Harajuku"],["OMO","Omotesando"],["SHIB","Shibuya"],["TSU","Tsukiji"],["ODA","Odaiba"],["YUR","Yurakucho"]].forEach(function(n){NAMES[P[n[0]].join(",")]=n[1]});
function el(n,at,par){var e=document.createElementNS(NS,n);for(var k in at)e.setAttribute(k,at[k]);(par||svg).appendChild(e);return e}
el("rect",{x:-99999,y:-99999,width:199998,height:199998,fill:"#dce4eb"});
el("path",{d:COAST.d,fill:"#fbfbfa",stroke:"#8a95a0","stroke-width":1,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round"});
var ghost=el("polyline",{fill:"none",stroke:"#14181f","stroke-opacity":".4","stroke-width":1.2,"stroke-dasharray":"4 4","vector-effect":"non-scaling-stroke",points:ALL.map(function(p){return SX(p)+","+SY(p)}).join(" ")});
var dots=el("g",{});
var trailEl=el("polyline",{fill:"none",stroke:"#d4361c","stroke-width":3.5,"stroke-linecap":"round","stroke-linejoin":"round","vector-effect":"non-scaling-stroke"});
var lbls=el("g",{"class":"lbls"});
var pin=el("circle",{fill:"#d4361c",stroke:"#fff","stroke-width":2.5,"vector-effect":"non-scaling-stroke"});
var seen={};ALL.forEach(function(p){var k=p.join(",");if(seen[k])return;seen[k]=1;el("circle",{cx:SX(p),cy:SY(p),r:.5,fill:"#14181f"},dots)});
var FJ=[138.7274,35.3606];
var fuji=el("polygon",{fill:"#14181f","fill-opacity":".75"},dots);
function fujiPts(s){var x=SX(FJ),y=SY(FJ);return[x-s,y+s*.6,x-s*.35,y-s*.25,x,y-s*.7,x+s*.35,y-s*.25,x+s,y+s*.6].join(",")}
var vb=null,vbT=null,vbRaf=0,lastAct=-3;
function viewFor(pts,act){var xs=pts.map(SX),ys=pts.map(SY),x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys);
 var s=Math.max(x1-x0,y1-y0,act<0?0:46)*(act<0?1.22:1.5);return[(x0+x1)/2,(y0+y1)/2,s]}
function setVB(v){svg.setAttribute("viewBox",(v[0]-v[2]/2).toFixed(2)+" "+(v[1]-v[2]/2).toFixed(2)+" "+v[2].toFixed(2)+" "+v[2].toFixed(2));
 var px=Math.max(60,Math.min(svg.clientWidth||100,svg.clientHeight||100))/v[2];
 pin.setAttribute("r",(7/px).toFixed(3));
 [].forEach.call(dots.childNodes,function(c){c.setAttribute("r",(3/px).toFixed(3))});
 [].forEach.call(lbls.childNodes,function(t){t.setAttribute("font-size",(13/px).toFixed(3));t.setAttribute("stroke-width",(4/px).toFixed(3))});
 fuji.setAttribute("points",fujiPts(10/px))}
function tween(to){if(!vb){vb=to.slice();setVB(vb);return}
 if(reduce){vb=to.slice();setVB(vb);return}
 var from=vb.slice(),t0=performance.now(),D=900;cancelAnimationFrame(vbRaf);
 (function f(now){var k=Math.min(1,(now-t0)/D),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;vb=[0,1,2].map(function(i){return from[i]+(to[i]-from[i])*e});setVB(vb);if(k<1)vbRaf=requestAnimationFrame(f)})(t0)}
function setRoute(act,p){
 var tr=trailFor(act,p),tip=tr[tr.length-1];
 cap.textContent=act<0?"NRT · START":CH[act].cap;
 trailEl.setAttribute("points",(tr.length>1?tr:[tr[0],tr[0]]).map(function(q){return SX(q)+","+SY(q)}).join(" "));
 pin.setAttribute("cx",SX(tip));pin.setAttribute("cy",SY(tip));
 var big=dock.classList.contains("big");
 if(act!==lastAct||big!==setRoute.big){lastAct=act;setRoute.big=big;
  var pts=act<0?ALL:CH[act].pts,names=act<0?[P.NRT,P.UENO,P.KAWA,P.GALA]:pts;
  lbls.innerHTML="";var done={};
  names.forEach(function(q){var k=q.join(",");if(done[k])return;done[k]=1;var t=el("text",{x:SX(q)+1.2,y:SY(q)-1.2,fill:"#14181f","paint-order":"stroke",stroke:"#fff","stroke-width":3,"stroke-linejoin":"round","font-family":"Noto Sans Thai, sans-serif","font-weight":500},lbls);t.textContent=NAMES[k]||""});
  var fl=el("text",{x:SX(FJ)+1,y:SY(FJ)+3,fill:"#5d6874","paint-order":"stroke",stroke:"#fff","stroke-linejoin":"round","font-family":"Noto Sans Thai, sans-serif","font-size":3},lbls);fl.textContent="Fuji";
  tween(viewFor(act<0?ALL:pts,act));setVB(vb)}
}
$("#dockBtn").addEventListener("click",function(){
 var big=!dock.classList.contains("big");dock.classList.toggle("big",big);
 this.setAttribute("aria-label",big?"ปิดแผนที่":"ขยายแผนที่");
 setTimeout(function(){lastAct=-3;onScroll()},420);
});
addEventListener("keydown",function(e){if(e.key==="Escape"&&dock.classList.contains("big"))$("#dockBtn").click()});

onScroll();
})();
