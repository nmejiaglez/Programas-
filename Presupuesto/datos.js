/* ===== Datos iniciales de referencia (Nicaragua). ACTUALICE los precios con los de su zona. ===== */
const DATOS_BASE={
 proyecto:{nombre:"Vivienda unifamiliar 1 planta",cliente:"",lugar:"Juigalpa, Chontales",fecha:"",area:60,elaboro:"",tc:36.6},
 params:{prest:48.49,herr:5,ind:12,imp:5,util:10,iva:15,ivaOn:true},
 materiales:[
  ["cem","Cemento gris (bolsa 42.5 kg)","bolsa",330,3],["are","Arena de río","m³",750,10],["gra","Grava 3/4\"","m³",1150,8],["arn","Arenilla (para fino)","m³",900,10],
  ["agu","Agua","m³",60,0],["blq","Bloque de concreto 6\" (15x20x40)","unidad",28,5],["blq4","Bloque de concreto 4\" (10x20x40)","unidad",22,5],["lad","Ladrillo de barro cuarterón","unidad",14,8],
  ["v14","Varilla corrugada 1/4\" (6 m)","unidad",95,5],["v38","Varilla corrugada 3/8\" grado 40 (6 m)","unidad",190,5],["v12","Varilla corrugada 1/2\" grado 40 (6 m)","unidad",340,5],
  ["ala","Alambre de amarre #18","lb",45,5],["cla","Clavos de 2½\"","lb",50,5],["mad","Madera de pino (formaleta)","pie tablar",35,15],["cua","Cuartón de pino 2\"x3\"x5 varas","unidad",230,10],
  ["zin","Lámina de zinc ondulado cal. 26 x 12'","unidad",650,5],["per","Perlín 2\"x4\" chapa 14 x 20'","unidad",900,3],["tor","Tornillo punta broca para techo","unidad",3,5],["cum","Cumbrera de zinc lisa","ml",220,5],
  ["cer","Cerámica de piso 45x45 cm","m²",450,5],["peg","Pegamento para cerámica (bolsa 20 kg)","bolsa",280,5],["boq","Porcelana / boquilla","lb",35,10],
  ["pin","Pintura de agua (galón)","galón",900,5],["sel","Sellador de paredes (galón)","galón",650,5],["lij","Lija #100","pliego",25,0],
  ["tub","Tubo PVC 1/2\" SDR-13.5 (6 m)","unidad",150,5],["tbd","Tubo PVC 4\" sanitario (6 m)","unidad",1100,5],["pega","Pegamento PVC (1/4 galón)","unidad",380,0],
  ["cab","Cable THHN #12 (rollo 100 m)","rollo",3200,3],["caj","Caja eléctrica rectangular","unidad",45,0],["tom","Tomacorriente doble","unidad",120,0],["apa","Apagador sencillo","unidad",110,0],["pvce","Tubo conduit PVC 1/2\" (3 m)","unidad",65,5]],
 mano:[["mo","Maestro de obra","día",1100],["alb","Albañil","día",750],["ayu","Ayudante","día",450],["arm","Armador (acero)","día",700],["car","Carpintero","día",750],
  ["sol","Soldador","día",850],["pint","Pintor","día",700],["fon","Fontanero","día",800],["ele","Electricista","día",850]],
 equipo:[["mez","Mezcladora de concreto 1 saco","día",900],["vib","Vibrador de concreto","día",650],["and","Andamio (cuerpo)","día",60],["comp","Compactadora (bailarina)","día",1100],["vol","Volqueta 8 m³ (viaje)","viaje",2800]],
 /* APU: [id,nombre,unidad,capitulo,[[mat,cant]],[[oficio,días]],[[equipo,cant]]] (cantidades por 1 unidad) */
 apus:[
  ["lim","Limpieza inicial del terreno","m²","Preliminares",[],[["ayu",0.012]],[]],
  ["tra","Trazo y nivelación","m²","Preliminares",[["mad",0.12],["cla",0.02],["cua",0.01]],[["car",0.01],["ayu",0.01]],[]],
  ["exc","Excavación manual en material semiduro","m³","Movimiento de tierra",[],[["ayu",0.4]],[]],
  ["rel","Relleno y compactación con material del sitio","m³","Movimiento de tierra",[["agu",0.08]],[["ayu",0.25]],[["comp",0.05]]],
  ["cmp","Concreto 3000 psi hecho en obra (1:2:2)","m³","Concreto",[["cem",9.5],["are",0.55],["gra",0.75],["agu",0.22]],[["alb",0.5],["ayu",1.5]],[["mez",0.15],["vib",0.1]]],
  ["zap","Zapata aislada 80x80x20 cm reforzada","unidad","Fundaciones",[["cem",1.25],["are",0.07],["gra",0.1],["agu",0.03],["v38",1.4],["ala",0.5]],[["arm",0.12],["alb",0.12],["ayu",0.35]],[]],
  ["vic","Viga asísmica 15x20 cm (4 #3, est. #2 @15)","ml","Fundaciones",[["cem",0.29],["are",0.017],["gra",0.023],["agu",0.007],["v38",0.73],["v14",0.33],["ala",0.12],["mad",1.5],["cla",0.05]],[["arm",0.06],["car",0.05],["alb",0.04],["ayu",0.12]],[]],
  ["col","Columna 15x15 cm (4 #3, est. #2 @15)","ml","Estructuras",[["cem",0.21],["are",0.013],["gra",0.017],["agu",0.005],["v38",0.73],["v14",0.3],["ala",0.12],["mad",2],["cla",0.06]],[["arm",0.07],["car",0.06],["alb",0.04],["ayu",0.12]],[]],
  ["vcr","Viga corona 15x20 cm (4 #3, est. #2 @15)","ml","Estructuras",[["cem",0.29],["are",0.017],["gra",0.023],["agu",0.007],["v38",0.73],["v14",0.33],["ala",0.12],["mad",2],["cla",0.06]],[["arm",0.07],["car",0.06],["alb",0.05],["ayu",0.14]],[["and",0.2]]],
  ["mam","Mampostería de bloque 6\" con refuerzo","m²","Mampostería",[["blq",12.5],["cem",0.28],["are",0.03],["agu",0.01],["v38",0.25],["ala",0.03]],[["alb",0.12],["ayu",0.12]],[["and",0.1]]],
  ["mam4","Mampostería de bloque 4\" (divisiones)","m²","Mampostería",[["blq4",12.5],["cem",0.22],["are",0.025],["agu",0.008]],[["alb",0.1],["ayu",0.1]],[]],
  ["rep","Repello corriente (1:4)","m²","Acabados",[["cem",0.15],["are",0.02],["agu",0.005]],[["alb",0.08],["ayu",0.08]],[["and",0.05]]],
  ["fin","Fino arenillado","m²","Acabados",[["cem",0.08],["arn",0.008],["agu",0.003]],[["alb",0.06],["ayu",0.04]],[["and",0.05]]],
  ["cpi","Cascote de concreto 2000 psi e=5 cm","m²","Pisos",[["cem",0.4],["are",0.03],["gra",0.04],["agu",0.01]],[["alb",0.06],["ayu",0.12]],[]],
  ["pis","Piso de cerámica 45x45 sobre cascote","m²","Pisos",[["cer",1],["peg",0.17],["boq",0.25]],[["alb",0.1],["ayu",0.06]],[]],
  ["tec","Cubierta de zinc cal. 26 sobre perlines","m²","Techos",[["zin",0.4],["per",0.18],["tor",6]],[["sol",0.05],["car",0.04],["ayu",0.08]],[["and",0.05]]],
  ["cumb","Cumbrera de zinc liso","ml","Techos",[["cum",1],["tor",4]],[["car",0.04],["ayu",0.04]],[]],
  ["pnt","Pintura de agua 2 manos con sellador","m²","Acabados",[["pin",0.055],["sel",0.03],["lij",0.05]],[["pint",0.05]],[["and",0.03]]],
  ["ptoe","Salida eléctrica (tomacorriente o apagador)","unidad","Electricidad",[["cab",0.08],["caj",1],["tom",0.5],["apa",0.5],["pvce",2]],[["ele",0.25],["ayu",0.15]],[]],
  ["ptoh","Salida de agua potable 1/2\"","unidad","Fontanería",[["tub",1.2],["pega",0.1]],[["fon",0.3],["ayu",0.2]],[]],
  ["ptos","Salida sanitaria 4\"","unidad","Fontanería",[["tbd",0.8],["pega",0.15]],[["fon",0.35],["ayu",0.25]],[]]],
 /* presupuesto ejemplo: [apu, cantidad] */
 items:[["lim",80],["tra",60],["exc",9],["rel",4],["zap",8],["vic",36],["col",28],["vcr",36],["mam",95],["mam4",18],["rep",220],["fin",220],["cpi",60],["pis",60],["tec",75],["cumb",9],["pnt",220],["ptoe",14],["ptoh",6],["ptos",4]]
};
