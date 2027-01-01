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
const g=c.getContext("2d"),S=600,R=190;c.width=c.height=S;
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
  g.font="92px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillStyle="#f0cf7a";g.fillText("✈\uFE0E",0,0);g.restore();
}
function loop(){if(seen&&!document.hidden){spin+=.004;draw()}requestAnimationFrame(loop)}
c.onpointerdown=e=>last=e.clientX;
addEventListener("pointermove",e=>{if(last!==null){drag+=(e.clientX-last)*.008;last=e.clientX}});
addEventListener("pointerup",()=>last=null);addEventListener("pointercancel",()=>last=null);
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(hero);
draw();if(!still)loop();
})();

// ===== login के बाद की profile: member card, boarding pass, 3D tiles =====
(()=>{
const next=document.getElementById("pfNext");if(!next)return;
const st=document.createElement("style");
st.textContent=`
#my .achero,#my .pf-sum>div,#my .pf-tabs,#my .tbl,#my .tbl .tr,#my .pf-card{animation-fill-mode:backwards}
#my>.wrap{perspective:1200px}
/* रंगीन tiles */
#my .pf-sum{grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:26px}
#my .pf-sum>div{border:0;border-radius:20px;padding:16px;color:#fff;background:linear-gradient(145deg,var(--a),var(--b));box-shadow:inset 0 2px 0 rgba(255,255,255,.35),0 8px 0 var(--e),0 18px 24px rgba(0,0,0,.55)}
#my .pf-sum>div::before{content:var(--ic);display:block;font-size:30px;line-height:1.3;filter:drop-shadow(0 6px 4px rgba(0,0,0,.45))}
#my .pf-sum>div>*{color:#fff;transform:none;text-shadow:0 2px 4px rgba(0,0,0,.35)}
#my .pf-sum>div:nth-child(1){--a:#4f7cff;--b:#2740a8;--e:#172566;--ic:"🧳"}
#my .pf-sum>div:nth-child(2){--a:#b06bff;--b:#5b2aa0;--e:#341663;--ic:"💰"}
#my .pf-sum>div:nth-child(3){--a:#2fc47a;--b:#0f6b43;--e:#084028;--ic:"✅"}
#my .pf-sum>div:nth-child(4){--a:#ff7a59;--b:#b02e2e;--e:#6b1818;--ic:"⏳"}
/* boarding pass */
@keyframes bpfly{0%,100%{left:25%}50%{left:75%}}
/* icon वाले tabs */
#my .pf-tabs{display:grid;grid-template-columns:repeat(5,1fr);overflow:visible;background:none;border:0;padding:0;gap:12px;margin-bottom:24px}
#my .pf-tabs button{flex-direction:column;justify-content:center;gap:4px;white-space:normal;text-align:center;font-size:12.5px;line-height:1.3;padding:14px 4px;border-radius:18px;background:linear-gradient(160deg,#2a2730,#151418);color:var(--ivory);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 6px 0 #08080a,0 12px 18px rgba(0,0,0,.5);transition:transform .12s,box-shadow .12s}
#my .pf-tabs button::before{font-size:28px;line-height:1.2;filter:drop-shadow(0 5px 3px rgba(0,0,0,.5))}
#my .pf-tabs button[data-t]:nth-child(5):last-child{grid-column:auto}
#my .pf-tabs [data-t=up]::before{content:"🛫"}#my .pf-tabs [data-t=past]::before{content:"🛬"}#my .pf-tabs [data-t=rc]::before{content:"🧾"}#my .pf-tabs [data-t=et]::before{content:"🎫"}#my .pf-tabs button:nth-child(5)::before{content:"📄"}
#my .pf-tabs button.on{background:linear-gradient(160deg,#ffe9a8,#d4a437);color:#1a1405;transform:translateY(4px);box-shadow:inset 0 3px 8px rgba(0,0,0,.25),0 2px 0 #6b4f10,0 0 22px rgba(240,207,122,.45)}
#my .tbl,#my .pf-card,#my .empty{box-shadow:0 7px 0 #2f2509,0 18px 28px rgba(0,0,0,.55)}
@media(max-width:760px){
#my .pf-sum{grid-template-columns:1fr 1fr}
#my .pf-tabs{grid-template-columns:repeat(3,1fr)}
#my .pf-tabs button[data-t]:nth-child(5):last-child{grid-column:span 2}
#my .tbl{background:none;border:0;box-shadow:none;overflow:visible;display:grid;gap:20px}
#my .tbl .tr:not(.th){border:1px solid rgba(240,207,122,.35);border-left:6px solid var(--gold);border-radius:18px;background:linear-gradient(160deg,#24212a,#121115);box-shadow:0 7px 0 #3d2f0c,0 16px 22px rgba(0,0,0,.55)}
}
`;
document.head.append(st);

})();

// ===== profile animation: चमक, तैरना, blink, गिनती =====
(()=>{
const my=document.getElementById("my"),sum=document.getElementById("pfSum");if(!my||!sum)return;
const st=document.createElement("style");
st.textContent=`
#my .pf-sum>div{position:relative;overflow:hidden;animation:ppop .7s cubic-bezier(.2,1.6,.4,1) backwards}
#my .pf-sum>div:nth-child(2){animation-delay:.12s}#my .pf-sum>div:nth-child(3){animation-delay:.24s}#my .pf-sum>div:nth-child(4){animation-delay:.36s}
#my .pf-sum>div::before{animation:pbob 2.4s ease-in-out infinite;width:max-content}
#my .pf-sum>div::after{content:"";position:absolute;top:0;bottom:0;width:45%;left:-70%;transform:skewX(-20deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);animation:psweep 3.8s ease-in-out infinite}
@keyframes ppop{from{opacity:0;scale:.5;translate:0 30px}}
@keyframes pbob{50%{translate:0 -5px;rotate:-8deg}}
@keyframes psweep{55%,100%{left:140%}}
@keyframes pin{from{opacity:0;translate:-60px 0}}
@keyframes pblink{to{visibility:hidden}}
@keyframes pbeat{50%{scale:1.22;color:#8a1c1c}}
#my .pf-tabs button.on{animation:pglow 1.8s ease-in-out infinite}
#my .pf-tabs button.on::before{animation:pbob 1.3s ease-in-out infinite}
@keyframes pglow{50%{box-shadow:0 2px 0 #6b4f10,0 0 34px rgba(240,207,122,.9)}}
#my .pf-sky{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:0}
#my>.wrap{position:relative;z-index:1}
#my .pf-sky i{position:absolute;left:-40px;font-style:normal;color:#f0cf7a;opacity:.22;animation:pcross linear infinite}
@keyframes pcross{to{translate:calc(100vw + 80px) -18vh}}
@media(prefers-reduced-motion:reduce){#my .pf-sky{display:none}}`;
document.head.append(st);

// पीछे उड़ते हवाई जहाज़
const sky=document.createElement("div");sky.className="pf-sky";sky.setAttribute("aria-hidden","true");
[[22,18,0,26],[55,28,-6,18],[80,23,-13,34]].forEach(([top,dur,delay,size])=>{const p=document.createElement("i");p.textContent="✈\uFE0E";
  p.style.cssText=`top:${top}%;font-size:${size}px;animation-duration:${dur}s;animation-delay:${delay}s`;sky.append(p)});
my.prepend(sky);

// रकम 0 से गिनती होकर आती है
function count(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  sum.querySelectorAll("div>*:last-child").forEach(el=>{
    const full=el.textContent,m=full.match(/\d[\d,]*/);if(!m)return;
    const end=Number(m[0].replace(/,/g,""));if(!end)return;
    const t0=performance.now();
    const step=t=>{const k=Math.min(1,(t-t0)/1100);
      el.textContent=k<1?full.replace(m[0],Math.round(end*(1-Math.pow(1-k,3))).toLocaleString("en-IN")):full;
      if(k<1)requestAnimationFrame(step)};
    requestAnimationFrame(step);
  });
}
new MutationObserver(count).observe(sum,{childList:true});count();
})();

// ===== member card, छोटा boarding pass, magnetic buttons =====
(()=>{
const next=document.getElementById("pfNext"),my=document.getElementById("my");if(!next||!my)return;
const st=document.createElement("style");
st.textContent=`
#my .pf-head.achero{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;column-gap:16px;margin:0 0 24px;padding:20px 24px 24px;border:0;border-radius:22px;color:#201702;background:linear-gradient(125deg,#8a6516 0%,#f7dc8c 22%,#c99a2e 45%,#fff0b8 60%,#b4861f 80%,#7b590f 100%);background-size:260% 260%;animation:pgold 6s ease-in-out infinite,pfloat 4.5s ease-in-out infinite}
#my .achero{box-shadow:inset 0 2px 0 rgba(255,255,255,.7),0 9px 0 #5a420c,0 26px 40px rgba(0,0,0,.65),0 0 45px rgba(240,207,122,.3)}
#my .achero::before{content:"SMART TRAVELS™  ✈";white-space:pre;grid-column:1/-1;grid-row:1;margin-bottom:14px;font:700 15px 'Playfair Display',Georgia,serif;letter-spacing:2px}
#my .achero::after{background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.7) 50%,transparent 60%);background-size:250% 100%;animation:pshine 3.4s linear infinite;border-radius:inherit}
@keyframes pgold{50%{background-position:100% 100%}}
@keyframes pfloat{0%,100%{translate:0 0;box-shadow:inset 0 2px 0 rgba(255,255,255,.7),0 9px 0 #5a420c,0 26px 40px rgba(0,0,0,.65),0 0 25px rgba(240,207,122,.3)}50%{translate:0 -8px;box-shadow:inset 0 2px 0 rgba(255,255,255,.7),0 9px 0 #5a420c,0 40px 48px rgba(0,0,0,.6),0 0 80px rgba(240,207,122,.7)}}
#my .dates{display:grid;gap:10px;margin:0 0 22px}#my .dates[hidden]{display:none}
#my .dates h4{font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:var(--gold2)}
#my .dates details{border:1px solid rgba(240,207,122,.3);border-left:5px solid var(--gold);border-radius:14px;background:linear-gradient(160deg,#24212a,#121115);box-shadow:0 5px 0 #3d2f0c,0 12px 18px rgba(0,0,0,.5)}
#my .dates summary{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:48px;padding:8px 14px;cursor:pointer;list-style:none;font-weight:700;font-size:14px}
#my .dates summary::-webkit-details-marker{display:none}
#my .dates summary em{font-style:normal;font-size:12px;border-radius:99px;padding:4px 11px;background:linear-gradient(135deg,var(--gold2),var(--gold));color:#1a1405;white-space:nowrap}
#my .dates summary em::after{content:" ▾"}#my .dates details[open] summary em::after{content:" ▴"}
#my .dates p{margin:0 14px;padding:8px 0;border-top:1px solid var(--line);font-size:13.5px;overflow-wrap:anywhere}#my .dates p small{color:var(--mute);margin-left:6px}
#my .dates>button{border:0;background:none;color:var(--gold2);font:700 13px inherit;font-family:inherit;cursor:pointer;padding:6px}
@keyframes pshine{from{background-position:200% 0}to{background-position:-100% 0}}
#my .achero .pf-ring{grid-column:1;grid-row:2/4;width:68px;height:68px}
#my .achero .pf-ring::before{background:conic-gradient(#201702,transparent 30%,#6b4f10 60%,transparent 85%,#201702)}
#my .achero .pf-av{width:60px;height:60px;border:2px solid #f7dc8c;background:#15110a;color:#f7dc8c}
#my .achero .pf-id{display:contents}
#my .achero .hello{grid-column:2;grid-row:2;align-self:end;color:#5a420c;font-weight:700}
#my .achero h2.title{grid-column:2;grid-row:3;align-self:start;margin:0;color:#201702;font-size:26px;overflow-wrap:anywhere}
#my #pfPhone,#my #pfEmail{grid-column:3;justify-self:end;font-weight:600;font-size:14px;color:#201702;overflow-wrap:anywhere;min-width:0}
#my #pfPhone{grid-row:2;align-self:end}#my #pfEmail{grid-row:3;align-self:start}
#my .bp{display:flex;margin-bottom:22px;border-radius:16px;overflow:hidden;background:#fffaf0;color:#14213d;box-shadow:0 7px 0 #6b4f10,0 18px 26px rgba(0,0,0,.6);animation:pin .7s cubic-bezier(.2,1,.3,1) backwards}
#my .bp[hidden],#my .pf-next{display:none}
#my .bp-main{flex:1;min-width:0}
#my .bp-head{display:flex;justify-content:space-between;gap:8px;padding:8px 14px;background:linear-gradient(90deg,#14213d,#27427a);color:#f7dc8c;font-size:10.5px;font-weight:700;letter-spacing:.8px;text-transform:uppercase}
#my .bp-head span:last-child::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#ff4545;margin-right:6px;animation:pblink 1.1s steps(2,start) infinite}
#my .bp-route{display:flex;align-items:center;gap:10px;padding:9px 14px 2px;font:700 22px 'Playfair Display',Georgia,serif;overflow-wrap:anywhere}
#my .bp-route i{flex:1;min-width:30px;border-top:2px dotted #b4964a;position:relative;font-style:normal}
#my .bp-route i::after{content:"✈\\FE0E";position:absolute;left:50%;top:0;transform:translate(-50%,-55%);font-size:20px;color:#a67c1c;animation:bpfly 2.6s ease-in-out infinite}
@keyframes bpfly{0%,100%{left:20%}50%{left:80%}}
#my .bp-sub{padding:0 14px 9px;font-size:12px;font-weight:700;color:#806a2a}
#my .bp-list{margin:0 14px;border-top:1px solid #d9ca9c;padding:4px 0 8px;font-size:13px}
#my .bp-list div{padding:4px 0;overflow-wrap:anywhere}#my .bp-list small{color:#806a2a}
#my .bp-list button{border:0;background:none;padding:6px 0 0;color:#27427a;font:700 13px inherit;font-family:inherit;cursor:pointer}
#my .bp-stub{width:82px;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border-left:2px dashed #8a6516;background:linear-gradient(160deg,#f7dc8c,#c99a2e);font-size:10px;font-weight:700;text-transform:uppercase;padding:6px}
#my .bp-stub b{font:700 32px 'Playfair Display',Georgia,serif;animation:pbeat 1.4s ease-in-out infinite}
@keyframes pin{from{opacity:0;translate:-50px 0}}
@keyframes pblink{to{visibility:hidden}}
@keyframes pbeat{50%{scale:1.18;color:#8a1c1c}}
#my .mag{transition:translate .18s ease-out,scale .25s cubic-bezier(.3,2,.5,1),box-shadow .12s}
#my .mag:active{scale:.93}
@media(max-width:760px){
#my .pf-head.achero{grid-template-columns:auto minmax(0,1fr);padding:18px 18px 20px}
#my #pfPhone,#my #pfEmail{grid-column:1/-1;justify-self:start}
#my #pfPhone{grid-row:4;margin-top:12px}#my #pfEmail{grid-row:5}
#my .bp-route{font-size:19px}#my .bp-stub{width:68px}
}
@media(prefers-reduced-motion:reduce){#my .bp-route i::after{left:50%}}`;
document.head.append(st);

const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
const bp=el("div","","bp");bp.hidden=true;next.before(bp);
const dates=el("div","","dates");dates.hidden=true;bp.after(dates);
// हर आने वाली तारीख़ की कुल bookings
function byDate(live){
  dates.textContent="";
  const g=new Map();live.forEach(o=>{const k=new Date(o.travelDate).toDateString();if(!g.has(k))g.set(k,[]);g.get(k).push(o)});
  dates.hidden=live.length<2;if(dates.hidden)return;
  dates.append(el("h4","Bookings by date"));
  const rows=[...g.values()].map(os=>{const d=el("details"),sm=el("summary");
    sm.append(el("span",new Date(os[0].travelDate).toLocaleDateString("en-GB",{weekday:"short",day:"2-digit",month:"short",year:"numeric"})),el("em",os.length+(os.length>1?" bookings":" booking")));
    d.append(sm);os.forEach((o,i)=>{const p=el("p",(i+1)+". "+(o.sector||"Journey"));p.append(el("small",o.passengerName||""));d.append(p)});dates.append(d);return d});
  if(rows.length>5){const more=el("button");more.type="button";let open=false;
    const paint=()=>{rows.forEach((r,i)=>r.hidden=!open&&i>4);more.textContent=open?"▴ Fewer dates":"+ "+(rows.length-5)+(rows.length-5>1?" more dates ▾":" more date ▾")};
    more.onclick=()=>{open=!open;paint()};paint();dates.append(more)}
}
const route=sector=>{const r=el("div","","bp-route"),p=(sector||"").split(/\s*(?:->|→|–|\s-\s|\bto\b)\s*/i).filter(Boolean);
  if(p.length>1)r.append(el("span",p[0]),el("i"),el("span",p[p.length-1]));else r.append(el("span",sector||"Your journey"),el("i"));return r};
function pass(){
  const m=next.textContent.match(/Next journey:\s*(.+?)\s*\((-?\d+) days to go\)\s*•\s*(.*)$/);
  bp.hidden=!m;bp.textContent="";if(!m){byDate([]);return}
  const [,date,days,sector]=m;
  // उसी तारीख़ की सारी bookings (cancel वाली छोड़कर)
  const t0=new Date().setHours(0,0,0,0),all=(typeof MY!=="undefined"&&MY&&MY.orders)||[];
  const live=all.filter(o=>(o.travelDate||0)>=t0&&!/cancel/i.test(o.status||"")).sort((a,b)=>a.travelDate-b.travelDate);
  byDate(live);
  const first=live[0],same=first?live.filter(o=>new Date(o.travelDate).toDateString()===new Date(first.travelDate).toDateString()):[];
  const when=first?new Date(first.travelDate).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}):date;
  const left=first?String(Math.max(0,Math.round((new Date(first.travelDate).setHours(0,0,0,0)-t0)/864e5))):days;
  const main=el("div","","bp-main"),stub=el("div","","bp-stub"),head=el("div","","bp-head");
  head.append(el("span",same.length>1?same.length+" bookings":"SMART TRAVELS™"),el("span","Next journey"));
  main.append(head,route(first?first.sector:sector),el("div",[when,first&&first.passengerName].filter(Boolean).join(" • "),"bp-sub"));
  if(same.length>1){
    const list=el("div","","bp-list");
    const rows=same.slice(1).map((o,i)=>{const d=el("div",(i+2)+". "+(o.sector||"Journey")+" "),n=el("small",o.passengerName||"");d.append(n);d.hidden=i>1;list.append(d);return d});
    if(rows.length>2){const more=el("button");more.type="button";let open=false;
      const paint=()=>{rows.forEach((r,i)=>r.hidden=!open&&i>1);more.textContent=open?"▴ Show less":"+ "+(rows.length-2)+" more ▾"};
      more.onclick=()=>{open=!open;paint()};paint();list.append(more)}
    main.append(list);
  }
  if(left==="0")stub.append(el("b","✈"),el("span","Today"));else stub.append(el("b",left),el("span",left==="1"?"day to go":"days to go"));
  bp.append(main,stub);
}
new MutationObserver(pass).observe(next,{childList:true});pass();

// magnetic buttons: mouse की तरफ़ हल्का खिंचते हैं, phone पर छूने पर दबते हैं
const still=matchMedia("(prefers-reduced-motion: reduce)").matches,SEL=".pf-sum>div,.pf-tabs button,.acbar .btn,.pf-head~button";
let cur=null;
const drop=()=>{if(cur)cur.style.translate="";cur=null};
my.addEventListener("pointermove",e=>{
  if(still||e.pointerType!=="mouse")return;
  const t=e.target.closest(SEL);if(t!==cur)drop();if(!t)return;cur=t;t.classList.add("mag");
  const r=t.getBoundingClientRect();
  t.style.translate=((e.clientX-r.left-r.width/2)*.18)+"px "+((e.clientY-r.top-r.height/2)*.28)+"px";
});
my.addEventListener("pointerleave",drop);
my.addEventListener("pointerdown",e=>e.target.closest(SEL)?.classList.add("mag"));
})();
