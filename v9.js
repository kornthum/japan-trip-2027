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

/* ---------- ภาพปกรายวัน (ฉากกระดาษตัด) ---------- */
function sky(id,a,b){return'<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs><rect width="400" height="260" fill="url(#'+id+')"/>'}
var SC={
14:function(g){return sky(g,"#7a5cc8","#ffb28f")+'<circle cx="290" cy="150" r="34" fill="#fff1c9"/><path d="M0 190 Q80 150 150 185 T300 175 T400 190V260H0Z" fill="#b887d9"/><path d="M0 215 Q100 185 200 212 T400 205V260H0Z" fill="#8a5fb8"/><path d="M110 130 L128 215 H92Z" fill="#ff6b4a"/><path d="M104 170 H116" stroke="#fff" stroke-width="4"/><path d="M0 240 Q120 220 240 242 T400 236V260H0Z" fill="#5a3d8c"/>'},
15:function(g){return sky(g,"#9fd4ff","#fff0f6")+'<path d="M0 200 L120 80 L170 130 L210 100 L400 220V260H0Z" fill="#6b7fd7"/><path d="M120 80 L95 115 L112 108 L128 124 L146 108 L170 130Z" fill="#fff"/><path d="M0 225 Q120 195 240 225 T400 220V260H0Z" fill="#8ea0ea"/><path d="M0 248 Q100 232 200 248 T400 244V260H0Z" fill="#5d6fc4"/>'},
16:function(g){return sky(g,"#ffc2cf","#fff4dd")+'<circle cx="300" cy="170" r="30" fill="#fff0bd"/><path d="M0 205 L150 70 L205 125 L240 100 L400 215V260H0Z" fill="#b39ae6"/><path d="M150 70 L124 108 L142 100 L158 116 L176 100 L205 125Z" fill="#fff"/><path d="M0 228 Q120 205 240 228 T400 222V260H0Z" fill="#c9b7f0"/><path d="M0 248 Q100 236 200 248 T400 244V260H0Z" fill="#9d84d6"/>'},
17:function(g){return sky(g,"#bfeee6","#f4fbff")+'<path d="M0 190 L90 100 L150 170 L230 80 L320 180 L400 120V260H0Z" fill="#8fd6cf"/><path d="M230 80 L205 112 L222 106 L240 120 L258 104 L274 122Z" fill="#fff"/><path d="M0 230 Q100 200 200 226 T400 215V260H0Z" fill="#fff"/><path d="M0 250 Q120 235 240 250 T400 246V260H0Z" fill="#c8ece8"/><g fill="#3ea89e"><path d="M60 235 l12 -34 l12 34z"/><path d="M330 240 l12 -34 l12 34z"/></g>'},
18:function(g){return sky(g,"#ffc4dc","#e7d6ff")+'<path d="M0 210 Q100 190 200 210 T400 205V260H0Z" fill="#f6a9cf"/><path d="M120 215V150L134 120 148 150V215Z" fill="#fff"/><path d="M162 215V135L178 98 194 135V215Z" fill="#ff8fb8"/><path d="M208 215V160L222 132 236 160V215Z" fill="#fff"/><circle cx="178" cy="180" r="14" fill="#c9a6ff"/><path d="M0 240 Q120 222 240 242 T400 236V260H0Z" fill="#b99be8"/>'},
19:function(g){return sky(g,"#ffcfa8","#ffe9f2")+'<circle cx="300" cy="140" r="30" fill="#fff4d6"/><path d="M0 200 Q100 180 200 200 T400 195V260H0Z" fill="#f7b7c8"/><g fill="#e8453c"><path d="M110 110 Q200 98 290 110 V126 H110Z"/><rect x="128" y="126" width="12" height="90"/><rect x="260" y="126" width="12" height="90"/><rect x="118" y="146" width="164" height="10"/></g><path d="M0 232 H400V260H0Z" fill="#8a7fb0"/><g fill="#fff"><path d="M20 238H70L66 250H14Z"/><path d="M100 238H150L146 250H94Z"/><path d="M180 238H230L226 250H174Z"/><path d="M260 238H310L306 250H254Z"/><path d="M340 238H390L386 250H334Z"/></g>'},
20:function(g){return sky(g,"#6e6ad0","#ff9fb5")+'<circle cx="80" cy="150" r="30" fill="#ffe9bd"/><path d="M0 195 H400V260H0Z" fill="#5a5fb8"/><g stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"><path d="M150 195V110M290 195V110"/><path d="M150 110 Q220 190 290 110"/><path d="M110 180H330"/></g><circle cx="345" cy="150" r="38" fill="none" stroke="#7fe0dc" stroke-width="5"/><path d="M345 112V188M307 150H383M318 123L372 177M372 123L318 177" stroke="#7fe0dc" stroke-width="2.5"/><path d="M0 225 Q120 210 240 226 T400 222V260H0Z" fill="#3f4399"/>'},
21:function(g){return sky(g,"#a8d8ff","#fff3f0")+'<ellipse cx="90" cy="110" rx="50" ry="16" fill="#fff"/><ellipse cx="320" cy="90" rx="60" ry="18" fill="#fff"/><path d="M80 170 L330 80 L300 150 L248 134 L220 170 L205 140Z" fill="#fff" stroke="#6fb6ee" stroke-width="6" stroke-linejoin="round"/><path d="M0 220 Q100 190 200 218 T400 210V260H0Z" fill="#c9b7f0"/><path d="M0 245 Q120 228 240 246 T400 240V260H0Z" fill="#9d84d6"/>'}
};
function cover(d,cls){var g="cg"+(++uid);var f=SC[d]||SC[14];return'<svg class="v9cv '+(cls||"")+'" viewBox="0 40 400 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">'+f(g)+'</svg>'}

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
var LBL=[["tokyo","Tokyo",-9,16,"end"],["ueno","Ueno",-9,-8,"end"],["shinjuku","Shinjuku",-8,-9,"start"],["shibuya","Shibuya",-10,16,"end"],["ikebukuro","Ikebukuro",-4,-10,"start"],["shinagawa","Shinagawa",10,4,"start"]];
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
  var f=fade==null?1:fade,o='<rect x="-200" y="-200" width="760" height="880" fill="#fbf7f4"/>';
  o+='<path d="M'+BAY.map(function(p){return xy(P(p[0],p[1]))}).join("L")+'Z" fill="#d6f0f0"/>';
  o+='<path d="M'+[[35.745,139.808],[35.712,139.803],[35.69,139.795],[35.67,139.787],[35.65,139.779]].map(function(p){return xy(P(p[0],p[1]))}).join("L")+'" fill="none" stroke="#d6f0f0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>';
  var pc=P(35.6852,139.7528);o+='<ellipse cx="'+pc[0].toFixed(1)+'" cy="'+pc[1].toFixed(1)+'" rx="20" ry="26" fill="#e6f4dc"/>';
  o+='<g opacity="'+f+'">';
  LINES.forEach(function(L){var pts=L.s.map(function(k){return P(A[k][0],A[k][1])});o+='<path d="'+rpath(pts,12,L.loop)+'" fill="none" stroke="'+L.c+'" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>'});
  ["tokyo","ueno","shinjuku","shibuya","ikebukuro","ginza","shinagawa","akiba","akasaka"].forEach(function(k){var p=P(A[k][0],A[k][1]);o+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="5.2" fill="#fff" stroke="#2a2138" stroke-width="2"/>'});
  if(lblOn)LBL.forEach(function(l){var p=P(A[l[0]][0],A[l[0]][1]);o+='<text x="'+(p[0]+l[2]).toFixed(1)+'" y="'+(p[1]+l[3]).toFixed(1)+'" font-size="10.5" font-weight="700" fill="#2a2138" text-anchor="'+l[4]+'" stroke="#fff" stroke-width="3.5" paint-order="stroke">'+l[1]+'</text>'});
  return o+'</g>'}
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
  for(var it=0;it<24;it++)for(var i=0;i<q.length;i++)for(var j=i+1;j<q.length;j++){var dx=q[j][0]-q[i][0],dy=q[j][1]-q[i][1],d=Math.hypot(dx,dy);if(d<46){if(d<.01){dx=0;dy=1;d=1}var m=(46-d)/2+.5;q[i][0]-=dx/d*m;q[i][1]-=dy/d*m;q[j][0]+=dx/d*m;q[j][1]+=dy/d*m}}
  return q}
function shortName(s){var n=String(s.n).replace(/\s*\(.*?\)/,"");var a=n.split(/\s[·+]\s/);n=a[0].length>3?a[0]:n;return n.length>15?n.slice(0,14)+"…":n}
function pinG(s,i,p,sel,lab){
  var K=iconFor(s),t=sel?40:34,h=t/2;
  return'<g class="pin'+(sel?" sel":"")+'" data-id="'+s.id+'" transform="translate('+p[0].toFixed(1)+','+p[1].toFixed(1)+')" tabindex="0" role="button" aria-label="'+(i+1)+'. '+String(s.n).replace(/"/g,"")+'">'+
   (sel?'<circle r="'+(h+7)+'" fill="rgba(181,44,107,.2)"/>':'')+
   '<rect x="'+-h+'" y="'+-h+'" width="'+t+'" height="'+t+'" rx="12" fill="'+(TONE[K]||TONE.pin)+'" stroke="#fff" stroke-width="3"/><g transform="translate('+(-h*.72)+','+(-h*.72)+') scale('+(t*.72/48)+')">'+(I[K]||I.pin)+'</g>'+
   '<g transform="translate('+(h-2)+','+(-h+2)+')"><circle r="9" fill="#b52c6b" stroke="#fff" stroke-width="2"/><text y="4" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle">'+(i+1)+'</text></g>'+
   (lab?'<text y="'+(h+13)+'" font-size="10.5" font-weight="700" fill="#2a2138" text-anchor="middle" stroke="#fff" stroke-width="3.5" paint-order="stroke">'+shortName(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</text>':'')+'</g>'}
/* ภาพรวม: ป้ายสถานที่เด่นของทริป */
var OV=[["torii",[35.7117,139.7966],14,"อาซากุสะ",14,-4],["food",[35.7105,139.7745],21,"อเมโยโกะ",-34,20],["tower",[35.6586,139.7454],14,"โตเกียวทาวเวอร์",10,12],["sushi",[35.6655,139.7707],20,"สึกิจิ",34,10],["torii",[35.6764,139.6993],19,"เมจิ",-6,-30],["wheel",[35.6268,139.774],20,"โอไดบะ",0,0],["castle",[35.6329,139.8804],18,"ดิสนีย์",-8,6],["lights",[35.6812,139.7637],14,"ไฟประดับ",40,-12]];
function tileG(k,x,y,s,lab,day,fade){var h=s/2;return'<g class="ovt" data-day="'+day+'" transform="translate('+x.toFixed(1)+','+y.toFixed(1)+')" opacity="'+(fade==null?1:fade)+'"><rect x="'+-h+'" y="'+-h+'" width="'+s+'" height="'+s+'" rx="12" fill="'+TONE[k]+'" stroke="#fff" stroke-width="3"/><g transform="translate('+(-h*.72)+','+(-h*.72)+') scale('+(s*.72/48)+')">'+I[k]+'</g>'+(lab?'<text y="'+(h+12)+'" font-size="10" font-weight="700" fill="#2a2138" text-anchor="middle" stroke="#fff" stroke-width="3.2" paint-order="stroke">'+lab+'</text>':'')+'</g>'}
function edgeG(fade){
  var u=P(A.ueno[0],A.ueno[1]),sj=P(A.shinjuku[0],A.shinjuku[1]),o='<g opacity="'+fade+'">';
  o+='<path d="M'+xy(u)+' Q300 40 '+xy(EDGE.narita)+'" fill="none" stroke="#5aa9f0" stroke-width="4.5" stroke-dasharray="1 8" stroke-linecap="round"/>';
  o+='<path d="M'+xy(u)+' Q150 70 '+xy(EDGE.gala)+'" fill="none" stroke="#7f8fe0" stroke-width="4.5" stroke-dasharray="1 8" stroke-linecap="round"/>';
  o+='<path d="M'+xy(sj)+' Q6 330 '+xy(EDGE.fuji)+'" fill="none" stroke="#9a7fe0" stroke-width="4.5" stroke-dasharray="1 8" stroke-linecap="round"/>';
  o+=tileG("plane",EDGE.narita[0],EDGE.narita[1],38,"นาริตะ",14,1)+tileG("snow",EDGE.gala[0],EDGE.gala[1],38,"GALA · 76 นาที",17,1)+tileG("fuji",EDGE.fuji[0],EDGE.fuji[1],38,"ฟูจิ · 2 ชม.",15,1);
  return o+'</g>'}
function regionalBase(D){return'<rect x="-200" y="-200" width="760" height="880" fill="#f6f1f9"/>'}

/* วาดแผนที่: D=null → ภาพรวมทั้งทริป; D=วัน → เส้นทางวันนั้น */
function draw(svg,D,o){
  o=o||{};var sel=o.sel,h="",q=null;
  if(!D){
    h=baseTokyo(1,true)+edgeG(1);
    OV.forEach(function(t){var p=P(t[1][0],t[1][1]);h+=tileG(t[0],p[0]+t[4],p[1]+t[5],34,t[3],t[2],1)});
    svg.setAttribute("viewBox","-8 -4 "+(W+16)+" "+(H+8));
  }else{
    var reg=isRegional(D);q=layout(D);
    h=reg?regionalBase(D):baseTokyo(.3,false)+edgeG(.0);
    var seq=[];D.stops.forEach(function(s,i){var p=q[i],last=seq[seq.length-1];if(!last||Math.hypot(last[0]-p[0],last[1]-p[1])>3)seq.push(p)});
    if(seq.length>1){var d="M"+seq.map(xy).join("L");h+='<path d="'+d+'" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="#b52c6b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+(reg?"1 9":"0")+'" class="rt9"/>'}
    D.stops.forEach(function(s,i){var lab=sel===s.id;if(!lab){lab=true;for(var j=0;j<q.length;j++)if(j!==i&&Math.abs(q[j][0]-q[i][0])<70&&q[j][1]-q[i][1]>-14&&q[j][1]-q[i][1]<40){lab=false;break}}h+=pinG(s,i,q[i],sel===s.id,lab)});
    var xs=q.map(function(p){return p[0]}),ys=q.map(function(p){return p[1]}),x0=Math.min.apply(0,xs)-46,x1=Math.max.apply(0,xs)+46,y0=Math.min.apply(0,ys)-46,y1=Math.max.apply(0,ys)+56;
    var w=Math.max(x1-x0,260),hh=Math.max(y1-y0,260),asp=(o.aspect||W/H);if(w/hh<asp)w=hh*asp;else hh=w/asp;
    var cx=(x0+x1)/2,cy=(y0+y1)/2;
    svg.setAttribute("viewBox",(cx-w/2).toFixed(1)+" "+(cy-hh/2).toFixed(1)+" "+w.toFixed(1)+" "+hh.toFixed(1));
  }
  svg.innerHTML=h;return q}

/* แผนที่จิ๋ว (หน้า "วันนี้"): ช่วงจากจุดที่แล้ว → จุดถัดไป */
function mini(prev,next){
  if(!next||next.ll[1]<139.5||next.ll[0]>35.8||next.ll[1]>139.95)return"";
  if(prev&&(prev.ll[1]<139.5||prev.ll[0]>35.8||prev.ll[1]>139.95))prev=null;
  var b=pos(next),a=prev?pos(prev):null,k=iconFor(next);
  var xs=[b[0]].concat(a?[a[0]]:[]),ys=[b[1]].concat(a?[a[1]]:[]);
  var x0=Math.min.apply(0,xs)-60,x1=Math.max.apply(0,xs)+60,y0=Math.min.apply(0,ys)-50,y1=Math.max.apply(0,ys)+55,w=Math.max(x1-x0,200),hh=Math.max(y1-y0,110),asp=2.4;
  if(w/hh<asp)w=hh*asp;else hh=w/asp;var cx=(x0+x1)/2,cy=(y0+y1)/2;
  var h=baseTokyo(.75,true);
  if(a)h+='<path d="M'+xy(a)+'L'+xy(b)+'" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M'+xy(a)+'L'+xy(b)+'" fill="none" stroke="#b52c6b" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 8"/><circle cx="'+a[0].toFixed(1)+'" cy="'+a[1].toFixed(1)+'" r="6" fill="#fff" stroke="#b52c6b" stroke-width="3"/>';
  h+=tileG(k,b[0],b[1],38,"",0,1);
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

window.V9={icon:icon,tile:tile,iconFor:iconFor,cover:cover,draw:draw,mini:mini,pan:pan,layout:layout,isRegional:isRegional,LINES:LINES,tone:TONE,P:P};
})();
