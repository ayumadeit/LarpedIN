const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LV=[["Casual Human","Just make it sound a little better."],["Corporate-ish","Add some professional vocabulary."],["LinkedIn Bro","Throw in a life lesson and a humblebrag."],["Founder Mode","Everything is a strategic opportunity."],["Absolutely Delusional","Turn making breakfast into a billion-dollar vision."]];
const P=[
{n:"LinkedIn Bro",e:"💼",d:"Motivational hooks, humblebrags and unnecessary life lessons.",h:["I’ve never shared this before.","Nobody talks about this.","Let that sink in."],l:["Small moments carry big lessons.","Growth doesn’t always happen in boardrooms. Sometimes it happens in everyday life.","Humbled and grateful for the chance to show up.","The people who win are the ones who show up when nobody is watching."],c:["Keep learning. Keep building.","Agree? ♻️ Repost to help someone in your network.","Thoughts? Drop them below. 👇"],t:["#Growth","#Mindset","#Leadership","#Grateful"]},
{n:"Startup Founder",e:"🚀",d:"Disruption, scalability, execution and vision.",h:["Building in public, day one.","Execution is everything.","Founders know this feeling."],l:["Small experiments compound into big outcomes.","Speed of iteration beats perfection every time.","Every task is an MVP of a better version of you.","Ship first. Scale later. Apologize never."],c:["Back to building.","Stay hungry. Keep shipping.","The roadmap continues."],t:["#Startups","#Founders","#BuildInPublic","#Execution"]},
{n:"Corporate NPC",e:"📎",d:"Synergy, stakeholders, deliverables and alignment.",h:["Quick update for all stakeholders.","Circling back with a key takeaway.","Aligning on today’s deliverable."],l:["Cross-functional alignment starts with the individual.","Open communication is the foundation of every deliverable.","This initiative moved the needle on key stakeholder expectations.","Synergy is a daily practice, not a one-time event."],c:["Let’s take this offline.","Looking forward to continued alignment.","Please find the learnings attached. 📎"],t:["#Synergy","#Alignment","#Stakeholders","#Deliverables"]},
{n:"Tech Bro",e:"🤖",d:"AI, engineering, shipping and innovation.",h:["Just shipped something.","Hot take from the trenches:","The future is being built today."],l:["AI won’t replace you. Someone shipping consistently will.","Great engineering is mostly iteration and patience.","Ship fast, learn faster, deploy again.","Everything is a system waiting to be optimized."],c:["Keep shipping. 🚀","Excited for what we build next.","The stack never sleeps."],t:["#AI","#Engineering","#ShipIt","#Innovation"]},
{n:"Humble Brag",e:"🙏",d:"Make tiny achievements sound accidentally impressive.",h:["Not to make this about me, but…","I wasn’t going to post this, but…","Still processing this, honestly."],l:["Honestly, I’m just happy to be here.","It’s a bit surreal when ordinary effort adds up.","I’m not sure how it happened. I just kept showing up.","Truly humbled, and slightly overwhelmed by how well it went."],c:["Grateful. Humbled. A little shocked.","Truly blessed. 🙏","Anyway, back to work."],t:["#Humbled","#Grateful","#Blessed","#JustHappyToBeHere"]},
{n:"Motivational Guru",e:"🧘",d:"Turn absolutely anything into an inspirational lesson.",h:["Read this twice.","The universe sent me a lesson today.","Here’s what nobody tells you:"],l:["Every moment is a classroom if you let it be.","Discipline today becomes freedom tomorrow.","Your ordinary days are secretly your greatest teachers.","The mountain doesn’t care about your schedule. Climb anyway."],c:["Rise. Reflect. Repeat.","Be the energy you want to attract. ✨","Your journey starts with a single ordinary step."],t:["#Mindset","#Discipline","#Motivation","#RiseAndGrind"]},
{n:"VC Brain",e:"📈",d:"Everything is a market opportunity.",h:["Market insight of the day:","Zooming out for a second.","Every behavior is a TAM in disguise."],l:["Every everyday habit is an underserved market.","Distribution matters more than the product. Always.","Where there’s friction, there’s a venture-scale opportunity.","Pattern recognition is the only moat."],c:["Taking meetings on this.","Pre-seed vibes only.","The thesis holds."],t:["#VentureCapital","#MarketOpportunity","#Thesis","#TAM"]},
{n:"Unhinged",e:"🌋",d:"Maximum exaggeration. Zero shame.",h:["I need everyone to sit down.","History will remember this day.","This changes everything. Again."],l:["I have never felt more like a visionary in my life.","Civilizations have fallen over less. I rose.","I did not choose this moment. This moment chose me.","Legends are made in the quietest of rooms."],c:["Bow before my productivity. 👑","The world is not ready. I am.","Posting this from the summit of my own legacy."],t:["#Legacy","#Visionary","#Unstoppable","#History"]}];
const AMP=[["Growth doesn’t always happen in boardrooms. Sometimes it happens in ordinary moments.","Excellence is built in the details nobody applauds."],["Every moment is a strategic opportunity if you execute with intention.","Treat every task like it has stakeholders. Because it does."],["Most people see a routine day. I see the early chapters of a billion-dollar vision.","This is not just a task. This is a movement."]];
const X=[[/\bwoke up early\b/gi,[0,0,"rose ahead of the market","rose before the competition","dominated the pre-dawn market"]],[/\bwoke up\b/gi,[0,0,"initiated my day","initiated my day","launched my day"]],
[/\bwent to\b/gi,["headed to","traveled to","made my way to","deployed myself to","relocated operations to"]],
[/\bmade\b/gi,[0,"prepared","created","architected","engineered"]],[/\bcoffee\b/gi,[0,"a caffeinated beverage","fuel for deep work","a high-performance beverage solution","a beverage innovation platform"]],
[/\bfixed\b/gi,[0,"resolved","resolved","eliminated","annihilated"]],[/\bbugs?\b/gi,[0,"issue","operational bottleneck","critical bottleneck","mission-critical systems failure"]],
[/\bcollege\b/gi,[0,"university","an academic environment","a high-impact learning ecosystem","the world’s most competitive talent incubator"]],
[/\blectures?\b/gi,[0,"sessions","knowledge sessions","high-impact knowledge acquisition sessions","knowledge-transfer summits"]],
[/\bclass(es)?\b/gi,[0,"sessions","learning sessions","knowledge workshops","leadership masterclasses"]],
[/\bbus\b/gi,[0,"transport","commute","mobility stack","logistics pipeline"]],[/\bmissed\b/gi,[0,0,"experienced a gap in","navigated a disruption in","survived a disruption to"]],
[/\bfinished\b/gi,[0,"completed","delivered","shipped","shipped to market"]],[/\bassignment\b/gi,[0,0,"deliverable","key deliverable","flagship deliverable"]],
[/\bfinally\b/gi,[0,0,"ultimately","after sustained execution","after relentless iteration"]],
[/\bbreakfast\b/gi,[0,0,"a morning fuel strategy","a strategic morning fuel initiative","a billion-dollar morning vision"]],[/\blunch\b/gi,[0,0,"a midday fueling session","a midday alignment session","a resource-allocation event"]],
[/\bhome\b/gi,[0,0,0,"my home base","my headquarters"]],[/\bfriends\b/gi,[0,0,"peers","my network","my stakeholder ecosystem"]],
[/\bmet\b/gi,[0,0,"connected with","networked with","formed a strategic alliance with"]],[/\bslept\b/gi,[0,0,"recharged","optimized my recovery cycle","executed a recovery sprint"]],
[/\bworked\b/gi,[0,0,"put in focused hours","executed","executed relentlessly"]],[/\blearned\b/gi,[0,0,"gained insight","acquired transferable insights","unlocked a paradigm shift"]],
[/\bwalked\b/gi,[0,0,"covered ground","conducted a mobility sprint","completed a strategic expedition"]],[/\bate\b/gi,[0,0,"fueled up on","optimized my nutrition with","strategically consumed"]],[/\bgym\b/gi,[0,0,"performance lab","human capital facility","high-performance facility"]]];
const rng=s=>()=>(s=(s*1664525+1013904223)>>>0)/4294967296,pick=(r,a)=>a[Math.floor(r()*a.length)];
const hash=s=>[...s].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
function xf(text,l){let t=text.trim().replace(/\s+/g," ");
 let ss=(t.match(/[^.!?]+[.!?]*/g)||[t]).map(s=>s.trim().replace(/[.!?]+$/,"")).filter(Boolean).slice(0,4);
 ss=ss.map(s=>{X.forEach(([re,o])=>{const v=o[l-1];if(v)s=s.replace(re,m=>m[0]===m[0].toUpperCase()?v[0].toUpperCase()+v.slice(1):v)});return s.replace(/\ba ([aeiou])/gi,(m,c)=>m[0]+"n "+c)});
 return ss.map((s,i)=>{const lo=/^I\b/.test(s)?s:s[0].toLowerCase()+s.slice(1);return(i?["Then, ","Next, ","After that, "][i-1]:"Today, ")+(/^(I|my|we)\b/i.test(s)||i?lo:lo)+"."}).join(" ").replace(/, (then|next|after that),/gi,", $1,")}
const BUZZ=/synerg|stakeholder|strategic|vision|scal|disrupt|leader|impact|deliverable|ecosystem|execut|innovation|legacy|billion|alignment|growth|journey/gi;
function gen(text,S){const r=rng(hash(text)+S.seed*7919+S.lvl*31+S.pers*131),p=P[S.pers],l=S.lvl,b=l<=2?0:l<=4?1:2;
 const parts=[];if(l>=3&&S.len>=1)parts.push(pick(r,p.h));parts.push(xf(text,l));
 const ls=p.l.slice(b,b+2);if(S.len>=1||l>=3)parts.push(pick(r,ls));
 if(S.len==2)parts.push(l>=3?pick(r,AMP[l-3]):pick(r,p.l.filter(x=>!ls.includes(x))));
 parts.push(p.c[Math.min(2,Math.floor((l-1)/2))===2&&r()<.3?1:Math.min(2,Math.floor((l-1)/2))]);
 let o=parts.join("\n\n");if(S.tags)o+="\n\n"+p.t.slice(0,S.len+2).join(" ");return o}
function score(o,S){const n=(o.match(BUZZ)||[]).length;return Math.max(3,Math.min(100,S.lvl*13+S.len*5+n*3+(S.pers==7?12:0)+hash(o)%9))}
const SL=[[25,"Barely Employed"],[45,"Mildly Corporate"],[65,"Certified Networker"],[80,"Thought Leader in Training"],[94,"Certified LinkedIn Lunatic"],[101,"Beyond Professional Help"]];
const CH=["I made coffee.","I fixed a bug.","I went to college.","I missed my bus.","I finally finished my assignment."];
let S={lvl:3,pers:0,len:1,tags:false,seed:0},last="";
try{Object.assign(S,JSON.parse(localStorage.getItem("larpedin-prefs")||"{}"));$("#inp").value=localStorage.getItem("larpedin-input")||""}catch(e){}
S.seed=0;S.tags=false;
const sv=()=>{try{localStorage.setItem("larpedin-prefs",JSON.stringify({lvl:S.lvl,pers:S.pers,len:S.len}));localStorage.setItem("larpedin-input",$("#inp").value)}catch(e){}};
let tt;const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("show"),2400)};
const inp=$("#inp");
function sync(){inp.style.height="auto";inp.style.height=Math.min(inp.scrollHeight,420)+"px";$("#cc").textContent=inp.value.length+" / 500";sv()}
inp.oninput=sync;$("#clr").onclick=()=>{inp.value="";sync();inp.focus()};
$("#rnd").onclick=()=>{inp.value=CH[Math.floor(Math.random()*CH.length)];sync()};
$("#chips").innerHTML=CH.map(c=>`<button class="chip">${c}</button>`).join("");
$$(".chip").forEach(b=>b.onclick=()=>{inp.value=b.textContent;sync()});
$("#ticks").innerHTML=LV.map((x,i)=>`<span>${i+1}</span>`).join("");
function dial(){const d=$("#dial");d.value=S.lvl;d.style.setProperty("--p",(S.lvl-1)*25+"%");$("#studio").dataset.l=S.lvl;$("#lvl").textContent="Level "+S.lvl+" · "+LV[S.lvl-1][0];$("#ldesc").textContent=LV[S.lvl-1][1];$$("#ticks span").forEach((s,i)=>s.className=i+1==S.lvl?"on":"");sv()}
$("#dial").oninput=e=>{S.lvl=+e.target.value;dial()};
$("#pers").innerHTML=P.map((p,i)=>`<button class="p" data-i="${i}"><b>${p.e} ${p.n}</b><small>${p.d}</small></button>`).join("");
function ui(){$$(".p").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.i==S.pers));$$("#len button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.v==S.len))}
$$(".p").forEach(b=>b.onclick=()=>{S.pers=+b.dataset.i;ui();sv()});$$("#len button").forEach(b=>b.onclick=()=>{S.len=+b.dataset.v;ui();sv()});
const txt=$("#txt");
function render(){const o=gen(last,S);txt.textContent=o;txt.contentEditable=false;$("#edit").textContent="✎ Edit text";$("#tag").textContent=P[S.pers].e+" "+P[S.pers].n+" · Level "+S.lvl+" · "+LV[S.lvl-1][0];stats(true);$("#hash").textContent=S.tags?"＃ Remove hashtags":"＃ Add hashtags"}
function stats(a){const o=txt.innerText.trim();$("#wc").textContent=(o.split(/\s+/).filter(Boolean).length)+" words";if(a){const s=score(o,S),L=SL.find(x=>s<x[0])[1];$("#sc").textContent="· "+s+"/100 — "+L;const b=$("#bar");b.style.width="0";requestAnimationFrame(()=>requestAnimationFrame(()=>b.style.width=s+"%"))}}
const MSG=["Consulting the corporate gods...","Adding unnecessary synergies...","Aligning stakeholders...","Inflating your professional aura...","Preparing your breakthrough..."];
function run(){const v=inp.value.trim();if(!v){const w=$("#taw");w.classList.remove("shake");void w.offsetWidth;w.classList.add("shake");toast("Tell us what happened first. Even “nothing” counts.");inp.focus();return}
 const g=$("#gen");g.disabled=true;let i=Math.floor(Math.random()*5);g.innerHTML='<span class="spin"></span> '+MSG[i];const iv=setInterval(()=>{i=(i+1)%5;g.innerHTML='<span class="spin"></span> '+MSG[i]},650);
 setTimeout(()=>{clearInterval(iv);g.disabled=false;g.textContent="MAKE ME SOUND IMPORTANT →";last=v;S.tags=S.lvl>=3&&S.len==2;S.seed=0;const out=$("#out");out.style.display="block";render();out.style.animation="none";void out.offsetWidth;out.style.animation="";setTimeout(()=>out.scrollIntoView({behavior:"smooth",block:"start"}),60)},1500)}
$("#gen").onclick=run;
function again(m){S.seed++;if(!last)return;render();dial();toast(m)}
$("#regen").onclick=()=>again("Fresh take, same ordinary life.");
$("#more").onclick=()=>{if(S.lvl<5)S.lvl++;again(S.lvl==5?"Maximum delusion reached. Proceed with confidence.":"Delusion increased to level "+S.lvl+".")};
$("#less").onclick=()=>{if(S.lvl>1)S.lvl--;again(S.lvl==1?"Peak humility achieved.":"Cringe reduced to level "+S.lvl+".")};
$("#hash").onclick=()=>{S.tags=!S.tags;render()};
$("#edit").onclick=()=>{const on=txt.contentEditable!="true";txt.contentEditable=on;$("#edit").textContent=on?"✓ Done editing":"✎ Edit text";if(on)txt.focus();else stats(false)};
txt.oninput=()=>stats(false);
async function cp(t){try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(_){}a.remove()}}
$("#copy").onclick=async e=>{await cp(txt.innerText.trim());toast("Copied! Go disrupt someone’s feed.");const b=e.currentTarget;b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop")};
const EX=[["I made coffee.","Today, I led an independent beverage innovation initiative from concept to execution."],["I fixed a bug.","Spent the afternoon identifying and eliminating a critical operational bottleneck. Another step toward scalable engineering."],["I woke up early.","Success starts before the world wakes up. Today, I chose discipline over comfort."]];
$("#exs").innerHTML=EX.map((x,i)=>`<div class="ex"><small>Ordinary</small><p class="o">${x[0]}</p><small>LarpedIN</small><p>${x[1]}</p><button data-i="${i}">Try this example →</button></div>`).join("");
$$(".ex button").forEach(b=>b.onclick=()=>{inp.value=EX[b.dataset.i][0];sync();$("#studio").scrollIntoView({behavior:"smooth"});toast("Loaded. Hit the big blue button.")});
$$("[data-t]").forEach(a=>a.onclick=e=>{e.preventDefault();toast(a.dataset.t)});
const T=[["Corporate Translator","Turn plain sentences into unnecessarily professional vocabulary."],["Hook Generator","Attention-grabbing opening lines. Type a topic, or leave it blank."],["Comment Generator","Stereotypical LinkedIn comments. Type a post, or leave it blank."]];
const HK=["I almost didn’t post this about {t}. Then I realized: that’s exactly why I should.","{t}. Here’s what it taught me about leadership.","Unpopular opinion: {t} is the most underrated career move.","I’ve thought about {t} for 3 minutes. Here are 5 lessons.","Nobody warned me about {t}. So let me warn you."],
CM=["Well said!","Couldn’t agree more!","Let’s connect.","This. 👏","Thanks for sharing, so insightful!","Great perspective. Saving this.","Love this energy. Let’s sync offline.","Needed this today. 🙌","Absolutely! Value-add as always."];
let tool=0;const dlg=$("#dlg");
$$("[data-tool]").forEach(b=>b.onclick=()=>{tool=+b.dataset.tool;$("#dt").textContent=T[tool][0];$("#dd").textContent=T[tool][1];$("#di").value="";$("#dout").innerHTML="";dlg.showModal();runTool()});
$("#dx").onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
function runTool(){const v=$("#di").value.trim(),r=Math.random;let L=[];
 if(tool==0){if(!v){$("#dout").innerHTML="";toast("Type a normal sentence first.");return}L=[xf(v,4),xf(v,5)]}
 else if(tool==1){const t=v||"this";L=[...HK].sort(()=>r()-.5).slice(0,3).map(h=>h.replace("{t}",t.replace(/[.!?]+$/,"")))}
 else L=[...CM].sort(()=>r()-.5).slice(0,4);
 $("#dout").innerHTML=L.map(x=>`<div class="mo"><span>${x}</span><button>Copy</button></div>`).join("");
 $$("#dout .mo").forEach(m=>m.querySelector("button").onclick=async()=>{await cp(m.firstChild.textContent);toast("Copied! Go disrupt someone’s feed.")})}
$("#dg").onclick=runTool;
function WordRoll(el){const w=el.dataset.words.split(","),sp=+el.dataset.speed||1.5;el.style.color=el.dataset.color;el.setAttribute("aria-hidden","true");el.innerHTML='<span class="wr-in">'+w.map(x=>"<span>"+x+"</span>").join("")+"</span>";const n=el.firstChild,it=n.children;let i=0;const set=()=>{n.style.transform="translateY(-"+i*1.2+"em)";el.style.width=it[i].getBoundingClientRect().width+"px"};set();setInterval(()=>{i=(i+1)%w.length;set()},sp*1000);document.fonts&&document.fonts.ready.then(set);addEventListener("resize",set)}
function iosEmoji(){}
$$(".wr").forEach(WordRoll);
const th=$("#theme");
function setTheme(t){document.documentElement.dataset.theme=t;if(th)th.textContent=t==="dark"?"☀️":"🌙";try{localStorage.setItem("larpedin-theme",t)}catch(e){}}
setTheme(localStorage.getItem("larpedin-theme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"));
if(th)th.onclick=()=>{setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");iosEmoji(th)};
sync();dial();ui();iosEmoji(document.body);
(function(){
 const c=$("#ascii-bg");if(!c)return;
 const ctx=c.getContext("2d"),ch=".:+*=#%@01/\\",cols=["#2563EB","#60A5FA","#8B5CF6","#F59E0B","#3B82F6"];
 let w=0,h=0,mx=-999,my=-999,cw=16,chh=20,grid=[];
 function resize(){
  const r=c.parentElement.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
  w=r.width;h=r.height;c.width=w*dpr;c.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  const nx=Math.ceil(w/cw),ny=Math.ceil(h/chh);grid=[];
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)grid.push({x:x*cw+cw/2,y:y*chh+chh/2,c:ch[(x*7+y*13)%ch.length],col:cols[(x+y*3)%cols.length]});
 }
 function draw(){
  ctx.clearRect(0,0,w,h);ctx.font='600 13px ui-monospace,SFMono-Regular,Menlo,monospace';ctx.textAlign="center";ctx.textBaseline="middle";
  const rad=10*cw;
  for(const g of grid){
   const d=Math.hypot(g.x-mx,g.y-my),t=d<rad?1-d/rad:0;
   ctx.globalAlpha=0.18+t*(0.9-0.18);ctx.fillStyle=g.col;ctx.fillText(g.c,g.x,g.y);
  }
 }
 addEventListener("resize",()=>{resize();draw()});
 c.parentElement.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;requestAnimationFrame(draw)});
 c.parentElement.addEventListener("pointerleave",()=>{mx=-999;my=-999;requestAnimationFrame(draw)});
 resize();draw();
})();
