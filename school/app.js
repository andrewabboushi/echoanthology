/* Schoolhouse pages: the lesson shelf, the player's buttons, and what has been watched. */
{
const $=id=>document.getElementById(id),{SUBJECTS,CLASSES,CAST,Player}=School;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const KEY="schoolhouse1",RATES=[.75,1,1.25,1.5],KIND={lecture:"Lecture",demo:"Demo",video:"Video"};
const ALL=CLASSES.flatMap(c=>c.lessons.map(l=>({...l,cls:c}))),byId=id=>ALL.find(l=>l.id===id),sub=id=>SUBJECTS.find(s=>s.id===id);
const mmss=t=>{t=Math.max(0,Math.round(t));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};

/* save: {seen:{lesson:{t:seconds,d:1 when watched}},mute,cc,rate,last}. Anything odd in storage is ignored. */
function load(){let o=null;try{o=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}if(!o||typeof o!=="object"||Array.isArray(o))o={};
  const S={seen:{},mute:o.mute===true,cc:o.cc!==false,rate:RATES.includes(o.rate)?o.rate:1,last:byId(o.last)?o.last:null};
  if(o.seen&&typeof o.seen==="object")for(const l of ALL){const v=o.seen[l.id];if(v&&typeof v==="object")S.seen[l.id]={t:Number.isFinite(v.t)&&v.t>0?v.t:0,d:v.d?1:0}}
  return S}
let S=load();/* a second window: take over what it has watched */addEventListener("storage",e=>{if(e.key!==KEY)return;S.seen=load().seen;if(!$("shelf").hidden)shelf()});const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ---------- shelf ---------- */
let filt="all";
const tn=s=>s.id==="crew"?"the whole crew":CAST[s.who].n;
const card=l=>{const s=sub(l.subject),v=S.seen[l.id]||{};return`<button class="les" type="button" data-l="${l.id}"><span class="pic" style="background:${s.c}"><img src="covers/${l.id}.jpg" alt="" loading="lazy">${v.t&&!v.d?`<i class="prog" style="width:${Math.min(100,v.t/l.secs*100)}%"></i>`:""}<span class="len">${mmss(l.secs)}</span></span><b>${esc(l.n)}</b><small>${l.level?l.level+". ":""}${KIND[l.kind]} with ${tn(s)}${v.d?", watched":""}</small></button>`};
function shelf(){
  const next=ALL.find(l=>l.id===S.last&&!(S.seen[l.id]||{}).d)||ALL.find(l=>!(S.seen[l.id]||{}).d)||ALL[0],on=next&&(S.seen[next.id]||{}).t&&!(S.seen[next.id]||{}).d;
  $("fT").textContent=on?"Carry on watching":"Take a seat";
  $("fD").textContent=on?next.n:"Six teachers, short lessons, nothing to solve. Press play, watch and listen.";
  $("fB").textContent=on?"Keep watching":next?`Watch: ${next.n}`:"";$("fB").hidden=!next;$("fB").onclick=()=>go(next.id);
  $("chips").innerHTML=[{id:"all",n:"All"},...SUBJECTS].map(s=>`<button type="button" data-f="${s.id}" aria-pressed="${filt===s.id}">${s.n}</button>`).join("");
  $("chips").querySelectorAll("button").forEach(b=>b.onclick=()=>{filt=b.dataset.f;shelf();$("chips").querySelector(`[data-f=${filt}]`).focus()});
  const many=filt==="all"||filt==="crew",pick=SUBJECTS.filter(s=>s.id!=="crew"&&(many||s.id===filt));
  const cls=CLASSES.map(c=>({...c,lessons:c.lessons.filter(l=>filt==="all"||l.subject===filt)})).filter(c=>c.lessons.length);
  const count=s=>ALL.filter(l=>l.subject===s.id&&!l.cls.sample).length;
  $("classes").innerHTML=cls.map(c=>`<section class="class"><h2>${esc(c.n)}</h2><p>${esc(c.d)}</p><div class="grid">${c.lessons.map(card).join("")}</div></section>`).join("")
   +`<section class="class"><h2>${many?"Your teachers":"Your teacher"}</h2><p></p><div class="staff">${pick.map(s=>{const n=count(s);return`<div style="background:${s.bg}"><svg viewBox="0 ${s.who==="quill"?-26:0} 120 ${s.who==="quill"?166:140}" aria-hidden="true">${CAST[s.who].svg()}</svg><h3>${CAST[s.who].n}</h3><p><b>${s.n}.</b> ${esc(s.d)}</p><small>${n?n+(n===1?" lesson":" lessons"):"First lessons coming soon"}</small></div>`}).join("")}</div></section>`;
  $("classes").querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>go(b.dataset.l));
  $("classes").querySelectorAll("img").forEach(i=>i.onerror=()=>i.remove())}
/* the six teachers in front of the board */
$("heroArt").innerHTML=`<ellipse cx="320" cy="392" rx="310" ry="14" fill="#17463a"/>${[["pixel",30,150,1.35],["numi",455,150,1.35],["bolt",130,170,1.5],["gizmo",350,168,1.55],["fizz",228,120,1.95],["quill",14,42,1.15]].map(([k,x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${CAST[k].svg()}</g>`).join("")}<g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"><circle cx="400" cy="66" r="26"/><ellipse cx="400" cy="66" rx="46" ry="12" transform="rotate(-20 400 66)"/><path d="M480 96l50-60 50 60zM505 96v-30M555 96v-30M200 40l22 40M222 40l-22 40M250 52h26M250 66h26"/></g>`;

/* ---------- player ---------- */
const P=new Player({svg:$("stage"),video:$("vid"),on:ev});let cur=null,L=null,lastSave=0,capT=null,chI=-1;
const ICON={play:'<svg class="f" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',pause:'<svg class="f" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3v14H7zM14 5h3v14h-3z"/></svg>',on:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>',off:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/></svg>'};
function ev(k){if(!P.C||!cur)return;
  if(k==="time"){const C=P.C,p=P.T/C.dur;$("fill").style.width=p*100+"%";if(!drag)$("bar").value=p*1000;const tx=mmss(P.T)+" / "+mmss(C.dur);if($("time").textContent!==tx){$("time").textContent=tx;$("bar").setAttribute("aria-valuetext",mmss(P.T)+" of "+mmss(C.dur))}
    const c=C.caps.find(c=>P.T>=c.t0&&P.T<c.t1),t=c?c.text:"";if(t!==capT){capT=t;$("cap").firstChild.textContent=t}
    let i=-1;C.chapters.forEach((c,k)=>{if(P.T>=c.t-.05)i=k});if(i!==chI){chI=i;$("chaps").querySelectorAll("button").forEach((b,k)=>b.setAttribute("aria-current",k===i))}
    if(P.playing){$("endCard").hidden=true;const v=S.seen[cur.id]||(S.seen[cur.id]={t:0,d:0});v.t=P.T;if(P.T>C.dur*.92)v.d=1;if(Math.abs(P.T-lastSave)>3){lastSave=P.T;save()}}}
  if(k==="state"){$("play").innerHTML=P.playing?ICON.pause:ICON.play;$("play").setAttribute("aria-label",P.playing?"Pause":"Play");$("bigPlay").hidden=P.playing||!$("endCard").hidden;if(!P.playing)save()}
  if(k==="end"){const v=S.seen[cur.id]||(S.seen[cur.id]={});v.d=1;v.t=0;save();endCard()}
  if(k==="novoice")$("note").textContent="The voice could not be played here, so follow the captions.";
  if(k==="error")$("note").textContent="This video could not be loaded. Check your connection and try again."}
function endCard(){/* carry on in the same subject, which opens with the answer to the boss question; after its last lesson, anything not watched yet */
  const i=ALL.indexOf(cur),n=(cur.subject!=="crew"&&ALL.slice(i+1).find(l=>l.subject===cur.subject))||ALL.find(l=>l!==cur&&!(S.seen[l.id]||{}).d);$("endT").textContent=n?"Next: "+n.n:"You have watched them all!";
  const pip=P.C.pip;$("endPip").hidden=pip==null;if(pip!=null){$("endPip").querySelector("span").textContent="Did you spot Pip the crab? "+(L.pip||"")+" ";$("ePip").onclick=()=>jump(pip)}
  $("endB").innerHTML=`${n?'<button class="btn go" type="button" id="eN">Next lesson</button>':""}<button class="btn" type="button" id="eA">Watch again</button>`;
  if(n)$("eN").onclick=()=>{auto=true;go(n.id)};$("eA").onclick=()=>{$("endCard").hidden=true;P.seek(0);P.play()};$("endCard").hidden=false;$("bigPlay").hidden=true}
let drag=false,auto=false;
const opts=()=>{$("voice").innerHTML=S.mute?ICON.off:ICON.on;$("voice").setAttribute("aria-pressed",!S.mute);$("voice").setAttribute("aria-label",S.mute?"Voice is off":"Voice is on");$("cc").setAttribute("aria-pressed",S.cc);$("cap").hidden=!S.cc;$("rate").textContent=S.rate+"×";$("rate").setAttribute("aria-label",`Speed ${S.rate} times`)};
$("play").onclick=$("bigPlay").onclick=()=>P.toggle();$("stage").onclick=$("vid").onclick=()=>P.toggle();
const jump=t=>{if(!P.C)return;$("endCard").hidden=true;P.seek(t);$("bigPlay").hidden=P.playing};
$("rew").onclick=()=>jump(P.T-10);$("fwd").onclick=()=>P.C&&jump(Math.min(P.T+10,P.C.dur-.1));
$("bar").oninput=()=>{if(!P.C)return;drag=true;jump(Math.min($("bar").value/1000*P.C.dur,P.C.dur-.1))};$("bar").onchange=()=>drag=false;
$("voice").onclick=()=>{S.mute=!S.mute;P.setVoice(!S.mute);opts();save()};
$("cc").onclick=()=>{S.cc=!S.cc;opts();save()};
$("rate").onclick=()=>{S.rate=RATES[(RATES.indexOf(S.rate)+1)%RATES.length];P.setRate(S.rate);opts();save()};
const pl=$("player"),fill=on=>{pl.classList.toggle("fill",on);document.body.style.overflow=on?"hidden":""};
$("full").onclick=()=>{if(document.fullscreenElement){document.exitFullscreen();return}if(pl.classList.contains("fill")){fill(false);return}
  if(pl.requestFullscreen&&document.fullscreenEnabled)pl.requestFullscreen().catch(()=>fill(true));else fill(true)};
addEventListener("keydown",e=>{if($("room").hidden||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase(),t=e.target,btn=t.closest&&t.closest("button,summary");
  if(k===" "&&btn)return;if(t.id==="bar"&&k.startsWith("arrow")){e.preventDefault()}
  if(k===" "||k==="k"){e.preventDefault();P.toggle()}else if(k==="arrowleft")$("rew").click();else if(k==="arrowright")$("fwd").click();else if(k==="c")$("cc").click();else if(k==="m")$("voice").click();else if(k==="f")$("full").click();else if(k==="escape")fill(false)});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&P.C&&!P.C.video)P.pause()});
addEventListener("pagehide",()=>{P.stop();save()});

/* ---------- opening a lesson ---------- */
const wait={};
const fetchLesson=id=>School.LESSONS[id]?Promise.resolve(School.LESSONS[id]):wait[id]||(wait[id]=new Promise((ok,no)=>{const s=document.createElement("script");s.src=`lessons/${id}.js`;s.onload=()=>{if(!School.LESSONS[id])return no(Error("empty"));const L=School.LESSONS[id];if(L.video)return ok(L);const v=document.createElement("script");v.src=`voice/${id}.js`;v.onload=v.onerror=()=>ok(L);document.head.append(v)};s.onerror=()=>{delete wait[id];s.remove();no(Error("missing"))};document.head.append(s)}));
const playPlace=n=>{const h=n.place+(n.level?"-level-"+n.level:"");if(parent!==window){try{parent.location.hash=h;return}catch(e){}}location.href="../index.html#"+h};
async function open(l){const play=auto;auto=false;P.stop();P.C=null;cur=l;L=null;capT=null;chI=-1;$("shelf").hidden=true;$("room").hidden=false;$("endCard").hidden=true;$("note").textContent="";scrollTo(0,0);
  $("lT").textContent=l.n;document.title=l.n+" · Schoolhouse";$("kind").textContent=`${l.level?l.level+". ":""}${KIND[l.kind]} with ${tn(sub(l.subject))}`;
  let d;try{d=await fetchLesson(l.id)}catch(e){if(cur===l){$("note").textContent="This lesson could not be loaded. Check your connection, then open it again.";$("bigPlay").hidden=true}return}
  if(cur!==l)return;L=d;try{await document.fonts.ready}catch(e){}if(cur!==l)return;
  S.last=l.id;P.rate=S.rate;P.voice=!S.mute;opts();const v=S.seen[l.id];lastSave=0;P.load(d,v&&v.t||0);save();
  const C=P.C;$("ticks").innerHTML=C.chapters.slice(1).map(c=>`<b style="left:${c.t/C.dur*100}%"></b>`).join("");
  $("chaps").innerHTML=C.chapters.map(c=>`<li><button type="button"><span>${esc(c.title)}</span><span>${mmss(c.t)}</span></button></li>`).join("");$("chaps").querySelectorAll("button").forEach((b,i)=>b.onclick=()=>{jump(C.chapters[i].t+.01);P.play()});chI=-2;ev("time");
  $("goals").innerHTML=d.goals?`<h3>What you will find out</h3><ul>${d.goals.map(g=>`<li>${esc(g)}</li>`).join("")}</ul>`:"";
  $("words").innerHTML=d.words?`<h3>Words to know</h3><dl>${d.words.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>`:"";
  $("boss").innerHTML=d.boss?`<h3>Boss question</h3><p>${esc(d.boss[0])}</p><details><summary>Show the answer</summary><p>${esc(d.boss[1])}</p></details>`:"";
  const pc=d.next&&(d.next.place==="launch-pad"?{place:"the Launch Pad"}:SUBJECTS.find(s=>s.play===d.next.place)),fog=pc&&pc.place!=="Brainwave Bay"&&!Path.open(d.next.place);$("next").innerHTML=pc?fog?`<h3>Play it later</h3><p>${esc(d.next.text)}</p><p>${pc.place[0].toUpperCase()+pc.place.slice(1)} is still in the fog. ${Path.why(d.next.place)}</p><button class="btn go" type="button">See it on the map</button>`:`<h3>Now play it</h3><p>${esc(d.next.text)}</p><button class="btn go" type="button">Go to ${pc.place}</button>`:"";if(pc)$("next").querySelector("button").onclick=()=>{P.stop();save();playPlace(d.next)};
  $("script").innerHTML=C.video?C.caps.map(c=>`<p>${esc(c.text)}</p>`).join(""):C.scenes.map(s=>`${s.def.title?`<h4>${esc(s.def.title)}</h4>`:""}${s.def.beats.some(b=>b.by)?s.def.beats.filter(b=>b.say).map(b=>`<p><b>${CAST[b.by||s.def.host||d.who].n}:</b> ${esc(School.shown(b.say))}</p>`).join(""):`<p>${s.def.beats.map(b=>esc(School.shown(b.say))).join(" ")}</p>`}`).join("");
  if(play)P.play()}
function go(id){if(location.hash!=="#"+id)location.hash=id;else route()}
function route(){const l=byId(location.hash.slice(1));if(l)open(l);else{P.stop();cur=null;fill(false);if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});$("room").hidden=true;$("shelf").hidden=false;document.title="Schoolhouse";shelf()}}
const home=()=>{if(location.hash)location.hash="";else route()};
$("home").onclick=$("back").onclick=()=>{filt="all";home()};
addEventListener("hashchange",route);opts();route();
window.__SH={P,get S(){return S},get cur(){return cur}};
}
