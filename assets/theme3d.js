/* Load after script.js */
(function(){
var q=function(s){return document.querySelector(s)},calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
q(".hero h1").innerHTML="Healthy teeth, confident smiles <em>for your whole family</em>";
q("#about h2").innerHTML="Meet Dr. Kapil Ahuja";
/* hide unfinished placeholders and internal notes */
document.querySelectorAll("dd").forEach(function(d){if(/To be added/.test(d.textContent))d.parentNode.remove()});
document.querySelectorAll(".note").forEach(function(n){if(/draft/.test(n.textContent))n.remove()});
q("#projects .lead").textContent="Pick a category, then message us about what you are noticing.";
q(".copy").textContent="© 2026 Dental Expressions. All rights reserved.";
/* room sketch behind the headline */
var d="M0 0L380 220H820L1200 0M0 700L380 480H820L1200 700M380 220V480M820 220V480M470 260H730V420H470ZM600 260V420M90 52V648M190 110V590M290 168V532M910 168V532M1010 110V590M1110 52V648M430 480V440H770V480M540 700L580 480M780 700L660 480";
q(".hero").insertAdjacentHTML("afterbegin",'<svg class="sketch" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="'+d+'"/></svg>');
/* curved 3D gallery: drag to spin */
var ring=document.createElement("div");ring.className="ring";q(".hero").appendChild(ring);
var cards=IMG.gallery.map(function(src){var c=ring.appendChild(document.createElement("div")),i=c.appendChild(new Image());i.alt="";i.onerror=function(){i.remove()};i.src=src;return c});
var N=cards.length,pos=0,drag=null,W,cw,R;
function size(){W=innerWidth;cw=W<700?W*.7:W/3.6;var ch=Math.max(innerHeight,640);R=Math.max(W*.75,cw*2.6);ring.style.perspective=Math.max(W*.7,600)+"px";
cards.forEach(function(c){c.style.width=cw+"px";c.style.height=ch+"px";c.style.margin=(-ch/2)+"px 0 0 "+(-cw/2)+"px"});draw()}
function draw(){cards.forEach(function(c,i){var u=((i-pos)%N+N*1.5)%N-N/2,a=u*cw*1.06/R;
c.style.visibility=Math.abs(a)>1.2?"hidden":"visible";
c.style.transform="translate3d("+R*Math.sin(a)+"px,0,"+R*(1-Math.cos(a))+"px) rotateY("+(-a)+"rad)"})}
ring.onpointerdown=function(e){drag=e.clientX;ring.setPointerCapture(e.pointerId)};
ring.onpointermove=function(e){if(drag===null)return;pos-=(e.clientX-drag)/cw;drag=e.clientX;draw()};
ring.onpointerup=ring.onpointercancel=function(){drag=null};
addEventListener("resize",size);size();
if(!calm)(function spin(){if(drag===null&&scrollY<innerHeight*1.2){pos+=.003;draw()}requestAnimationFrame(spin)})();
/* floating images around About */
var fl=[[9,14,130,1],[4,56,190,2],[77,36,150,2.5],[84,62,170,1.4]].map(function(v,i){var e=q("#about").appendChild(document.createElement("div"));
e.className="float";e.style.cssText="left:"+v[0]+"%;top:"+v[1]+"%;width:"+v[2]+"px";e.dataset.d=v[3];e.innerHTML='<img alt="" src="'+IMG.gallery[i+1]+'" onerror="this.remove()">';return e});
if(calm)return;
function drift(){var t=q("#about").getBoundingClientRect().top;fl.forEach(function(e){e.style.transform="translateY("+t*.08*e.dataset.d+"px)"})}
addEventListener("scroll",drift,{passive:true});drift();
/* 3D tilt on service and project cards */
var last;document.addEventListener("pointermove",function(e){if(e.pointerType!=="mouse")return;var m=e.target.closest(".svc,.pc .im,.feat,.pr>div");
if(last&&last!==m)last.style.transform="";last=m;if(!m)return;var r=m.getBoundingClientRect();
m.style.transform="perspective(900px) rotateY("+((e.clientX-r.left)/r.width-.5)*10+"deg) rotateX("+(.5-(e.clientY-r.top)/r.height)*10+"deg)"});
})();
/* ===== 3D sections ===== */
(function(){
var all=function(s){return[].slice.call(document.querySelectorAll(s))};
var calm=matchMedia("(prefers-reduced-motion:reduce)").matches,gal=document.querySelector(".gal"),steps=all(".step");
steps.forEach(function(s){s.classList.remove("rv","in")});
/* gallery arrows */
gal.insertAdjacentHTML("afterend",'<div class="arrows"><button type="button" aria-label="Scroll gallery back">‹</button><button type="button" aria-label="Scroll gallery forward">›</button></div>');
all(".arrows button").forEach(function(b,i){b.onclick=function(){gal.scrollBy({left:i?308:-308,behavior:"smooth"})}});
gal.scrollLeft=616;
if(calm)return;
function flow(){var g=gal.getBoundingClientRect(),mid=g.left+g.width/2;
all(".gal button").forEach(function(b){
/* offset positions ignore the 3D transform, so the maths stays steady */
var d=(b.offsetLeft-b.parentNode.offsetLeft+b.offsetWidth/2-gal.scrollLeft+g.left-mid)/g.width;d=Math.max(-1,Math.min(1,d));
b.style.transform="rotateY("+(-d*55)+"deg) translateZ("+(-Math.abs(d)*220)+"px)"})}
function scroll(){
all("#interiors>.im,#construction>.im").forEach(function(m){
var r=m.parentNode.getBoundingClientRect(),p=Math.max(0,Math.min(1,r.top/innerHeight)),side=m.parentNode.id==="interiors"?-1:1,k=innerWidth>900?1:.3;
m.style.transform="perspective(1400px) rotateY("+side*(8+p*28)*k+"deg) rotateX("+p*8+"deg)"});
var tops=steps.map(function(s){return s.getBoundingClientRect().top});
steps.forEach(function(s,i){var n=tops.slice(i+1).filter(function(t){return t-tops[i]<90}).length;s.style.transform="scale("+(1-n*.035)+")"})}
gal.addEventListener("scroll",flow,{passive:true});addEventListener("scroll",scroll,{passive:true});
addEventListener("resize",function(){flow();scroll()});flow();scroll();
all("#statement,#cta").forEach(function(s){var w=s.querySelector(".wrap");
s.addEventListener("pointermove",function(e){if(e.pointerType!=="mouse")return;var r=s.getBoundingClientRect();
w.style.transform="perspective(1000px) rotateY("+((e.clientX-r.left)/r.width-.5)*9+"deg) rotateX("+(.5-(e.clientY-r.top)/r.height)*7+"deg)"});
s.addEventListener("pointerleave",function(){w.style.transform=""})});
})();

/* 3D background: the view follows the mouse */
(function(){var h=document.querySelector(".hero"),r=h.querySelector(".ring");
if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
h.addEventListener("pointermove",function(e){if(e.pointerType==="mouse")r.style.perspectiveOrigin=(50+(e.clientX/innerWidth-.5)*30)+"% "+(50+(e.clientY/innerHeight-.5)*30)+"%"})})();


/* visit journey: steps change on scroll */
(function(){
var sec=document.querySelector("#process"),box=sec&&sec.querySelector(".wrap"),
items=[].slice.call(document.querySelectorAll(".jr-i")),fill=document.querySelector(".jr-fill"),
arrows=[].slice.call(document.querySelectorAll("[data-go]")),cur=0;
if(!items.length)return;
var at=[0,25.5,50,74.5,100],calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function show(n){cur=Math.max(0,Math.min(items.length-1,n));
items.forEach(function(e,i){e.classList.toggle("on",i===cur);e.querySelector(".jr-t").setAttribute("aria-pressed",i===cur)});
fill.style.strokeDashoffset=100-at[cur];
arrows[0].disabled=cur===0;arrows[1].disabled=cur===items.length-1}
function pinned(){return sec.classList.contains("pin")}
function onScroll(){if(!pinned())return;
var total=sec.offsetHeight-box.offsetHeight,p=Math.max(0,Math.min(1,-sec.getBoundingClientRect().top/total));
show(Math.min(items.length-1,Math.floor(p*items.length)))}
/* clicking a tooth or arrow scrolls to that step */
function go(n){n=Math.max(0,Math.min(items.length-1,n));
if(!pinned()){show(n);return}
var total=sec.offsetHeight-box.offsetHeight,top=sec.getBoundingClientRect().top+scrollY;
scrollTo({top:top+total*(n+.5)/items.length,behavior:"smooth"})}
function setup(){
/* very short screens and reduced motion keep the normal layout */
sec.classList.toggle("pin",!calm&&innerHeight>=600);onScroll()}
items.forEach(function(e,i){e.querySelector(".jr-t").onclick=function(){go(i)}});
arrows.forEach(function(b){b.onclick=function(){go(cur+ +b.dataset.go)}});
addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",setup);
show(0);setup()})();