/* ข้อมูลทริปญี่ปุ่น 13–21 ก.พ. 2027
   สถานะ: ok=ยืนยันแล้ว tent=ยังไม่แน่นอน book=ต้องจอง unv=ยังไม่ตรวจสอบ
   ll = ตำแหน่งบนแผนที่โดยประมาณ (lat,lon) ใช้แสดงผลเท่านั้น ปุ่มนำทางค้นหาจากชื่อ/ที่อยู่ (q)
   h = เวลา JST (HH:MM) ที่ใช้คำนวณ "ตอนนี้/ถัดไป" เป็นเวลาโดยประมาณทั้งหมด */
var ST = {ok:"ยืนยันแล้ว",tent:"ยังไม่แน่นอน",book:"ต้องจอง",unv:"ยังไม่ตรวจสอบ"};
var FLIGHT_OUT = "2027-02-13T23:45:00+07:00";   // ZG052 BKK→NRT
var FLIGHT_BACK_ARR = "2027-02-21T22:15:00+07:00"; // ZG051 ถึงกรุงเทพฯ
var ARRIVE_JST = "2027-02-14T07:30:00+09:00";

var HOTELS = {
 okachimachi:{n:"Okachimachi Urban Hotel",a:"6-16-8 Sotokanda, Chiyoda-ku, Tokyo",note:"เดิน ~3 นาทีจาก Suehirocho, ~5 นาทีจาก JR Okachimachi",ll:[35.7036,139.7736],q:"Okachimachi Urban Hotel 6-16-8 Sotokanda Chiyoda Tokyo"},
 noborisaka:{n:"The Noborisaka Hotel (Kawaguchiko)",a:"6832 Funatsu, Fujikawaguchiko-machi, Yamanashi",note:"ห้องวิวฟูจิ · เดิน ~19–23 นาทีจากสถานี หรือรถ ~5 นาที · ไม่ใช่ The Noborisaka Village",ll:[35.5072,138.7742],q:"The Noborisaka Hotel 6832 Funatsu Fujikawaguchiko"},
 ueno:{n:"Tokyo Ueno New Izu Hotel",a:"3-13-1 Higashi-Ueno, Taito-ku, Tokyo",note:"เดิน ~3 นาทีจากรถไฟใต้ดิน Ueno, 5–6 นาที JR Ueno",ll:[35.7117,139.7810],q:"Tokyo Ueno New Izu Hotel 3-13-1 Higashi-Ueno"}
};

var DAYS = [
{d:14,date:"2027-02-14",wd:"อาทิตย์",title:"ถึงญี่ปุ่น คืนวาเลนไทน์",en:"Arrival and a tower at dusk",hero:"towerday",stay:"okachimachi",
 money:{n:"Tokyo Tower + Zojoji ยามพลบค่ำ แล้วไฟ Marunouchi",time:"ราว 16:45–17:15 (พระอาทิตย์ตกราว 17:10) แล้วต่อไฟประดับถึง 22:30",wx:"ถ้าฝนหรือมีเมฆหนา เลื่อนไฟ Marunouchi มาก่อน และกินมื้อเย็นเร็วขึ้น"},
 note:"ลงเครื่อง 07:30 โดยไม่ได้นอน วันนี้เดินเบา ๆ และเช็กอินได้ตั้งแต่ 15:00",
 stops:[
 {id:"14a",h:"07:30",t:"07:30",n:"ถึงนาริตะ",lat:"Narita",ll:[35.772,140.3929],q:"Narita International Airport",s:["ok"],d:"ZG052 ถึง 07:30 ผ่านตม.แล้วเตรียมบัตร IC (Welcome Suica Mobile สำหรับ iPhone, บัตรจริงสำหรับ Android)",go:null},
 {id:"14b",h:"08:45",t:"~08:45",n:"Skyliner → Keisei Ueno",jp:"スカイライナー",ll:[35.7113,139.7745],q:"Keisei Ueno Station",s:["tent","unv"],d:"ใช้เวลา ~36–41 นาที ราว ¥2,470–2,580 (ไม่อยู่ใน Wide Pass) ฝากกระเป๋าที่โรงแรม หรือใช้ล็อกเกอร์ Keisei/JR Ueno",go:{m:"Skyliner",min:"36–41"},bk:"ถ้ารถเต็มหรือช้า นั่ง Keisei Access Express ราคาถูกกว่า (ตรวจในแอปนำทาง)"},
 {id:"14c",h:"10:30",t:"10:30–13:30",n:"อาซากุสะ · Nakamise",jp:"浅草・仲見世",ll:[35.7117,139.7966],q:"Nakamise-dori Asakusa",s:["tent"],d:"เดินกินของริมทาง ถ่ายรูปประตู Senso-ji พอเป็นที่ระลึก ไม่เข้าวัด",go:{m:"รถไฟสาย Ginza จาก Ueno"},food:[{n:"Asakusa Menchi",x:"เมนจิคัตสึ ~¥300"},{n:"Kagetsudo",x:"เมลอนปัง"},{n:"Unagi Irokawa",x:"ปลาไหล เปิด 11:30–14:00"}],bk:"ฝนตก: กินที่ซอยในร่ม Nakamise แล้วกลับ Ueno เร็วขึ้น"},
 {id:"14d",h:"15:00",t:"15:00",n:"เช็กอิน Okachimachi Urban Hotel",ll:HOTELS_LL("okachimachi"),q:HOTELS_Q("okachimachi"),a:"6-16-8 Sotokanda, Chiyoda-ku, Tokyo",s:["ok"],d:"พักสั้น ๆ ก่อนออกตอนเย็น",go:null},
 {id:"14e",h:"16:45",t:"~16:45",n:"Tokyo Tower + Zojoji",jp:"東京タワー・増上寺",ll:[35.6586,139.7454],q:"Tokyo Tower",s:["tent","unv"],star:true,d:"ถ่ายภาพภายนอกตอนพระอาทิตย์ตก โดยใช้ Zojoji เป็นกรอบ ถ่ายรูปอย่างเดียว ไม่เข้าวัด ไม่ขึ้นจุดชมวิวเสียเงิน",go:{m:"เดินจาก Akabanebashi ~5 นาที หรือ Onarimon ~6 นาที"},bk:"เมฆหนา: ถ่ายรูปสั้น ๆ แล้วไปไฟ Marunouchi"},
 {id:"14f",h:"18:30",t:"18:30–20:30",n:"ดินเนอร์วาเลนไทน์ ย่าน Marunouchi",ll:[35.6795,139.7655],q:"Kakoiya Marunouchi",s:["book","unv"],d:"ตัวเลือกแนะนำ: Kakoiya (โรบาตะ ~¥6,000), Kitamaru (อาหารทะเล/สาเก), Uomaru Honten (ใต้ราง) ตัวเลือกหรู: Tower View Terrace, Terrace Dining TANGO, Tofuya Ukai (ต้องจอง) ที่อยู่ร้านรอ Japan Food Scout",go:{m:"รถไฟไป Tokyo/Yurakucho"},food:[{n:"Kakoiya",x:"โรบาตะ ใกล้ทางออกใต้ Marunouchi"},{n:"Kitamaru",x:"อาหารทะเล/สาเก"},{n:"Uomaru Honten",x:"ใต้ราง"}],bk:"ถ้าไม่ได้จอง: เดินหาอิซากายะใต้ราง Yurakucho"},
 {id:"14g",h:"20:30",t:"20:30–22:30",n:"ไฟประดับ Marunouchi Naka-dori",jp:"丸の内仲通り",ll:[35.6812,139.7637],q:"Marunouchi Naka-dori",s:["tent","unv"],d:"ไฟประดับสิ้นสุด 14 ก.พ. 2027 เวลา 16:00–23:00 (ตรวจอีกครั้งก่อนไป)",go:{m:"เดิน",min:"5–10"}},
 {id:"14h",h:"22:30",t:"22:30",n:"กลับโรงแรม",ll:HOTELS_LL("okachimachi"),q:HOTELS_Q("okachimachi"),a:"6-16-8 Sotokanda, Chiyoda-ku, Tokyo",s:["ok"],d:"JR จาก Tokyo ไป Okachimachi (ตรวจในแอปนำทาง)",go:{m:"JR"}}
 ]},
{d:15,date:"2027-02-15",wd:"จันทร์",title:"ไปคาวากุจิโกะ ปั่นรอบทะเลสาบ",en:"Lakeside by bike",hero:"kawaguchi",stay:"noborisaka",
 money:{n:"ฟูจิเหนือทะเลสาบ จากริมน้ำและห้องวิวฟูจิ",time:"ก่อนมืด (ขึ้นกับสภาพอากาศ)",wx:"เมฆบังฟูจิ: เปลี่ยนเป็นกินโฮโตวนาน ๆ และพักแช่ออนเซ็นของโรงแรม รอดูเช้าพรุ่งนี้"},
 note:"เช้านี้ขึ้นรถไฟ Fuji Excursion (นั่งเฉพาะที่จอง) JR Wide Pass ใช้ได้",
 stops:[
 {id:"15a",h:"09:00",t:"~09:00",n:"Okachimachi → Shinjuku → Fuji Excursion",jp:"富士回遊",ll:[35.6896,139.7006],q:"Shinjuku Station",s:["book","unv"],d:"ค่าที่นั่งจอง ~¥4,200 (Wide Pass ใช้ได้) เวลารถยังไม่ยืนยัน เปิดจองราว 15 ม.ค. 07:45 เวลาไทย",go:{m:"JR ไป Shinjuku"},bk:"ถ้าที่นั่งเต็ม ดูทางเลือกรถบัสไป Kawaguchiko จาก Shinjuku (ตรวจในแอปนำทาง)"},
 {id:"15b",h:"11:30",t:"~11:30",n:"โฮโตวมื้อกลางวัน",ll:[35.4992,138.7690],q:"Hoto Fudo Kawaguchiko",s:["tent","unv"],d:"Hoto Fudo สาขาหน้าสถานี (11:00–19:00) หรือ Hoto Kura Hosei เดิน ~19 นาที (11:00–21:00 มีหน้าต่างวิวฟูจิ โฮโตวหมู ~¥1,700)",go:{m:"ถึงสถานี Kawaguchiko แล้วเดิน"},food:[{n:"Hoto Fudo",x:"สาขาหน้าสถานี"},{n:"Hoto Kura Hosei",x:"เดิน ~19 นาที วิวฟูจิ"}]},
 {id:"15c",h:"13:00",t:"~13:00",n:"เช่าจักรยานรอบทะเลสาบ",ll:[35.4998,138.7712],q:"Kawaguchiko Station bicycle rental",s:["tent","unv"],d:"ร้านห่างสถานี ~2 นาที ~¥2,500/วัน แนะนำ e-bike รอบทะเลสาบ ~19 กม.",go:{m:"เดิน",min:"2"},bk:"ฝนหรือลมแรง: นั่งรถบัสรอบทะเลสาบแทน"},
 {id:"15d",h:"14:30",t:"~14:30",n:"สะพาน Kawaguchiko Ohashi",ll:[35.5163,138.7596],q:"Kawaguchiko Ohashi Bridge",s:["tent"],d:"ทางเดินสะพานมองฟูจิเหนือทะเลสาบ",go:{m:"จักรยาน"}},
 {id:"15e",h:"15:30",t:"~15:30",n:"Ubuyagasaki",ll:[35.5140,138.7260],q:"Ubuyagasaki Kawaguchiko",s:["tent","unv"],d:"จุดเงาสะท้อน (ฤดูหนาวมองเห็นหรือไม่ยังไม่ยืนยัน)",go:{m:"จักรยาน"}},
 {id:"15f",h:"16:30",t:"ก่อนมืด",n:"เข้า The Noborisaka Hotel",ll:HOTELS_LL("noborisaka"),q:HOTELS_Q("noborisaka"),a:"6832 Funatsu, Fujikawaguchiko-machi, Yamanashi",s:["ok"],star:true,d:"ห้องวิวฟูจิ เดิน ~19–23 นาทีจากสถานี หรือรถ ~5 นาที มื้อเย็นยังไม่ได้ข้อสรุป ถามโรงแรม",go:{m:"แท็กซี่/รถบัส พร้อมสัมภาระ"}}
 ]},
{d:16,date:"2027-02-16",wd:"อังคาร",title:"ฟูจิยามเช้า กลับมาชินจูกุ",en:"Fuji at first light, Shinjuku after dark",hero:"omoide",stay:"ueno",
 money:{n:"ฟูจิชัดที่สุดที่ Oishi Park ตอนเช้า",time:"เช้ามาก ก่อนเมฆตั้งตัว (ตรวจเวลาอาทิตย์ขึ้นก่อนไป)",wx:"เมฆหนา: ข้าม Chureito ออกเดินทางเร็วขึ้น ไปชมวิวฟรีที่ศาลาว่าการนครโตเกียว"},
 note:"วันเปลี่ยนที่พัก: เช็กเอาท์คาวากุจิโกะ กลับโตเกียว เข้า Tokyo Ueno New Izu Hotel",
 stops:[
 {id:"16a",h:"06:30",t:"เช้ามาก",n:"Oishi Park",ll:[35.5190,138.7500],q:"Oishi Park Kawaguchiko",s:["tent"],star:true,d:"ฟูจิชัดที่สุดตอนเช้า เมฆจะตั้งตัวหลังเที่ยง",go:{m:"รถ/จักรยาน"}},
 {id:"16b",h:"08:30",t:"ทางเลือก",n:"Chureito Pagoda",jp:"新倉山浅間公園",ll:[35.5010,138.8022],q:"Chureito Pagoda Arakurayama Sengen Park",s:["tent","unv"],d:"เจดีย์กับฟูจิใกล้คาวากุจิโกะ ขึ้นกับสภาพอากาศ ตรวจการเดินทางและเวลาก่อน",go:{m:"รถไฟ Fujikyu"},bk:"ถ้าไม่ทันเวลา ข้ามได้"},
 {id:"16c",h:"10:30",t:"~10:30",n:"เช็กเอาท์ The Noborisaka Hotel",ll:HOTELS_LL("noborisaka"),q:HOTELS_Q("noborisaka"),a:"6832 Funatsu, Fujikawaguchiko-machi, Yamanashi",s:["ok"],d:"ฝากสัมภาระที่โรงแรม/สถานีถ้าต้องการ",go:null},
 {id:"16d",h:"15:39",t:"ตัวอย่าง 15:39 → 17:45",n:"กลับ Shinjuku",ll:[35.6896,139.7006],q:"Shinjuku Station",s:["book","unv"],d:"ตัวอย่าง: Fuji Excursion 94 ออก Kawaguchiko 15:39 ถึง Shinjuku 17:45 (ตารางเดือน ม.ค. 2026 ยังไม่ยืนยันปี 2027) ฝากกระเป๋าที่ล็อกเกอร์ Shinjuku",go:{m:"Fuji Excursion",min:"126"}},
 {id:"16e",h:"18:15",t:"~18:15",n:"หอสังเกตการณ์ฟรี ศาลาว่าการนครโตเกียว",jp:"東京都庁",ll:[35.6896,139.6921],q:"Tokyo Metropolitan Government Building Observatory",s:["tent","unv"],d:"ชมวิวเมืองฟรี (เวลาเปิดและวันปิดยังไม่ตรวจสอบ)",go:{m:"เดิน จาก Shinjuku"},bk:"ปิดหรือคิวยาว: ข้ามไปเดินชม Shinjuku ยามค่ำ"},
 {id:"16f",h:"19:15",t:"~19:15",n:"Omoide Yokocho ยากิโทริ",jp:"思い出横丁",ll:[35.6930,139.6997],q:"Omoide Yokocho Shinjuku",s:["tent"],d:"จากทางออกตะวันตก 2–3 นาที เมนูมีรูปภาพ ~¥2,000–3,000 (ประมาณ)",go:{m:"เดิน",min:"2–3"},food:[{n:"ยากิโทริในซอย",x:"เลือกร้านที่ว่าง"}]},
 {id:"16g",h:"20:45",t:"~20:45",n:"Kabukicho",jp:"歌舞伎町",ll:[35.6950,139.7035],q:"Kabukicho Shinjuku",s:["tent"],d:"เดินดูไฟเมือง ระวังตัวและของมีค่า",go:{m:"เดิน",min:"5–10"}},
 {id:"16h",h:"21:30",t:"~21:30",n:"JR Yamanote → Ueno เข้า Tokyo Ueno New Izu Hotel",ll:HOTELS_LL("ueno"),q:HOTELS_Q("ueno"),a:"3-13-1 Higashi-Ueno, Taito-ku, Tokyo",s:["ok"],d:"เช็กอินโรงแรมที่พักถึงวันที่ 21",go:{m:"JR Yamanote"}}
 ]},
{d:17,date:"2027-02-17",wd:"พุธ",title:"วันหิมะที่ GALA Yuzawa",en:"A snow day by Shinkansen",hero:"gala",stay:"ueno",
 money:{n:"ภูเขาหิมะจากกอนโดลา GALA Yuzawa",time:"ช่วงสายถึงบ่ายแก่ ๆ (ขึ้นกับทัศนวิสัย)",wx:"หิมะตกหนักหรือลมแรงจนกอนโดลาหยุด: เล่น Snow Enjoyment Park ใกล้สถานี แล้วกลับเร็วขึ้น"},
 note:"ฤดูเปิด 19 ธ.ค. 2026 – 5 พ.ค. 2027 · Wide Pass ใช้ได้กับ Joetsu Shinkansen",
 stops:[
 {id:"17a",h:"06:08",t:"06:08 → 07:24",n:"Joetsu Shinkansen → Echigo-Yuzawa",jp:"上越新幹線",ll:[36.9372,138.8083],q:"Echigo-Yuzawa Station",s:["book","unv"],d:"ขบวนแรกออก Tokyo 06:08 ถึง 07:24 ราว ¥6,050–6,790 ต่อเที่ยว (Wide Pass ใช้ได้) เปิดจองราว 17 ม.ค. 07:45 เวลาไทย",go:{m:"Shinkansen",min:"76"}},
 {id:"17b",h:"08:00",t:"~08:00",n:"กอนโดลา GALA Yuzawa",jp:"GALA湯沢",ll:[36.8966,138.8137],q:"GALA Yuzawa Snow Resort",s:["book","unv"],star:true,d:"ตั๋วกอนโดลา/เที่ยวชม ~¥5,500 ออนไลน์ (ถ้าเล่นสกี ลิฟต์ ~¥7,500 ออนไลน์) ซื้อล่วงหน้า",go:{m:"รถรับส่ง/เดินจากสถานี GALA"}},
 {id:"17c",h:"10:30",t:"~10:30",n:"Snow Enjoyment Park",ll:[36.8966,138.8137],q:"GALA Yuzawa Snow Enjoyment Park",s:["tent"],d:"เข้าฟรี เลื่อนหิมะ ~¥1,000 (อาจปิดถ้าหิมะมาก)",go:{m:"เดิน"}},
 {id:"17d",h:"12:00",t:"~12:00",n:"Food Court PalPal",ll:[36.8965,138.8140],q:"GALA Yuzawa Food Court PalPal",s:["tent","unv"],d:"อาหารกลางวันในอาคาร GALA",go:{m:"เดิน"},food:[{n:"Food Court PalPal",x:"ตรวจเมนู/เวลาเปิด"}]},
 {id:"17e",h:"16:30",t:"ออกก่อน ~17:00",n:"กลับโตเกียว",ll:[35.7141,139.7774],q:"Ueno Station",s:["unv"],d:"ขบวนสุดท้ายกลับราว 22:25 (ยังไม่ตรวจสอบ) ควรออกให้ทันมื้อเย็น",go:{m:"Shinkansen"}},
 {id:"17f",h:"19:00",t:"~19:00",n:"ยากินิกุ Horumonkan",ll:[35.7107,139.7744],q:"Yakiniku Horumonkan Ameyoko Ueno",s:["tent","unv"],d:"ติดอาเมโยโกะ ใกล้โรงแรม",go:{m:"เดินจากโรงแรม"},food:[{n:"Yakiniku Horumonkan",x:"ติด Ameyoko"}]}
 ]},
{d:18,date:"2027-02-18",wd:"พฤหัสบดี",title:"โตเกียวดิสนีย์แลนด์ทั้งวัน",en:"A full day in the park",hero:"maihama",stay:"ueno",
 money:{n:"ช่วงเย็นในสวน",time:"เวลาเปิด-ปิดสวนจะประกาศราว 8 ม.ค. 2027",wx:"ฝนตก: ใช้เสื้อกันฝนแบบบาง วางแผนเครื่องเล่นในร่มก่อน"},
 note:"ตั๋วเปิดขาย 18 ธ.ค. 2026 12:00 เวลาไทย (14:00 JST) · ยังไม่ประกาศราคา (อ้างอิง พ.ย. 2026 วันธรรมดา ¥9,900–10,900)",
 stops:[
 {id:"18a",h:"08:00",t:"~08:00",n:"Ueno → JR Maihama",ll:[35.6358,139.8838],q:"Maihama Station",s:["tent"],d:"ลงสถานี JR Maihama เวลาเข้าสวนรอประกาศ",go:{m:"JR"}},
 {id:"18b",h:"09:00",t:"ทั้งวัน",n:"โตเกียวดิสนีย์แลนด์",ll:[35.6329,139.8804],q:"Tokyo Disneyland",s:["book","unv"],star:true,d:"ตั๋ว ต้องซื้อ 18 ธ.ค. 12:00 (ไทย) เครื่องเล่นไอเดีย: Beauty and the Beast, Pooh's Hunny Hunt, Big Thunder Mountain, Splash Mountain Premier Access ซื้อในแอป ¥1,000–2,500 Priority Seating เปิดราว 30 วันก่อน 10:00 JST",go:{m:"เดิน/รถไฟ Resort Line"},food:[{n:"Le Big Pop (Tomorrowland)",x:"ป๊อปคอร์น"},{n:"Hungry Bear",x:"แกงกะหรี่"}]},
 {id:"18c",h:"19:30",t:"~19:30",n:"ยากิโทริที่ Ueno",ll:[35.7110,139.7745],q:"Torinoichi Honten Ueno",s:["tent","unv"],d:"กลับ Ueno กินที่ Torie หรือ Torinoichi Honten",go:{m:"JR"},food:[{n:"Torie",x:"ยากิโทริ"},{n:"Torinoichi Honten",x:"ยากิโทริ"}]}
 ]},
{d:19,date:"2027-02-19",wd:"ศุกร์",title:"ฮาราจูกุ เมจิ และชิบูย่ายามค่ำ",en:"A late start, Shibuya at dusk",hero:"shibuya",stay:"ueno",
 money:{n:"สี่แยก Shibuya Scramble ตอนพลบค่ำ",time:"ราว 16:30–17:30",wx:"ฝนตก: ซื้อของในร้านที่ PARCO ก่อน แล้วค่อยลงมาดูสี่แยกจากริมถนน"},
 note:"ออกสาย ~10:30 · ไม่ซื้อตั๋วจุดชมวิวเสียเงิน",
 stops:[
 {id:"19a",h:"10:30",t:"~10:30",n:"Ueno → Harajuku",ll:[35.6702,139.7027],q:"Harajuku Station",s:["tent"],d:"ออกสาย ๆ ถึงฮาราจูกุราว 11:30",go:{m:"JR Yamanote"}},
 {id:"19b",h:"11:30",t:"~11:30",n:"อาหารกลางวันที่ Harajuku",ll:[35.6690,139.7030],q:"KINTAN Harajuku",s:["tent","unv"],d:"ตัวเลือก: KINTAN, Ushigoro, Heiroku Sushi (ที่อยู่ร้านรอ Japan Food Scout)",go:{m:"เดิน"},food:[{n:"KINTAN",x:"ยากินิกุ"},{n:"Ushigoro",x:"ยากินิกุ"},{n:"Heiroku Sushi",x:"ซูชิ"}]},
 {id:"19c",h:"13:30",t:"13:30–14:45",n:"Meiji Jingu",jp:"明治神宮",ll:[35.6764,139.6993],q:"Meiji Jingu",s:["tent","unv"],d:"เดินป่าศักดิ์สิทธิ์ ประตูเปิดราว 06:20–16:50 ในเดือน ก.พ. (ยังไม่ตรวจสอบ)",go:{m:"เดิน",min:"~10"}},
 {id:"19d",h:"15:00",t:"15:00–16:00",n:"Omotesando · อาคารสวย",jp:"表参道",ll:[35.6667,139.7120],q:"Omotesando Hills",s:["tent"],d:"เดินชมอาคารดีไซน์เด่นตามถนนโอโมเตะซันโด",go:{m:"เดิน"}},
 {id:"19e",h:"16:30",t:"16:30–18:00",n:"Shibuya Crossing + PARCO",jp:"渋谷スクランブル交差点",ll:[35.6595,139.7005],q:"Shibuya Scramble Crossing",s:["tent","unv"],star:true,d:"สี่แยกตอนพลบค่ำ ร้านใน Shibuya PARCO: Nintendo TOKYO, Pokémon Center, Jump Shop, Gundam Base Shibuya (ตรวจชั้น/เวลาเปิด) ไม่ขึ้น Shibuya Sky",go:{m:"เดิน",min:"15–25"}},
 {id:"19f",h:"18:30",t:"~18:30",n:"ยากินิกุ Gyugujo",ll:[35.6590,139.7000],q:"Yakiniku Gyugujo Shibuya",s:["tent","unv"],d:"มื้อเย็นในชิบูย่า (ที่อยู่ร้านรอ Japan Food Scout)",go:{m:"เดิน"},food:[{n:"Yakiniku Gyugujo",x:"ชิบูย่า"}]},
 {id:"19g",h:"20:30",t:"~20:30",n:"กลับ Ueno",ll:HOTELS_LL("ueno"),q:HOTELS_Q("ueno"),a:"3-13-1 Higashi-Ueno, Taito-ku, Tokyo",s:["ok"],d:"นั่ง JR/รถไฟใต้ดินกลับโรงแรม",go:{m:"JR"}}
 ]},
{d:20,date:"2027-02-20",wd:"เสาร์",title:"ตลาดปลา One Piece และโอไดบะ",en:"Tsukiji to Odaiba at sunset",hero:"tsukiji",stay:"ueno",
 money:{n:"Rainbow Bridge ตอนพระอาทิตย์ตก",time:"ราว 17:00–17:30 (ยังไม่ตรวจสอบ)",wx:"ฝน: อยู่ในร้านตาม DiverCity นานขึ้น แล้วชมสะพานจากริมน้ำสั้น ๆ"},
 note:"ตัด Ginza และ Akihabara ออกแล้ว · พกเงินสดไปตลาด",
 stops:[
 {id:"20a",h:"09:30",t:"09:30",n:"ตลาดนอกสึกิจิ",jp:"築地場外市場",ll:[35.6655,139.7707],q:"Tsukiji Outer Market",s:["tent"],d:"เดินกินของริมทาง พกเงินสด",go:{m:"รถไฟใต้ดินจาก Ueno"},food:[{n:"Itadori Bekkan",x:"อาหารทะเล"},{n:"Kagura Sushi Honten",x:"ซูชิ"},{n:"Uogashi Yokocho",x:"ตลาดอาหารทะเล"}]},
 {id:"20b",h:"11:30",t:"~11:30",n:"Tokyo Character Street",ll:[35.6812,139.7671],q:"Tokyo Character Street Tokyo Station",s:["tent","unv"],d:"ชั้น B1 สถานี Tokyo: Mugiwara Store (One Piece) และ Jump Shop",go:{m:"เดินไป Yurakucho/Tokyo"}},
 {id:"20c",h:"12:30",t:"~12:30",n:"อาหารกลางวัน Marunouchi",ll:[35.6812,139.7637],q:"Marunouchi Tokyo",s:["tent"],d:"เลือกร้านในย่าน Marunouchi (ที่อยู่ร้านรอ Japan Food Scout)",go:{m:"เดิน"}},
 {id:"20d",h:"14:00",t:"~14:00",n:"Shimbashi → Yurikamome → Odaiba",ll:[35.6660,139.7584],q:"Shimbashi Station Yurikamome",s:["tent","unv"],d:"ค่ารถ ~¥470–500 (ไม่อยู่ใน Wide Pass)",go:{m:"Yurikamome"}},
 {id:"20e",h:"14:45",t:"~14:45",n:"Mugiwara Store + Gundam Base Tokyo",ll:[35.6252,139.7753],q:"DiverCity Tokyo Plaza",s:["tent","unv"],d:"Mugiwara Store ที่ DiverCity ชั้น 2 และ Gundam Base Tokyo (ตรวจเวลาเปิด) ไม่ต้องหารูปปั้น Unicorn Gundam (ปิดแล้วเมื่อ 31 ส.ค. 2026)",go:{m:"เดิน"}},
 {id:"20f",h:"17:00",t:"~17:00",n:"Rainbow Bridge ยามเย็น",ll:[35.6300,139.7745],q:"Odaiba Seaside Park Rainbow Bridge",s:["tent","unv"],star:true,d:"เดินริมน้ำชมสะพานตอนพระอาทิตย์ตก",go:{m:"เดิน"}},
 {id:"20g",h:"19:00",t:"~19:00",n:"ดินเนอร์ Yurakucho",ll:[35.6747,139.7635],q:"Uomaru Honten Yurakucho",s:["tent","unv"],d:"Uomaru Honten หรือ Kitamaru (ที่อยู่ร้านรอ Japan Food Scout) แล้วกลับ Ueno",go:{m:"Yurikamome/JR"},food:[{n:"Uomaru Honten",x:"ใต้ราง"},{n:"Kitamaru",x:"อาหารทะเล/สาเก"}]}
 ]},
{d:21,date:"2027-02-21",wd:"อาทิตย์",title:"ลาก่อนอุเอโนะ กลับบ้าน",en:"Last market, then the flight home",hero:"ameyoko",stay:"ueno",
 money:{n:"ไคเซ็นด้งมื้อเช้าที่ Ameyoko",time:"~10:00–12:00",wx:"ฝน: เดินใต้ราง Ameyoko ที่มีหลังคา"},
 note:"เช็กเอาท์ Tokyo Ueno New Izu Hotel · ต้องออกจาก Keisei Ueno ไม่เกิน ~13:00",
 stops:[
 {id:"21a",h:"10:00",t:"10:00–12:00",n:"Ameyoko",jp:"アメ横",ll:[35.7105,139.7745],q:"Ameyoko Ueno",s:["tent"],star:true,d:"เดินตลาดช่วงเช้า",go:{m:"เดิน",min:"~7–12"},food:[{n:"Minatoya",x:"ไคเซ็นด้ง"},{n:"Uokusa",x:"เปิดตั้งแต่ 11:00"}]},
 {id:"21b",h:"12:30",t:"12:30–13:00",n:"Skyliner จาก Keisei Ueno",ll:[35.7113,139.7745],q:"Keisei Ueno Station",s:["tent","unv"],d:"~¥2,470–2,580 ให้ถึงนาริตะราว 14:00 เช็กเทอร์มินัลและเวลาปิดเช็กอินของ ZIPAIR",go:{m:"Skyliner",min:"36–41"}},
 {id:"21c",h:"14:00",t:"~14:00",n:"ถึงนาริตะ เช็กอิน",ll:[35.772,140.3929],q:"Narita International Airport",s:["unv"],d:"ตรวจเทอร์มินัลและเวลาปิดเช็กอิน",go:null},
 {id:"21d",h:"17:00",t:"17:00 → 22:15",n:"ZG051 นาริตะ → กรุงเทพฯ",ll:[35.772,140.3929],q:"Narita International Airport",s:["ok"],d:"ออก 17:00 ถึงกรุงเทพฯ 22:15 จบทริป",go:null}
 ]}
];

/* รายการจอง: date = ISO (เวลาไทย) หรือ null; unv = วันเปิดจองยังไม่ตรวจสอบ */
var BOOKINGS = [
 {id:"disney",at:"2026-12-18T12:00:00+07:00",lbl:"18 ธ.ค. 2026 · 12:00 (ไทย)",t:"ซื้อตั๋วดิสนีย์แลนด์ วันที่ 18 ก.พ.",s:"book",x:"= 14:00 JST ราคายังไม่ประกาศ"},
 {id:"val",at:"2026-12-20T09:00:00+07:00",lbl:"~20 ธ.ค. 2026",t:"จองดินเนอร์วาเลนไทน์ 14 ก.พ.",s:"book",x:"Kakoiya / Kitamaru / Uomaru Honten"},
 {id:"seat",at:"2026-12-20T09:00:00+07:00",lbl:"~20 ธ.ค. 2026",t:"เลือกที่นั่ง ZIPAIR",s:"book",x:"กำลังพิจารณาขาไป 52A/B ขากลับ 19J/K"},
 {id:"pass",at:"2027-01-05T09:00:00+07:00",lbl:"~5 ม.ค. 2027",t:"ตัดสินใจ/ซื้อ JR TOKYO Wide Pass",s:"tent",x:"¥16,000 ใช้ 3 วันติดกัน แนะนำ 15–17 ก.พ."},
 {id:"hours",at:"2027-01-08T09:00:00+07:00",lbl:"~8 ม.ค. 2027",t:"ดูเวลาเปิด-ปิดดิสนีย์แลนด์",s:"unv",x:"ประกาศราววันนี้ (ยังไม่ตรวจสอบ)"},
 {id:"bag",at:"2027-01-10T09:00:00+07:00",lbl:"~10 ม.ค. 2027",t:"ถามโรงแรมเรื่องฝากกระเป๋าก่อนเช็กอิน",s:"book",x:"ทั้ง 3 โรงแรม"},
 {id:"fuji",at:"2027-01-15T07:45:00+07:00",lbl:"~15 ม.ค. 2027 · 07:45 (ไทย)",t:"จอง Fuji Excursion ไป-กลับคาวากุจิโกะ",s:"unv",x:"เปิดจอง 10:00 JST (ยังไม่ตรวจสอบ)"},
 {id:"gala",at:"2027-01-17T07:45:00+07:00",lbl:"~17 ม.ค. 2027 · 07:45 (ไทย)",t:"จองชิงกันเซ็นไป GALA Yuzawa",s:"unv",x:"ขบวนแรก Tokyo 06:08 (ยังไม่ตรวจสอบ)"},
 {id:"prio",at:"2027-01-19T09:00:00+07:00",lbl:"~19 ม.ค. 2027",t:"Priority Seating ดิสนีย์ (ถ้าต้องการ)",s:"unv",x:"เปิดราว 30 วันก่อน 10:00 JST"},
 {id:"pre",at:"2027-02-01T09:00:00+07:00",lbl:"1 ก.พ. 2027",t:"เช็กลิสต์ก่อนเดินทาง",s:"tent",x:"ซิม/eSIM, ประกัน, เงินสดเยน, Welcome Suica"},
 {id:"wx",at:"2027-02-09T09:00:00+07:00",lbl:"9 ก.พ. 2027",t:"ดูพยากรณ์อากาศ ปรับแผนวันฟูจิ/GALA",s:"tent",x:""},
 {id:"fl",at:"2027-02-12T09:00:00+07:00",lbl:"12 ก.พ. 2027",t:"เช็กลิสต์ก่อนขึ้นเครื่อง",s:"tent",x:"พาสปอร์ต, Visit Japan Web, ที่นั่ง"}
];

/* ใบแสดงให้พนักงาน — ภาษาญี่ปุ่นยังไม่ได้ให้เจ้าของภาษาตรวจ */
var CARDS = [
 {jp:"二人です。",ro:"Futari desu.",th:"มา 2 คนค่ะ/ครับ"},
 {jp:"予約しています。",ro:"Yoyaku shite imasu.",th:"มีจองไว้แล้ว"},
 {jp:"予約していません。席は空いていますか？",ro:"Yoyaku shite imasen. Seki wa aite imasu ka?",th:"ไม่ได้จอง มีที่ว่างไหม"},
 {jp:"食べ物のアレルギーがあります。",ro:"Tabemono no arerugi ga arimasu.",th:"แพ้อาหาร (บอกชนิดที่แพ้เพิ่มเอง)"},
 {jp:"これをください。",ro:"Kore o kudasai.",th:"ขออันนี้"},
 {jp:"〜はどこですか？",ro:"... wa doko desu ka?",th:"... อยู่ที่ไหน"},
 {jp:"お会計をお願いします。",ro:"Okaikei o onegai shimasu.",th:"ขอเช็กบิล"},
 {jp:"領収書をお願いします。",ro:"Ryoshusho o onegai shimasu.",th:"ขอใบเสร็จ"},
 {jp:"現金のみですか？",ro:"Genkin nomi desu ka?",th:"รับเฉพาะเงินสดไหม"},
 {jp:"荷物を預かってもらえますか？",ro:"Nimotsu o azukatte moraemasu ka?",th:"ฝากกระเป๋าได้ไหม"},
 {jp:"チェックインの前に荷物を預けたいです。",ro:"Chekkuin no mae ni nimotsu o azuketai desu.",th:"ขอฝากกระเป๋าก่อนเช็กอิน"},
 {jp:"トイレはどこですか？",ro:"Toire wa doko desu ka?",th:"ห้องน้ำอยู่ที่ไหน"}
];

/* ค่าตั๋วแยก (เยน) ต่อวัน ประมาณการ ใช้ในเครื่องคิด Wide Pass: [ต่ำ,สูง] เฉพาะส่วนที่ JR Wide Pass ครอบคลุม */
var PASS = {price:16000,days:{
 14:{lo:200,hi:300,x:"JR ในเมืองเล็กน้อย (Skyliner/Keisei ไม่ครอบคลุม)"},
 15:{lo:4370,hi:4470,x:"Fuji Excursion ¥4,200 + JR ในเมือง"},
 16:{lo:4370,hi:4470,x:"Fuji Excursion ¥4,200 + JR ในเมือง"},
 17:{lo:12270,hi:13360,x:"Joetsu Shinkansen ไป-กลับ ~12,100–13,160 + JR ในเมือง"},
 18:{lo:300,hi:500,x:"JR ไป-กลับ Maihama"},
 19:{lo:300,hi:500,x:"JR Yamanote ในเมือง"},
 20:{lo:200,hi:400,x:"JR ในเมืองเล็กน้อย (Metro/Yurikamome ไม่ครอบคลุม)"},
 21:{lo:0,hi:0,x:"ใช้ Skyliner (ไม่ครอบคลุม)"}
}};

function HOTELS_LL(k){return HOTELS[k].ll}
function HOTELS_Q(k){return HOTELS[k].q}
