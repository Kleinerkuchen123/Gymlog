{
/* Muskelgruppen in Hantelscheiben-Farben */
const GROUPS={beine:["Beine","#d7362b"],brust:["Brust","#2f6fd6"],ruecken:["Rücken","#2f9e57"],schultern:["Schultern","#e0aa00"],arme:["Arme","#8a5cd1"],bauch:["Bauch & Core","#ef7d22"]};

/* Selbst gezeichnete Skizzen (keine Fotos). --c = Farbe der Muskelgruppe */
const A='fill="var(--c)" stroke="none"';
const STACK='<rect x="92" y="10" width="20" height="72" rx="2"/><path d="M95 52h14M95 59h14M95 66h14M95 73h14"/><path d="M102 10V4H70"/>';
const SEAT=(x=34,y=58)=>`<rect x="${x}" y="${y}" width="30" height="7" rx="3" ${A}/><path d="M${x+15} ${y+7}V84"/>`;
const BACK=(x=60,y=26,h=34)=>`<rect x="${x}" y="${y}" width="7" height="${h}" rx="3" ${A}/>`;
const G='<path d="M6 84H114"/>';
const ICONS={
press:G+STACK+SEAT()+BACK()+'<path d="M92 22H26V44"/><path d="M18 44H34" stroke-width="6"/>',
shoulder:G+STACK+SEAT()+BACK(60,20,40)+'<path d="M92 16H30V22"/><path d="M22 22H38" stroke-width="6"/>',
incline:G+STACK+SEAT()+'<path d="M58 60L72 26" stroke="var(--c)" stroke-width="7"/><path d="M92 18H34V34"/><path d="M26 34H42" stroke-width="6"/>',
legpress:G+'<path d="M22 84L92 30M40 84V68"/><path d="M14 58L34 68" stroke="var(--c)" stroke-width="8"/><path d="M14 58L10 38" stroke="var(--c)" stroke-width="8"/><path d="M70 30L86 54" stroke-width="7"/><rect x="96" y="20" width="10" height="26" rx="2" '+A+'/>',
legext:G+STACK+SEAT(40)+BACK(66)+'<path d="M44 64L30 78"/><circle cx="28" cy="78" r="5" '+A+'/><path d="M70 30H92"/>',
legcurl:G+STACK+SEAT(40)+BACK(66)+'<circle cx="30" cy="52" r="5" '+A+'/><circle cx="26" cy="76" r="5" '+A+'/><path d="M30 52H44M26 76L40 64"/>',
pulldown:G+STACK+'<path d="M92 6H34V24"/><path d="M14 24H54" stroke-width="5"/>'+SEAT(20)+'<rect x="20" y="44" width="30" height="6" rx="3" '+A+'/><path d="M35 50V58"/>',
row:G+STACK+SEAT(30)+'<rect x="62" y="34" width="7" height="26" rx="3" '+A+'/><path d="M66 60V84M92 40H74"/><path d="M74 32V48" stroke-width="5"/>',
cable:G+'<rect x="60" y="6" width="22" height="78" rx="2"/><path d="M63 50h16M63 58h16M63 66h16"/><circle cx="56" cy="14" r="5" '+A+'/><path d="M56 19L36 58"/><path d="M30 58H42" stroke-width="5"/>',
bench:G+'<rect x="16" y="58" width="70" height="7" rx="3" '+A+'/><path d="M24 65V84M78 65V84M80 84V30M88 84V30"/><path d="M8 30H112" stroke-width="4"/><rect x="12" y="20" width="7" height="20" rx="2" '+A+'/><rect x="101" y="20" width="7" height="20" rx="2" '+A+'/>',
smith:G+'<path d="M24 84V8H96V84"/><path d="M10 44H110" stroke-width="4"/><rect x="12" y="34" width="7" height="20" rx="2" '+A+'/><rect x="101" y="34" width="7" height="20" rx="2" '+A+'/><path d="M48 84V72H72V84"/>',
fly:G+STACK+SEAT()+BACK()+'<path d="M92 22H64M64 26L32 16M64 26L32 42"/><rect x="26" y="8" width="7" height="16" rx="3" '+A+'/><rect x="26" y="34" width="7" height="16" rx="3" '+A+'/>',
revfly:G+STACK+SEAT(40)+'<rect x="34" y="30" width="7" height="28" rx="3" '+A+'/><path d="M92 22H70M70 26L48 14M70 26L48 40"/><path d="M48 10V18M48 36V44" stroke-width="5"/>',
hyper:G+'<path d="M24 84L64 44M70 84V60"/><path d="M50 40L78 58" stroke="var(--c)" stroke-width="9"/><circle cx="32" cy="70" r="6" '+A+'/>',
dumbbell:G+'<path d="M34 46H86" stroke-width="6"/><rect x="22" y="28" width="12" height="36" rx="3" '+A+'/><rect x="86" y="28" width="12" height="36" rx="3" '+A+'/><rect x="14" y="34" width="8" height="24" rx="2" '+A+'/><rect x="98" y="34" width="8" height="24" rx="2" '+A+'/>',
curl:G+STACK+SEAT(36)+'<path d="M40 52L66 40" stroke="var(--c)" stroke-width="8"/><path d="M66 40V84M40 52L30 30"/><path d="M24 30H36" stroke-width="5"/>',
dips:G+STACK+SEAT(30)+BACK(56,24,36)+'<path d="M92 30H26V42"/><path d="M18 42H34" stroke-width="6"/>',
abs:G+STACK+SEAT()+BACK()+'<path d="M92 22H64M64 22L40 34"/><rect x="34" y="30" width="16" height="7" rx="3" '+A+'/>',
tower:G+'<path d="M30 84V14M86 84V14M24 14H92"/><rect x="30" y="42" width="20" height="7" rx="3" '+A+'/><rect x="66" y="42" width="20" height="7" rx="3" '+A+'/><rect x="54" y="20" width="8" height="34" rx="3" '+A+'/>',
assist:G+'<path d="M28 84V8M88 84V8M20 14H96"/><path d="M40 14V24M76 14V24" stroke-width="5"/><rect x="40" y="56" width="36" height="7" rx="3" '+A+'/><path d="M58 63V84"/>',
calf:G+'<path d="M24 84V10H60"/><rect x="40" y="74" width="40" height="7" rx="3" '+A+'/><rect x="40" y="28" width="12" height="8" rx="3" '+A+'/><rect x="68" y="28" width="12" height="8" rx="3" '+A+'/><path d="M46 28V18H74V28"/>',
adduct:G+STACK+SEAT()+BACK()+'<rect x="22" y="44" width="7" height="22" rx="3" '+A+'/><rect x="34" y="40" width="7" height="22" rx="3" '+A+'/><path d="M29 66L40 72L49 65"/>',
rotation:G+STACK+SEAT()+BACK()+'<circle cx="38" cy="36" r="10" '+A+'/><path d="M48 36H60M92 26H70"/>',
plank:G+'<rect x="10" y="76" width="100" height="6" rx="2" '+A+'/><circle cx="90" cy="54" r="6"/><path d="M84 58L24 70M80 59V76M24 70V76"/>'
};
const ICON_FOR_GROUP={beine:"legpress",brust:"press",ruecken:"row",schultern:"shoulder",arme:"dumbbell",bauch:"abs"};
const DEFPH=window.GYM_PHOTOS||{};
const pic=(m)=>{const c=(GROUPS[m.g]||GROUPS.bauch)[1],own=S.photos[m.id],ph=(typeof own==="string"&&own.startsWith("data:image/"))?own:DEFPH[m.id];if(ph)return `<button class="pic zoomable" data-zoom="${esc(m.id)}" aria-label="Foto von ${esc(m.n)} groß anzeigen"><img src="${esc(ph)}" alt=""></button>`;return `<span class="pic" style="--c:${c}" aria-hidden="true"><svg viewBox="0 0 120 90" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${ICONS[m.i]||ICONS[ICON_FOR_GROUP[m.g]]||ICONS.dumbbell}</svg></span>`};
const photo=m=>"https://www.google.com/search?tbm=isch&q="+encodeURIComponent((m.q||m.n)+" Fitnessgerät");

/* Geräte: id, Name, Gruppe, Skizze, Tipp, [Art k=kg+Wdh, z=Sekunden], [Foto-Suchbegriff] */
const BASE=[
["beinpresse","Beinpresse","beine","legpress","Füße schulterbreit auf die Platte, Knie oben nie ganz durchdrücken, Rücken bleibt am Polster."],
["beinstrecker","Beinstrecker","beine","legext","Knie auf Höhe des Drehpunkts, Beine kontrolliert strecken und langsam absenken."],
["beinbeuger","Beinbeuger","beine","legcurl","Polster oberhalb der Ferse, Beine nach unten beugen, Hüfte bleibt auf dem Sitz."],
["adduktoren","Adduktoren (Beine zusammen)","beine","adduct","Beine gegen die Polster zusammendrücken, langsam wieder öffnen.","k","Adduktorenmaschine"],
["abduktoren","Abduktoren (Beine auseinander)","beine","adduct","Beine gegen die Polster nach außen drücken, Oberkörper ruhig lassen.","k","Abduktorenmaschine"],
["waden-bp","Wadenheben an der Beinpresse","beine","legpress","Nur die Fußballen auf die untere Kante der Platte, Knie leicht gebeugt lassen, Platte mit den Zehen wegdrücken.","k","Wadenheben Beinpresse"],
["beinbeuger-l","Beinbeuger liegend","beine","legcurl","Auf den Bauch legen, Hüfte bleibt auf dem Polster, Ferse Richtung Po ziehen.","k","Beinbeuger liegend Maschine"],
["waden","Wadenheben","beine","calf","Fußballen auf die Kante, ganz hoch auf die Zehen, unten kurz dehnen.","k","Wadenmaschine stehend"],
["multipresse","Kniebeuge an der Multipresse","beine","smith","Füße etwas vor der Stange, Rücken gerade, so tief wie es sauber geht.","k","Multipresse Kniebeuge"],
["brustpresse","Brustpresse","brust","press","Griffe auf Brusthöhe einstellen, Schulterblätter nach hinten, ausatmen beim Drücken."],
["butterfly","Butterfly","brust","fly","Arme leicht gebeugt, Polster vor der Brust zusammenführen, langsam zurück."],
["schraegbank","Schrägbankdrücken (Maschine)","brust","incline","Wie die Brustpresse, nur schräg nach oben – trifft die obere Brust.","k","Schrägbankdrücken Maschine"],
["bankdruecken","Bankdrücken (Langhantel)","brust","bench","Nur mit Partner oder leichtem Gewicht. Stange zur unteren Brust, Füße fest am Boden."],
["kabelcross","Kabelzug Crossover","brust","cable","Ein Schritt nach vorne, Griffe in einem Bogen vor dem Körper zusammenführen.","k","Kabelzug Crossover"],
["latzug","Latzug","ruecken","pulldown","Stange zur oberen Brust ziehen, nicht in den Nacken. Brust raus, Ellbogen nach unten."],
["rudern","Rudern sitzend (Maschine)","ruecken","row","Brust ans Polster, Griffe zum Bauch ziehen, Schulterblätter zusammen.","k","Rudermaschine sitzend Fitnessstudio"],
["rudern-eng","Rudern eng (einarmig)","ruecken","row","Enger Griff, eine Seite nach der anderen. Ellbogen nah am Körper nach hinten ziehen. Sätze je Seite.","k","einarmiges Rudern Maschine"],
["upperbackrow","Upper Back Row (breit)","ruecken","row","Breiter Griff, Ellbogen seitlich nach außen ziehen – trifft den oberen Rücken.","k","Upper Back Row Maschine"],
["kabelrudern","Kabelrudern","ruecken","cable","Gerade sitzen, Griff zum Bauch ziehen, nicht mit dem Oberkörper schwingen.","k","Kabelrudern sitzend"],
["rueckenstrecker","Rückenstrecker","ruecken","hyper","Langsam runter, hoch bis der Körper gerade ist – nicht ins Hohlkreuz.","k","Hyperextension Bank"],
["klimmzug","Klimmzug mit Unterstützung","ruecken","assist","Mehr Gewicht = mehr Hilfe. Ziel: mit der Zeit weniger Unterstützung.","k","Klimmzug Dip Maschine Unterstützung"],
["schulterpresse","Schulterpresse","schultern","shoulder","Griffe auf Schulterhöhe, nach oben drücken, Rücken bleibt am Polster."],
["seitheben","Seitheben (Maschine)","schultern","revfly","Arme seitlich bis Schulterhöhe heben, nicht höher, langsam ablassen.","k","Seitheben Maschine"],
["revbutterfly","Reverse Butterfly","schultern","revfly","Brust zum Polster, Arme nach hinten öffnen – trainiert hintere Schulter.","k","Reverse Butterfly Maschine"],
["facepull","Face Pulls (Kabel)","schultern","cable","Seil auf Gesichtshöhe, Richtung Stirn ziehen, Ellbogen hoch.","k","Face Pulls Kabelzug"],
["bizeps","Bizepscurl (Maschine)","arme","curl","Oberarme fest auf dem Polster, nur die Unterarme bewegen.","k","Bizepsmaschine"],
["kh-curl","Kurzhantel-Curls","arme","dumbbell","Ellbogen am Körper, nicht schwingen, oben kurz anspannen.","k","Kurzhantel Curls"],
["trizeps","Trizepsdrücken am Kabel","arme","cable","Ellbogen bleiben an der Seite, nur die Unterarme nach unten drücken.","k","Trizepsdrücken Kabelzug"],
["trizeps-ext","Trizeps Extensions (Kabel, einarmig)","arme","cable","Ellbogen bleibt fest an einer Stelle, nur den Unterarm strecken. Sätze je Seite.","k","Trizeps Extension Kabel einarmig"],
["preacher","Preacher Curls (Kurzhantel, einarmig)","arme","curl","Oberarm liegt fest auf dem Polster, unten nicht ganz durchstrecken und nicht fallen lassen. Sätze je Seite.","k","Preacher Curl Kurzhantel einarmig"],
["dips","Dips (Maschine)","arme","dips","Griffe nach unten drücken, bis die Arme fast gestreckt sind.","k","Dip Maschine sitzend"],
["bauchmaschine","Bauchmaschine (Crunch)","bauch","abs","Mit dem Bauch einrollen, nicht mit den Armen ziehen. Ausatmen beim Runtergehen.","k","Bauchmaschine Crunch"],
["beinheben","Beinheben am Turm","bauch","tower","Unterarme auf die Polster, Knie langsam zur Brust ziehen, nicht schwingen. Gewicht = 0 kg.","k","Beinheben Turm Fitnessstudio"],
["plank","Unterarmstütz (Plank)","bauch","plank","Körper wie ein Brett: Po nicht hoch und nicht durchhängen lassen.","z","Unterarmstütz Plank"],
["rotation","Rotationsmaschine","bauch","rotation","Langsam aus dem Oberkörper drehen, beide Seiten gleich oft.","k","Rotationsmaschine Bauch"]
].map(([id,n,g,i,tip,t,q])=>({id,n,g,i,tip,t:t||"k",q}));
/* Dein Plan: [Gerät, Sätze, Wdh., RIR, Pause in Minuten (0 = keine Angabe), Ausführung] */
const TPL=[
["Upper","Oberkörper",[["seitheben",2,"6–10",0,4,"Maschine, beidseitig"],["brustpresse",2,"5–8",0,4,"Maschine, beidseitig"],["butterfly",1,"6–10",0,0,"Maschine, beidseitig"],["schulterpresse",1,"5–8",0,0,"Maschine, beidseitig"],["latzug",2,"5–8",0,4,"breit, beidseitig"],["rudern-eng",1,"5–8",0,0,"eng, einarmig"],["upperbackrow",2,"5–8",0,4,"breit, beidseitig"],["trizeps-ext",2,"6–10",0,2,"Kabel, einarmig"],["preacher",2,"6–10",0,2,"Kurzhantel, einarmig"],["revbutterfly",1,"6–10",0,0,"Maschine, beidseitig"]]],
["Lower","Beine & Bauch",[["waden-bp",2,"5–8",0,3,"an der Beinpresse, beidseitig"],["beinbeuger-l",2,"5–8",0,4,"liegend, beidseitig"],["beinstrecker",2,"5–8",0,4,"beidseitig"],["beinpresse",1,"5–8",0,0,""],["adduktoren",2,"5–8",0,4,""],["bauchmaschine",2,"5–8",0,3,"Maschine"]]]
];
const CYCLE=["Upper","Lower","Pause"];
function nextUp(){
  const L=list().filter(w=>w.end&&(w.name==="Upper"||w.name==="Lower"));
  if(!L.length)return{n:"Upper",why:"Dein erstes Training – los geht’s mit Upper."};
  const last=L[0],td=new Date(),d0=pdate(last.date),gap=Math.round((new Date(td.getFullYear(),td.getMonth(),td.getDate())-d0)/864e5);
  if(gap===0)return{n:last.name==="Upper"?"Lower":"Pause",done:1,why:"Heute schon erledigt: "+last.name+". Morgen ist "+(last.name==="Upper"?"Lower":"Pause")+" dran."};
  if(last.name==="Upper")return{n:"Lower",why:"Letztes Mal: Upper ("+fmtD(last.date)+")."};
  if(gap===1)return{n:"Pause",why:"Gestern war Lower – heute erholen sich deine Muskeln. Die wachsen in der Pause!"};
  return{n:"Upper",why:"Pause erledigt – weiter mit Upper."};
}

const S={workouts:{},settings:{goal:3,custom:[]},photos:{}};
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad=n=>String(n).padStart(2,"0");
const dstr=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const pdate=s=>{const[a,b,c]=s.split("-").map(Number);return new Date(a,b-1,c)};
const monday=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+6)%7));return x};
const fmtD=s=>pdate(s).toLocaleDateString("de-DE",{weekday:"short",day:"2-digit",month:"2-digit",year:"numeric"});
const PLAN_IDS=()=>new Set(TPL.flatMap(t=>t[2].map(r=>r[0])));
const machines=()=>BASE.filter(m=>PLAN_IDS().has(m.id)).concat((S.settings.custom||[]).filter(m=>GROUPS[m.g]).map(m=>({...m,own:1})));
const M=id=>machines().find(m=>m.id===id)||BASE.find(m=>m.id===id)||{id,n:"Gelöschtes Gerät",g:"bauch",t:"k"};
const setTxt=(t,s)=>t==="z"?s.sec+" s":(s.kg||0)+" kg × "+s.r;
const list=()=>Object.values(S.workouts).sort((a,b)=>b.start-a.start);
const active=()=>list().find(w=>!w.end);
const days=()=>new Set(list().filter(w=>w.end||w.items.length).map(w=>w.date));

/* ---------- Speicher (lokale Kopie + Store aus store-*.js) ---------- */
const LS="gymlog-v1";
const lsSave=()=>{try{localStorage.setItem(LS,JSON.stringify({w:S.workouts,s:S.settings}))}catch(e){}};
const lsPh=()=>{try{localStorage.setItem(LS+"-fotos",JSON.stringify(S.photos))}catch(e){}};
try{S.photos=JSON.parse(localStorage.getItem(LS+"-fotos")||"{}")||{}}catch(e){}
const phBtns=m=>`<span class="phb"><button class="lnk" data-ph="${esc(m.id)}">${S.photos[m.id]?"Foto ändern":DEFPH[m.id]?"Eigenes Foto":"Foto machen"}</button>${S.photos[m.id]?`<button class="lnk" data-phdel="${esc(m.id)}">Foto löschen</button>`:""}</span>`;
function shrink(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,640/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL("image/jpeg",.72))};im.onerror=()=>{URL.revokeObjectURL(u);no()};im.src=u})}
let phFor=null;
try{const j=JSON.parse(localStorage.getItem(LS)||"null");if(j){S.workouts=j.w||{};S.settings=Object.assign(S.settings,j.s||{})}}catch(e){}
const Store=window.GymStore;const tmr={};
function saveW(w,del){if(del)delete S.workouts[w.id];else S.workouts[w.id]=w;lsSave();clearTimeout(tmr[w.id]);
  if(del)Store.delW(w.id);else tmr[w.id]=setTimeout(()=>{delete tmr[w.id];Store.saveW(JSON.parse(JSON.stringify(w)))},600)}
function saveSettings(){lsSave();Store.saveS(JSON.parse(JSON.stringify(S.settings)))}

/* ---------- Übersicht ---------- */
function renderHome(){
  const D=days(),today=new Date(),mon=monday(today),wk=[...D].filter(d=>pdate(d)>=mon).length;
  const m0=new Date(today.getFullYear(),today.getMonth(),1),mo=[...D].filter(d=>pdate(d)>=m0).length;
  const goal=+S.settings.goal||3;
  const cnt=st=>{const e=new Date(st);e.setDate(e.getDate()+7);return[...D].filter(d=>{const p=pdate(d);return p>=st&&p<e}).length};
  let streak=0;const c=new Date(mon);if(cnt(c)>=goal)streak++;c.setDate(c.getDate()-7);while(cnt(c)>=goal){streak++;c.setDate(c.getDate()-7)}
  $("stats").innerHTML=[[wk,"diese Woche"],[mo,"diesen Monat"],[D.size,"insgesamt"],[streak,streak===1?"Woche Ziel geschafft":"Wochen in Folge Ziel"]].map(([n,l])=>`<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");
  $("goalSel").value=String(goal);
  $("goalTxt").textContent=wk>=goal?"Ziel geschafft!":`noch ${goal-wk} diese Woche`;
  $("goalBar").style.width=Math.min(100,wk/goal*100)+"%";
  const start=new Date(mon);start.setDate(start.getDate()-19*7);let h="";const td=dstr(today);
  for(let i=0;i<140;i++){const d=new Date(start);d.setDate(start.getDate()+i);const s=dstr(d);h+=`<i class="${D.has(s)?"v":""} ${s===td?"t":""} ${d>today?"f":""}" title="${fmtD(s)}"></i>`}
  $("heat").innerHTML=h;
  $("tpl").innerHTML=TPL.map((t,i)=>`<button data-t="${i}"><b>${t[0]}</b><small>${t[1]} · ${t[2].length} Übungen · ${t[2].reduce((a,r)=>a+r[1],0)} Sätze</small></button>`).join("");
  const nx=nextUp();$("cycle").innerHTML=CYCLE.map(c=>`<span class="${c===nx.n?"on":""}">${c}</span>`).join("<span aria-hidden=\"true\" style=\"border:0;padding:6px 0\">→</span>");
  $("todayH").textContent=nx.done?"Für heute fertig 💪":nx.n==="Pause"?"Heute: Pause":"Heute dran: "+nx.n;
  $("todayP").textContent=nx.why;
  const sb=$("startToday");if(nx.done||nx.n==="Pause"){sb.hidden=true}else{sb.hidden=false;const t=TPL.find(x=>x[0]===nx.n);sb.textContent=nx.n+" starten ("+t[2].length+" Übungen)";sb.dataset.t=TPL.indexOf(t)}
}

/* ---------- Laufendes Training ---------- */
function lastSets(mid,exceptId){for(const w of list()){if(w.id===exceptId)continue;const it=w.items.find(x=>x.m===mid);if(it&&it.sets.length)return{date:w.date,sets:it.sets}}return null}
function pickOpts(){return Object.entries(GROUPS).map(([g,[n]])=>`<optgroup label="${n}">`+machines().filter(m=>m.g===g).map(m=>`<option value="${esc(m.id)}">${esc(m.n)}</option>`).join("")+"</optgroup>").join("")}
function renderActive(w){
  $("runSub").textContent=fmtD(w.date)+" · Start "+new Date(w.start).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})+" Uhr · "+w.items.reduce((a,b)=>a+b.sets.length,0)+" Sätze";
  $("runTitle").textContent=w.name||"Training läuft";
  const focused=document.activeElement&&document.activeElement.id;
  $("exList").innerHTML=w.items.length?w.items.map((it,i)=>{
    const m=M(it.m),[gn,gc]=GROUPS[m.g]||GROUPS.bauch,ls=lastSets(it.m,w.id),prev=it.sets[it.sets.length-1]||(ls&&ls.sets[ls.sets.length-1])||{};
    const f=m.t==="z"?`<div><label for="a${i}">Sekunden</label><input id="a${i}" type="number" inputmode="numeric" min="0" value="${esc(prev.sec||30)}"></div><div></div>`
      :`<div><label for="a${i}">Gewicht (kg)</label><input id="a${i}" type="number" inputmode="decimal" min="0" step="0.5" value="${esc(prev.kg??"")}" placeholder="kg"></div><div><label for="b${i}">Wiederholungen</label><input id="b${i}" type="number" inputmode="numeric" min="0" value="${esc(prev.r||10)}"></div>`;
    return `<div class="card ex" style="--c:${gc}"><div class="ex-h"><div class="ex-t">${pic(m)}<div><h3>${esc(m.n)}</h3><div class="grp">${gn}</div>${phBtns(m)}</div></div><button class="x" data-rm="${i}" aria-label="Übung entfernen">✕</button></div>
      ${it.plan?`<div class="plan"><b class="${it.sets.length>=it.plan.s?"done":""}">${Math.min(it.sets.length,it.plan.s)}/${it.plan.s} Sätze</b><b>${esc(it.plan.r)} Wdh.</b><b>${esc(it.plan.rir)} RIR</b>${it.plan.p?`<b>${esc(it.plan.p)} min Pause</b>`:""}${it.plan.v?`<b>${esc(it.plan.v)}</b>`:""}</div>`:""}
      ${m.tip?`<p class="howto">${esc(m.tip)}</p>`:""}
      <div class="last">${ls?"Letztes Mal ("+fmtD(ls.date)+"): "+ls.sets.map(s=>setTxt(m.t,s)).join(", "):"Noch nie gemacht – starte leicht."}</div>
      <div class="sets">${it.sets.map((s,j)=>`<span class="set">${j+1}. ${esc(setTxt(m.t,s))}<button data-ds="${i}:${j}" aria-label="Satz löschen">×</button></span>`).join("")}</div>
      <div class="add">${f}<button class="pri" data-as="${i}">+ Satz</button></div></div>`}).join("")
    :`<div class="card empty" style="margin-top:12px">Noch keine Übung. Wähle unten ein Gerät aus.</div>`;
  if(!$("exPick").options.length)$("exPick").innerHTML=pickOpts();
  if(focused&&$(focused))$(focused).focus();
}
let rest=null;
function tick(){const w=active();const rb=$("rest");if(!w||!rest){rb.hidden=true}else{const left=Math.round((rest.until-Date.now())/1000),a=Math.abs(left);rb.hidden=false;rb.classList.toggle("over",left<=0);$("restT").textContent=(left<0?"+":"")+Math.floor(a/60)+":"+pad(a%60);$("restL").textContent=left<=0?"Pause vorbei – weiter geht’s!":rest.label;if(left<=0&&!rest.buzz){rest.buzz=1;try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}if(left<-300)rest=null}
  if(!w)return;const s=Math.floor((Date.now()-w.start)/1000);$("clock").textContent=(s>=3600?Math.floor(s/3600)+":"+pad(Math.floor(s/60)%60):Math.floor(s/60))+":"+pad(s%60)}
setInterval(tick,1000);
function start(rows,name){const t=new Date(),id="w"+t.getTime();saveW({id,date:dstr(t),start:t.getTime(),end:null,name:name||"",items:(rows||[]).map(r=>({m:r[0],sets:[],plan:{s:r[1],r:r[2],rir:r[3],p:r[4],v:r[5]||""}}))});render()}

/* ---------- Verlauf ---------- */
function renderHist(){
  const L=list().filter(w=>w.end);
  $("hist").innerHTML=L.length?L.map(w=>{const min=Math.round((w.end-w.start)/60000),ns=w.items.reduce((a,b)=>a+b.sets.length,0);
    return `<details class="card wk"><summary><div><h3>${esc(fmtD(w.date))}</h3><div class="sub">${w.name?esc(w.name)+" · ":""}${min} min · ${w.items.length} Übungen · ${ns} Sätze</div></div><div class="dots">${w.items.map(it=>`<i style="--c:${(GROUPS[M(it.m).g]||GROUPS.bauch)[1]}"></i>`).join("")}</div></summary>
    <ul>${w.items.map(it=>{const m=M(it.m);return `<li><b>${esc(m.n)}</b>: ${it.sets.length?esc(it.sets.map(s=>setTxt(m.t,s)).join(", ")):"keine Sätze"}</li>`}).join("")}</ul>
    <div style="margin-top:10px"><button data-del="${esc(w.id)}">Training löschen</button> <span data-ask="${esc(w.id)}" hidden>Sicher? <button data-delyes="${esc(w.id)}">Ja, löschen</button></span></div></details>`}).join("")
    :`<div class="card empty" style="margin-top:12px">Noch keine abgeschlossenen Trainings. Starte dein erstes unter „Training“.</div>`;
}

/* ---------- Fortschritt ---------- */
let progSel="",ro=null;
function renderProg(){
  const used=[...new Set(list().flatMap(w=>w.items.filter(i=>i.sets.length).map(i=>i.m)))];
  if(!used.length){$("progPick").hidden=true;$("progBody").innerHTML=`<div class="empty">Sobald du Sätze eingetragen hast, siehst du hier, wie du stärker wirst.</div>`;return}
  $("progPick").hidden=false;if(!used.includes(progSel))progSel=used[0];
  $("progPick").innerHTML=used.map(id=>`<option value="${esc(id)}" ${id===progSel?"selected":""}>${esc(M(id).n)}</option>`).join("");
  const m=M(progSel),key=m.t==="z"?"sec":"kg",unit=m.t==="z"?"s":"kg";
  const pts=list().slice().reverse().map(w=>{const it=w.items.find(i=>i.m===progSel);if(!it||!it.sets.length)return null;const best=it.sets.reduce((a,b)=>(+b[key]||0)>(+a[key]||0)?b:a);return{d:w.date,v:+best[key]||0,r:best.r,n:it.sets.length,vol:it.sets.reduce((a,s)=>a+(+s.kg||0)*(+s.r||0),0)}}).filter(Boolean);
  const first=pts[0].v,mx=Math.max(...pts.map(p=>p.v)),last=pts[pts.length-1].v,diff=Math.round((last-first)*10)/10;
  $("progBody").innerHTML=`<div class="pr"><div class="stat"><b>${last}<small style="font-size:.45em"> ${unit}</small></b><span>zuletzt</span></div><div class="stat"><b>${mx}<small style="font-size:.45em"> ${unit}</small></b><span>Bestwert</span></div><div class="stat"><b>${diff>=0?"+":""}${diff}</b><span>seit dem ersten Mal</span></div></div>
   <div class="fig"><svg id="chart" role="img" aria-label="Verlauf ${esc(m.n)}"></svg></div>
   <table><thead><tr><th>Datum</th><th class="n">Bester Satz</th><th class="n">Sätze</th>${m.t==="k"?'<th class="n">Volumen</th>':""}</tr></thead><tbody>${pts.slice().reverse().map(p=>`<tr><td>${esc(fmtD(p.d))}</td><td class="n">${p.v} ${unit}${m.t==="k"?" × "+esc(p.r):""}</td><td class="n">${p.n}</td>${m.t==="k"?`<td class="n">${Math.round(p.vol)} kg</td>`:""}</tr>`).join("")}</tbody></table>`;
  const s=$("chart"),col=(GROUPS[m.g]||GROUPS.bauch)[1];
  const draw=()=>{const W=s.clientWidth,H=s.clientHeight;if(!W)return;const L=40,R=14,T=14,B=30,lo=Math.min(...pts.map(p=>p.v))*.9,hi=mx*1.05||1;
    const x=i=>pts.length<2?(L+W-R)/2:L+i*(W-L-R)/(pts.length-1),y=v=>T+(H-T-B)*(1-(v-lo)/((hi-lo)||1));
    let g="";for(let k=0;k<=3;k++){const v=lo+(hi-lo)*k/3;g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity=".12"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end">${Math.round(v)}</text>`}
    const step=Math.ceil(pts.length/(W<520?3:6));pts.forEach((p,i)=>{if(i%step===0||i===pts.length-1)g+=`<text x="${x(i)}" y="${H-8}" text-anchor="middle">${p.d.slice(8)}.${p.d.slice(5,7)}.</text>`});
    g+=`<polyline fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round" points="${pts.map((p,i)=>x(i)+","+y(p.v)).join(" ")}"/>`;
    g+=pts.map((p,i)=>`<circle cx="${x(i)}" cy="${y(p.v)}" r="5" fill="${col}"><title>${p.v} ${unit}</title></circle>`).join("");s.innerHTML=g};
  if(ro)ro.disconnect();ro=new ResizeObserver(draw);ro.observe(s);
}

/* ---------- Geräte ---------- */
function renderMach(){
  if(!$("nmGrp").options.length)$("nmGrp").innerHTML=Object.entries(GROUPS).map(([g,[n]])=>`<option value="${g}">${n}</option>`).join("");
  $("mlist").innerHTML=Object.entries(GROUPS).map(([g,[n,c]])=>`<div class="mg" style="--c:${c}"><h3><i></i>${n}</h3><div class="mlist">${machines().filter(m=>m.g===g).map(m=>`<div class="m">${pic(m)}<div><b>${esc(m.n)}</b><small>${m.t==="z"?"Sekunden":"Gewicht + Wdh."}${m.own?" · selbst hinzugefügt":""}</small>${m.tip?`<p>${esc(m.tip)}</p>`:""}${phBtns(m)}</div>${m.own?`<button class="x" data-dm="${esc(m.id)}" aria-label="Gerät entfernen">✕</button>`:"<span></span>"}</div>`).join("")}</div></div>`).join("");
}

/* ---------- Navigation & Events ---------- */
const VIEWS=["heute","verlauf","fortschritt","geraete"];
const view=()=>{const h=location.hash.slice(1);return VIEWS.includes(h)?h:"heute"};
function render(){
  const v=view();VIEWS.forEach(n=>$("v-"+n).classList.toggle("on",n===v));
  document.querySelectorAll("nav a").forEach(a=>{if(a.getAttribute("href")==="#"+v)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  const w=active();$("noActive").hidden=!!w;$("active").hidden=!w;
  if(v==="heute"){w?renderActive(w):renderHome();tick()}
  if(v==="verlauf")renderHist();if(v==="fortschritt")renderProg();if(v==="geraete")renderMach();
}
addEventListener("hashchange",render);
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const w=active();
  if(b.dataset.t!==undefined){const t=TPL[+b.dataset.t];start(t[2],t[0])}
  if(b.id==="startEmpty")start([],"");
  if(b.id==="exAdd"&&w){const id=$("exPick").value;if(id&&!w.items.some(i=>i.m===id)){w.items.push({m:id,sets:[]});saveW(w);render()}}
  if(b.dataset.rm!==undefined&&w){w.items.splice(+b.dataset.rm,1);saveW(w);render()}
  if(b.dataset.as!==undefined&&w){const i=+b.dataset.as,it=w.items[i],m=M(it.m),a=parseFloat($("a"+i).value);
    if(m.t==="z"){if(a>0)it.sets.push({sec:a})}else{const r=parseInt($("b"+i).value);if(r>0)it.sets.push({kg:isNaN(a)?0:a,r})}
    const pm=it.plan&&+it.plan.p||0;if(pm&&!(it.sets.length>=it.plan.s&&i===w.items.length-1)){rest={until:Date.now()+pm*60000,label:it.sets.length>=it.plan.s?"danach nächste Übung":"danach Satz "+(it.sets.length+1)+" "+M(it.m).n,buzz:0}}
    saveW(w);render();if($("a"+i))$("a"+i).focus()}
  if(b.dataset.ds&&w){const[i,j]=b.dataset.ds.split(":").map(Number);w.items[i].sets.splice(j,1);saveW(w);render()}
  if(b.id==="finish"&&w){rest=null;w.items=w.items.filter(i=>i.sets.length);w.end=Date.now();if(w.items.length)saveW(w);else saveW(w,1);location.hash="#verlauf";render()}
  if(b.id==="restSkip"){rest=null;tick()}
  if(b.id==="discard")$("discardAsk").hidden=false;
  if(b.id==="discardNo")$("discardAsk").hidden=true;
  if(b.id==="discardYes"&&w){$("discardAsk").hidden=true;saveW(w,1);render()}
  if(b.dataset.del)document.querySelector(`[data-ask="${CSS.escape(b.dataset.del)}"]`).hidden=false;
  if(b.dataset.delyes){const x=S.workouts[b.dataset.delyes];if(x){saveW(x,1);render()}}
  if(b.dataset.dm){S.settings.custom=S.settings.custom.filter(m=>m.id!==b.dataset.dm);saveSettings();$("exPick").innerHTML="";render()}
  if(b.id==="nmAdd"){const n=$("nmName").value.trim();if(!n)return $("nmName").focus();S.settings.custom=(S.settings.custom||[]).concat({id:"c"+Date.now(),n:n.slice(0,60),g:$("nmGrp").value,t:$("nmType").value});$("nmName").value="";saveSettings();$("exPick").innerHTML="";render()}
  if(b.dataset.ph){phFor=b.dataset.ph;$("photoIn").value="";$("photoIn").click()}
  if(b.dataset.phdel){delete S.photos[b.dataset.phdel];lsPh();Store.savePhoto(b.dataset.phdel,null);render()}
  if(b.dataset.zoom){$("zoomImg").src=S.photos[b.dataset.zoom]||DEFPH[b.dataset.zoom]||"";$("zoomCap").textContent=M(b.dataset.zoom).n;$("zoom").hidden=false;$("zoomClose").focus()}
  if(b.id==="zoomClose"){$("zoom").hidden=true}
  if(b.id==="loginBtn")Store.login().catch(err=>{$("loginErr").textContent="Anmeldung hat nicht geklappt: "+(err&&err.code||"Fehler")});
  if(b.id==="logout")Store.logout();
});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&/^[ab]\d+$/.test(e.target.id||"")){document.querySelector(`[data-as="${e.target.id.slice(1)}"]`).click()}if(e.key==="Enter"&&e.target.id==="nmName")$("nmAdd").click()});
$("photoIn").addEventListener("change",async e=>{const f=e.target.files&&e.target.files[0],id=phFor;if(!f||!id)return;try{const url=await shrink(f);S.photos[id]=url;lsPh();Store.savePhoto(id,url);render()}catch(err){$("sync").textContent="Foto konnte nicht gelesen werden"}});
$("zoom").addEventListener("click",e=>{if(e.target.id==="zoom")$("zoom").hidden=true});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("zoom").hidden=true});
$("goalSel").addEventListener("change",e=>{S.settings.goal=+e.target.value;saveSettings();render()});
$("progPick").addEventListener("change",e=>{progSel=e.target.value;renderProg()});

render();
Store.start({
  status:t=>{$("sync").textContent=t},
  auth:st=>{$("login").hidden=st!=="out";$("logout").hidden=st!=="in";if(st==="out"){S.workouts={};render()}},
  w:(map,keepIds)=>{for(const id in tmr)if(S.workouts[id]&&!map[id])map[id]=S.workouts[id];if(keepIds)for(const id of keepIds){if(S.workouts[id])map[id]=S.workouts[id];else delete map[id]}S.workouts=map;lsSave();render()},
  p:map=>{S.photos=map;lsPh();render()},
  s:o=>{S.settings={goal:o.goal||3,custom:Array.isArray(o.custom)?o.custom:[]};lsSave();render()}
});
}
