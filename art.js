/* ภาพประกอบแผนที่ 2 มิติ (วาดเองด้วย SVG) — ไม่ใช้ข้อมูลแผนที่จากภายนอก */
(function(){
"use strict";
var K="#243350",CR="#fff3d6",RED="#e0452c",BLU="#4b86b8",YEL="#ffd33d",GRN="#5fae4a",GRD="#3f8f3a";
var S='stroke="'+K+'" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
var S1='stroke="'+K+'" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"';
function shadow(rx,y){return '<ellipse cx="2" cy="'+y+'" rx="'+rx+'" ry="'+(rx*.22)+'" fill="'+K+'" opacity=".2"/>'}
function wn(x,y,w,h){return '<rect class="wb" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/><rect class="wn" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>'}
function person(x,y,c,cls){return '<g transform="translate('+x+','+y+')"><g class="'+(cls||"")+'"><circle cy="-6.5" r="2.1" fill="#f3c9a0" stroke="'+K+'" stroke-width=".8"/><path d="M-2.4 0V-4.2Q0-5.6 2.4-4.2V0Z" fill="'+c+'" stroke="'+K+'" stroke-width=".8"/></g></g>'}
function tree(x,y,s,c){s=s||1;c=c||GRN;return '<g transform="translate('+x+','+y+') scale('+s+')"><rect x="-1" y="-2" width="2" height="5" fill="#8a5a3a"/><circle cy="-6" r="6.5" fill="'+c+'" '+S1+'/><circle cx="-2" cy="-8" r="2" fill="#fff" opacity=".28"/></g>'}
function pine(x,y,s,snow){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')"><rect x="-1" y="0" width="2" height="4" fill="#6b4a32"/><path d="M0-16L-7 0H7Z" fill="#2f7a4a" '+S1+'/><path d="M0-10L-5 0H5Z" fill="#3a8c58"/>'+(snow?'<path d="M0-16L-3.2-9L-1-10L0-8L1-10L3.2-9Z" fill="#fff"/>':'')+'</g>'}

var ART={
/* Tokyo Tower */
tower:shadow(20,2)+'<path d="M-19 1L-5-40L-2.6-64H2.6L5-40L19 1Z" fill="#ea5a34" '+S+'/><path d="M-12-18H12L9.6-27H-9.6Z" fill="#fff" '+S1+'/><path d="M-4.8-41H4.8L4.4-48H-4.4Z" fill="#fff" '+S1+'/><path d="M-14 1L-6-18M14 1L6-18M-12-9L12-9M-8-27L8-18M8-27L-8-18" stroke="'+K+'" stroke-width=".8" fill="none"/><rect x="-11" y="-31" width="22" height="5" rx="1.5" fill="#fff" '+S1+'/><rect x="-6" y="-49" width="12" height="3.5" rx="1" fill="#fff" '+S1+'/><path d="M0-64V-82" stroke="'+K+'" stroke-width="2"/><path d="M0-74V-82" stroke="#fff" stroke-width="1.6"/><path d="M-9 1Q0-15 9 1" fill="'+CR+'" '+S1+'/><circle class="twk" cx="0" cy="-84" r="2.6" fill="#ff6d52"/><path d="M-16 1H16" stroke="'+K+'" stroke-width="1.6"/>',
/* ชิบูย่า: สแครมเบิลครอสซิ่ง + Hikarie */
shibuya:shadow(36,24)+'<path d="M-34 6L-4-10L38 6L6 30Z" fill="#6c768d" '+S+'/><g stroke="#fff" stroke-width="2.6" stroke-linecap="butt" opacity=".95"><path d="M-27 3L5 25M-19-1L13 21M-11-5L21 17M-3-8L29 14"/><path d="M-14 24L22-10M-4 28L32-6"/></g><path d="M-34 6L-4-10L38 6" fill="none" '+S+'/>'
 +'<g><rect x="-44" y="-52" width="22" height="48" fill="#8cc1e6" '+S+'/><path d="M-44-52L-33-60L-22-52Z" fill="#b9dcf2" '+S+'/>'+[0,1,2,3,4].map(function(i){return wn(-40,-46+i*9,5,5)+wn(-31,-46+i*9,5,5)}).join('')+'</g>'
 +'<g><rect x="12" y="-38" width="24" height="28" rx="9" fill="#ee6a8c" '+S+'/><path d="M12-26H36M12-18H36" stroke="#fff" stroke-width="1.2" opacity=".7"/><rect x="16" y="-34" width="16" height="7" rx="2" fill="#fff" '+S1+'/><text x="24" y="-28.2" text-anchor="middle" font-size="6.4" font-weight="800" fill="#c0305a" style="font-family:\'Noto Sans Thai\',sans-serif">109</text></g>'
 +person(-6,12,"#e0452c","bobp")+person(6,16,"#4b86b8","bobp")+person(18,12,"#5fae4a","bobp")+person(0,24,"#f3a712","bobp")+person(-16,14,"#c2388e"),
/* โทริอิ Meiji Jingu + ป่า */
torii:shadow(36,22)+'<path d="M-38 6Q-28-18-16-8Q-12-24 0-14Q12-24 16-8Q28-18 38 6Z" fill="#4a9a3c" '+S+'/><path d="M-30 6Q-22-6-14 0M16 0Q24-6 32 6" fill="none" stroke="#2f7a3a" stroke-width="1.4"/><g '+S+'><path d="M-26-24Q0-34 26-24L24-18H-24Z" fill="#2c2a30"/><rect x="-20" y="-18" width="40" height="5" fill="#8b4f33"/><rect x="-17" y="-19" width="8" height="40" rx="1" fill="#9a5a3a"/><rect x="9" y="-19" width="8" height="40" rx="1" fill="#9a5a3a"/></g><path d="M-9 22V6M9 22V6" stroke="#6a3b24" stroke-width="1" opacity=".6"/><path d="M-6 22L0 6L6 22" fill="#e9d6ae" stroke="none"/>'+person(0,24,"#c2388e")+'<rect x="-3" y="-13" width="6" height="8" fill="#ece1c4" '+S1+'/>',
/* Ameyoko */
ameyoko:shadow(40,24)+'<path d="M-38 22V-14Q0-46 38-14V22" fill="none" '+S+'/><path d="M-38 22V-14Q0-46 38-14V22Z" fill="#fff3d6" opacity=".55"/><rect x="-26" y="-38" width="52" height="18" rx="4" fill="'+RED+'" '+S+'/><rect x="-23" y="-35" width="46" height="12" rx="2.5" fill="none" stroke="'+YEL+'" stroke-width="1.2"/><text y="-25" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" style="font-family:\'Noto Sans Thai\',sans-serif">アメ横</text>'
 +'<g><path d="M-34 4H-14L-17-6H-31Z" fill="#e0452c" '+S1+'/><path d="M-30-6l-2 10M-26-6v10M-22-6l1 10" stroke="#fff" stroke-width="2"/><rect x="-33" y="4" width="18" height="12" fill="#f6d9a8" '+S1+'/><path d="M14 4H34L31-6H17Z" fill="#3b7fb8" '+S1+'/><path d="M18-6l-1 10M23-6v10M28-6l1 10" stroke="#fff" stroke-width="2"/><rect x="15" y="4" width="18" height="12" fill="#f6d9a8" '+S1+'/></g>'
 +'<g '+S1+'><circle cx="-7" cy="8" r="4.5" fill="'+YEL+'"/><circle cx="1" cy="10" r="4.5" fill="#f59a23"/><circle cx="8" cy="8" r="4.5" fill="'+YEL+'"/></g><path d="M-10-18V-12M10-18V-12" stroke="'+K+'" stroke-width="1"/><g class="bob"><rect x="-13" y="-14" width="6" height="8" rx="2" fill="'+RED+'" '+S1+'/><rect x="7" y="-14" width="6" height="8" rx="2" fill="'+RED+'" '+S1+'/></g>'+person(-4,22,"#4f9a2e")+person(6,23,"#7a4fb5"),
/* ตลาด Tsukiji */
tsukiji:shadow(38,24)+'<path d="M-38 4L0-20L38 4Z" fill="#e9eef6" '+S+'/><path d="M-26-3L0-17L26-3" fill="none" stroke="'+BLU+'" stroke-width="2"/><rect x="-34" y="4" width="68" height="18" fill="#f6d9a8" '+S+'/><rect x="-14" y="8" width="28" height="9" rx="2" fill="#fff" '+S1+'/><text y="15.5" text-anchor="middle" font-size="9" font-weight="800" fill="'+RED+'" style="font-family:\'Noto Sans Thai\',sans-serif">築地</text><g class="bob"><path d="M-38-8Q-14-34 14-14L30-26L28 2L14-4Q-14 12-38-8Z" fill="#3b7fb8" '+S+'/><path d="M-32-8Q-12-2 12-8" stroke="#fff" stroke-width="2.2" fill="none"/><path d="M-30-14Q-14-26 6-18" stroke="#9fd0ee" stroke-width="2" fill="none"/><circle cx="-26" cy="-13" r="2.4" fill="#fff" stroke="'+K+'" stroke-width=".9"/><path d="M14-14L20-6" stroke="'+K+'" stroke-width="1" fill="none"/></g>'+person(-24,25,"#e0452c")+person(26,25,"#2a7fbf"),
/* ชิงช้าสวรรค์ Odaiba */
odaiba:shadow(26,30)+'<path d="M-15 32L0 0L15 32" fill="none" '+S+'/><path d="M-9 32L0 6L9 32" fill="none" '+S1+'/><g class="spin"><circle r="30" fill="'+CR+'" fill-opacity=".35" '+S+'/><circle r="20" fill="none" '+S1+'/><path d="M-30 0H30M0-30V30M-21-21L21 21M21-21L-21 21" '+S1+'/><g '+S1+'><circle cx="30" r="4.4" fill="'+RED+'"/><circle cx="-30" r="4.4" fill="'+BLU+'"/><circle cy="30" r="4.4" fill="'+YEL+'"/><circle cy="-30" r="4.4" fill="#5fae4a"/><circle cx="21" cy="21" r="4.4" fill="#c2388e"/><circle cx="-21" cy="-21" r="4.4" fill="#f59a23"/><circle cx="21" cy="-21" r="4.4" fill="#18a5a5"/><circle cx="-21" cy="21" r="4.4" fill="#fff"/></g></g><circle r="3.4" fill="#fff" '+S1+'/>',
/* Rainbow Bridge */
bridge:shadow(48,18)+'<path d="M-52 4Q-26-30 0 2Q26-30 52 4" fill="none" '+S+'/><path d="M-52 4Q-26-28 0 2Q26-28 52 4" fill="none" stroke="#fff" stroke-width=".8" stroke-dasharray="2 3"/><rect x="-54" y="10" width="108" height="6" fill="#fff" '+S+'/><path d="M-54 13H54" stroke="'+RED+'" stroke-width="1.4"/><path d="M-40-4V10M-33-10V10M-26-14V10M-19-9V10M-12-4V10M-5 0V10M5 0V10M12-4V10M19-9V10M26-14V10M33-10V10M40-4V10" stroke="'+K+'" stroke-width=".8"/><rect x="-30" y="-28" width="7" height="40" fill="#e9eef6" '+S+'/><rect x="23" y="-28" width="7" height="40" fill="#e9eef6" '+S+'/><path d="M-30-28H-23M23-28H30" stroke="'+RED+'" stroke-width="3"/>'+'<g class="sail"><path d="M-6 22H8L5 27H-3Z" fill="#fff" '+S1+'/><path d="M1 22V12L7 20Z" fill="'+RED+'" '+S1+'/></g>',
/* คามินาริมง Asakusa */
kami:shadow(34,22)+'<path d="M-38-14Q0-30 38-14L42-8H-42Z" fill="#46506a" '+S+'/><path d="M-30-14Q0-24 30-14" fill="none" stroke="#fff" stroke-width=".9" opacity=".6"/><rect x="-32" y="-8" width="64" height="6" fill="'+RED+'" '+S+'/><rect x="-30" y="-2" width="9" height="24" fill="#d9391f" '+S+'/><rect x="21" y="-2" width="9" height="24" fill="#d9391f" '+S+'/><rect x="-21" y="-2" width="42" height="5" fill="#d9391f" '+S1+'/><g class="bob"><path d="M-8 3H8L10 8V19L7 24H-7L-10 19V8Z" fill="'+RED+'" '+S+'/><path d="M-9 9H9M-9 19H9" stroke="'+K+'" stroke-width="1"/><text y="17" text-anchor="middle" font-size="8" font-weight="800" fill="#fff" style="font-family:\'Noto Sans Thai\',sans-serif">雷門</text></g><g class="smk" opacity=".7"><circle cx="38" cy="14" r="2.6" fill="#fff"/><circle cx="41" cy="8" r="3.2" fill="#fff"/><circle cx="37" cy="1" r="3.6" fill="#fff"/></g><rect x="34" y="14" width="8" height="8" fill="#6b4a32" '+S1+'/>'+person(-18,25,"#c2388e")+person(16,26,"#2a7fbf"),
/* สถานีโตเกียว Marunouchi */
marun:shadow(44,22)+'<rect x="-44" y="-6" width="88" height="26" fill="#b55a36" '+S+'/><path d="M-44-6H44" stroke="#f1e0c8" stroke-width="3"/><path d="M-44 4H44" stroke="#f1e0c8" stroke-width="1.6"/><g '+S+'><path d="M-44-6Q-40-28-26-6Z" fill="#6f9a96"/><path d="M26-6Q40-28 44-6Z" fill="#6f9a96"/><path d="M-14-6Q0-32 14-6Z" fill="#6f9a96"/></g>'+[-36,-22,-8,6,20,32].map(function(x){return '<path d="M'+x+' 20V10Q'+(x+3)+' 5 '+(x+6)+' 10V20Z" fill="#ffe8a8" '+S1+'/>'+'<path class="wn" d="M'+x+' 20V10Q'+(x+3)+' 5 '+(x+6)+' 10V20Z"/>'}).join('')+'<g class="twk" fill="'+YEL+'"><circle cx="-48" cy="-16" r="2"/><circle cx="48" cy="-12" r="2"/></g>'+person(-8,24,"#2a7fbf")+person(4,25,"#e0452c"),
/* ศาลาว่าการ Tocho */
tocho:shadow(30,22)+'<g '+S+'><path d="M-24 22V-42H-14V-52H-9V-42H-2V22Z" fill="#a9bad3"/><path d="M2 22V-34H10V-44H14V-34H24V22Z" fill="#92a9c9"/><path d="M-24-42H-2M2-34H24" stroke="'+K+'" stroke-width="2"/></g>'+[0,1,2,3,4,5,6].map(function(i){return wn(-20,-36+i*8.4,4,4)+wn(-11,-36+i*8.4,4,4)}).join('')+[0,1,2,3,4,5].map(function(i){return wn(6,-28+i*8.4,4,4)+wn(15,-28+i*8.4,4,4)}).join('')+'<path d="M-11-52V-62M12-44V-52" stroke="'+K+'" stroke-width="1.4"/><circle class="twk" cx="-11" cy="-63" r="1.8" fill="#ff6d52"/>',
/* เครื่องบิน Narita */
plane:'<path d="M-46 14Q-30 4-10 8" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/><g class="bob"><path d="M-20 4L20-12L26-8L8 6L4 20L-1 20L-3 9L-14 14L-17 10Z" fill="#fff" '+S+'/><path d="M10-5L4-18L8-19L16-9Z" fill="#e9eef6" '+S1+'/></g>',
/* ปราสาทเทพนิยาย */
castle:shadow(36,24)+'<g '+S+'><rect x="-30" y="-8" width="60" height="30" fill="#f6e7ef"/><rect x="-9" y="-34" width="18" height="56" fill="#fff"/><path d="M-12-34L0-62L12-34Z" fill="#3b7fb8"/><rect x="-30" y="-24" width="13" height="16" fill="#fff"/><path d="M-33-24L-23.5-44L-14-24Z" fill="#c2388e"/><rect x="17" y="-24" width="13" height="16" fill="#fff"/><path d="M14-24L23.5-44L33-24Z" fill="#c2388e"/><path d="M-6 22V8Q0 0 6 8V22Z" fill="#8cc1e6"/></g><path d="M0-62V-72" stroke="'+K+'" stroke-width="1.5"/><path d="M0-72L9-69L0-66Z" fill="'+RED+'" '+S1+'/>'+wn(-26,-20,5,6)+wn(21,-20,5,6)+wn(-3,-26,6,7)+'<g class="twk"><path d="M-44-40V-34M-47-37H-41" stroke="'+YEL+'" stroke-width="2"/><path d="M46-30V-24M43-27H49" stroke="'+YEL+'" stroke-width="2"/></g>'+tree(-40,18,.9)+tree(40,18,.9)+person(0,26,"#e0452c")+person(10,27,"#4b86b8"),
/* Skytree (ตกแต่ง) */
skytree:shadow(8,2)+'<path d="M-5 0L-2.6-56L-1.4-96H1.4L2.6-56L5 0Z" fill="#e3edf8" '+S+'/><rect x="-6.5" y="-62" width="13" height="5" rx="2" fill="#6aa0d0" '+S1+'/><rect x="-5" y="-76" width="10" height="4" rx="1.5" fill="#6aa0d0" '+S1+'/><path d="M0-96V-112" stroke="'+K+'" stroke-width="1.6"/><circle class="twk" cx="0" cy="-113" r="2" fill="#ff6d52"/>'
};
ART.tilt='';
var FUJI='';
var DECOR=[
{a:ART.skytree,x:486,y:296,k:1.0,l:"Skytree",ly:14}
];
/* รายการแลนด์มาร์ก: id สอดคล้อง stop */
var LM=[
{id:"tower",s:"14e",x:262,y:482,a:ART.tower,l:"Tokyo Tower",lx:34,ly:16,k:1.57},
{id:"shibuya",s:"19e",x:92,y:488,a:ART.shibuya,l:"Shibuya",lx:0,ly:49,k:1.43},
{id:"meiji",s:"19c",x:62,y:380,a:ART.torii,l:"Meiji Jingu",lx:0,ly:44,k:1.43},
{id:"ameyoko",s:"21a",x:440,y:136,a:ART.ameyoko,l:"Ameyoko",lx:0,ly:44,k:1.43},
{id:"asakusa",s:"14c",x:476,y:228,a:ART.kami,l:"Asakusa",lx:-8,ly:47,k:1.43},
{id:"marun",s:"14g",x:276,y:344,a:ART.marun,l:"Marunouchi",lx:-8,ly:44,k:1.35},
{id:"tocho",s:"16e",x:50,y:288,a:ART.tocho,l:"Shinjuku",lx:10,ly:44,k:1.43},
{id:"tsukiji",s:"20a",x:446,y:388,a:ART.tsukiji,l:"Tsukiji",lx:0,ly:49,k:1.35},
{id:"odaiba",s:"20e",x:474,y:504,a:ART.odaiba,l:"Odaiba",lx:0,ly:62,k:1.35},
{id:"bridge",s:"20f",x:350,y:536,a:ART.bridge,l:"Rainbow Br.",lx:0,ly:39,k:1.43},
{id:"plane",s:"14a",x:490,y:44,a:ART.plane,l:"Narita",lx:0,ly:39,k:1.43}
];

function base(rpath,loop){
 var h='';
 h+='<defs><filter id="wob" x="-10%" y="-10%" width="125%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" result="d"/><feOffset in="SourceAlpha" dx="1.5" dy="2.5" result="o"/><feFlood flood-color="#243350" flood-opacity=".26"/><feComposite in2="o" operator="in" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="d"/></feMerge></filter>'
 +'<radialGradient id="gl"><stop offset="0" stop-color="#ffd33d" stop-opacity=".95"/><stop offset="1" stop-color="#ffd33d" stop-opacity="0"/></radialGradient>'
 +'<pattern id="wv" width="26" height="14" patternUnits="userSpaceOnUse"><path d="M0 7Q6.5 1 13 7T26 7" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.3"/></pattern>'
 +'<pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#d9c58f" opacity=".55"/><circle cx="6.5" cy="6.5" r=".7" fill="#d9c58f" opacity=".4"/></pattern>'
 +'<pattern id="hat" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V6" stroke="#fff" stroke-opacity=".5" stroke-width="1.6"/></pattern>'
 +'<clipPath id="cKa"><rect x="8" y="556" width="238" height="166" rx="14"/></clipPath><clipPath id="cGa"><rect x="8" y="8" width="196" height="150" rx="14"/></clipPath><clipPath id="cMa"><rect x="268" y="582" width="244" height="140" rx="14"/></clipPath></defs>';
 /* ทะเล + คลื่น */
 h+='<rect width="520" height="730" fill="#bfe3ee"/><rect width="520" height="730" fill="url(#wv)"/>';
 var landD='M0 0H520V560Q470 572 430 560Q380 592 330 580Q260 560 200 562Q120 542 0 546Z';
 h+='<path d="'+landD+'" fill="none" stroke="#e8f7fa" stroke-width="14" opacity=".7" stroke-linejoin="round"/>';
 h+='<path class="land" d="'+landD+'" stroke="#a89a6c" stroke-width="2.2"/><path d="'+landD+'" fill="url(#dots)"/>';
 /* โซนแรเงา + เส้นประ */
 var Z=[["M340 100Q400 80 500 110Q520 190 500 250Q430 270 340 250Q320 160 340 100Z","#e5d7f0","#9a7bb8"],["M270 260Q340 280 380 300Q390 400 340 410Q280 400 270 340Z","#f3e4c5","#c29a4a"],["M30 250Q130 230 190 290Q180 400 200 470Q130 560 40 520Q20 380 30 250Z","#cdeadf","#4fa88a"],["M360 380Q440 360 500 420Q520 500 480 556Q380 566 340 500Z","#cfe3f5","#5a97c9"],["M200 420Q300 430 320 500Q280 556 200 536Q170 480 200 420Z","#fadcd2","#d9826a"]];
 h+='<g class="zone">';Z.forEach(function(z){h+='<path d="'+z[0]+'" fill="'+z[1]+'"/><path d="'+z[0]+'" fill="url(#hat)" opacity=".5"/><path d="'+z[0]+'" fill="none" stroke="'+z[2]+'" stroke-width="1.8" stroke-dasharray="6 5" opacity=".8"/>'});h+='</g>';
 /* แม่น้ำสุมิดะ + สวน */
 h+='<path d="M478 56Q470 130 452 200Q438 262 436 330Q430 384 452 432Q470 486 488 560" fill="none" stroke="#a9d6e8" stroke-width="10" stroke-linecap="round"/><path d="M478 56Q470 130 452 200Q438 262 436 330Q430 384 452 432Q470 486 488 560" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-dasharray="3 6"/>';
 h+='<ellipse cx="334" cy="182" rx="24" ry="15" fill="#bfe0a6" stroke="#7fb36a" stroke-width="1.4"/><ellipse cx="282" cy="284" rx="40" ry="30" fill="#aed8e6" stroke="#8fc5d6" stroke-width="1.5"/><ellipse cx="282" cy="284" rx="31" ry="22" fill="#c9e6b0" stroke="#7fb36a" stroke-width="1.3"/><ellipse cx="164" cy="342" rx="22" ry="14" fill="#bfe0a6" stroke="#7fb36a" stroke-width="1.4"/><ellipse cx="80" cy="404" rx="32" ry="26" fill="#a9d28f" stroke="#6ea65a" stroke-width="1.4"/>';
 /* ถนนใหญ่ (ทางด่วน) */
 h+='<path d="M20 200Q200 220 300 250T520 330" fill="none" stroke="#fff" stroke-width="7" opacity=".7"/><path d="M20 200Q200 220 300 250T520 330" fill="none" stroke="#e8d9ab" stroke-width="3.4" opacity=".9"/>';
 h+='<text class="zt" x="350" y="104" fill="#6b4a8a">ย่านเก่า · กินริมทาง</text><text class="zt" x="196" y="270" fill="#8a6a2a" text-anchor="middle">ไฟเมือง</text><text class="zt" x="92" y="330" fill="#2f7a63">เมืองไม่หลับ</text><text class="zt" x="380" y="372" fill="#2e6fa8">ริมอ่าว</text><text class="zt" x="196" y="440" fill="#a8452a">วิวเมือง</text>';
 /* สายรถไฟใต้ดิน (ลายประกอบ) */
 var ML=[["#f39700",[[482,230],[430,230],[396,262],[396,390],[336,446],[252,446],[160,500],[96,490]],"Ginza"],
 ["#e60012",[[18,308],[190,308],[238,356],[334,356],[376,318],[376,160]],"Marunouchi"],
 ["#9c5e31",[[300,150],[236,196],[170,196],[140,246],[140,420],[96,470]],"Fukutoshin"],
 ["#b6007a",[[120,250],[190,250],[256,300],[300,420],[372,490],[440,470]],"Oedo"],
 ["#00a040",[[18,396],[132,396],[170,420],[220,462],[300,430],[340,386]],"Chiyoda"],
 ["#a7a79c",[[24,530],[120,528],[250,520],[340,420],[392,230]],"Hibiya"]];
 h+='<g class="mlines">';var STN=[["Ginza",366,418,0],["Akasaka-mitsuke",214,332,1],["Roppongi",214,446,0],["Ikebukuro",150,214,2],["Kasuga",300,232,3]];
 ML.forEach(function(m){var d=rpath(m[1],26);h+='<path d="'+d+'" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="'+m[0]+'" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/>';
  var q=m[1];for(var i=0;i<q.length-1;i++){var L=Math.hypot(q[i+1][0]-q[i][0],q[i+1][1]-q[i][1]);if(L>70){var mx=(q[i][0]+q[i+1][0])/2,my=(q[i][1]+q[i+1][1])/2;h+='<circle cx="'+mx.toFixed(1)+'" cy="'+my.toFixed(1)+'" r="4.2" fill="#fff" stroke="'+K+'" stroke-width="1.6"/>'}}});
 STN.forEach(function(t){var w=t[0].length*6.2+12;h+='<g class="stn"><rect x="'+(t[1]-w/2)+'" y="'+(t[2]-8)+'" width="'+w+'" height="15" rx="3"/><text x="'+t[1]+'" y="'+(t[2]+3.5)+'" text-anchor="middle">'+t[0]+'</text></g>'});
 /* ป้ายสายรถไฟ */
 [["Ginza","#f39700",396,300],["Marunouchi","#e60012",168,324],["Chiyoda","#00a040",176,412],["Oedo","#b6007a",300,414],["Fukutoshin","#9c5e31",236,170]].forEach(function(l){var w=l[0].length*6.4+16;h+='<g><rect x="'+(l[2]-w/2)+'" y="'+(l[3]-16)+'" width="'+w+'" height="15" rx="7.5" fill="'+l[1]+'" stroke="#fff" stroke-width="1.6"/><text x="'+l[2]+'" y="'+(l[3]-5)+'" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">'+l[0]+'</text></g>'});
 h+='</g>';
 /* วง JR */
 var ring=[[394,170],[366,322],[338,430],[250,500],[130,480],[98,340],[112,290],[190,180],[330,130]];
 var rd=loop(ring);
 h+='<g class="ringg"><path id="yam" d="'+rd+'" fill="none" stroke="#fff" stroke-width="9" opacity=".9"/><path d="'+rd+'" fill="none" stroke="#86c06c" stroke-width="5.2"/><path d="'+rd+'" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="7 7" opacity=".85"/></g>';
 h+='<text x="238" y="203" font-size="12" font-weight="800" fill="#4e8a3a" transform="rotate(-12 238 203)" stroke="#fffaf0" stroke-width="3" paint-order="stroke">JR วงยามาโนเตะ</text>';
 ring.forEach(function(p){h+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4" fill="#fff" stroke="'+K+'" stroke-width="1.5"/>'});
 /* Keisei ไป Narita */
 h+='<path d="M372 150Q470 130 490 44" fill="none" stroke="#fff" stroke-width="6" opacity=".8"/><path d="M372 150Q470 130 490 44" fill="none" stroke="#5a6f90" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>';
 /* ================= ช่องแทรก ================= */
 /* GALA Yuzawa */
 h+='<g clip-path="url(#cGa)"><rect x="8" y="8" width="196" height="150" fill="#cfe7f6"/>'
 +'<path d="M8 120L58 52L84 80L120 30L168 96L204 74V158H8Z" fill="#dfeaf5" '+S+'/><path d="M120 30L106 54L116 50L124 62L134 48L150 66L142 48Z" fill="#fff" '+S1+'/><path d="M58 52L50 66L60 62L66 72L76 64Z" fill="#fff" '+S1+'/>'
 +'<path d="M8 158V112Q80 96 204 136V158Z" fill="#fff" '+S+'/><path d="M20 128Q90 112 190 146" fill="none" stroke="#bcd3e8" stroke-width="1.4"/>'
 +pine(30,132,1.1,1)+pine(44,138,.9,1)+pine(54,126,.8,1)+pine(168,138,1.1,1)+pine(180,144,.9,1)+pine(154,148,.8,1)+pine(190,128,.8,1)
 +'<path d="M22 140L148 56" stroke="'+K+'" stroke-width="1.2" stroke-dasharray="2 3" fill="none"/><g><rect x="-6" y="0" width="12" height="9" rx="2" fill="#e0452c" '+S1+'><animateMotion dur="12s" repeatCount="indefinite" path="M26 140L148 66L26 140"/></rect></g>'
 +'<rect x="150" y="48" width="9" height="10" fill="#fff" '+S1+'/><g class="snow">'+Array.apply(0,Array(16)).map(function(_,i){return '<circle cx="'+(16+i*12)+'" cy="'+((i*37)%150+8)+'" r="'+(1.2+(i%3)*.5)+'" fill="#fff" style="animation-delay:-'+(i*.6)+'s"/>'}).join('')+'</g>'
 +'<g class="train"><rect x="-4" y="-8" width="44" height="8" rx="4" fill="#fff" '+S1+'/><path d="M0-3H40" stroke="#2a7fbf" stroke-width="2.2"/><path d="M36-8Q44-6 42 0H36Z" fill="#eaf3fb" '+S1+'/><rect x="10" y="-6" width="3" height="2.4" fill="#2a7fbf"/><rect x="18" y="-6" width="3" height="2.4" fill="#2a7fbf"/><rect x="26" y="-6" width="3" height="2.4" fill="#2a7fbf"/></g>'
 +'</g>';
 /* Kawaguchiko */
 h+='<g clip-path="url(#cKa)"><rect x="8" y="556" width="238" height="166" fill="#d6ecf8"/><path d="M8 640Q40 628 70 640T130 640T200 640T246 636V690H8Z" fill="#bcd9ea" opacity=".6"/>'
 +'<g><path d="M26 690L92 604Q128 584 164 604L232 690Z" fill="#5a86bd" '+S+'/><path d="M128 588L164 604L232 690H150Z" fill="#3d6ba2" opacity=".5"/><path d="M92 604Q128 584 164 604L174 618L160 612L150 628L138 612L126 632L114 612L102 626L84 612Z" fill="#fff" '+S+'/><path d="M104 630Q128 622 150 632" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7"/><ellipse class="cap" cx="128" cy="598" rx="24" ry="5" fill="#fff" opacity=".85"/></g>'
 +'<rect x="8" y="690" width="238" height="32" fill="#86c5df"/><path d="M30 692L226 692L186 722H70Z" fill="#5a86bd" opacity=".28"/><path d="M14 702H60M110 708H170M190 698H236M40 714H100M150 716H214" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>'
 +'<path d="M8 692Q70 676 130 688T246 686" fill="none" stroke="#c9ad82" stroke-width="6"/><path d="M8 692Q70 676 130 688T246 686" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="4 5"/>'
 +pine(24,684,1.2)+pine(38,688,1)+pine(218,684,1.2)+pine(232,688,1)+pine(206,690,.9)
 +'<g class="drive"><rect x="-9" y="-8" width="18" height="7" rx="3" fill="#fff" '+S1+'/><path d="M-5-8L-3-12H4L6-8Z" fill="#9fd0ee" '+S1+'/><circle cx="-5" cy="-1" r="2" fill="'+K+'"/><circle cx="5" cy="-1" r="2" fill="'+K+'"/><rect x="-9" y="-5" width="18" height="2" fill="#e0452c"/></g>'
 +'<g class="sail"><path d="M60 706H78L74 712H64Z" fill="#fff" '+S1+'/><path d="M69 706V696L76 704Z" fill="#f59a23" '+S1+'/></g></g>';
 /* Maihama */
 h+='<g clip-path="url(#cMa)"><rect x="268" y="582" width="244" height="140" fill="#fde9e4"/><rect x="268" y="690" width="244" height="32" fill="#cfe7d6"/><path d="M268 696Q340 684 400 696T512 692" fill="none" stroke="#c9ad82" stroke-width="7"/>'
 +'<g class="fw"><circle cx="330" cy="612" r="9" fill="none" stroke="#f59a23" stroke-width="2" stroke-dasharray="2 3"/><circle cx="480" cy="606" r="11" fill="none" stroke="#c2388e" stroke-width="2" stroke-dasharray="2 3"/><circle cx="450" cy="626" r="7" fill="none" stroke="#18a5a5" stroke-width="2" stroke-dasharray="2 3"/></g>'
 +tree(284,700,1.2)+tree(300,704,1)+tree(494,700,1.2)+tree(478,704,1)+tree(354,706,.9)+tree(466,708,.9)
 +'<g transform="translate(316,692)"><rect x="-22" y="-14" width="44" height="14" fill="#fff" '+S+'/><path d="M-26-14H26L22-22H-22Z" fill="#e0452c" '+S+'/><path d="M-16-9H16" stroke="#8cc1e6" stroke-width="5"/></g><g class="train2"><rect x="-4" y="-8" width="40" height="8" rx="3" fill="#f3f3ee" '+S1+'/><path d="M0-3H36" stroke="#d6402a" stroke-width="2"/></g></g>';
 h+='<rect class="inset" x="8" y="8" width="196" height="150" rx="14"/><text class="it" x="18" y="28">GALA Yuzawa · ชิงกันเซ็น ~76 นาที</text>';
 h+='<rect class="inset" x="8" y="556" width="238" height="166" rx="14"/><text class="it" x="36" y="576">Kawaguchiko · ~2 ชม.</text>';
 h+='<rect class="inset" x="268" y="582" width="244" height="140" rx="14"/><text class="it" x="278" y="602">Maihama · JR ~15 นาที</text>';
 /* ตกแต่ง: เมฆ นก เรือ สถานี ต้นไม้ รถไฟ */
 h+='<g class="clouds"><g transform="translate(60,190)"><g class="cl c1"><path d="M0 12Q-4 3 8 4Q10-6 23-2Q34-7 38 5Q50 5 46 12Z" fill="#fff" stroke="'+K+'" stroke-width="1.3"/></g></g><g transform="translate(250,40)"><g class="cl c2"><path d="M0 12Q-4 3 8 4Q10-6 23-2Q34-7 38 5Q50 5 46 12Z" fill="#fff" stroke="'+K+'" stroke-width="1.3"/></g></g><g transform="translate(300,520)"><g class="cl c3"><path d="M0 12Q-4 3 8 4Q10-6 23-2Q34-7 38 5Q50 5 46 12Z" fill="#fff" stroke="'+K+'" stroke-width="1.3"/></g></g></g>';
 h+='<g class="birds"><g transform="translate(130,210)"><path class="bd1" d="M0 0Q3-4 6 0Q9-4 12 0" fill="none" stroke="'+K+'" stroke-width="1.4" stroke-linecap="round"/></g><g transform="translate(150,222)"><path class="bd2" d="M0 0Q3-4 6 0Q9-4 12 0" fill="none" stroke="'+K+'" stroke-width="1.4" stroke-linecap="round"/></g><g transform="translate(380,60)"><path class="bd3" d="M0 0Q3-4 6 0Q9-4 12 0" fill="none" stroke="'+K+'" stroke-width="1.4" stroke-linecap="round"/></g></g>';
 h+='<g transform="translate(296,574)"><g class="sail"><path d="M0 0H16L13 6H3Z" fill="#fff" stroke="'+K+'" stroke-width="1.3"/><path d="M8 0V-11L15-2Z" fill="'+RED+'" stroke="'+K+'" stroke-width="1.1"/></g></g><g transform="translate(470,566)"><g class="sail2"><path d="M0 0H16L13 6H3Z" fill="#fff" stroke="'+K+'" stroke-width="1.3"/><path d="M8 0V-11L15-2Z" fill="'+BLU+'" stroke="'+K+'" stroke-width="1.1"/></g></g>';
 return h;
}
function detail(){
 var dt='';
 [[150,332],[64,352],[168,480],[40,470],[236,232],[316,200],[398,330],[420,420],[226,396],[360,236],[150,420]].forEach(function(t){dt+=tree(t[0],t[1],.95,t[0]%2?GRN:GRD)});
 [[312,252],[212,342],[420,186],[170,260],[230,480]].forEach(function(t,i){dt+='<g transform="translate('+t[0]+','+t[1]+')"><rect x="-6" y="-7" width="12" height="'+(10+i%3*4)+'" fill="'+['#f3c6a0','#a9bad3','#e9d6ae','#c9d6a8','#d9b0b0'][i]+'" '+S1+'/>'+wn(-3,-4,2,2)+wn(1,-4,2,2)+'</g>'});
 dt+='<g transform="translate(352,506)"><g class="bob"><path d="M-9 0H9L6 6H-6Z" fill="#fff" '+S1+'/><path d="M0 0V-10L7-3Z" fill="'+RED+'" '+S1+'/></g></g>';
 return dt;
}
function detail2(){
 var d='';
 [[330,330,"#e0452c"],[336,340,"#2a7fbf"],[218,290,"#f3a712"],[404,236,"#5fae4a"],[388,242,"#c2388e"],[120,306,"#2a7fbf"],[138,300,"#e0452c"],[268,384,"#18a5a5"],[432,408,"#e0452c"],[160,490,"#f3a712"]].forEach(function(p){d+=person(p[0],p[1],p[2],"bobp")});
 [[300,452],[196,418],[420,300],[144,360],[356,386]].forEach(function(p){d+='<g transform="translate('+p[0]+','+p[1]+')"><path d="M0 0V-12" stroke="'+K+'" stroke-width="1.2"/><circle cy="-13" r="2.6" fill="#ffe08a" '+S1+'/><circle class="wn" cy="-13" r="9" style="fill:url(#gl)"/></g>'});
 return d;
}
window.MAPART={ART:ART,LM:LM,DECOR:DECOR,base:base,detail:detail,detail2:detail2,K:K,tree:tree,person:person};
})();
