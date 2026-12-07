(function(){
  var mw=document.querySelector('.mapw'),tm=document.querySelector('.tmw'),zb=document.querySelector('.zb');
  if(!mw||!tm||!zb)return;
  mw.appendChild(zb);mw.appendChild(tm);
  /* ป้ายภาษาไทยที่เด็กอ่านง่าย */
  var TH={"Tokyo Tower":"โตเกียวทาวเวอร์","Shibuya":"ชิบูย่า","Meiji Jingu":"ศาลเมจิ","Ameyoko":"อาเมโยโกะ","Asakusa":"อาซากุสะ","Marunouchi":"มารุโนะอุจิ","Shinjuku":"ชินจูกุ","Tsukiji":"สึกิจิ","Odaiba":"โอไดบะ","Rainbow Br.":"สะพานเรนโบว์","Narita":"นาริตะ","Disneyland":"ดิสนีย์แลนด์","Skytree":"สกายทรี","Fuji · ทะเลสาบ":"ฟูจิ · ทะเลสาบ"};
  [].forEach.call(document.querySelectorAll('#map .lbl text'),function(t){
    var k=t.textContent.trim();if(!TH[k])return;t.textContent=TH[k];
    var r=t.parentNode.querySelector('rect');if(!r)return;var b=t.getBBox();r.setAttribute('x',(b.x-8).toFixed(1));r.setAttribute('width',(b.width+16).toFixed(1));
  });
  /* เปิดมาที่วันของทริป (หรือวันที่ 14 ถ้ายังไม่ถึง) แทนเส้นทั้ง 8 สายพันกัน */
  var now=Date.now()+9*3600e3,d=new Date(now),day=14;
  if(d.getUTCFullYear()===2027&&d.getUTCMonth()===1&&d.getUTCDate()>=14&&d.getUTCDate()<=21)day=d.getUTCDate();
  var c=document.querySelector('.chip[data-d="'+day+'"]');if(c)setTimeout(function(){c.click()},400);
})();
/* v81b: highlight landmarks near today's stops */
(function(){function hl(){var svg=document.getElementById('map');if(!svg)return;var stops=[].slice.call(svg.querySelectorAll('.dg .stp'));var bb=stops.map(function(s){var r=s.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]});svg.querySelectorAll('.lm').forEach(function(l){var r=l.getBoundingClientRect(),c=[r.left+r.width/2,r.top+r.height/2],near=bb.some(function(p){return Math.hypot(p[0]-c[0],p[1]-c[1])<r.width*0.9});var a=l.querySelector('.art');if(a){a.style.opacity=near?.95:'';a.style.filter=near?'none':''}})}
setInterval(hl,700)})();
