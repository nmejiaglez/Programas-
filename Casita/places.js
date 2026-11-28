/* ===== Lugares de la Casita Mágica (datos) =====
   Cada sala mide 1000 de ancho; el piso está en y=600.
   R(x,y,w,h,color,opc) = mueble rectangular (x,y = esquina de arriba a la izquierda)
   E(emoji,x,y,tamaño,opc) = objeto fijo (x = centro, y = base)
   I(emoji,x,y,tamaño) = cosa que se puede agarrar y mover                       */
const R=(x,y,w,h,c,o)=>Object.assign({t:"rect",x,y,w,h,c},o||{});
const E=(e,x,y,s,o)=>Object.assign({t:"emoji",e,x,y,s},o||{});
const I=(e,x,y,s)=>({e,x,y,s:s||56});
const FOOD=["🍎","🍌","🍇","🍓","🥕","🥦","🧀","🥛","🍪","🍩","🍰","🧁","🥚","🍗","🍕","🍔","🌭","🍦","🥤","🍫","🍉","🥑","🍞","🥐"];
const TOYS=["🧸","⚽","🏀","🪀","🎈","🪁","🧩","🎲","🚗","🦖","🪅","🎨","📚","🎸","🛹"];
const PLACES=[
 {id:"casa",name:"Mi Casa",icon:"🏠",color:"#FF9EC7",rooms:[
  {name:"Sala",wall:"#FFE3EF",wall2:"#FFD1E4",floor:"#C68A4A",floor2:"#B5762E",win:true},
  {name:"Cocina",wall:"#E3F6EC",wall2:"#D1EFDF",floor:"#F4F1E8",floor2:"#E3DDCB",tiles:true,win:true},
  {name:"Baño",wall:"#DDF3FF",wall2:"#C9EAFB",floor:"#FFFFFF",floor2:"#D6ECF7",tiles:true},
  {name:"Dormitorio",wall:"#EFE6FF",wall2:"#E2D4FF",floor:"#D9A86C",floor2:"#C99257",win:true,stars:true}],
  props:[
   E("🛋️",330,600,230,{seat:true,seats:3}),R(520,520,170,22,"#8A5A2B",{surface:true}),R(530,542,14,58,"#7A5232"),R(666,542,14,58,"#7A5232"),
   R(110,300,170,110,"#1E2329",{act:"tv",r:10}),R(185,410,20,40,"#3E4B59"),R(120,450,150,150,"#8A5A2B",{surface:true,r:6}),
   E("🪴",860,600,110),E("🖼️",560,300,90),E("🕰️",760,260,70,{act:"clock"}),E("💡",770,600,80,{act:"lamp",stand:true}),
   // cocina
   R(1080,330,140,270,"#E9EEF2",{act:"fridge",r:12,spawn:FOOD,label:"🧊"}),
   R(1250,470,420,130,"#F28C28",{surface:true,r:6}),R(1250,456,420,18,"#FFE6C7",{surface:true}),
   R(1300,436,110,24,"#3E4B59",{act:"stove",r:6,cook:{"🥚":"🍳","🥩":"🥘","🍞":"🥪","🌽":"🍿","🥔":"🍟","🍝":"🍝"}}),
   E("🍳",1355,440,60),R(1450,430,110,30,"#9DB4C8",{act:"sink",r:8}),E("🚰",1505,432,46),
   R(1250,250,420,90,"#F5C518",{r:6,act:"cupboard",spawn:["🍽️","🥄","🍴","🥣","☕","🫖","🧂","🍯"]}),
   R(1720,520,200,20,"#B5762E",{surface:true}),R(1735,540,12,60,"#8A5A2B"),R(1893,540,12,60,"#8A5A2B"),E("🪑",1700,600,110,{seat:true}),E("🪑",1940,600,110,{seat:true,flip:true}),
   // baño
   E("🛁",2300,600,230,{bath:true,act:"bath"}),E("🚿",2240,330,90,{act:"shower"}),E("🚽",2600,600,140,{seat:true,act:"flush"}),
   R(2720,430,160,170,"#FFFFFF",{surface:true,r:10}),R(2740,300,120,110,"#BFE6FF",{r:60}),E("🪥",2760,430,46,{item:true}),E("🧼",2830,430,46,{item:true}),E("🧻",2930,600,60,{item:true}),
   // dormitorio
   E("🛏️",3300,600,300,{bed:true,beds:2}),R(3500,470,110,130,"#C9A7FF",{surface:true,r:8}),E("💡",3555,470,60,{act:"lamp"}),
   R(3680,240,220,360,"#B38CFF",{act:"wardrobe",r:10,label:"👗"}),R(3060,480,140,120,"#FFD970",{act:"toybox",spawn:TOYS,r:10,label:"🧸"})],
  items:[I("🧸",3120,470),I("📚",200,450,50),I("🍎",1600,456),I("🥚",1290,456,46),I("🥚",1330,456,46),I("🍌",1660,456),I("🦆",2350,520,48)],
  chars:[{kind:"nina",x:420,y:600},{kind:"adulto",x:1500,y:600,outfit:"traje"},{kind:"bebe",x:3250,y:510},{kind:"gato",x:700,y:600}]},
 {id:"escuela",name:"Escuela",icon:"🏫",color:"#7FD8B5",rooms:[
  {name:"Salón de clases",wall:"#FFF4C2",wall2:"#FFE98A",floor:"#C68A4A",floor2:"#B5762E",win:true},
  {name:"Arte y música",wall:"#E3F6EC",wall2:"#C9F0DA",floor:"#F4F1E8",floor2:"#E3DDCB",tiles:true,win:true},
  {name:"Comedor",wall:"#FFE6C7",wall2:"#FFD9AE",floor:"#E9EEF2",floor2:"#D9E1EA",tiles:true}],
  props:[R(250,200,460,210,"#2F5D3A",{act:"board",r:8}),R(240,410,480,16,"#B5762E"),
   ...[200,460,720].flatMap(x=>[R(x-70,500,150,16,"#F5C518",{surface:true}),R(x-62,516,10,84,"#8A5A2B"),R(x+62,516,10,84,"#8A5A2B"),E("🪑",x+10,600,100,{seat:true})]),
   E("🌍",880,600,110,{act:"spin"}),E("🔔",900,250,70,{act:"bell"}),
   R(1080,250,260,200,"#FFFFFF",{act:"easel",r:6}),R(1205,450,10,150,"#8A5A2B"),E("🎹",1500,600,150,{act:"piano"}),E("🥁",1680,600,110,{act:"drum"}),E("🎸",1800,600,110,{act:"guitar"}),
   R(1860,420,110,180,"#7B4BD1",{act:"cupboard",spawn:["🖍️","✏️","📏","✂️","🎨","🖌️","📒","🎵"],r:8,label:"🖍️"}),
   R(2150,500,520,18,"#F28C28",{surface:true}),R(2165,518,12,82,"#8A5A2B"),R(2645,518,12,82,"#8A5A2B"),...[2200,2340,2480,2620].map(x=>E("🪑",x,600,95,{seat:true})),
   R(2750,380,200,220,"#E9EEF2",{act:"fridge",spawn:["🍎","🥪","🧃","🍌","🥛","🍪","🥗","🍝"],r:10,label:"🍱"})],
  items:[I("🎒",300,600),I("✏️",200,500,44),I("📕",470,500,44),I("🍎",720,500,46)],
  chars:[{kind:"adulto",x:560,y:600,outfit:"traje",glasses:true},{kind:"nino",x:200,y:600},{kind:"nina",x:720,y:600}]},
 {id:"aeropuerto",name:"Aeropuerto",icon:"✈️",color:"#7EC4EE",rooms:[
  {name:"Mostrador",wall:"#EAF4FF",wall2:"#D9EAFB",floor:"#C9D3DC",floor2:"#B7C4D1",tiles:true,win:true},
  {name:"Sala de espera",wall:"#E3F0FA",wall2:"#D0E4F5",floor:"#C9D3DC",floor2:"#B7C4D1",tiles:true,bigwin:true},
  {name:"El avión",wall:"#BFE6FF",wall2:"#9FD4F0",floor:"#7EC4EE",floor2:"#6AB4E2",sky:true}],
  props:[R(150,430,500,170,"#2E7BEF",{surface:true,r:10}),R(150,415,500,20,"#FFFFFF",{surface:true}),E("🛂",400,410,70),E("💻",260,415,60),
   R(720,500,200,100,"#3E4B59",{act:"belt",r:10}),E("🧳",820,500,80,{item:true}),R(150,180,420,90,"#1E2329",{act:"departures",r:8}),
   ...[1150,1300,1450,1600].map(x=>E("💺",x,600,110,{seat:true})),E("🏪",1800,600,170,{act:"cupboard",spawn:["🥤","🍫","🥨","📰","🧸","🕶️","🍬"]}),
   E("✈️",2500,520,420,{act:"plane",seats:4}),E("🛫",2120,330,90),E("☁️",2300,180,120),E("☁️",2800,140,90)],
  items:[I("🧳",1180,600,70),I("🎒",1520,600,60),I("🕶️",300,415,46),I("🎫",200,415,46)],
  chars:[{kind:"adulto",x:380,y:415,outfit:"traje",hat:"gorra"},{kind:"nina",x:1220,y:600},{kind:"adulto",x:1400,y:600}]},
 {id:"playa",name:"Playa",icon:"🏖️",color:"#F5C518",rooms:[
  {name:"Arena",wall:"#9FD8F5",wall2:"#BFE6FF",floor:"#F7DFA5",floor2:"#EFD08A",sky:true,sun:true},
  {name:"El mar",wall:"#9FD8F5",wall2:"#BFE6FF",floor:"#3FB0E8",floor2:"#2E9AD6",sky:true,sea:true},
  {name:"Heladería de playa",wall:"#9FD8F5",wall2:"#BFE6FF",floor:"#F7DFA5",floor2:"#EFD08A",sky:true}],
  props:[E("⛱️",300,600,230),E("🏖️",560,600,120,{bed:true}),E("🏰",800,600,140,{act:"sand"}),E("🌴",120,600,260),E("🌴",950,600,230),E("🦀",650,600,60,{act:"crab"}),
   R(1000,560,1000,40,"#3FB0E8",{water:true}),E("🛟",1300,560,90,{seat:true}),E("🏄",1600,540,110),E("🐬",1800,460,110,{act:"jump"}),E("⛵",1450,350,140),
   R(2150,380,320,220,"#FF9EC7",{surface:true,r:12,act:"icecream",spawn:["🍦","🍧","🍨","🧁","🥥","🍹"]}),R(2140,330,340,60,"#E2465C",{r:20}),E("🍦",2310,380,70),...[2600,2780].map(x=>E("🪑",x,600,95,{seat:true}))],
  items:[I("🏐",420,600,60),I("🪣",700,600,56),I("🐚",880,600,46),I("🕶️",560,520,46),I("🍉",250,600,64)],
  chars:[{kind:"nino",x:450,y:600,outfit:"camisa"},{kind:"perro",x:620,y:600}]},
 {id:"hospital",name:"Hospital",icon:"🏥",color:"#E2465C",rooms:[
  {name:"Recepción",wall:"#EAF7F4",wall2:"#D6F0EA",floor:"#E9EEF2",floor2:"#D9E1EA",tiles:true,win:true},
  {name:"Rayos X",wall:"#DDE8F2",wall2:"#C9D9E8",floor:"#E9EEF2",floor2:"#D9E1EA",tiles:true},
  {name:"Cuarto",wall:"#FFF0F3",wall2:"#FFE0E7",floor:"#E9EEF2",floor2:"#D9E1EA",tiles:true,win:true},
  {name:"Bebés",wall:"#FFF4FA",wall2:"#FFE3F1",floor:"#FBE3D0",floor2:"#F3D4BC",win:true}],
  props:[R(200,450,360,150,"#2BB5A0",{surface:true,r:10}),R(200,436,360,18,"#FFFFFF",{surface:true}),E("💻",300,436,60),E("📋",450,436,50,{item:true}),
   ...[700,830].map(x=>E("🪑",x,600,95,{seat:true})),E("🩺",900,300,70),
   R(1200,170,330,300,"#14212E",{act:"xray",r:12}),R(1230,520,280,26,"#9DB4C8",{surface:true,xspot:true}),R(1250,546,14,54,"#3E4B59"),R(1480,546,14,54,"#3E4B59"),
   R(1620,330,160,270,"#FFFFFF",{act:"cupboard",spawn:["💊","🩹","💉","🌡️","🧴","🩺","🍬"],r:10,label:"💊"}),
   E("🛏️",2300,600,300,{bed:true,beds:2}),E("🩻",2550,280,90),R(2650,320,30,280,"#9DB4C8"),E("💧",2665,330,60),E("💐",2800,600,90),
   ...[3150,3350,3550].map(x=>E("🛏️",x,600,150,{bed:true})),E("🍼",3750,600,70,{item:true}),E("🧸",3800,600,70,{item:true})],
  items:[I("🌡️",500,436,44),I("💊",700,500,40),I("🍼",3400,600,52)],
  chars:[{kind:"adulto",x:380,y:436,outfit:"bata"},{kind:"adulto",x:1650,y:600,outfit:"bata",hair:3},{kind:"bebe",x:3150,y:540}]},
 {id:"peluqueria",name:"Peluquería y Spa",icon:"💇",color:"#C9A7FF",rooms:[
  {name:"Peluquería",wall:"#F7E6FF",wall2:"#EED4FF",floor:"#FFFFFF",floor2:"#EDE3F7",tiles:true},
  {name:"Spa y uñas",wall:"#E8FFF6",wall2:"#D3F7E9",floor:"#FFFFFF",floor2:"#E3F2EC",tiles:true}],
  props:[...[250,550].flatMap(x=>[R(x-90,180,180,200,"#BFE6FF",{r:90}),E("💺",x,600,140,{seat:true,salon:true})]),
   R(750,420,200,180,"#FF4FA3",{surface:true,r:10,act:"cupboard",spawn:["💄","💅","🎀","👑","💎","🌸","🧴","🪮"],label:"🎀"}),E("💇",850,330,70),
   E("🛁",1300,600,200,{bath:true,act:"bath"}),E("🕯️",1500,600,60),E("🌸",1560,600,60),R(1650,480,260,120,"#7FD8B5",{surface:true,r:10}),E("💅",1720,480,60,{act:"nails"}),E("🪷",1850,480,60)],
  items:[I("🪮",820,420,46),I("🎀",880,420,46)],
  chars:[{kind:"adulto",x:420,y:600,outfit:"vestido"},{kind:"nina",x:250,y:600}]},
 {id:"super",name:"Supermercado",icon:"🛒",color:"#19A858",rooms:[
  {name:"Pasillo",wall:"#F4FBF0",wall2:"#E5F5DD",floor:"#E9EEF2",floor2:"#D9E1EA",tiles:true},
  {name:"Caja",wall:"#FFF8E5",wall2:"#FFEFC0",floor:"#E9EEF2",floor2:"#D9E1EA",tiles:true,win:true}],
  props:[...[["🍎","🍌","🍇","🍓","🍉","🍍","🥭","🍐"],["🥕","🥦","🌽","🥔","🍅","🥒","🧅","🫑"],["🥛","🧀","🍞","🥚","🍗","🥩","🍝","🍫"]].map((sp,i)=>R(120+i*290,240,250,360,["#E2465C","#19A858","#2E7BEF"][i],{act:"shelf",spawn:sp,r:10,label:sp[0]+sp[1]+sp[2]})),
   R(1150,470,330,130,"#3E4B59",{surface:true,r:8}),R(1150,456,330,18,"#9DB4C8",{surface:true}),E("💳",1420,456,60,{act:"cash"}),E("🛒",1650,600,150,{seat:true}),E("🛍️",1850,600,90,{item:true})],
  items:[I("🛒",900,600,110)],
  chars:[{kind:"adulto",x:1300,y:456,outfit:"camisa",hat:"gorra"},{kind:"abuelo",x:700,y:600}]},
 {id:"pizzeria",name:"Pizzería",icon:"🍕",color:"#F28C28",rooms:[
  {name:"Cocina",wall:"#FFE6C7",wall2:"#FFD9AE",floor:"#C68A4A",floor2:"#B5762E",tiles:true},
  {name:"Mesas",wall:"#FFF3E0",wall2:"#FFE2B8",floor:"#C68A4A",floor2:"#B5762E",win:true}],
  props:[R(150,300,300,300,"#B5762E",{act:"oven",r:20,cook:{"🫓":"🍕","🍞":"🥖","🥚":"🍳","🍝":"🍝","🧀":"🧀"},label:"🔥"}),R(520,470,400,130,"#F4F1E8",{surface:true,r:6}),
   R(940,330,140,270,"#E9EEF2",{act:"fridge",spawn:["🫓","🧀","🍅","🍄","🫒","🥓","🍍","🥤"],r:10,label:"🧊"}),
   ...[1250,1650].flatMap(x=>[R(x-110,500,220,18,"#E2465C",{surface:true}),R(x-6,518,12,82,"#8A5A2B"),E("🪑",x-150,600,95,{seat:true}),E("🪑",x+150,600,95,{seat:true,flip:true})]),E("🎂",1880,600,90,{item:true})],
  items:[I("🫓",600,470,56),I("🫓",680,470,56),I("🍅",760,470,46)],
  chars:[{kind:"adulto",x:700,y:600,hat:"chef",outfit:"bata"},{kind:"nina",x:1100,y:600}]},
 {id:"parque",name:"Parque",icon:"🌳",color:"#3FBF5F",rooms:[
  {name:"Juegos",wall:"#9FD8F5",wall2:"#BFE6FF",floor:"#86CF62",floor2:"#7BC457",sky:true,sun:true},
  {name:"Fuente y picnic",wall:"#9FD8F5",wall2:"#BFE6FF",floor:"#86CF62",floor2:"#7BC457",sky:true}],
  props:[R(150,330,26,270,"#E2465C"),R(260,330,26,270,"#E2465C"),R(150,320,136,20,"#F5C518",{surface:true,slide:true}),R(270,340,330,26,"#2E7BEF",{rot:32,slidepath:true}),
   R(700,260,260,16,"#3FA34D"),R(705,260,12,340,"#3FA34D"),R(943,260,12,340,"#3FA34D"),E("🪢",830,500,10,{swing:true,seat:true}),
   E("🌳",80,600,280),E("🌳",980,600,260),E("⛲",1350,600,280,{act:"fountain"}),R(1650,540,280,60,"#E2465C",{surface:true,r:10}),E("🧺",1720,540,70,{act:"cupboard",spawn:["🥪","🍎","🧃","🍉","🍪","🧁"]}),E("🦋",1500,250,50,{act:"fly"}),E("🌷",1950,600,70),E("🐦",1150,200,60,{act:"bird"})],
  items:[I("⚽",500,600,56),I("🪁",620,600,60),I("🎈",1100,600,60)],
  chars:[{kind:"nino",x:420,y:600},{kind:"perro",x:1550,y:600},{kind:"abuelo",x:1800,y:600}]},
 {id:"tienda",name:"Tienda de ropa",icon:"👗",color:"#FF4FA3",rooms:[
  {name:"Ropa",wall:"#FFF0F7",wall2:"#FFE0EF",floor:"#FFFFFF",floor2:"#F6E7EF",tiles:true,win:true},
  {name:"Probador",wall:"#F2ECFF",wall2:"#E6DCFF",floor:"#FFFFFF",floor2:"#EEE8F7",tiles:true}],
  props:[R(150,200,700,14,"#9DB4C8"),...["👗","👚","👕","🧥","👖","🩳","👘","🥻"].map((e,i)=>E(e,190+i*90,320,90,{act:"outfit",outfit:["vestido","camisa","camisa","sudadera","overol","camisa","pijama","vestido"][i]})),
   R(150,470,260,130,"#FF4FA3",{surface:true,r:10,act:"cupboard",spawn:["👒","🎩","👑","🧢","🕶️","👓","🎀","💍"],label:"👒"}),
   R(1150,180,200,330,"#BFE6FF",{r:20,act:"mirror"}),R(1450,150,300,450,"#C9A7FF",{act:"wardrobe",r:12,label:"🚪"}),E("🪞",1820,600,120)],
  items:[I("👠",500,600,50),I("👜",620,600,56)],
  chars:[{kind:"nina",x:1250,y:600,outfit:"tutu"},{kind:"adulto",x:700,y:600,outfit:"vestido"}]}
];
