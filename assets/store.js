/* Datos de la demostración. Se guardan solo en este navegador (localStorage).
   En la versión real viven en una base de datos con permisos por cliente. */
(function(){
"use strict";
var KEY="snasfotos-demo-v1";
var ALPH="ABCDEFGHJKMNPQRSTUVWXYZ23456789";
var XMAS=["2026-12-12","2026-12-13","2026-12-19","2026-12-20"];
var TIMES=[];(function(){[[9,0],[15,0]].forEach(function(st){var h=st[0],m=st[1];for(var i=0;i<9;i++){TIMES.push((h<10?"0":"")+h+":"+(m<10?"0":"")+m);m+=25;if(m>=60){h++;m-=60}}})})();
var TYPES=[
 {id:"xmas",n:"Minisesión de Navidad",d:"20 minutos en estudio · sets de temporada",dep:"90 USD"},
 {id:"studio",n:"Retrato en estudio",d:"Individual o en pareja",dep:"50 %"},
 {id:"ext",n:"Sesión en exterior",d:"Locación a convenir",dep:"50 %"},
 {id:"fam",n:"Familia",d:"Estudio o exterior",dep:"50 %"},
 {id:"pre",n:"Prenatal",d:"Estudio o exterior",dep:"50 %"}];
var SETS=["Invierno","Chimenea","Terciopelo"];

function seed(){
 var s={v:1,me:null,
  clients:[
   {id:"c1",name:"Valentina Rojas",email:"valentina.rojas@gmail.com",phone:"+58 414 555 0123",providers:["google"],since:"2026-04-12",no:"0112"},
   {id:"c2",name:"Carolina Suárez",email:"carolina.suarez@icloud.com",phone:"+58 424 555 0145",providers:["apple"],since:"2025-12-14",no:"0087"}],
  sessions:[
   {id:"s1",clientId:"c1",type:"Prenatal",set:"Estudio",date:"2026-04-18",time:"10:00",status:"realizada"},
   {id:"s2",clientId:"c1",type:"Familia",set:"Exterior",date:"2026-09-06",time:"16:30",status:"realizada"},
   {id:"s3",clientId:"c1",type:"Minisesión de Navidad",set:"Chimenea",date:"2026-12-13",time:"10:15",status:"confirmada"},
   {id:"s4",clientId:"c2",type:"Minisesión de Navidad",set:"Invierno",date:"2025-12-14",time:"09:25",status:"realizada"},
   {id:"s5",clientId:"c2",type:"Retrato en estudio",set:"Estudio",date:"2026-12-19",time:"15:50",status:"confirmada"}],
  deliveries:[
   {id:"d1",sessionId:"s1",due:"2026-05-09",status:"entregada",link:"https://snasfotos.pixieset.com/demo-prenatal"},
   {id:"d2",sessionId:"s2",due:"2026-09-27",status:"entregada",link:"https://snasfotos.pixieset.com/demo-familia"},
   {id:"d3",sessionId:"s3",due:"2027-01-08",status:"pendiente",link:""},
   {id:"d4",sessionId:"s4",due:"2026-01-09",status:"entregada",link:"https://snasfotos.pixieset.com/demo-navidad"},
   {id:"d5",sessionId:"s5",due:"2027-01-12",status:"pendiente",link:""}],
  pays:[
   {id:"p1",clientId:null,name:"Familia Herrera",phone:"+58 414 555 0192",email:"",type:"Minisesión de Navidad",set:"Chimenea",date:"2026-12-13",time:"15:50",method:"Zelle",at:Date.now()-12*6e4},
   {id:"p2",clientId:null,name:"Patricia V.",phone:"+58 424 555 0110",email:"",type:"Minisesión de Navidad",set:"Invierno",date:"2026-12-19",time:"10:15",method:"Pago móvil",at:Date.now()-40*6e4}],
  codes:[
   {c:"K7QDM-9XRTW",name:"Familia Rivas",phone:"+58 412 555 0177",at:"10 dic 2026",st:"used"},
   {c:"T9WXB-3MCQF",name:"Familia Peña",phone:"+58 412 555 0133",at:"11 dic 2026",st:"active"},
   {c:"R6HJS-8YUPD",name:"Carolina S.",phone:"+58 424 555 0145",at:"7 dic 2026",st:"expired"}],
  leads:{talk:[["Mariela G.","Preguntó por Navidad"],["José A.","Consultó precios"],["Luisa P.","Boda 2028, sin fecha"]],filt:[["Rosa T.","Navidad: le pareció alto"],["Daniel C.","Marca: fuera de presupuesto"],["Ana L.","Boda: menos de lo previsto"]],talkN:40,filtN:22},
  vips:[{name:"María Fernanda R.",meta:"SNAS Bodas · superó el filtro",sum:"Boda el 14 de noviembre de 2027, hacienda, cerca de 180 invitados."},{name:"Casa Aurora",meta:"Marca · superó el filtro",sum:"Joyería. Catálogo de cuarenta piezas para enero."}],
  threads:[{id:"c1",name:"Valentina Rojas",msgs:[["s","Hola Valentina, ya tenemos todo listo para tu sesión de Navidad."],["c","¡Gracias! ¿Puedo llevar a mi perro?"]]},{id:"c2",name:"Carolina Suárez",msgs:[["s","Carolina, te esperamos el 19. Cualquier duda, por aquí."]]}],
  taken:{}
 };
 var r=7;function rnd(){r=(r*16807)%2147483647;return(r-1)/2147483646}
 var names=["Familia Rivas","Andrea M.","Familia Peña","Carolina S.","Familia Díaz","Valentina R.","Familia Ortega","Mariana L.","Familia Blanco","Isabella C.","Familia Mora","Gabriela P."];
 XMAS.forEach(function(d,di){var f=[.84,.6,.38,.26][di];TIMES.forEach(function(t,ti){if(rnd()<f)s.taken[d+"|"+t]=names[(di*5+ti)%names.length]})});
 s.sessions.forEach(function(x){if(XMAS.indexOf(x.date)>=0)s.taken[x.date+"|"+x.time]=x.clientId});
 s.pays.forEach(function(p){s.taken[p.date+"|"+p.time]=p.name});
 return s}

function load(){try{var raw=localStorage.getItem(KEY);if(raw){var s=JSON.parse(raw);if(s&&s.v===1)return s}}catch(e){}return seed()}
var S=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function reset(){S=seed();save();return S}
save();

var MES=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],MESL=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],DIA=["dom","lun","mar","mié","jue","vie","sáb"];
function parse(iso){var p=iso.split("-");return new Date(+p[0],+p[1]-1,+p[2])}
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function fmt(isoS,long){var d=parse(isoS);return long?(DIA[d.getDay()]+" "+d.getDate()+" de "+MESL[d.getMonth()]+" de "+d.getFullYear()):(DIA[d.getDay()]+" "+d.getDate()+" "+MES[d.getMonth()])}
function genCode(){var s="";var a=new Uint32Array(10);(window.crypto||{getRandomValues:function(x){for(var i=0;i<x.length;i++)x[i]=Math.floor(Math.random()*1e9);return x}}).getRandomValues(a);for(var i=0;i<10;i++){s+=ALPH[a[i]%ALPH.length];if(i===4)s+="-"}return s}
function uid(p){return p+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36)}
function ago(ts){var m=Math.round((Date.now()-ts)/6e4);if(m<1)return "ahora";if(m<60)return "hace "+m+" min";var h=Math.round(m/60);return h<24?"hace "+h+" h":"hace "+Math.round(h/24)+" d"}
function digits(p){return String(p||"").replace(/\D/g,"")}
function ics(sess,title){
 var d=sess.date.replace(/-/g,""),h=sess.time.replace(":","")+"00",end=new Date(parse(sess.date).getTime());end.setHours(+sess.time.slice(0,2),+sess.time.slice(3)+(sess.type.indexOf("Navidad")>=0?20:120));
 var e=iso(end).replace(/-/g,"")+"T"+String(end.getHours()).padStart(2,"0")+String(end.getMinutes()).padStart(2,"0")+"00";
 var txt=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//snasfotos//demo//ES","BEGIN:VEVENT","UID:"+sess.id+"@snasfotos-demo","DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z","DTSTART;TZID=America/Caracas:"+d+"T"+h,"DTEND;TZID=America/Caracas:"+e,"SUMMARY:"+title,"LOCATION:Estudio snasfotos · Barquisimeto","END:VEVENT","END:VCALENDAR"].join("\r\n");
 var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"text/calendar"}));a.download="snasfotos-"+sess.date+".ics";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}

window.SNAS={get S(){return S},save:save,reset:reset,reload:function(){S=load();return S},XMAS:XMAS,TIMES:TIMES,TYPES:TYPES,SETS:SETS,parse:parse,iso:iso,fmt:fmt,MESL:MESL,DIA:DIA,genCode:genCode,uid:uid,ago:ago,digits:digits,ics:ics,KEY:KEY};
})();
