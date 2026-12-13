document.documentElement.classList.add('js');
/* ===== EDIT HERE: WhatsApp number (digits only, with country code, e.g. "91XXXXXXXXXX") ===== */
var CFG={whatsapp:"919844478777"};
/* ===== EDIT HERE: every image path used by the cards, projects and gallery ===== */
var IMG={
 services:["./assets/images/dental-implants.jpg","./assets/images/fillings-root-canal.jpg","./assets/images/braces-aligners.jpg","./assets/images/crowns-bridges.jpg","./assets/images/tooth-extraction.jpg","./assets/images/childrens-dentistry.jpg"],
 projects:["./assets/images/Toothache.jpg","./assets/images/missing-tooth.jpg","./assets/images/crooked-teeth.jpg","./assets/images/wisdom-tooth.jpg","./assets/images/smile-before.jpg","./assets/images/Bleeding-Gums.jpg"],
 gallery:["./assets/images/treatment-room.jpg","./assets/images/equipment.jpg","./assets/images/gallery-consultation.jpg","./assets/images/clinic-treatment.webp","./assets/images/teeth-whitening.jpg","./assets/images/hero2.jpg","./assets/images/hero-image.jpg","./assets/images/kids.jpg"]};
var $=function(s){return document.querySelector(s)};
var wa=function(t){return"https://wa.me/"+CFG.whatsapp+"?text="+encodeURIComponent(t)};
function img(src,alt,w,h){return'<img src="'+src+'" alt="'+alt+'" width="'+w+'" height="'+h+'" loading="lazy">'}
var S=[['Dental Implants', 'Fixed replacements for one or more missing teeth.', ['Single tooth', 'Bridges', 'Implant dentures'], 'Hello Dental Expressions, I would like to ask about Dental Implants.'], ['Root Canal Treatment', 'Treats infection inside a tooth so it can be kept.', ['Pain relief', 'Crown', 'Follow-up'], 'Hello Dental Expressions, I would like to ask about Root Canal Treatment.'], ['Braces & Aligners', 'Correct crowding, gaps and bite problems.', ['Clear aligners', 'Braces', 'Retainers'], 'Hello Dental Expressions, I would like to ask about Braces & Aligners.'], ['Crowns & Bridges', 'Restore damaged teeth and fill gaps.', ['Crowns', 'Bridges', 'Fillings'], 'Hello Dental Expressions, I would like to ask about Crowns & Bridges.'], ['Oral Surgery', 'Extractions, wisdom teeth and facial injuries.', ['Wisdom teeth', 'Extractions', 'Trauma care'], 'Hello Dental Expressions, I would like to ask about Oral Surgery.'], ['Cleaning & Children’s Care', 'Check-ups, scaling, whitening and gentle care for children.', ['Scaling', 'Whitening', 'Kids’ dentistry'], 'Hello Dental Expressions, I would like to ask about Cleaning & Children’s Care.']];
$("#sv").className="sv";$("#pj").className="pj";
$("#sv").innerHTML=S.map(function(s,i){return'<a class="svc rv" data-wa="'+s[3]+'"><div class="im">'+img(IMG.services[i],s[0],800,1000)+'</div><div class="b"><span class="n">0'+(i+1)+'</span><h3>'+s[0]+'</h3><p>'+s[1]+'</p><div class="ft"><div><ul>'+s[2].map(function(f){return"<li>"+f+"</li>"}).join("")+'</ul></div></div><span class="go">Ask about this →</span></div></a>'}).join("");
var P=[['Toothache', 'Pain', 'Hisar', 'Sharp or throbbing pain, or pain that wakes you.'], ['Missing Tooth', 'Missing teeth', 'Hisar', 'A gap that affects chewing or confidence.'], ['Crooked Teeth', 'Smile', 'Hisar', 'Crowding, gaps or a bite that feels off.'], ['Wisdom Tooth Trouble', 'Pain', 'Hisar', 'Swelling or soreness at the back of the mouth.'], ['Stains and Yellowing', 'Smile', 'Hisar', 'Discolouration you would like looked at.'], ['Bleeding Gums', 'Gums', 'Hisar', 'Bleeding when brushing or persistent bad breath.']];
var cats=["All","Pain","Missing teeth","Smile","Gums"],cur="All";
function rp(){$("#pj").innerHTML=P.map(function(p,i){return[p,i]}).filter(function(x){return cur==="All"||x[0][1]===cur}).map(function(x){var p=x[0];return'<a class="pc" data-wa="Hello Dental Expressions, I would like advice about a dental concern."><div class="im">'+img(IMG.projects[x[1]],p[0],1200,800)+'</div><div class="pt"><span class="meta">'+p[1]+'</span><h3>'+p[0]+' <i>↗</i></h3><p>'+p[3]+'</p></div></a>'}).join("");wire()}
$("#fl").innerHTML=cats.map(function(c){return'<button type="button" aria-pressed="'+(c===cur)+'">'+c+"</button>"}).join("");
$("#fl").onclick=function(e){var b=e.target.closest("button");if(!b)return;cur=b.textContent;[].forEach.call($("#fl").children,function(x){x.setAttribute("aria-pressed",x===b)});rp()};
var ic='<svg viewBox="0 0 32 32"><path d="M9 4c-4 0-6 4-4 10 2 5 2 14 5 14 3 0 2-9 6-9s3 9 6 9 3-9 5-14c2-6 0-10-4-10-3 0-4 2-7 2S12 4 9 4Z"/></svg>';
var W=[['Specialist Care', 'Led by an MDS oral and maxillofacial surgeon.'], ['Clear Explanations', 'You know what we found and why we advise it.'], ['Comfort First', 'Tell us if you are nervous. We go at your pace.'], ['Upfront Costs', 'Fees are discussed before treatment begins.'], ['Family Friendly', 'Care for children, adults and older patients.'], ['Follow-up', 'Aftercare advice and review visits.']];
$("#wy").innerHTML=W.map(function(t){return'<div class="feat rv">'+ic+"<h3>"+t[0]+"</h3><p>"+t[1]+"</p></div>"}).join("");
var G=['Treatment room', 'Dental instruments', 'Consultation desk', 'Treatment in progress', 'Teeth whitening', 'Tooth and implant model', 'Dental examination', 'Children’s dentistry'],R=["4/5","4/3","1/1","3/4","4/3","4/5","1/1","4/3"];
$("#gl").innerHTML=G.map(function(g,i){return'<button type="button" data-i="'+i+'" aria-label="Open image: '+g+'"><div class="im" style="--r:'+R[i]+'">'+img(IMG.gallery[i],g,800,600)+"</div></button>"}).join("");
var F=[['What treatments do you offer?', 'Implants, root canals, braces and aligners, crowns and bridges, oral surgery, cleaning, whitening and children’s dentistry.'], ['Where is the clinic?', '1st Floor, SCO 96, PLA Market, Hisar, Haryana 125001.'], ['What are the timings?', 'Mon–Sat 10 AM–8 PM, Sun 10 AM–2 PM.'], ['Am I suitable for implants?', 'It depends on your bone, gums and general health. An examination and X-rays are needed to say.'], ['Will treatment hurt?', 'Local anaesthetic is used where needed. Tell us if you feel anxious or uncomfortable.'], ['How much will it cost?', 'Fees depend on your diagnosis. We discuss them after the examination and before treatment.'], ['What if I have swelling or an injury?', 'Call +91 98444 78777. For heavy bleeding, trouble breathing or a serious facial injury, go to an emergency department at once.']];
$("#fq").innerHTML=F.map(function(f){return"<details><summary>"+f[0]+"</summary><p>"+f[1]+"</p></details>"}).join("");
/* WhatsApp links */
function wire(){document.querySelectorAll("[data-wa]").forEach(function(a){a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener noreferrer"});
document.querySelectorAll(".im img").forEach(function(i){i.onerror=function(){i.style.display="none"}})}
rp();wire();
/* Header + menu */
var hd=$("#hd"),lk=$("#lk"),bg=$("#bg");
function sc(){hd.classList.toggle("solid",scrollY>40)}sc();addEventListener("scroll",sc,{passive:true});
function cl(){lk.classList.remove("open");bg.setAttribute("aria-expanded","false")}
bg.onclick=function(){bg.setAttribute("aria-expanded",lk.classList.toggle("open"))};
lk.addEventListener("click",function(e){if(e.target.closest("a"))cl()});
/* Lightbox */
var lb=$("#lb"),k=0,tx=0;
function show(n){k=(n+G.length)%G.length;var i=$("#li");i.style.display="";i.src=IMG.gallery[k];i.alt=G[k];$("#lc").textContent=G[k]+" ("+(k+1)+"/"+G.length+")"}
$("#gl").onclick=function(e){var b=e.target.closest("button");if(b){show(+b.dataset.i);lb.showModal()}};
lb.querySelector(".x").onclick=function(){lb.close()};lb.querySelector(".p").onclick=function(){show(k-1)};lb.querySelector(".n").onclick=function(){show(k+1)};
lb.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")show(k-1);if(e.key==="ArrowRight")show(k+1)});
lb.addEventListener("touchstart",function(e){tx=e.touches[0].clientX},{passive:true});
lb.addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(k+(d<0?1:-1))});
lb.addEventListener("click",function(e){if(e.target===lb||e.target.classList.contains("lb"))lb.close()});
/* Form */
function chk(el,ok,m){el.setAttribute("aria-invalid",!ok);el.parentNode.querySelector(".err").textContent=ok?"":m;return ok}
$("#ef").onsubmit=function(e){e.preventDefault();var n=$("#n"),p=$("#p"),m=$("#e"),r=$("#r");
var ok=[chk(n,n.value.trim().length>=2,"Enter your name."),chk(p,/^[+\d][\d\s-]{8,14}$/.test(p.value.trim()),"Enter a valid phone number."),chk(m,!m.value||/^\S+@\S+\.\S+$/.test(m.value),"Enter a valid email."),chk(r,r.value.trim().length>=10,"Please add a few details.")].every(Boolean);if(!ok)return;
var t="Hello Dental Expressions,\n\nName: "+n.value.trim()+"\nPhone: "+p.value.trim()+"\nEmail: "+(m.value||"-")+"\nTreatment: "+$("#t").value+"\nPreferred date: "+($("#l").value||"-")+"\nPreferred time: "+$("#b").value+"\nConcern: "+r.value.trim();
window.open(wa(t),"_blank","noopener");$("#msg").textContent="WhatsApp is opening with your details. Your enquiry is only sent once you press send there."};
/* Parallax on full-screen sections */
var px=[].slice.call(document.querySelectorAll(".fs>.im img"));
function par(){px.forEach(function(i){var b=i.parentNode.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)return;i.style.transform="translateY("+(b.top*-.1)+"px) scale(1.2)"})}
if(!matchMedia("(prefers-reduced-motion:reduce)").matches){addEventListener("scroll",par,{passive:true});par()}
/* Reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});


/* Map: change q to the verified address when you have it */
(function(){
  var q="Dental Expressions, SCO 96, PLA Market, Hisar";
  var e=encodeURIComponent(q);
  $("#mp").src="https://www.google.com/maps?q="+e+"&output=embed";
  $("#dir").href="https://www.google.com/maps/dir/?api=1&destination="+e;
  $("#opn").href="https://www.google.com/maps/search/?api=1&query="+e;
  $("#mt").onclick=function(){var l=$("#visit").classList.toggle("light");this.setAttribute("aria-pressed",l)};
})();

