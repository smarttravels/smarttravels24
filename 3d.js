(()=>{
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const T=".card,.pf-head,.pf-sum>div,.pf-card";
const st=document.createElement("style");
st.textContent=`
.hero>svg{display:none}
.hero>:not(#globe){position:relative;z-index:1}
#globe{position:absolute;right:-70px;top:10px;width:min(520px,96vw);aspect-ratio:1;z-index:0;opacity:.95;touch-action:pan-y}
@media(max-width:700px){#globe{opacity:.45;right:-110px}}
${T}{transform-style:preserve-3d;transition:transform .18s ease-out,box-shadow .18s;box-shadow:0 1px 0 rgba(240,207,122,.35) inset,0 6px 0 rgba(80,60,15,.45),0 18px 30px rgba(0,0,0,.45)}
.card>*,.pf-head>*,.pf-sum>div>*{transform:translateZ(22px)}
.btn{box-shadow:0 5px 0 rgba(90,68,18,.7),0 10px 18px rgba(0,0,0,.35);transition:transform .1s,box-shadow .1s}
.btn:active{transform:translateY(4px);box-shadow:0 1px 0 rgba(90,68,18,.7),0 3px 8px rgba(0,0,0,.35)}
@keyframes in3d{from{transform:perspective(900px) rotateX(14deg) translateY(30px);opacity:0}}
#my{animation:in3d .45s ease-out}
@media(prefers-reduced-motion:reduce){#my{animation:none}}`;
document.head.append(st);

// छूने पर card झुकता है
if(!still){
  let cur;
  const reset=()=>{if(cur)cur.style.transform="";cur=null};
  const tilt=e=>{const c=e.target.closest?.(T);if(c!==cur)reset();if(!c)return;cur=c;
    const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.transform=`perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg)`};
  addEventListener("pointermove",tilt,{passive:true});addEventListener("pointerdown",tilt,{passive:true});
  addEventListener("pointerup",e=>{if(e.pointerType!=="mouse")reset()});
  addEventListener("pointercancel",reset);
}

// 3D globe और हवाई जहाज़
const hero=document.querySelector(".hero");if(!hero)return;
const c=document.createElement("canvas");c.id="globe";c.setAttribute("aria-hidden","true");hero.prepend(c);
const g=c.getContext("2d"),S=600,R=205;c.width=c.height=S;
const pts=[];for(let i=0;i<700;i++){const y=1-2*(i+.5)/700,r=Math.sqrt(1-y*y),a=i*2.39996;pts.push([r*Math.cos(a),y,r*Math.sin(a)])}
let spin=0,drag=0,last=null,seen=true;
const rot=([x,y,z],a,t=.38)=>{const X=x*Math.cos(a)+z*Math.sin(a),Z=z*Math.cos(a)-x*Math.sin(a);return[X,y*Math.cos(t)-Z*Math.sin(t),y*Math.sin(t)+Z*Math.cos(t)]};
const xy=([x,y,z],k=1)=>{const p=1+z*.14*k;return[S/2+x*R*k*p,S/2+y*R*k*p]};
const orbit=a=>rot([Math.cos(a),Math.sin(a)*.42,Math.sin(a)*.9],0,.1);
function draw(){
  g.clearRect(0,0,S,S);
  const glow=g.createRadialGradient(230,220,20,300,300,R);glow.addColorStop(0,"rgba(240,207,122,.28)");glow.addColorStop(1,"rgba(212,164,55,.04)");
  g.fillStyle=glow;g.beginPath();g.arc(300,300,R,0,7);g.fill();
  for(const p of pts){const q=rot(p,spin+drag),[x,y]=xy(q);g.fillStyle=`rgba(240,207,122,${q[2]>0?.25+q[2]*.7:.1})`;g.beginPath();g.arc(x,y,q[2]>0?2.4:1.4,0,7);g.fill()}
  const a=spin*3;
  for(let i=1;i<40;i++){const q=orbit(a-i*.05),[x,y]=xy(q,1.28);g.fillStyle=`rgba(255,255,255,${(1-i/40)*.6})`;g.fillRect(x,y,3,3)}
  const q=orbit(a),[x,y]=xy(q,1.28),[nx,ny]=xy(orbit(a+.02),1.28);
  g.save();g.translate(x,y);g.rotate(Math.atan2(ny-y,nx-x));g.scale(1+q[2]*.3,1+q[2]*.3);
  g.font="44px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillStyle="#f0cf7a";g.fillText("✈\uFE0E",0,0);g.restore();
}
function loop(){if(seen&&!document.hidden){spin+=.004;draw()}requestAnimationFrame(loop)}
c.onpointerdown=e=>last=e.clientX;
addEventListener("pointermove",e=>{if(last!==null){drag+=(e.clientX-last)*.008;last=e.clientX}});
addEventListener("pointerup",()=>last=null);addEventListener("pointercancel",()=>last=null);
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(hero);
draw();if(!still)loop();
})();
