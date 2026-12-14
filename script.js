(function(){
var NS="http://www.w3.org/2000/svg", CX=550, CY=550, BR="#c9a24d", PA="#f1e6cf";

/* LOS 8 TRABAJOS
   t = nombre del trabajo (se ve alrededor del reloj)
   d = descripción (se ve al abrir el trabajo)
   l = enlace con la evidencia (si lo dejas vacío "", el botón no aparece)
   Cada línea termina con coma, menos la última. */
var jobs=[
  {t:"Infografia", d:"Trabajo Specdriven.", l:"https://github.com/belenosebastian756-debug/infografia/blob/main/Infografia%20proyecto%20de%20investigacion%20formas%20curvas%20verde%20y%20azul.pdf"},
  {t:"MyfirtsWebSitee", d:"Mi primer sitio web.", l:"https://belenosebastian756-debug.github.io/MyfirtsWebSitee/"},
  {t:"MyfirtsWebSitee2", d:"Mi segundo sitio web.", l:"https://belenosebastian756-debug.github.io/MyFirstWebSite2/"},
  {t:"MyfirtsWebSitee3", d:"Mi tercer sitio web.", l:"https://belenosebastian756-debug.github.io/MyFirstWebSite3/"},
  {t:"Wireframe", d:"Trabajo de wireframe.", l:"https://github.com/belenosebastian756-debug/Wireframe/blob/main/INVESTIGACION%20(x).pdf"},
  {t:"Pseudoclases", d:"Trabajo de pseudoclases.", l:"https://belenosebastian756-debug.github.io/Pseudoclases/"},
  {t:"Pseudoelementos", d:"Trabajo de pseudoelementos.", l:"https://belenosebastian756-debug.github.io/Pseudoelementos/"},
  {t:"Animaciones", d:"Trabajo de animaciones.", l:"https://belenosebastian756-debug.github.io/Animacion/"}
];
var N=jobs.length;

function pt(a,r){var t=a*Math.PI/180;return [CX+r*Math.sin(t),CY-r*Math.cos(t)];}
var svg=document.getElementById("clock");
function el(n,at,txt){var e=document.createElementNS(NS,n);for(var k in at)e.setAttribute(k,at[k]);if(txt)e.textContent=txt;svg.appendChild(e);return e;}

/* Dibujo del reloj */
el("circle",{cx:CX,cy:CY,r:316,fill:"none",stroke:BR,"stroke-width":3});
el("circle",{cx:CX,cy:CY,r:300,fill:"#241a13",stroke:BR,"stroke-width":1.5});
for(var i=0;i<60;i++){var big=i%5===0,p1=pt(i*6,big?278:288),p2=pt(i*6,298);
 el("line",{x1:p1[0],y1:p1[1],x2:p2[0],y2:p2[1],stroke:BR,"stroke-width":big?3:1.2});}
["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"].forEach(function(r,i){
 var p=pt(i*30,252);
 el("text",{x:p[0],y:p[1],"text-anchor":"middle","dominant-baseline":"central","font-family":"Playfair Display,Georgia,serif","font-size":26,fill:PA},r);});
var hp=pt(305,195);
el("line",{x1:CX,y1:CY,x2:hp[0],y2:hp[1],stroke:BR,"stroke-width":9,"stroke-linecap":"round"});
var hand=el("line",{x1:CX,y1:CY,x2:CX,y2:CY-232,stroke:BR,"stroke-width":6,"stroke-linecap":"round"});
var tip=el("circle",{cx:CX,cy:CY-232,r:9,fill:BR});
var hubc=el("circle",{cx:CX,cy:CY,r:150,fill:"#2e2218",stroke:BR,"stroke-width":3});
el("circle",{cx:CX,cy:CY,r:138,fill:"none",stroke:BR,"stroke-width":1.5,"stroke-dasharray":"2 8"});

/* Botones de los trabajos alrededor del reloj + lista para celular */
var stage=document.getElementById("stage"), joblist=document.getElementById("joblist"), last=null;
/* Posición del texto de cada trabajo respecto a su círculo [derecha, abajo]
   Hay una pareja de números por cada trabajo, en el mismo orden */
var OFF=[[0,-72],[143,-52],[62,62],[143,52],[0,66],[-143,52],[-62,62],[-143,-52]];
jobs.forEach(function(j,i){
 var a=i*360/N,b=pt(a,342),l=[b[0]+OFF[i][0],b[1]+OFF[i][1]];
 var btn=document.createElement("button");btn.className="job";
 btn.style.left=b[0]+"px";btn.style.top=b[1]+"px";
 btn.setAttribute("aria-label","Abrir trabajo "+(i+1));
 btn.innerHTML='<span class="badge">'+(i+1)+'</span><span class="lab" style="left:'+(l[0]-b[0])+'px;top:'+(l[1]-b[1])+'px"><b>TRABAJO 0'+(i+1)+'</b><span>'+j.t+'</span></span>';
 btn.addEventListener("click",function(){open(i,btn);});
 stage.appendChild(btn);

 var li=document.createElement("li"),lb=document.createElement("button");
 lb.innerHTML='<b>'+(i+1)+'</b><span>'+j.t+'</span>';
 lb.addEventListener("click",function(){open(i,lb);});
 li.appendChild(lb);joblist.appendChild(li);
});

/* Ajuste de tamaño según el dispositivo */
var box=document.getElementById("clockbox"), page=document.getElementById("page");
function fit(){
 var compact=window.innerWidth<700;
 document.body.classList.toggle("compact",compact);
 /* zona del reloj que se muestra: x0, y0, ancho, alto */
 var x0=compact?150:0, y0=compact?150:80, w=compact?800:1100, h=compact?800:940;
 var cs=getComputedStyle(page);
 var avail=page.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
 var s=Math.min(1,avail/w);
 box.style.width=w*s+"px";box.style.height=h*s+"px";
 stage.style.left=(-x0*s)+"px";stage.style.top=(-y0*s)+"px";
 stage.style.transform="scale("+s+")";
}
fit();window.addEventListener("resize",fit);

/* Manecilla que sigue el puntero (mouse o dedo) */
var cur=60,target=60;
function aim(e){var r=hubc.getBoundingClientRect();
 var dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
 if(dx||dy)target=Math.atan2(dx,-dy)*180/Math.PI;}
window.addEventListener("pointermove",aim);
window.addEventListener("pointerdown",aim);
function tick(){
 var d=((target-cur+540)%360)-180;cur+=d*0.16;
 var p=pt(cur,232);
 hand.setAttribute("x2",p[0]);hand.setAttribute("y2",p[1]);
 tip.setAttribute("cx",p[0]);tip.setAttribute("cy",p[1]);
 requestAnimationFrame(tick);}
tick();

/* Ventana que se abre al tocar un trabajo */
var modal=document.getElementById("modal"),idx=0,ml=document.getElementById("ml");
function show(i){idx=(i+N)%N;
 document.getElementById("mn").textContent="TRABAJO 0"+(idx+1);
 document.getElementById("mt").textContent=jobs[idx].t;
 document.getElementById("md").textContent=jobs[idx].d;
 if(jobs[idx].l){ml.href=jobs[idx].l;ml.hidden=false;}else{ml.hidden=true;}
 target=idx*360/N;}
function open(i,btn){last=btn;show(i);modal.classList.add("on");document.getElementById("closeb").focus();}
function close(){modal.classList.remove("on");if(last)last.focus();}
document.getElementById("closeb").addEventListener("click",close);
document.getElementById("prev").addEventListener("click",function(){show(idx-1);});
document.getElementById("next").addEventListener("click",function(){show(idx+1);});
modal.addEventListener("click",function(e){if(e.target===modal)close();});
document.addEventListener("keydown",function(e){if(!modal.classList.contains("on"))return;
 if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(idx-1);if(e.key==="ArrowRight")show(idx+1);});

/* Código QR de esta página
   Si lo dejas vacío "", el QR usa automáticamente el enlace de la página donde se abre.
   Si prefieres uno fijo, pega aquí el enlace de tu e-card publicada. */
var PAGE_URL="";
var link=PAGE_URL||window.location.href;
new QRCode(document.getElementById("qrcode"),{text:link,width:200,height:200,colorDark:"#1b1410",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M});
document.getElementById("qrurl").textContent=link;
})();