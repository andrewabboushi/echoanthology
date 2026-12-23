/* T6. A computer from light switches. Shannon's 1937 thesis showed that switching circuits can do logic. Phone chips have well over 10 billion transistors.
   Any logic gate can be built from NAND alone. */
{
const{ink,C,T,P,B,A,D,t,dot,box,line,arrow,at,g:G,q,qa,op,tr,rnd,range,e,cl,mix,S,win}=School.K;
const sw=(c)=>`<g class="${c}"><circle cx="-60" r="11" fill="${ink}"/><circle cx="60" r="11" fill="${ink}"/><path class="arm" d="M-60 0H58" ${S(12,C.brick)}/></g>`;
const setSw=(g,c,k)=>g.querySelector("."+c+" .arm").setAttribute("transform",`rotate(${(-32*(1-k)).toFixed(1)} -60 0)`);
/* AND: one after the other. OR: side by side. The marks a1, b1 ... close the switches */
const circ=(id,or)=>D(id,g=>{const w=S(9);g.innerHTML=(or?`<path d="M430 330H600M600 230V430M600 230H640M600 430H640M760 230H800V430H760M800 330H1060V540H430V330" fill="none" ${w}/>`+at(700,230,sw("A"))+at(700,430,sw("B"))+t(700,180,"A",54)+t(700,500,"B",54):`<path d="M430 330H520M640 330H740M860 330H1060V540H430V330" fill="none" ${w}/>`+at(580,330,sw("A"))+at(800,330,sw("B"))+t(580,280,"A",54)+t(800,280,"B",54))+at(430,440,`<rect x="-40" y="-60" width="80" height="112" rx="10" fill="${ink}"/><rect x="-40" y="-60" width="80" height="40" fill="${C.orange}"/><rect x="-40" y="-60" width="80" height="112" rx="10" fill="none" ${S(6)}/>`)+G("b0",at(1060,330,School.K.bulb(0),1.5))+G("b1",at(1060,330,School.K.bulb(1),1.5));const[b0,b1]=q(g,"b0","b1");return(s,TT,m)=>{const a=e(m("a1"),.2)-e(m("a0"),.2)+e(m("a2"),.2),b=e(m("bb1"),.2)-e(m("bb0"),.2),L=or?a>.9||b>.9:a>.9&&b>.9;setSw(g,"A",a);setSw(g,"B",b);op(b1,L?1:0);op(b0,L?0:1)}});
/* a transistor as a gate in a channel */
const trans=D("ts",g=>{g.innerHTML=`<path d="M420 330H1180" ${S(110)}/><path d="M420 330H1180" ${S(96,"#dff4ff")}/>`+range(12,()=>`<g class="d">${dot(0,0,13,C.blue,4)}</g>`).join("")+G("gt",box(770,232,60,120,C.brick,6,7))+`<path d="M800 120V232" ${S(9)}/>`+G("sg",dot(800,120,24,C.yellow,6))+t(860,136,"The control wire",50,ink,"start")+t(800,480,"",58,ink,"middle","n");const ds=qa(g,"d"),gt=q(g,"gt")[0],sg=q(g,"sg")[0],n=g.querySelector(".n");let last=0;return(s,TT,m)=>{const k=cl(e(m("on"),.35)-e(m("off"),.35)+e(m("on2"),.35));tr(gt,0,54-150*k+(k<.5?0:0));op(sg,k>.5?1:.25);const v=m("on"),f=m("off"),go=(v<0?0:(f<0?v:v-f))*150+(m("on2")>=0?m("on2")*150:0);ds.forEach((d,i)=>{let x=430+((go+i*62)%744);const lim=k<.5&&go===0?760:1e9;if(k<.5){x=430+i*28}else x=430+((go+i*62)%744);tr(d,x,330+18*Math.sin(i*2.4+TT*(k>.5?0:0)))});n.textContent=k>.5?"On: current flows":"Off: blocked"}});
const inv=D("nv",g=>{g.innerHTML=[["In: 0","Out: 1"],["In: 1","Out: 0"]].map(([a,b],i)=>`<g class="k">${t(500,250+i*200,a,64)}<path d="M640 ${180+i*200}v110l110-55z" fill="${C.purple}" ${S(7)}/>${dot(768,235+i*200,15,"#fff",6)}<path d="M590 ${235+i*200}h50M786 ${235+i*200}h60" ${S(9)}/>${t(980,256+i*200,b,64,C.brick)}</g>`).join("")+t(780,620,"A NOT gate",58,C.purple);const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>op(k,m("k"+i)*4))});
const sums=D("sm",g=>{g.innerHTML=t(790,130,"Adding one-bit numbers",50)+[["0 + 0","0 0"],["0 + 1","0 1"],["1 + 0","0 1"],["1 + 1","1 0"]].map(([a,b],i)=>`<g class="k">${t(560,230+i*88,a+" =",60)}${t(780,230+i*88,b[0],64,C.brick)}${t(860,230+i*88,b[2],64,C.purple)}</g>`).join("")+G("ca",arrow(780,620,780,520,C.brick,10)+t(700,664,"Carry: A AND B",46,C.brick))+G("su",arrow(1000,360,900,360,C.purple,10)+t(1110,345,"Sum: one",46,C.purple)+t(1110,400,"or the other",46,C.purple)+t(1110,455,"not both",46,C.purple));const ks=qa(g,"k"),[ca,su]=q(g,"ca","su");return(s,TT,m)=>{ks.forEach((k,i)=>op(k,(m("k")-i*.6)*4));op(ca,m("ca")*4);op(su,m("su")*4)}});
/* a four-column adder doing 6 + 7 = 13 with the carry rippling left */
const add=D("ad",g=>{const a=[0,1,1,0],b=[0,1,1,1],c=[1,1,0,0],r=[1,1,0,1],X=i=>530+i*170;g.innerHTML=range(4,i=>`${t(X(i)-26,190,a[i],64,C.blue)}${t(X(i)+34,190,b[i],64,"#1c8a63")}<path d="M${X(i)-26} 206v44M${X(i)+34} 206v44M${X(i)} 380v50" ${S(7)}/>${box(X(i)-56,250,112,130,"#e4dcff",14,7)}${t(X(i),332,"ADD",44)}<g class="r">${t(X(i),500,r[i],76,C.brick)}</g>`).join("")+range(3,i=>`<g class="c">${arrow(X(i+1)-60,315,X(i)+60,315,C.orange,10)}${t((X(i)+X(i+1))/2,295,c[i],40,C.orange)}</g>`).join("")+t(400,190,"",44)+t(785,610,"6 + 7 = 13",66,ink,"middle","eq");const rs=qa(g,"r"),cs=qa(g,"c"),eq=g.querySelector(".eq");return(s,TT,m)=>{const v=m("go");rs.forEach((x,i)=>op(x,(v-(3-i)*1.1)*4));cs.forEach((x,i)=>op(x,(v-(2-i)*1.1-.6)*4));op(eq,(v-4.2)*4)}});
const loopm=D("lm",g=>{const inv=(x,y,r)=>at(x,y,`<path d="M-55-50v100l100-50z" fill="${C.purple}" ${S(7)}/>${dot(60,0,14,"#fff",6)}`,1,r);g.innerHTML=`<path d="M560 250H1000V470H560z" fill="none" ${S(10)}/>`+inv(770,250,0)+inv(790,470,180)+t(520,372,"",90,C.brick,"middle","a")+t(1060,372,"",90,C.brick,"middle","b")+t(785,610,"Holds one bit, going round and round",50);const a=g.querySelector(".a"),b=g.querySelector(".b");return(s,TT,m)=>{const f=m("flip")>=0;a.textContent=f?"1":"0";b.textContent=f?"0":"1"}});
const stack=D("st",g=>{const L=["Switches","Gates","Adders and memory","Processor","Everything you do"];g.innerHTML=L.map((n,i)=>`<g class="k">${box(790-330+i*24,560-i*98,660-i*48,84,[C.blue,C.green,C.yellow,C.orange,C.brick][i],14,6)}${t(790,616-i*98,n,50,i===4?"#fff":ink)}</g>`).join("");const ks=qa(g,"k");return(s,TT,m)=>ks.forEach((k,i)=>op(k,m("k"+i)*4))});
const nand=`<path d="M-90-80h70a80 80 0 0 1 0 160h-70z" fill="${C.yellow}" ${S(8)}/>${dot(78,0,17,"#fff",7)}<path d="M-90-40h-80M-90 40h-80M96 0h80" ${S(10,"#fff")}/>`;
School.lesson({id:"tech-switches",who:"pixel",pip:"Pip was sitting on top of the processor.",
 goals:["How a switch can be turned on by another switch","How switches make decisions, and then sums","How a loop of switches remembers"],
 words:[["Transistor","A tiny switch with no moving parts, turned on and off by electricity."],["Logic gate","A few switches that give an answer from their inputs, such as AND, OR and NOT."],["Adder","Gates arranged to add two binary digits and a carry."],["Memory","A circuit that holds on to a 1 or a 0."],["Processor","The part of a computer that follows instructions."]],
 boss:["Can you build every kind of gate from just one kind?","Yes! A NAND gate is an AND with its answer flipped. Tie its two inputs together and you've got NOT. Put that NOT after another NAND and you've got AND. Flip both inputs first and you've got OR. Everything else is made from those three, so a whole computer could be built from NAND gates."],
 next:{place:"tech",level:13,text:"Wire up some gates in the Logic Lab."},
 scenes:[
 {title:"No tiny brain",bg:"lab",host:"pixel",items:[T("ck",780,250,"Three cards? Keep it simple",66),P("ti",780,170,"A computer from\nlight switches",86),A("ph",780,480,School.K.phone(),{in:"pop",scale:1.3})],beats:[
  {say:"Bolt was right. For a tiny pile, or one that's almost in order, the simple method wins. My clever one spends too long getting organised.",show:["ck@=tiny"]},
  {say:"Now, let's open up a computer. You might expect to find something clever inside. There isn't anything clever. There are only switches.",hide:["ck"],show:["ti@0.02","ph@=computer"],sfx:["pop@=computer"]},
  {say:"A phone has more than ten billion of them. So how does a pile of switches add up, or play a video? Let's build it, from the bottom.",act:["hop@=build"]}]},
 {title:"A switch that needs no finger",bg:"paper",host:"pixel",items:[trans],beats:[
  {say:"A light switch needs a finger. That's no good. We need a switch that can be pressed by electricity. That's called a transistor.",show:["ts@=transistor"],sfx:["ding@=transistor"]},
  {say:"Turn on the control wire, and the gate opens, so current can flow.",mark:["on@=opens"],sfx:["tick@=opens"],dur:5},
  {say:"Turn it off, and the gate shuts.",mark:["off@=shuts"],sfx:["thud@=shuts"]},
  {say:"Here's why that matters. The current coming out of one switch can press the next one. So switches can control switches, and those can control more switches.",mark:["on2@=out of"],act:["hop@=control"]}]},
 {title:"Switches that decide",bg:"paper",host:"pixel",items:[circ("an",0),circ("or",1),T("g1",780,640,"AND: both of them",56,C.purple),T("g2",780,640,"OR: at least one of them",56,C.purple)],beats:[
  {say:"Put two switches one after the other. Close {A}. Nothing happens. Now close {B} as well. The lamp comes on!",show:["an@0.02","g1@=comes"],mark:["a1@=Close","bb1@=Now"],sfx:["tick@=Close","tick@=Now","ding@=comes"]},
  {say:"The lamp is asking a question. Are {A} and {B} both on? We call that an AND gate. It makes a decision, and it doesn't know that it's doing it."},
  {say:"Now put them side by side. This time, either one will do. That's an OR gate.",hide:["an@0","g1@0"],show:["or@0.02","g2@=OR"],mark:["bb0@0","a0@0","a2@=either"],sfx:["tick@=either","ding@=OR"]}]},
 {title:"The contrary one",bg:"paper",host:"pixel",items:[inv],beats:[
  {say:"One more. This gate always says the opposite. Send it a zero, and it gives you a one. Send it a one, and it gives you a zero.",show:["nv@0.02"],mark:["k0@=Send","k1@=Send it a one"],sfx:["pop@=Send","pop@=Send it a one"]},
  {say:"It's called a NOT gate. AND, OR, and NOT. That's the whole toolbox. Everything your computer has ever done was made out of those.",act:["hop@=whole"]}]},
 {title:"Now make it add",bg:"paper",host:"pixel",items:[sums],beats:[
  {say:"Let's teach them to add. In binary there are only four sums to learn. One plus one is two, and in binary we write that as one, zero.",show:["sm@0.02"],mark:["k@=four"],sfx:["pop@=four"]},
  {say:"Look at the red digit, the one that we carry. It's a one only when both of the inputs are one. That's an AND gate!",mark:["ca@=AND"],sfx:["ding@=AND"]},
  {say:"The purple digit is a one when either of them is on, but not both. You can make that from AND, OR, and NOT.",mark:["su@=either"],sfx:["ding@=either"]},
  {say:"So a handful of switches can do a sum. They don't understand numbers. They just can't help giving the right answer."}]},
 {title:"Pass it along",bg:"paper",host:"pixel",items:[add],beats:[
  {say:"For bigger numbers, put these in a row, one for each column. Each one passes its carry to the next, like dominoes falling.",show:["ad@0.05"]},
  {say:"Here's six plus seven, starting from the right.",mark:["go@=starting"],sfx:["tick@=starting","ding@0.95"],dur:7},
  {say:"Thirteen! And a real chip does that billions of times every second."}]},
 {title:"How does it remember?",bg:"paper",host:"pixel",items:[loopm],beats:[
  {say:"A calculator is nice, but a computer has to remember things. How can a switch remember?",show:["lm@0.4"]},
  {say:"Join two NOT gates in a loop. This one says zero, so that one says one, and round it goes. They keep each other going, while the power's on."},
  {say:"Give it a nudge, and it flips over, and stays that way. That's one bit of memory.",mark:["flip@=flips"],sfx:["tick@=flips","ding@=memory"]}]},
 {title:"All the way up",bg:"paper",host:"pixel",items:[stack,School.K.pip(790,150,.5)],beats:[
  {say:"Now stack it up. Switches make gates. Gates make adders and memory.",show:["st@0"],mark:["k0@=Switches","k1@=Gates","k2@=memory"],sfx:["pop@=Switches","pop@=Gates","pop@=memory"]},
  {say:"Put those together, with a list of instructions held in the memory, and you've got a processor. It reads an instruction, does it, and reads the next one.",mark:["k3@=processor"],sfx:["pop@=processor"]},
  {say:"And on top of that sits everything else. Games, music, messages, and me.",mark:["k4@=everything"],show:["pip@=me"],sfx:["ding@=everything"],act:["spin@=me"]},
  {say:"Nobody can picture ten billion switches at once. They don't have to. At each level, you can forget about what's underneath. That's how people build enormous things."}]},
 {title:"The boss question",bg:"boss",host:"pixel",items:[School.K.boss(),A("na",760,350,nand,{in:"pop",scale:1.1}),T("nn",760,520,"NAND: not both",60,C.yellow)],beats:[
  {say:"Our toolbox had three gates in it. Your boss question is about tidying it up.",show:["boss@=boss"],sfx:["ding@=boss"]},
  {say:"Here's a new gate, called NAND. It's an AND gate followed by a NOT. It's on all the time, except when both of its inputs are on.",show:["na@=NAND","nn@=NAND"],sfx:["pop@=NAND"]},
  {say:"If I gave you a big bag of these, and nothing else, could you build all of the other gates?"},
  {call:true,x:1110,y:330},
  {say:"Try this first. What happens if you send the same signal into both of its inputs?"}]}]});
}
