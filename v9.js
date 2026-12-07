/* v9 · ภาษาภาพใหม่: ไอคอนสติกเกอร์ + ฉากกระดาษตัด + ผังสายรถไฟ (ใช้ร่วมทั้งหน้าแผนที่และแอป) */
(function(){
"use strict";
var NS="http://www.w3.org/2000/svg",uid=0;

/* ---------- ไอคอน (viewBox 48) ---------- */
var I={
tower:'<path d="M24 5 L33 40 H15Z" fill="#ff6b4a"/><path d="M20 24 H28 M17.5 34 H30.5" stroke="#fff" stroke-width="3"/>',
torii:'<path d="M6 12 Q24 8 42 12 V17 H6Z" fill="#e8453c"/><rect x="11" y="17" width="4" height="22" fill="#e8453c"/><rect x="33" y="17" width="4" height="22" fill="#e8453c"/><rect x="9" y="22" width="30" height="4" fill="#e8453c"/>',
fuji:'<path d="M3 40 L19 12 L26 22 L31 15 L45 40Z" fill="#6b7fd7"/><path d="M19 12 L14 21 L18 19 L21 22 L24 19 L26 22Z" fill="#fff"/>',
castle:'<path d="M8 40V22H16V16L20 10 24 16V40Z" fill="#ff8fb8"/><path d="M24 40V18L28 8 32 18V40Z" fill="#c9a6ff"/><path d="M32 40V26H40V40Z" fill="#ff8fb8"/><rect x="20" y="30" width="8" height="10" rx="4" fill="#fff"/>',
wheel:'<circle cx="24" cy="21" r="14" fill="none" stroke="#2fb5b0" stroke-width="3"/><path d="M24 7V35M10 21H38M14 11L34 31M34 11L14 31" stroke="#2fb5b0" stroke-width="1.6"/><path d="M16 42 L24 21 L32 42" fill="none" stroke="#2fb5b0" stroke-width="3"/>',
train:'<rect x="8" y="9" width="32" height="26" rx="9" fill="#7ac36a"/><rect x="12" y="14" width="24" height="10" rx="3" fill="#fff"/><circle cx="16" cy="30" r="2.4" fill="#fff"/><circle cx="32" cy="30" r="2.4" fill="#fff"/><path d="M14 40 L18 35M34 40L30 35" stroke="#7ac36a" stroke-width="3"/>',
sushi:'<rect x="7" y="26" width="34" height="12" rx="6" fill="#fff"/><path d="M7 28 Q24 8 41 28Z" fill="#ff8f7d"/><path d="M14 24 Q24 14 34 24" fill="none" stroke="#ffd0c6" stroke-width="2"/>',
beer:'<rect x="10" y="14" width="22" height="26" rx="5" fill="#ffc24d"/><path d="M10 14 Q12 6 18 9 Q22 4 27 9 Q32 7 32 14Z" fill="#fff"/><path d="M32 19 H37 Q41 19 41 24 V28 Q41 33 37 33 H32" fill="none" stroke="#ffc24d" stroke-width="3.5"/>',
plane:'<path d="M5 26 L43 10 L33 40 L24 29 L16 33Z" fill="#6fb6ee"/><path d="M24 29 L43 10" stroke="#fff" stroke-width="2"/>',
snow:'<path d="M24 5V43M7 14L41 34M41 14L7 34" stroke="#59b6d9" stroke-width="3.5" stroke-linecap="round"/><circle cx="24" cy="24" r="4" fill="#59b6d9"/>',
bag:'<path d="M10 17H38L36 41H12Z" fill="#ffb347"/><path d="M17 17V14A7 7 0 0 1 31 14V17" fill="none" stroke="#e08a1e" stroke-width="3"/>',
bridge:'<path d="M5 34H43" stroke="#a48bd8" stroke-width="3.5"/><path d="M12 34V14M36 34V14" stroke="#a48bd8" stroke-width="3.5"/><path d="M12 14Q24 34 36 14" fill="none" stroke="#a48bd8" stroke-width="2.5"/><path d="M5 40H43" stroke="#c9c0ee" stroke-width="3"/>',
food:'<path d="M7 24H41Q40 40 24 40Q8 40 7 24Z" fill="#ffd166"/><path d="M14 22Q16 10 20 16Q24 8 28 16Q32 11 34 22" fill="none" stroke="#e8453c" stroke-width="3"/>',
house:'<path d="M6 23 L24 8 L42 23Z" fill="#8f7be0"/><rect x="10" y="22" width="28" height="18" rx="3" fill="#c9bdf5"/><rect x="20" y="28" width="8" height="12" rx="2" fill="#fff"/>',
car:'<path d="M7 28 L12 16 Q13 13 16 13 H32 Q35 13 36 16 L41 28 V36 H7Z" fill="#4fb0a8"/><rect x="14" y="17" width="20" height="8" rx="2" fill="#fff"/><circle cx="14" cy="36" r="4" fill="#2a2138"/><circle cx="34" cy="36" r="4" fill="#2a2138"/>',
lights:'<path d="M24 5 L27 19 L41 22 L27 25 L24 41 L21 25 L7 22 L21 19Z" fill="#ffb800"/><circle cx="38" cy="9" r="3" fill="#ffd96b"/><circle cx="10" cy="36" r="2.5" fill="#ffd96b"/>',
building:'<rect x="12" y="8" width="24" height="33" rx="3" fill="#8aa0e8"/><path d="M18 15H22M26 15H30M18 22H22M26 22H30M18 29H22M26 29H30" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="21" y="34" width="6" height="7" fill="#fff"/>',
crossing:'<path d="M5 14H43L40 22H8Z M7 26H41L39 33H9Z M4 37H44L42 43H6Z" fill="#6d6a8a"/><path d="M10 15H14M20 15H24M30 15H34M12 27H16M22 27H26M32 27H36" stroke="#fff" stroke-width="3"/>',
pin:'<path d="M24 5A12 12 0 0 1 36 17C36 28 24 43 24 43S12 28 12 17A12 12 0 0 1 24 5Z" fill="#ff7aa5"/><circle cx="24" cy="17" r="4.5" fill="#fff"/>'
};
var TONE={tower:"#ffe0d6",torii:"#ffdede",fuji:"#e0e5ff",castle:"#f3e4ff",wheel:"#d9f5f4",train:"#e2f4dc",sushi:"#fff0e6",beer:"#fff3d1",plane:"#dff0fc",snow:"#dff3fa",bag:"#ffeccc",bridge:"#ece6fa",food:"#fff4cf",house:"#ebe5fb",car:"#d9f3f0",lights:"#fff1c4",building:"#e0e7fb",crossing:"#e9e8f2",pin:"#ffe3ec"};
function icon(k,s){return'<svg viewBox="0 0 48 48" width="'+s+'" height="'+s+'" aria-hidden="true" focusable="false">'+(I[k]||I.pin)+'</svg>'}
function tile(k,s){s=s||44;return'<span class="v9t" style="width:'+s+'px;height:'+s+'px;background:'+(TONE[k]||TONE.pin)+'">'+icon(k,Math.round(s*.68))+'</span>'}
var RULES=[[/ถึงนาริตะ|ZG05|ZG051/,"plane"],[/Toyota|คืนรถ|รับรถ/,"car"],[/โรงแรม|เช็กอิน|เช็กเอาต์|Hotel/,"house"],[/Tower/,"tower"],[/อาซากุสะ|Meiji|Senso/,"torii"],[/Shibuya/,"crossing"],[/Harajuku/,"bag"],[/Ameyoko/,"food"],[/ดิสนีย์/,"castle"],[/Rainbow/,"bridge"],[/Odaiba/,"wheel"],[/สึกิจิ|Tsukiji/,"sushi"],[/ดินเนอร์|มื้อ/,"beer"],[/Marunouchi|ไฟประดับ|Kabukicho/,"lights"],[/ศาลาว่าการ|หอสังเกตการณ์/,"building"],[/Shinkansen|Skyliner|Excursion|JR |Yamanote|Ginza Line|Hibiya Line|→|^กลับ/,"train"],[/GALA|กอนโดลา|Snow|Yuzawa/,"snow"],[/ฟูจิ|Kawaguchiko|Ohashi|Ubuyagasaki|Oishi/,"fuji"],[/Ginza|พักและเดิน/,"bag"]];
function iconFor(s){var n=s.n||"";for(var i=0;i<RULES.length;i++)if(RULES[i][0].test(n))return RULES[i][1];return"pin"}

/* ---------- ภาพวาดสถานที่ (art.js) + ภาพปกรายวัน (ภาพถ่าย + สีประจำวัน + สติกเกอร์) ---------- */
var COL={14:"#e8453c",15:"#f59a23",16:"#3a8fd6",17:"#17b3a8",18:"#d6479a",19:"#8a5cd6",20:"#4aa83a",21:"#ff7a59"};
var PHOTO={14:"towerday",15:"kawaguchi",16:"hero",17:"gala",18:"maihama",19:"shibuya",20:"tsukiji",21:"ameyoko"};
var STK={14:"tower",15:"fuji",16:"fuji",17:"snowman",18:"castle",19:"shibuya",20:"odaiba",21:"plane"};
var K9="#243350";
var EXTRA={
fuji:'<path d="M-62 0 L-10 -62 L4 -48 L18 -62 L62 0Z" fill="#5b7fd0" stroke="'+K9+'" stroke-width="2" stroke-linejoin="round"/><path d="M-10 -62 L-24 -40 L-12 -45 L-4 -36 L4 -46 L10 -38 L18 -62 L4 -48Z" fill="#fff" stroke="'+K9+'" stroke-width="2" stroke-linejoin="round"/><path d="M-62 0 L-30 -20 L-14 0Z" fill="#3f63b8" stroke="'+K9+'" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="0" cy="2" rx="58" ry="5" fill="#9ad9e8" stroke="'+K9+'" stroke-width="1.6"/>',
snowman:'<circle cx="0" cy="-14" r="16" fill="#fff" stroke="'+K9+'" stroke-width="2"/><circle cx="0" cy="-38" r="11" fill="#fff" stroke="'+K9+'" stroke-width="2"/><path d="M-12 -48 H12 L8 -56 H-8Z" fill="#e8453c" stroke="'+K9+'" stroke-width="1.8" stroke-linejoin="round"/><circle cx="-4" cy="-40" r="1.6" fill="'+K9+'"/><circle cx="4" cy="-40" r="1.6" fill="'+K9+'"/><path d="M0 -37 L8 -35 L0 -33Z" fill="#ff8a3d"/><path d="M-14 -26 H14" stroke="#17b3a8" stroke-width="5" stroke-linecap="round"/>'};
var ART=(window.MAPART&&window.MAPART.ART)||{};
function artSrc(k){return EXTRA[k]||ART[k]||null}
var BOX={};
function artBox(k){
  if(BOX[k])return BOX[k];
  var src=artSrc(k);if(!src)return null;
  var s=document.createElementNS(NS,"svg");s.setAttribute("width","0");s.setAttribute("height","0");s.style.cssText="position:absolute;visibility:hidden";
  s.innerHTML='<g>'+src+'</g>';document.body.appendChild(s);
  var bb;try{bb=s.firstChild.getBBox()}catch(e){bb={x:-40,y:-70,width:80,height:80}}
  document.body.removeChild(s);
  return BOX[k]={x:bb.x,y:bb.y,w:Math.max(bb.width,1),h:Math.max(bb.height,1)}}
/* วางภาพวาดโดยให้ฐานอยู่ที่ (x,y) สูง h หน่วย */
function artG(k,x,y,h,cls){
  var b=artBox(k);if(!b)return"";var sc=Math.min(h/b.h,h*1.25/b.w);
  return'<g class="'+(cls||"")+'" transform="translate('+x.toFixed(1)+','+y.toFixed(1)+') scale('+sc.toFixed(3)+') translate('+(-(b.x+b.w/2)).toFixed(1)+','+(-(b.y+b.h)).toFixed(1)+')"><g filter="url(#stk)">'+artSrc(k)+'</g></g>'}
var ARTSEL=[[/ถึงนาริตะ|ZG05/,"plane"],[/อาซากุสะ|Senso/,"kami"],[/Meiji/,"torii"],[/Tower/,"tower"],[/Shibuya/,"shibuya"],[/Ameyoko/,"ameyoko"],[/ดิสนีย์/,"castle"],[/Rainbow/,"bridge"],[/Odaiba/,"odaiba"],[/สึกิจิ|Tsukiji/,"tsukiji"],[/Marunouchi|ไฟประดับ/,"marun"],[/ศาลาว่าการ|หอสังเกตการณ์|Kabukicho/,"tocho"],[/กอนโดลา|Snow Enjoyment/,"snowman"]];
function artKey(s){var n=s.n||"";if(iconFor(s)==="car"||iconFor(s)==="house")return null;for(var i=0;i<ARTSEL.length;i++)if(ARTSEL[i][0].test(n))return ARTSEL[i][1];if(/ฟูจิ|Kawaguchiko|Ohashi|Ubuyagasaki|Oishi/.test(n))return"fuji";return null}
function ensureDefs(){
  if(document.getElementById("v9defs"))return;
  var d=document.createElement("div");d.id="v9defs";d.setAttribute("aria-hidden","true");d.style.cssText="position:absolute;width:0;height:0;overflow:hidden";
  d.innerHTML='<svg width="0" height="0"><defs><filter id="stk" x="-15%" y="-15%" width="130%" height="130%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.2" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feGaussianBlur in="w" stdDeviation="1.6" result="sh"/><feOffset in="sh" dy="2.5" result="sh2"/><feColorMatrix in="sh2" type="matrix" values="0 0 0 0 .35  0 0 0 0 .15  0 0 0 0 .45  0 0 0 .28 0" result="shc"/><feMerge><feMergeNode in="shc"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs></svg>';
  document.body.appendChild(d)}
var IMG="img/";
function cover(d,cls){
  ensureDefs();
  var c=COL[d]||COL[14],k=STK[d]||"tower",b=artBox(k)||{x:0,y:-60,w:80,h:60};
  var st='<svg class="stk" viewBox="'+(b.x-6).toFixed(1)+' '+(b.y-6).toFixed(1)+' '+(b.w+12).toFixed(1)+' '+(b.h+16).toFixed(1)+'" aria-hidden="true" focusable="false"><g filter="url(#stk)">'+artSrc(k)+'</g></svg>';
  return'<div class="v9ph '+(cls||"")+'" style="--c:'+c+'"><img src="'+IMG+PHOTO[d]+'.jpg" alt="" decoding="async"><i class="ov" style="background:linear-gradient(125deg,'+c+'d9 0%,'+c+'55 45%,transparent 80%),linear-gradient(0deg,rgba(35,12,55,.6),transparent 55%)"></i>'+st+'</div>'}

/* ---------- ผังสายรถไฟ ---------- */
var W=360,H=480;
function P(la,ln){return[(ln-139.68)/0.215*336+12,(35.752-la)/0.142*450+16]}
var A={ueno:[35.7141,139.7774],tokyo:[35.6812,139.7671],yurakucho:[35.675,139.7628],shimbashi:[35.6666,139.7584],hama:[35.6554,139.757],shinagawa:[35.6285,139.7387],osaki:[35.6197,139.7286],gotanda:[35.6258,139.7236],meguro:[35.6339,139.7158],ebisu:[35.6467,139.7101],shibuya:[35.658,139.7016],harajuku:[35.6702,139.7027],yoyogi:[35.6833,139.702],shinjuku:[35.6896,139.7006],baba:[35.7126,139.7038],ikebukuro:[35.7295,139.7109],sugamo:[35.7336,139.7393],tabata:[35.7381,139.7609],nippori:[35.7281,139.7709],okachi:[35.7077,139.7748],akiba:[35.6984,139.7731],kanda:[35.6918,139.7708],
aoyama:[35.6728,139.7241],akasaka:[35.6774,139.737],ginza:[35.6717,139.764],nihon:[35.6823,139.7733],asakusa:[35.7106,139.7967],kasumi:[35.6735,139.751],ochano:[35.6996,139.7655],korakuen:[35.7078,139.7519],tsukiji:[35.6655,139.7707],kamiya:[35.663,139.745],roppongi:[35.6641,139.7313],etchu:[35.668,139.793],kasai:[35.648,139.861],maihama:[35.6358,139.8838],hinode:[35.649,139.764],odaibaK:[35.63,139.7745]};
var LINES=[
{id:"yam",n:"Yamanote",c:"#7ac36a",loop:1,s:["tokyo","yurakucho","shimbashi","hama","shinagawa","osaki","gotanda","meguro","ebisu","shibuya","harajuku","yoyogi","shinjuku","baba","ikebukuro","sugamo","tabata","nippori","ueno","okachi","akiba","kanda"]},
{id:"gin",n:"Ginza",c:"#ff9a1f",s:["shibuya","aoyama","akasaka","shimbashi","ginza","nihon","ueno","asakusa"]},
{id:"mar",n:"Marunouchi",c:"#e8453c",s:["shinjuku","akasaka","kasumi","ginza","tokyo","ochano","korakuen","ikebukuro"]},
{id:"hib",n:"Hibiya",c:"#9aa0a8",s:["ueno","akiba","tsukiji","ginza","kamiya","roppongi","ebisu"]},
{id:"kei",n:"JR Keiyo (ไป Maihama)",c:"#c64fbf",s:["tokyo","etchu","kasai","maihama"]},
{id:"yuri",n:"Yurikamome (ไป Odaiba)",c:"#2fb5b0",s:["shimbashi","hinode","odaibaK"]}];
var LBL=[["tokyo","Tokyo",-9,16,"end"],["ueno","Ueno",-9,-8,"end"],["shinjuku","Shinjuku",-8,-9,"start"],["ikebukuro","Ikebukuro",10,16,"start"],["shinagawa","Shinagawa",10,4,"start"]];
var EDGE={narita:[322,34],gala:[62,34],fuji:[62,446]};
var BAY=[[35.64,139.745],[35.652,139.77],[35.65,139.8],[35.64,139.835],[35.63,139.87],[35.626,139.895],[35.62,140.1],[35.4,140.1],[35.4,139.74],[35.55,139.79],[35.6,139.76],[35.628,139.738]];
function rpath(pts,r,closed){
  var q=pts.slice();
  if(closed){var a=q[0],b=q[1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];q=[m].concat(q.slice(1),[a,m])}
  var d="M"+q[0][0].toFixed(1)+" "+q[0][1].toFixed(1);
  for(var i=1;i<q.length-1;i++){var a=q[i-1],b=q[i],c=q[i+1],v1=[a[0]-b[0],a[1]-b[1]],v2=[c[0]-b[0],c[1]-b[1]],l1=Math.hypot(v1[0],v1[1])||1,l2=Math.hypot(v2[0],v2[1])||1,rr=Math.min(r,l1/2,l2/2);
    d+="L"+(b[0]+v1[0]/l1*rr).toFixed(1)+" "+(b[1]+v1[1]/l1*rr).toFixed(1)+"Q"+b[0].toFixed(1)+" "+b[1].toFixed(1)+" "+(b[0]+v2[0]/l2*rr).toFixed(1)+" "+(b[1]+v2[1]/l2*rr).toFixed(1)}
  var z=q[q.length-1];return d+"L"+z[0].toFixed(1)+" "+z[1].toFixed(1)}
function xy(p){return p[0].toFixed(1)+" "+p[1].toFixed(1)}
function baseTokyo(fade,lblOn){
  var f=fade==null?1:fade,o='<rect x="-300" y="-300" width="960" height="1080" fill="#fff4dc"/>';
  function zone(la,ln,rx,ry,c){var p=P(la,ln);return'<ellipse cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" opacity=".85"/>'}
  o+=zone(35.69,139.705,46,62,"#e9ddff")+zone(35.707,139.785,56,48,"#ffd9c9")+zone(35.674,139.763,46,42,"#fff0b3")+zone(35.66,139.71,46,40,"#ffd9e8")+zone(35.725,139.72,60,40,"#dcf1c9");
  o+='<path d="M'+BAY.map(function(p){return xy(P(p[0],p[1]))}).join("L")+'Z" fill="#a8e0ee"/>';
  var w=P(35.6,139.8);for(var i=0;i<5;i++)o+='<path d="M'+(w[0]-20+i*34).toFixed(0)+' '+(w[1]+i%2*26).toFixed(0)+' q6 -6 12 0 t12 0" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>';
  o+='<path d="M'+[[35.745,139.808],[35.712,139.803],[35.69,139.795],[35.67,139.787],[35.65,139.779]].map(function(p){return xy(P(p[0],p[1]))}).join("L")+'" fill="none" stroke="#a8e0ee" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>';
  var pc=P(35.6852,139.7528);o+='<ellipse cx="'+pc[0].toFixed(1)+'" cy="'+pc[1].toFixed(1)+'" rx="21" ry="27" fill="#9fdc86" stroke="#fff" stroke-width="3"/><ellipse cx="'+pc[0].toFixed(1)+'" cy="'+pc[1].toFixed(1)+'" rx="10" ry="14" fill="#7ccb62"/>';
  var up=P(35.7155,139.7745);o+='<ellipse cx="'+(up[0]-4).toFixed(1)+'" cy="'+(up[1]-14).toFixed(1)+'" rx="14" ry="10" fill="#9fdc86" opacity=".9"/>';
  o+='<g opacity="'+f+'">';
  LINES.forEach(function(L){var pts=L.s.map(function(k){return P(A[k][0],A[k][1])}),d=rpath(pts,12,L.loop);o+='<path d="'+d+'" fill="none" stroke="#fff" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="'+L.c+'" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>'});
  ["tokyo","ueno","shinjuku","shibuya","ikebukuro","ginza","shinagawa","akiba","akasaka"].forEach(function(k){var p=P(A[k][0],A[k][1]);o+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="5.6" fill="#fff" stroke="#243350" stroke-width="2.2"/>'});
  if(lblOn)LBL.forEach(function(l){var p=P(A[l[0]][0],A[l[0]][1]);o+='<text x="'+(p[0]+l[2]).toFixed(1)+'" y="'+(p[1]+l[3]).toFixed(1)+'" font-size="10.5" font-weight="700" fill="#243350" text-anchor="'+l[4]+'" stroke="#fff" stroke-width="3.5" paint-order="stroke">'+l[1]+'</text>'});
  o+='</g>';
  if(lblOn){var b1=P(35.612,139.83);o+='<g transform="translate('+b1[0].toFixed(0)+','+b1[1].toFixed(0)+')"><path d="M-14 0 H14 L10 8 H-10Z" fill="#fff" stroke="#243350" stroke-width="1.6" stroke-linejoin="round"/><path d="M0 0 V-22 L12 -6Z" fill="#ff7a59" stroke="#243350" stroke-width="1.6" stroke-linejoin="round"/><path d="M0 -22 V0 L-10 -6Z" fill="#fff" stroke="#243350" stroke-width="1.6" stroke-linejoin="round"/></g>'}
  return o}
function pos(s){var la=s.ll[0],ln=s.ll[1];if(ln>139.95)return EDGE.narita.slice();return P(la,ln)}
function regionalLayout(D){
  var ss=D.stops,c=Math.cos(35.7*Math.PI/180),p=[[0,0]];
  for(var i=1;i<ss.length;i++){var dx=(ss[i].ll[1]-ss[i-1].ll[1])*c*2600,dy=-(ss[i].ll[0]-ss[i-1].ll[0])*2600,l=Math.hypot(dx,dy);if(l>140){dx*=140/l;dy*=140/l}p.push([p[i-1][0]+dx,p[i-1][1]+dy])}
  var xs=p.map(function(q){return q[0]}),ys=p.map(function(q){return q[1]}),cx=(Math.min.apply(0,xs)+Math.max.apply(0,xs))/2,cy=(Math.min.apply(0,ys)+Math.max.apply(0,ys))/2;
  return p.map(function(q){return[q[0]-cx+W/2,q[1]-cy+H/2]})}
function isRegional(D){return D.stops.some(function(s){return s.ll[1]<139.5||s.ll[0]>35.8})}
function layout(D){
  var pts=isRegional(D)?regionalLayout(D):D.stops.map(pos);
  var q=pts.map(function(p){return p.slice()});
  if(!isRegional(D))D.stops.forEach(function(s,i){if(s.ll[1]>139.95){var j=i+1<q.length?i+1:i-1;q[i]=[q[j][0]+62,q[j][1]-72]}});
  for(var it=0;it<24;it++)for(var i=0;i<q.length;i++)for(var j=i+1;j<q.length;j++){var dx=q[j][0]-q[i][0],dy=q[j][1]-q[i][1],d=Math.hypot(dx,dy);if(d<64){if(d<.01){dx=0;dy=1;d=1}var m=(64-d)/2+.5;q[i][0]-=dx/d*m;q[i][1]-=dy/d*m;q[j][0]+=dx/d*m;q[j][1]+=dy/d*m}}
  return q}
function shortName(s){var n=String(s.n).replace(/\s*\(.*?\)/,"");var a=n.split(/\s[·+]\s/);n=a[0].length>3?a[0]:n;return n.length>15?n.slice(0,14)+"…":n}
function pinG(s,i,p,sel,lab,col){
  var K=iconFor(s),ak=artKey(s),t=sel?42:36,h=t/2,c=col||"#b52c6b",body;
  if(ak){body=artG(ak,0,h+(sel?6:4),sel?52:42)}
  else body='<circle r="'+(h+3)+'" fill="#fff" stroke="'+c+'" stroke-width="2.5"/><rect x="'+-h+'" y="'+-h+'" width="'+t+'" height="'+t+'" rx="12" fill="'+(TONE[K]||TONE.pin)+'" stroke="#fff" stroke-width="3"/><g transform="translate('+(-h*.72)+','+(-h*.72)+') scale('+(t*.72/48)+')">'+(I[K]||I.pin)+'</g>';
  return'<g class="pin'+(sel?" sel":"")+'" data-id="'+s.id+'" transform="translate('+p[0].toFixed(1)+','+p[1].toFixed(1)+')" tabindex="0" role="button" aria-label="'+(i+1)+'. '+String(s.n).replace(/"/g,"")+'">'+
   (sel?'<circle r="'+(h+14)+'" fill="'+c+'" opacity=".22"/>':'')+body+
   '<g transform="translate('+(h+(ak?6:-2))+','+(-h-(ak?8:-2))+')"><circle r="9.5" fill="'+c+'" stroke="#fff" stroke-width="2.2"/><text y="4" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle">'+(i+1)+'</text></g>'+
   (lab?'<text y="'+(h+(ak?24:14))+'" font-size="10.5" font-weight="700" fill="#243350" text-anchor="middle" stroke="#fff" stroke-width="3.5" paint-order="stroke">'+shortName(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</text>':'')+'</g>'}
/* ภาพรวม: ป้ายสถานที่เด่นของทริป */
var OV=[["kami",[35.7117,139.7966],14,"อาซากุสะ",6,14,56],["ameyoko",[35.7105,139.7745],21,"อเมโยโกะ",-40,16,48],["tower",[35.6586,139.7454],14,"โตเกียวทาวเวอร์",6,16,74],["tsukiji",[35.6655,139.7707],20,"สึกิจิ",30,14,50],["torii",[35.6764,139.6993],19,"เมจิ",8,-4,58],["shibuya",[35.6595,139.7005],19,"ชิบูย่า",16,26,48],["odaiba",[35.6268,139.774],20,"โอไดบะ",18,14,56],["castle",[35.6329,139.8804],18,"ดิสนีย์",-8,16,66],["marun",[35.6812,139.7637],14,"มารุโนะอุจิ",30,-6,46],["skytree",[35.7101,139.8107],0,"",30,16,70]];
function artSticker(k,x,y,h,lab,day,fade){return'<g class="ovt" data-day="'+day+'" opacity="'+(fade==null?1:fade)+'">'+artG(k,x,y,h)+(lab?'<text x="'+x.toFixed(1)+'" y="'+(y+12).toFixed(1)+'" font-size="10" font-weight="700" fill="#243350" text-anchor="middle" stroke="#fff" stroke-width="3.4" paint-order="stroke">'+lab+'</text>':'')+'</g>'}
function tileG(k,x,y,s,lab,day,fade){var h=s/2;return'<g class="ovt" data-day="'+day+'" transform="translate('+x.toFixed(1)+','+y.toFixed(1)+')" opacity="'+(fade==null?1:fade)+'"><rect x="'+-h+'" y="'+-h+'" width="'+s+'" height="'+s+'" rx="12" fill="'+TONE[k]+'" stroke="#fff" stroke-width="3"/><g transform="translate('+(-h*.72)+','+(-h*.72)+') scale('+(s*.72/48)+')">'+I[k]+'</g>'+(lab?'<text y="'+(h+12)+'" font-size="10" font-weight="700" fill="#243350" text-anchor="middle" stroke="#fff" stroke-width="3.2" paint-order="stroke">'+lab+'</text>':'')+'</g>'}
function edgeG(fade){
  var u=P(A.ueno[0],A.ueno[1]),sj=P(A.shinjuku[0],A.shinjuku[1]),o='<g opacity="'+fade+'">';
  o+='<path d="M'+xy(u)+' Q300 40 '+xy(EDGE.narita)+'" fill="none" stroke="#5aa9f0" stroke-width="4.5" stroke-dasharray="1 8" stroke-linecap="round"/>';
  o+='<path d="M'+xy(u)+' Q150 70 '+xy(EDGE.gala)+'" fill="none" stroke="#7f8fe0" stroke-width="4.5" stroke-dasharray="1 8" stroke-linecap="round"/>';
  o+='<path d="M'+xy(sj)+' Q6 330 '+xy(EDGE.fuji)+'" fill="none" stroke="#9a7fe0" stroke-width="4.5" stroke-dasharray="1 8" stroke-linecap="round"/>';
  o+=artSticker("plane",EDGE.narita[0],EDGE.narita[1]+18,34,"นาริตะ",14,1)+artSticker("snowman",EDGE.gala[0],EDGE.gala[1]+24,48,"GALA · 76 นาที",17,1)+artSticker("fuji",EDGE.fuji[0]+6,EDGE.fuji[1]+16,52,"ฟูจิ · 2 ชม.",15,1);
  return o+'</g>'}
function regionalBase(D){
  var d=D.d,o;
  if(d===17)o='<rect x="-300" y="-300" width="960" height="1080" fill="#dff6f2"/><path d="M-300 300 Q0 180 180 260 T660 220 V780 H-300Z" fill="#fff"/><path d="M-300 420 Q60 340 260 400 T660 380 V780 H-300Z" fill="#cdeee9"/><g opacity=".9">'+artG("snowman",300,470,70)+artG("snowman",60,300,50)+'</g>';
  else o='<rect x="-300" y="-300" width="960" height="1080" fill="#e4f1ff"/><path d="M-300 330 Q0 270 200 320 T660 300 V780 H-300Z" fill="#c9e9d0"/><path d="M40 220 Q140 160 260 230 Q320 300 200 330 Q90 350 40 280Z" fill="#a8d9f2" stroke="#fff" stroke-width="4"/><g opacity=".55">'+artG("fuji",250,235,190)+'</g>';
  return o}

/* วาดแผนที่: D=null → ภาพรวมทั้งทริป; D=วัน → เส้นทางวันนั้น */
function draw(svg,D,o){
  o=o||{};ensureDefs();var sel=o.sel,h="",q=null,col=D?(COL[D.d]||"#b52c6b"):"#b52c6b";
  if(!D){
    h=baseTokyo(1,true)+edgeG(1);
    OV.forEach(function(t){var p=P(t[1][0],t[1][1]);h+=artSticker(t[0],p[0]+t[4],p[1]+t[5],t[6],t[3],t[2],1)});
    svg.setAttribute("viewBox","-8 -4 "+(W+16)+" "+(H+8));
  }else{
    var reg=isRegional(D);q=layout(D);
    h=reg?regionalBase(D):baseTokyo(.3,false)+edgeG(.0);
    var seq=[];D.stops.forEach(function(s,i){var p=q[i],last=seq[seq.length-1];if(!last||Math.hypot(last[0]-p[0],last[1]-p[1])>3)seq.push(p)});
    if(seq.length>1){var d="M"+seq.map(xy).join("L");h+='<path d="'+d+'" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+(reg?"1 9":"0")+'" class="rt9"/>'}
    D.stops.forEach(function(s,i){var lab=sel===s.id;if(!lab){lab=true;for(var j=0;j<q.length;j++)if(j!==i&&Math.abs(q[j][0]-q[i][0])<70&&q[j][1]-q[i][1]>-14&&q[j][1]-q[i][1]<40){lab=false;break}}h+=pinG(s,i,q[i],sel===s.id,lab,col)});
    var xs=q.map(function(p){return p[0]}),ys=q.map(function(p){return p[1]}),x0=Math.min.apply(0,xs)-46,x1=Math.max.apply(0,xs)+46,y0=Math.min.apply(0,ys)-46,y1=Math.max.apply(0,ys)+56;
    var w=Math.max(x1-x0,300),hh=Math.max(y1-y0,300),asp=(o.aspect||W/H);if(w/hh<asp)w=hh*asp;else hh=w/asp;
    var cx=(x0+x1)/2,cy=(y0+y1)/2;
    svg.setAttribute("viewBox",(cx-w/2).toFixed(1)+" "+(cy-hh/2).toFixed(1)+" "+w.toFixed(1)+" "+hh.toFixed(1));
  }
  svg.innerHTML=h;return q}

/* แผนที่จิ๋ว (หน้า "วันนี้"): ช่วงจากจุดที่แล้ว → จุดถัดไป */
function mini(prev,next){ensureDefs();
  if(!next||next.ll[1]<139.5||next.ll[0]>35.8||next.ll[1]>139.95)return"";
  if(prev&&(prev.ll[1]<139.5||prev.ll[0]>35.8||prev.ll[1]>139.95))prev=null;
  var b=pos(next),a=prev?pos(prev):null,k=iconFor(next);
  var xs=[b[0]].concat(a?[a[0]]:[]),ys=[b[1]].concat(a?[a[1]]:[]);
  var x0=Math.min.apply(0,xs)-60,x1=Math.max.apply(0,xs)+60,y0=Math.min.apply(0,ys)-50,y1=Math.max.apply(0,ys)+55,w=Math.max(x1-x0,200),hh=Math.max(y1-y0,110),asp=2.4;
  if(w/hh<asp)w=hh*asp;else hh=w/asp;var cx=(x0+x1)/2,cy=(y0+y1)/2;
  var h=baseTokyo(.75,true);
  if(a)h+='<path d="M'+xy(a)+'L'+xy(b)+'" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M'+xy(a)+'L'+xy(b)+'" fill="none" stroke="#b52c6b" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 8"/><circle cx="'+a[0].toFixed(1)+'" cy="'+a[1].toFixed(1)+'" r="6" fill="#fff" stroke="#b52c6b" stroke-width="3"/>';
  var ak=artKey(next);h+=ak?artG(ak,b[0],b[1]+16,58):tileG(k,b[0],b[1],38,"",0,1);
  return'<svg class="v9mini" viewBox="'+(cx-w/2).toFixed(1)+' '+(cy-hh/2).toFixed(1)+' '+w.toFixed(1)+' '+hh.toFixed(1)+'" aria-hidden="true" focusable="false">'+h+'</svg>'}

/* ซูม/เลื่อนด้วยนิ้ว เมาส์ และปุ่ม */
function pan(svg,limit){
  var pt={},st=null;
  function vb(){var a=svg.getAttribute("viewBox").split(/\s+/).map(Number);return{x:a[0],y:a[1],w:a[2],h:a[3]}}
  function set(v){svg.setAttribute("viewBox",v.x.toFixed(1)+" "+v.y.toFixed(1)+" "+v.w.toFixed(1)+" "+v.h.toFixed(1))}
  function zoom(f,cx,cy){var v=vb(),base=svg.__base||v,nw=Math.min(Math.max(v.w*f,base.w/5),base.w*1.3),r=nw/v.w;if(cx==null){cx=v.x+v.w/2;cy=v.y+v.h/2}
    v.x=cx-(cx-v.x)*r;v.y=cy-(cy-v.y)*r;v.w=nw;v.h=v.h*r;set(v)}
  function toSvg(e){var r=svg.getBoundingClientRect(),v=vb();return[v.x+(e.clientX-r.left)/r.width*v.w,v.y+(e.clientY-r.top)/r.height*v.h]}
  svg.addEventListener("pointerdown",function(e){pt[e.pointerId]=e;try{svg.setPointerCapture(e.pointerId)}catch(x){}st={v:vb(),moved:0,ids:Object.keys(pt).length};svg.__moved=false});
  svg.addEventListener("pointermove",function(e){
    if(!pt[e.pointerId])return;var ids=Object.keys(pt),r=svg.getBoundingClientRect(),v=vb();
    if(ids.length===1){var p=pt[e.pointerId],dx=(e.clientX-p.clientX)/r.width*v.w,dy=(e.clientY-p.clientY)/r.height*v.h;if(Math.abs(e.clientX-p.clientX)+Math.abs(e.clientY-p.clientY)>0){svg.__moved=svg.__moved||Math.abs(dx)+Math.abs(dy)>.5;v.x-=dx;v.y-=dy;set(v)}pt[e.pointerId]=e}
    else if(ids.length>=2){var a=pt[ids[0]],b=pt[ids[1]],d0=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);pt[e.pointerId]=e;a=pt[ids[0]];b=pt[ids[1]];var d1=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(d0>0&&d1>0){svg.__moved=true;var m=toSvg({clientX:(a.clientX+b.clientX)/2,clientY:(a.clientY+b.clientY)/2});zoom(d0/d1,m[0],m[1])}}
  });
  function up(e){delete pt[e.pointerId]}
  svg.addEventListener("pointerup",up);svg.addEventListener("pointercancel",up);
  svg.addEventListener("wheel",function(e){e.preventDefault();var m=toSvg(e);zoom(e.deltaY>0?1.15:.87,m[0],m[1])},{passive:false});
  return{zoomIn:function(){zoom(.7)},zoomOut:function(){zoom(1.4)},reset:function(){if(svg.__base)set(svg.__base)}}}

function stopIcon(s,sz){
  var ak=artKey(s);if(!ak)return tile(iconFor(s),sz);ensureDefs();var b=artBox(ak);if(!b)return tile(iconFor(s),sz);
  return'<span class="v9a" style="width:'+Math.round(sz*1.15)+'px;height:'+sz+'px"><svg viewBox="'+(b.x-5).toFixed(1)+' '+(b.y-5).toFixed(1)+' '+(b.w+10).toFixed(1)+' '+(b.h+12).toFixed(1)+'" aria-hidden="true" focusable="false"><g filter="url(#stk)">'+artSrc(ak)+'</g></svg></span>'}
window.V9={stopIcon:stopIcon,COL:COL,artKey:artKey,artG:artG,setBase:function(b){IMG=b},icon:icon,tile:tile,iconFor:iconFor,cover:cover,draw:draw,mini:mini,pan:pan,layout:layout,isRegional:isRegional,LINES:LINES,tone:TONE,P:P};
})();
