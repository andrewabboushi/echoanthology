/* E4. Why steel ships float: Archimedes' principle and average density. Steel is about 7.8 times as dense as water. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K;
const tank=(x,y,w,h,lv,cls="wt")=>`<rect class="${cls}" x="${x}" y="${y+lv}" width="${w}" height="${h-lv}" fill="#7fc9f2" opacity=".75"/>`,glass=(x,y,w,h)=>`<path d="M${x} ${y}V${y+h}H${x+w}V${y}" fill="none" ${S(9)}/>`;
const bolt=`<path d="M-34-70h68l16 26-16 26h-68l-16-26z" fill="#9aa4bf" ${S(5)}/><rect x="-18" y="-18" width="36" height="86" fill="#c6cddd" ${S(5)}/><path d="M-18 6l36 10M-18 24l36 10M-18 42l36 10" ${S(4)}/>`;
const ship=`<path d="M-250-40H250L206 60H-216z" fill="${C.brick}" ${S(7)}/><path d="M-196-40v-54h70v54" fill="#fff" ${S(6)}/>${range(5,i=>`<rect x="${-104+i*62}" y="${-86}" width="56" height="46" fill="${[C.blue,C.yellow,C.green,C.orange,C.purple][i]}" ${S(5)}/>`).join("")}${range(3,i=>`<rect x="${-42+i*62}" y="-132" width="56" height="46" fill="${[C.orange,C.blue,C.pink][i]}" ${S(5)}/>`).join("")}`;
const open=D("op",g=>{g.innerHTML=win(330,60,950,660,`<rect x="330" y="400" width="950" height="330" fill="#3aa0e0"/>`+G("sh",ship)+G("bo",at(0,0,bolt,.7))+`<path class="wv" fill="#3aa0e0" opacity=".55"/><path class="wl" fill="none" ${S(5)}/><path d="M324 392H352Q384 560 500 730H324z" fill="#f0d59a" ${S(5)}/>`);const[sh,bo,wv,wl]=q(g,"sh","bo","wv","wl");return(s,TT,m)=>{const y=x=>400+7*Math.sin(x*.022+TT*1.6),d=range(33,i=>`${330+i*30} ${y(330+i*30).toFixed(1)}`).join("L");wv.setAttribute("d",`M${d}V730H330z`);wl.setAttribute("d","M"+d);tr(sh,640,396+5*Math.sin(TT*1.3),1.2*Math.sin(TT*1.1),1.05);const b=m("drop");tr(bo,1080,b<0?-200:Math.min(650,200+b*b*190),b<0?0:b*40);op(bo,b>=0?1:0)}});
/* pressure on a box under water */
const press=D("pp",g=>{g.innerHTML=tank(480,150,560,470,50)+glass(480,150,560,470)+G("bx",box(660,300,200,180,C.yellow,8,6))+G("top",range(3,i=>arrow(700+i*60,250,700+i*60,294,C.brick,9)).join(""))+G("bot",range(3,i=>arrow(700+i*60,598,700+i*60,488,C.brick,13)).join(""))+G("sd",range(2,i=>arrow(600,350+i*80,652,350+i*80,"#1f4a6b",7)+arrow(920,350+i*80,868,350+i*80,"#1f4a6b",7)).join(""))+G("up",arrow(1140,480,1140,300,C.green,20)+t(1140,540,"Net push",40)+t(1140,586,"is up",40));const[a,b,c,u]=q(g,"top","bot","sd","up");return(s,TT,m)=>{op(a,m("a")*3);op(b,m("b")*3);op(c,m("c")*3);op(u,m("u")*3)}});
/* the space where the box is was full of water that stayed still */
const swap=D("sw",g=>{g.innerHTML=tank(480,150,560,470,50)+glass(480,150,560,470)+G("w",`<rect x="660" y="300" width="200" height="180" rx="8" fill="#bfe6ff" ${S(5)} stroke-dasharray="14 10"/>`+t(760,402,"Water",46))+G("b",box(660,300,200,180,C.yellow,8,6)+t(760,402,"Box",50))+G("ar",arrow(760,298,760,196,C.green,16)+t(796,240,"push",40,ink,"start"))+G("wd",arrow(760,484,760,586,C.brick,16)+t(796,560,"weight",40,ink,"start"));const[w,b,ar,wd]=q(g,"w","b","ar","wd");return(s,TT,m)=>{const p=m("sw");op(w,1-Math.max(0,p)*3);op(b,p*3);op(ar,m("ar")*3);op(wd,p<0?m("ar")*3:0)}});
/* one sheet of foil: a ball, then a boat */
const foil=D("fo",g=>{g.innerHTML=[0,1].map(i=>tank(440+i*400,250,320,350,90)+glass(440+i*400,250,320,350)).join("")+G("ball",`<path d="M-34-8l14-26 26-4 26 16 2 28-20 24-30 2-20-18z" fill="#d7deea" ${S(5)}/><path d="M-14-14l14 10 14-12M-10 14l12-12 16 10" fill="none" ${S(3,"#7d8797")}/>`)+G("boat",`<path d="M-110-46h220l-34 70h-152z" fill="#d7deea" ${S(6)}/>`+range(8,i=>`<g class="c">${at((i%4-1.5)*36,i<4?6:-16,`<ellipse rx="19" ry="8" fill="#e6c34a" ${S(4)}/>`)}</g>`).join(""))+t(600,660,"Ball",48)+t(1000,660,"Boat",48);const[ba,bo]=q(g,"ball","boat"),cs=qa(g,"c");return(s,TT,m)=>{const a=m("ball"),b=m("boat"),c=m("coins");tr(ba,600,a<0?180:Math.min(556,180+a*a*260));const k=c<0?0:cl(Math.floor(c/.35),0,8),land=b<0?150:Math.min(1,b*b*2.4);tr(bo,1000,b<0?160:mix(160,322+k*3.2,land)+(land>=1?3*Math.sin(TT*2.4):0));cs.forEach((x,i)=>op(x,i<k?1:0))}});
const dens=D("de",g=>{const r=[["Solid steel",7.8,"#7d8797"],["Water",1,"#4cb1ec"],["Loaded ship",.6,C.brick]];g.innerHTML=r.map(([n,v,c],i)=>`<g class="k">${t(610,250+i*130,n,48,ink,"end")}${box(640,208+i*130,v*62,62,c,8,5)}${t(660+v*62,254+i*130,i===1?"1":i?"less than 1":"7.8",44,ink,"start")}</g>`).join("")+t(800,140,"Weight for the space it takes up",48);const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>op(k,m("k"+i)*3))});
const pool=D("pl",g=>{g.innerHTML=tank(430,240,660,350,80)+`<path d="M430 240V590H1090V240" fill="none" ${S(9,"#fff")}/>`+G("b",`<path d="M-130-50h260l-40 84h-180z" fill="${C.orange}" ${S(7)}/>`)+G("an",`<path d="M0-44V40M-34 14q4 34 34 34t34-34M-22-22h44" fill="none" ${S(13)}/><path d="M0-44V40M-34 14q4 34 34 34t34-34M-22-22h44" fill="none" ${S(6,"#9aa4bf")}/><circle cy="-52" r="10" fill="none" ${S(6)}/>`);const[b,a]=q(g,"b","an");return(s,TT,m)=>{const p=m("th");tr(b,720,(p<0?316:310)+4*Math.sin(TT*2));if(p<0)tr(a,720,262+4*Math.sin(TT*2));else{const u=cl(p/1.1);tr(a,mix(720,960,u),p<1.1?262-190*u*(1-u)*2+u*70:Math.min(530,332+(p-1.1)*140))}}});
School.lesson({id:"engineering-floating",who:"gizmo",pip:"Pip was in the foil boat, sailing with the coins.",
 goals:["Why water pushes things up","Why the shape of a ship matters more than the metal","How to work out if anything will float"],
 words:[["Buoyancy","The upward push that water gives to anything in it."],["Density","How much something weighs for the space it takes up."],["Displaced","Moved out of the way."],["Pressure","How hard something pushes on each bit of a surface."]],
 boss:["A small boat floats in a pool with a heavy anchor on board. You throw the anchor over the side and it sinks. Does the water level in the pool go up or down?","It goes down. While the anchor is in the boat, the boat pushes aside enough water to match the anchor's weight, and that's a lot of water, because steel is heavy. On the bottom of the pool, the anchor only pushes aside its own small size."],
 next:{place:"launch-pad",text:"Dive under the waves in the Deep Sea Dive expedition at the Launch Pad."},
 scenes:[
 {title:"The bolt and the ship",bg:"outside",host:"gizmo",items:[open,P("ti",760,140,"Why steel ships float",70),T("la",760,240,"Three gears in a triangle: stuck!",50)],beats:[
  {say:"Did you work out the three gears? They jam. The third one would have to turn both ways at once, so nothing moves.",show:["la@=jam"],sfx:["thud@=jam"]},
  {say:"Now, here's a puzzle that's the size of a street. This ship is made of steel. It weighs more than a whole town full of cars.",hide:["la"],show:["ti@0.05","op@0.05"]},
  {say:"And here's one steel bolt.",mark:["drop@0.3"],sfx:["pop@0.75"],dur:3.4},
  {say:"The bolt sinks. The ship floats. But they're both made of steel! What's going on?"},
  {call:true,x:1160,y:330}]},
 {title:"Water pushes back",bg:"paper",host:"gizmo",items:[A("bth",760,380,`<path d="M-250-60H250V120Q250 170 200 170H-200Q-250 170-250 120z" fill="#7fc9f2"/><path d="M-250-130V120Q-250 170-200 170H200Q250 170 250 120V-130" fill="none" ${S(12)}/>`+dot(0,40,58,C.red,6)+arrow(0,-190,0,-30,"#1f7fb0",14)+arrow(0,230,0,110,C.green,16),{in:"fade"}),press],beats:[
  {say:"Push a ball under the water in a bath, and you can feel the water pushing back. Where does that push come from?",show:["bth@0.02"]},
  {say:"Water is heavy, and the deeper you go, the more of it is piled on top. So deep water squeezes harder than shallow water.",hide:["bth"],show:["pp@0.05"]},
  {say:"Here's a box under the water. The water squeezes the top a bit, the sides some more, and the bottom most of all, because the bottom is deepest.",mark:["a@=the top","c@=the sides","b@=the bottom most"],sfx:["pop@=the top","pop@=the sides","pop@=the bottom most"]},
  {say:"The two sides cancel out. The bottom beats the top. So overall, the water pushes the box up.",mark:["u@=overall"],sfx:["ding@=overall"]}]},
 {title:"How big is the push?",bg:"paper",host:"gizmo",items:[swap,B("ru",800,96,"Push up = weight of the water moved aside",890,C.yellow)],beats:[
  {say:"But how big is that push? Here's a beautiful way to see it. Take the box away, and imagine the water that was there before.",show:["sw@0.02"]},
  {say:"That lump of water wasn't sinking, and it wasn't rising. It was just sitting there. So the push from below must have been exactly the same as its weight.",mark:["ar@=exactly"]},
  {say:"Now put the box back. The water around it can't tell the difference! It pushes just as hard as it did before.",mark:["sw@0.02"],sfx:["pop@0.02"]},
  {say:"So the push up always equals the weight of the water you've moved out of the way. That's a law of nature, and Archimedes worked it out over two thousand years ago.",show:["ru@=equals"],sfx:["ding@=equals"],act:["hop@=law"]}]},
 {title:"The foil trick",bg:"lab",host:"gizmo",items:[foil,{id:"pip",type:"pip",x:1000,y:278,scale:.5}],beats:[
  {say:"Let's test it with two equal pieces of kitchen foil. I squash one into a tight ball. It's small, so it can't move much water.",hide:["pip@0"],show:["fo@0.05"]},
  {say:"Down it goes.",mark:["ball@0.05"],sfx:["pop@0.4"],dur:2.6},
  {say:"I fold the other one into a little boat. It weighs the same, but it takes up far more room, so it pushes far more water out of the way.",mark:["boat@=pushes"],sfx:["pop@=pushes"]},
  {say:"It floats! It even has some push to spare, so it can carry coins.",mark:["coins@=coins"],show:["pip@=coins"],sfx:["ding@=floats","tick@=coins"],dur:6.5},
  {say:"A boat sinks a little lower for each coin. It keeps going down until the water it moves weighs as much as the boat and everything in it."}]},
 {title:"It's what's inside that counts",bg:"paper",host:"gizmo",items:[dens],beats:[
  {say:"So here's how to tell if something will float. Compare how much it weighs for the space it takes up. That's called density.",show:["de@=space"]},
  {say:"Water is our measuring stick, so call that one. Solid steel is almost eight times as dense. A bolt has no chance.",mark:["k1@=one","k0@=Solid"],sfx:["pop@=one","pop@=Solid"]},
  {say:"But a ship isn't solid. It's a thin steel shell, and most of it is rooms, and boxes, and air. Average it all out, and it's lighter than water.",mark:["k2@=Average"],sfx:["ding@=Average"]},
  {say:"That's also why a hole is such bad news. The air gets swapped for water, and the average goes up. It was never the steel that floated. It was the shape."}]},
 {title:"The boss question",bg:"boss",host:"gizmo",items:[School.K.boss(),pool],beats:[
  {say:"Here's a boss question that has fooled some very good scientists.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"A little boat is floating in a pool, with a heavy steel anchor on board.",show:["pl@0.05"]},
  {say:"You throw the anchor over the side, and it sinks to the bottom.",mark:["th@=throw"],sfx:["whoosh@=throw","pop@0.7"],dur:4.5},
  {say:"What happens to the water level at the edge of the pool? Does it go up, go down, or stay the same?"},
  {call:true,x:1155,y:200},
  {say:"Think about how much water the anchor moves aside, first in the boat, and then on the bottom."}]}]});
}
