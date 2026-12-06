const EV=[{t:"Nikaah",s:"20270115T083000Z",e:"20270115T093000Z",l:"Arab Masjid, Maulana Azad Road, Near Jhula Maidan, Mumbai 400008"},
          {t:"Reception followed by Dinner",s:"20270115T133000Z",e:"20270115T173000Z",l:"Haj House, 2nd Floor, CST Area, Fort, Mumbai 400001"}]; // UTC = IST - 5:30
const slides=[...document.querySelectorAll(".slide")],next=document.getElementById("next"),aud=document.getElementById("aud"),mus=document.getElementById("music");
let cur=0,busy=false;
function show(i){ if(busy||i<1&&cur===0||i>=slides.length||i<0)return; busy=true;
  slides.forEach((s,k)=>{s.classList.toggle("gone",k<i);s.classList.toggle("now",k===i)});
  cur=i; next.hidden=cur>=slides.length-1; setTimeout(()=>busy=false,1100);}
slides.forEach((s,k)=>{s.style.zIndex=slides.length-k});
slides[0].classList.add("now");
document.getElementById("open").onclick=()=>{
  slides[0].classList.add("opened"); aud.play().then(()=>{mus.hidden=false}).catch(()=>{});
  slides[1].classList.add("now"); next.hidden=false;
  setTimeout(()=>{slides[0].classList.add("gone");cur=1;},1500);};
next.onclick=()=>show(cur+1);
mus.onclick=()=>aud.paused?aud.play():aud.pause();
// swipe / wheel / keys
let y0=null;addEventListener("touchstart",e=>y0=e.touches[0].clientY,{passive:true});
addEventListener("touchend",e=>{if(y0==null||cur<1)return;const d=e.changedTouches[0].clientY-y0;if(d<-50)show(cur+1);if(d>50)back();y0=null});
addEventListener("wheel",e=>{if(cur<1)return;e.deltaY>20?show(cur+1):e.deltaY<-20&&back()},{passive:true});
addEventListener("keydown",e=>{if(cur<1)return;if(e.key==="ArrowDown")show(cur+1);if(e.key==="ArrowUp")back()});
function back(){ if(busy||cur<=1)return; busy=true; cur--; slides.forEach((s,k)=>{s.classList.toggle("gone",k<cur);s.classList.toggle("now",k===cur)}); next.hidden=false; setTimeout(()=>busy=false,1100);}
// calendar — opens Google Calendar directly (works on Android & iOS, no file download needed)
document.querySelectorAll("[data-ev]").forEach(b=>b.onclick=()=>{const e=EV[b.dataset.ev];
 const url="https://calendar.google.com/calendar/render?action=TEMPLATE"
  +"&text="+encodeURIComponent("Laiba & Abdullah – "+e.t)
  +"&dates="+e.s+"/"+e.e
  +"&location="+encodeURIComponent(e.l)
  +"&details="+encodeURIComponent("You are warmly invited to the wedding of Laiba & Abdullah.");
 window.open(url,"_blank","noopener");});
