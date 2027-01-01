// नोटिफिकेशन साउंड
(()=>{
if(!("serviceWorker" in navigator))return;
const a=new Audio("/notify.mp3");a.preload="auto";
document.addEventListener("click",()=>{
  a.muted=true;
  a.play().then(()=>{a.pause();a.currentTime=0;a.muted=false}).catch(()=>{a.muted=false});
},{once:true,capture:true});
window.stChime=()=>{a.muted=false;a.currentTime=0;return a.play().catch(()=>{})};
navigator.serviceWorker.addEventListener("message",e=>{if(e.data&&e.data.type==="PLAY_SOUND")window.stChime()});
navigator.serviceWorker.startMessages();
})();

(()=>{const P="https://smarttravels-push.mds-aktar019.workers.dev";
const at=document.getElementById("pfNext");
if(!at||!("serviceWorker" in navigator)||!("PushManager" in window))return;
const b=document.createElement("button");b.type="button";
b.style.cssText="display:block;margin:10px 0;padding:11px 16px;border-radius:10px;border:1px solid currentColor;background:none;color:inherit;font:inherit;cursor:pointer";
at.after(b);
const post=(p,d)=>fetch(P+p,{method:"POST",body:JSON.stringify(d)}).then(r=>{if(!r.ok)throw 0;return r.json()});
const show=on=>{b.disabled=on;b.textContent=on?"🔔 Journey reminders are on":"🔔 Turn on journey reminders"};
const bytes=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
async function on(){
  const reg=await navigator.serviceWorker.ready;
  let s=await reg.pushManager.getSubscription();
  if(!s){const k=await fetch(P+"/key").then(r=>r.json());s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes(k.key)})}
  await post("/sub",{sub:s.toJSON(),token:sessionStorage.getItem("st_t")});show(true);return reg;
}
b.onclick=async()=>{b.disabled=true;try{
  if(await Notification.requestPermission()!=="granted")throw 0;
  const reg=await on();window.stChime?.();reg.showNotification("SMART TRAVELS™",{silent:true,body:"Reminders are on. We will notify you one day before your journey.",icon:"/icon-192.png"});
}catch(_){show(false);alert("Could not turn on reminders. Please allow notifications and try again.")}};
show(false);
// हर बार ऐप खुलने या login होने पर नया token भेजें
const sync=()=>{if(sessionStorage.getItem("st_t")&&Notification.permission==="granted")on().catch(()=>show(false))};
sync();new MutationObserver(sync).observe(at,{childList:true});
// login के तुरंत बाद भी बटन अपने-आप on हो
const u=document.getElementById("userBox");if(u)new MutationObserver(sync).observe(u,{attributes:true});
document.getElementById("logoutBtn")?.addEventListener("click",async()=>{
  show(false);const s=await(await navigator.serviceWorker.ready).pushManager.getSubscription();
  if(s){post("/unsub",{endpoint:s.endpoint}).catch(()=>{});s.unsubscribe()}
});
})();
