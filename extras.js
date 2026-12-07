/* Extras for the Fount (GCSE Sociology): arcade games, Rare Find, the escape room, 12-mark practice,
   exam skills, mock papers and parent mode. Loaded by index.html straight after the home page appears.
   It shares the page's globals (G, DATA, TOPICS, helpers), so it must load after index.html's main script. */
DATA.forEach(d=>{ const w=(window.FOUNT_WHY||{})[d.id]; if(w && !d.why){ d.why=w; d.whyAuto=1; } });   // explanations for every card (content.js)
/* ---- arcade (the modes list, game of the day, arc state and bosses are in index.html) ---- */
function bestLabel(k){
  const st=G.st, dd=G.daily[today()];
  return k==="blitz" ? (st.blitz?`Best: ${st.blitz.toLocaleString()} points`:"No score yet")
    : k==="surv" ? (st.surv?`Best: ${st.surv} questions`:"No score yet")
    : k==="boss" ? `${Object.values(G.bosses).filter(b=>b.won).length}/${Object.keys(BOSSES).length} bosses defeated`
    : k==="exam" ? (st.exam?`Best: ${st.exam}/10`:"No score yet")
    : k==="terms" ? (st.terms?`Best: ${st.terms}/30 points`:"No score yet")
    : k==="maths" ? (st.mathsBest?`Best: ${st.mathsBest}/10`:"No score yet")
    : k==="sleigh" ? (G.st.sleighBest ? `Best: ${G.st.sleighBest} presents` : "Deliver as many as you can")
    : k==="escape" ? (G.esc && G.esc.k===escWeek().key && G.esc.done ? `Escaped in ${mmss(G.esc.time)} · new room Monday` : G.esc && G.esc.k===escWeek().key && G.esc.i ? `${G.esc.i}/5 locks open · clock running` : `Room #${escWeek().n}: ${escRoom().name}`)
    : k==="rare" ? (G.rare && G.rare.k===rareRound().key && G.rare.done ? `Done: ${rareMetres(G.rare).toLocaleString()} m · next round ${rareRound().next}` : G.rare && G.rare.k===rareRound().key && G.rare.res.length ? `Round #${rareRound().n} in progress` : `Round #${rareRound().n} is ready`)
    : k==="psychle" ? (G.psychle&&G.psychle[today()]&&G.psychle[today()].done ? (G.psychle[today()].won?`Done today: ${G.psychle[today()].g.length}/6 ✓`:"Done today: X/6") : `Sociodle #${psyNo()} is ready`)
    : k==="swipe" ? (Object.keys(G.st.swipe||{}).length?`Best: ${Math.max(...Object.values(G.st.swipe))}`:"No score yet")
    : k==="which" ? (G.st.whichBest?`Best: ${G.st.whichBest}/40`:"No score yet")
    : k==="match" ? ((st.mtBest||{}).mixed?`Mixed fastest: ${st.mtBest.mixed}s`:st.matchBest?`Fastest: ${st.matchBest}s`:"No time yet")
    : k==="flaw" ? (st.flawBest?`Best: ${st.flawBest}/16`:"No score yet")
    : k==="order" ? (st.orderBest?`Best: ${st.orderBest}/18`:"No score yet")
    : k==="lab" ? (Object.keys(st.lab||{}).length?`${Object.keys(st.lab).length}/4 experiments tried`:"4 experiments to try")
    : NX_BEST[k] ? (st[NX_BEST[k]]?`Best: ${st[NX_BEST[k]]}/${NX_ROUNDS[k]*NX_PTS[k]}`:"No score yet")
    : k==="fix" ? (mistakeCount()?`${mistakeCount()} mistake${mistakeCount()===1?"":"s"} to fix`:"Nothing to fix right now 🎉")
    : dd&&dd.done ? `Done today: ${dd.score}/10 ✓` : "Ready to play";
}
function renderArcade(){
  const area=$("#arcArea");
  if(arc.phase==="menu"){
    const dd=G.daily[today()], n=pool().length;
    const gm0=MODES[gotd()];
    area.innerHTML=`<div class="gotd-bar"><span class="gotd-ico">🌟</span><div><b>Game of the day: ${gm0.icon} ${esc(gm0.name)}</b><span>Double XP on every answer and the end-of-game bonus, today only. A new game tomorrow!</span></div><button class="btn" id="gotdGo">Play</button></div>
      ${(()=>{ const nx=nextUnlocks(); const off=TOPICS.filter(t=>NOT_YET.has(t.key)); return off.length?`<p class="arc-note year-note">🎮 <b>${YEAR_NAME(YR)} games</b> only use topics you've been taught. ${nx.length?`Coming up: ${nx.map(([k,d])=>`${esc(TMAP[k].name)} (${niceDate(d)})`).join(", ")}.`:""} Flashcards have every topic.</p>`:""; })()}
      <div class="modes">${Object.entries(MODES).filter(([k,m])=>!m.dec || isDecember()).map(([k,m])=>{
      const lockMsg=modeLock(k), dis = !!lockMsg || ((k==="blitz"||k==="surv") && !n) || (k==="fix" && !mistakeCount());
      const g=k===gotd();
      const tag = g ? `<span class="new gotd-tag">🌟 Game of the day · ${m.hot?"4× XP":"2× XP"}</span>` : k==="daily"&&!(dd&&dd.done) ? '<span class="new">NEW</span>' : m.hot ? `<span class="new" style="background:#9A6324">${m.hot}</span>` : "";
      return `<button class="mode ${k==="exam"?"featured":""} ${g?"gotd":""}" style="--c:${m.c}" data-mode="${k}" ${dis?"disabled":""}>${tag}<span class="mi">${m.icon}</span><h3>${m.name}</h3><p>${lockMsg?"🔒 "+esc(lockMsg):m.desc}</p><span class="best">${lockMsg?"":bestLabel(k)}</span></button>`; }).join("")}</div>
      <p class="arc-note">Blitz, Survival and Key Terms use the topics you've selected above${n?` (${n} questions)`:". Pick at least one"}. Wrong answers go into your still-learning pile. Press A, B, C or D (or 1–4) to answer quickly.</p>`;
    area.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>startArc(b.dataset.mode));
    $("#gotdGo").onclick=()=>startArc(gotd());
    return;
  }
  if(arc.phase==="bossmenu"){
    area.innerHTML=`<div class="arc-top"><span class="big">🐉 Boss Battles</span><span class="spacer"></span><button class="btn ghost" id="arcMenu" style="padding:7px 14px">Back</button></div>
      <div class="modes">${TOPICS.filter(t=>taught(t.key)).map(t=>{ const B=BOSSES[t.key], r=G.bosses[t.key]||{}; return `<button class="mode bosscard" style="--c:${t.c}" data-boss="${esc(t.key)}">${r.won?`<span class="new" style="background:${r.flawless?"#E0A100":"#1C8A5E"};animation:none">${r.flawless?"👑 Flawless":"✓ Defeated"}</span>`:""}<span class="mi">${B.icon}</span><h3>${esc(B.name)}</h3><p>Boss of ${esc(t.name)}</p><span class="best">${r.won?`Beaten ${r.wins} time${r.wins>1?"s":""}${r.hardWon?" · 🔥 Hard mode beaten":""}`:r.tries?`Best: ${BOSS_HP-r.bestHp}/${BOSS_HP} damage`:"Undefeated"}</span>${r.won?`<span class="hardbtn" role="button" tabindex="0" data-hard="${esc(t.key)}">🔥 ${r.hardWon?"Hard mode again":"Rematch on hard mode"}</span>`:""}</button>`; }).join("")}</div>
      <p class="arc-note">Bosses use your hardest cards first: still learning, then not yet known. Beat a boss without losing a life for a 👑.</p>`;
    $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
    area.querySelectorAll("[data-boss]").forEach(b=>b.onclick=e=>{ const hd=e.target.closest("[data-hard]"); startBoss(b.dataset.boss, !!hd); });
    return;
  }
  if(arc.phase==="play"){
    const d=arc.items[arc.i], t=TMAP[d.t]||TMAP.RM, m=MODES[arc.mode];
    const right = arc.mode==="blitz" ? `<span>Score</span><span class="big" id="arcScore">${arc.score.toLocaleString()}</span>`
      : arc.mode==="surv" ? `<span class="hearts" aria-label="${arc.lives} lives left">${"❤️".repeat(arc.lives)}${"🖤".repeat(3-arc.lives)}</span><span class="big">${arc.right}</span>`
      : arc.mode==="terms" ? `<span>Points</span><span class="big">${arc.score}</span><span class="big">${arc.i+1}/10</span>`
      : `<span>Question</span><span class="big">${arc.i+1}/10</span>`;
    const timed = arc.mode==="blitz"||arc.mode==="surv"||arc.mode==="boss";
    const B=BOSSES[arc.boss], bt=TMAP[arc.boss];
    const top = arc.mode==="boss" ? `<div class="bossbar" style="--c:${bt?bt.c:"#B91C1C"}"><div class="boss-ico" id="bossIco">${B.icon}</div><div class="boss-info"><b>${esc(B.name)}</b><div class="hp"><i id="hpFill" style="width:${arc.hp/bossMax()*100}%"></i></div><span class="muted" id="hpTxt">${arc.hp}/${bossMax()} HP${arc.hard?' · <b style="color:#E0533D">🔥 HARD MODE</b>':""}</span><div class="boss-say" id="bossSay"></div></div><div class="boss-side"><span class="hearts" aria-label="${arc.lives} lives left">${"❤️".repeat(arc.lives)}${"🖤".repeat(3-arc.lives)}</span><span class="big" id="arcTime"></span></div></div><div class="timebar" id="tb"><i id="tbFill"></i></div>`
      : `<div class="arc-top"><span class="big">${m.icon} ${m.name}</span><span class="spacer"></span>${right}${timed?`<span class="big" id="arcTime" style="min-width:2.2em;text-align:right"></span>`:""}</div>
      ${timed?`<div class="timebar" id="tb"><i id="tbFill"></i></div>`:`<div class="progressline"><i style="width:${arc.i*10}%"></i></div>`}`;
    const quit=`<p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">${arc.mode==="daily"?"Stop (counts as your go)":"End game"}</button></p>`;
    if(arc.mode==="terms"){
      area.innerHTML=top+`<div class="quiz-q" style="--c:${t.c}"><div class="tag">${esc(t.name)} <span class="muted">Fill the gap</span></div>
        <div class="def">${esc(d.def)}</div>
        <div class="blanks" id="blanks" aria-hidden="true">${blanksHTML(d)}</div>
        <label for="gapIn" class="muted" style="display:block;margin:4px 0 6px;font-size:15px">Type the key term</label>
        <input id="gapIn" class="search gapin" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go">
        <div id="gapFb" class="gapfb" aria-live="polite"></div>
        <div class="card-actions" id="gapActs"><button class="btn ghost" id="gapHint">Hint<kbd>?</kbd></button><button class="btn ghost" id="gapSkip">I don't know</button><button class="btn" id="gapGo">Check<kbd>Enter</kbd></button></div><div class="rep-row">${repBtnHTML(d.id,4)}</div></div>`+quit;
      const inp=$("#gapIn"); inp.focus({preventScroll:true});
      inp.onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); gapCheck(); } else if(e.key==="?"){ e.preventDefault(); gapHint(); } };
      $("#gapGo").onclick=gapCheck; $("#gapHint").onclick=gapHint; $("#gapSkip").onclick=()=>gapDone(false);
    } else {
      area.innerHTML=top+`<div class="quiz-q" style="--c:${t.c}"><div class="tag">${esc(t.name)}${d.t==="Exam skills"&&arc.mode!=="exam"?' <span class="goldtag">Bonus: exam skills</span>':""}</div>${scHTML(d)}<div class="q ${d.sc?"has-sc":""}">${esc(d.q)}</div>
        <div class="opts">${arc.cur.opts.map((o,i)=>`<button class="opt" data-i="${i}"><span class="k">${"ABCDEF"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div><div class="rep-row">${repBtnHTML(d.id,3)}</div></div>`+quit;
      area.querySelectorAll(".opt").forEach(b=>b.onclick=()=>arcPick(+b.dataset.i));
    }
    $("#arcQuit").onclick=()=>{ arc.quit=true; arcFinish(); };
    arcTick();
    return;
  }
  // done
  const m=MODES[arc.mode], missed=arc.log.filter(x=>!x.ok);
  let head="", extra="";
  if(arc.mode==="blitz") head=`<p class="score">${arc.score.toLocaleString()}</p><p class="muted">${arc.right} right in 60 seconds</p>`;
  if(arc.mode==="surv") head=`<p class="score">${arc.right}</p><p class="muted">questions survived</p>`;
  if(arc.mode==="exam"||arc.mode==="maths") head=`<p class="score">${arc.right}/10</p>`;
  if(arc.mode==="fix") head=`<p class="score">${arc.right}/${arc.items.length}</p><p class="muted">${mistakeCount()?`${mistakeCount()} mistake${mistakeCount()===1?"":"s"} still in your bank. Each needs two correct answers in a row.`:"Your mistakes bank is empty! 🎉"}</p>`;
  if(arc.mode==="terms") head=`<p class="score">${arc.score}/30</p><p class="muted">${arc.right} of 10 terms correct</p>`;
  if(arc.mode==="daily"){
    const dd=G.daily[today()];
    head=`<p class="score">${dd.score}/10</p><p class="muted">Daily 10 #${dailyNo()} · ${fmtTime(dd.time)}</p>`;
    extra=`<div class="share" id="shareTxt">${esc(shareText())}</div><br>${boxReady()?'<button class="btn" id="boxGo">🎁 Open your mystery box</button> ':""}<button class="btn ghost" id="copyShare">Copy result</button> ${navigator.share?'<button class="btn ghost" id="nativeShare">Share…</button> ':""}`;
  }
  if(arc.mode==="boss"){ const B=BOSSES[arc.boss], win=arc.hp<=0;
    head = win ? `<div class="boss-ico big">${B.icon}</div><p class="score" style="font-size:48px">Victory!</p><p class="muted">You defeated ${esc(B.name)}${arc.hard?" on 🔥 hard mode":""}${arc.lives===3?" without losing a life 👑":` with ${arc.lives} li${arc.lives>1?"ves":"fe"} left`}.</p>`
      : `<div class="boss-ico big" style="filter:grayscale(.2)">${B.icon}</div><p class="score" style="font-size:48px">Defeated</p><p class="muted">${esc(B.name)} survived with ${arc.hp}/${bossMax()} HP${arc.hard?" on hard mode":""}. “${esc(bossLine(B))}”</p>`; }
  area.innerHTML=`<div class="empty">${arc.best?`<div class="newbest">${arc.mode==="boss"?(arc.hard?"🔥 HARD MODE CLEARED":"⚔️ BOSS DEFEATED"):"🏆 NEW PERSONAL BEST"}</div>`:""}${arc.mode==="boss"?"":`<h3>${m.icon} ${m.name} over</h3>`}${head}
    <p style="margin-top:10px">+${arc.xp} XP earned${arc.mode==="daily"?". Next Daily 10 in "+untilMidnight()+".":""}</p>${extra}
    ${arc.mode!=="daily"?`<button class="btn" id="arcAgain">${arc.mode==="boss"?(arc.hp<=0?"Fight again":"Rematch"):"Play again"}</button> `:""}${arc.mode==="boss"&&arc.hp<=0&&!arc.hard?`<button class="btn" id="arcHard" style="background:#E0533D;border-color:#E0533D">🔥 Rematch on hard mode</button> `:""}<button class="btn ghost" id="arcMenu">${arc.mode==="boss"?"All bosses":"Arcade menu"}</button>
    ${missed.length?`<ul class="results" style="margin-top:22px"><li style="padding-left:14px;background:none;border:0"><b>Learn from these:</b></li>${missed.slice(0,20).map(x=>{const d=x.item;return `<li class="no">${d.sc?`<div class="ans" style="margin:0 0 4px">${esc(d.sc)}</div>`:""}<b>${esc(d.def?"_____: "+d.def:d.q)}</b><div class="ans">${esc(d.def?d.term:d.a)}</div>${whyHTML(BY_ID[d.id]||d)}</li>`}).join("")}</ul>`:""}</div>`;
  const a=$("#arcAgain"); if(a) a.onclick=()=>arc.mode==="boss"?startBoss(arc.boss, arc.hard):startArc(arc.mode);
  const hb=$("#arcHard"); if(hb) hb.onclick=()=>startBoss(arc.boss, true);
  $("#arcMenu").onclick=()=>{ arc.phase = arc.mode==="boss" ? "bossmenu" : "menu"; renderArcade(); };
  const c=$("#copyShare"); if(c) c.onclick=()=>{ navigator.clipboard && navigator.clipboard.writeText(shareText()).then(()=>{ c.textContent="Copied ✓"; }).catch(()=>{}); };
  const ns=$("#nativeShare"); if(ns) ns.onclick=()=>{ navigator.share({text:shareText()}).catch(()=>{}); };
  const bg=$("#boxGo"); if(bg) bg.onclick=()=>{ openBox(); bg.remove(); };
}
function fmtTime(ms){ const s=Math.round(ms/1000); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); }
function untilMidnight(){ const n=new Date(), m=new Date(n); m.setHours(24,0,0,0); const h=Math.floor((m-n)/36e5), mi=Math.floor((m-n)%36e5/6e4); return h?`${h}h ${mi}m`:`${mi}m`; }
/** Share card: one emoji per question, the topic's emoji if right and ❌ if wrong, in two rows of five. */
const TOPIC_EMOJI={"Key concepts":"🧩","Theories":"🏛️","RM":"🔬","Families":"👪","Family roles":"⚖️","Education":"🏫","Crime":"🕶️","Stratification":"🎩","Exam skills":"📝"};
function shareText(){ const dd=G.daily[today()], e=dd.log.map((ok,i)=>ok?(TOPIC_EMOJI[(dd.items[i]||{}).t]||"⭐"):"❌");
  return `Fount Daily 10 #${dailyNo()}\n${e.slice(0,5).join("")}\n${e.slice(5,10).join("")}\n${dd.score}/10${dd.score===10?" 🏆":""} · ${fmtTime(dd.time)}`; }
const slim = d => ({id:d.id, t:d.t, q:d.q, a:d.a, sc:d.sc, def:d.def, term:d.term});
function streamItem(){
  if(arc.mode==="boss"){ if(arc.boss==="RM" && Math.random()<.4) return genRM(Math.random); if(arc.bi>=arc.base.length){ arc.base=shuffle(arc.base); arc.bi=0; } return arc.base[arc.bi++]; }
  const r=Math.random();
  if(r<.18) return pickR(EXAM_ITEMS(),Math.random);   // exam skills pushed into every game
  if(r<.26 && taught("RM")) return genRM(Math.random);
  if(!arc.base.length) return taught("RM") ? genRM(Math.random) : shuffle(EXAM_ITEMS())[0];
  if(arc.bi>=arc.base.length){ arc.base=shuffle(arc.base); arc.bi=0; }
  return arc.base[arc.bi++];
}
function startBoss(key, hard=false){
  if(stageInfo().locked.has(key)){ toast("🔒",`${TMAP[key].name} is locked for now`,`Get every topic to ${Math.round(stageInfo().cap*100)}% known to unlock it, then come back for the boss.`,true); return; }
  clearInterval(arc.timer);
  const order=d=>status(d.id)==="l"?0:status(d.id)===""?1:2;
  Object.assign(arc,{mode:"boss", boss:key, hard, phase:"play", i:0, score:0, right:0, lives:3, hp:hard?HARD_HP:BOSS_HP, log:[], xp:0, best:false, locked:false, t0:Date.now(), items:[], bi:0, rng:Math.random});
  arc.base=shuffle(DATA.filter(d=>d.t===key)).sort((a,b)=>order(a)-order(b));
  resetCombo(); arc.timer=setInterval(arcTick,100);
  arcNewQ(); renderArcade(); arcToTop();
}
function arcToTop(){ const a=$("#arcArea"), r=a.getBoundingClientRect(), hud=$("#hud").getBoundingClientRect().bottom; if(r.top<hud+8 || r.top>innerHeight*.5) scrollTo({top:scrollY+r.top-hud-12, behavior:reduced()?"auto":"smooth"}); }
function startArc(mode){ anPlay("arcade:"+mode); try{ pmNote({game:mode}); }catch(e){}
  if(mode==="lab" && !modeLock(mode)) return labMenu();
  if(NX_BUILD[mode] && !modeLock(mode)) return nxStart(mode);
  if(modeLock(mode)){ toast("🔒",`${MODES[mode].name} isn't in your games yet`, modeLock(mode), true); return; }
  if(mode==="flaw"||mode==="order") return gmStart(mode);
  if(mode==="match") return mtStart();
  if(mode==="swipe") return swStart();
  if(mode==="which") return wsStart();
  if(mode==="psychle") return psyStart();
  if(mode==="rare") return rareStart();
  if(mode==="escape") return escStart();
  if(mode==="sleigh") return isDecember() ? sleighStart() : undefined;
  if(mode==="boss"){ clearInterval(arc.timer); arc.phase="bossmenu"; arc.mode="boss"; renderArcade(); arcToTop(); return; }
  if(mode==="daily"){
    const dd=G.daily[today()];
    if(dd && (dd.done || dd.started)){ if(!dd.done){ dd.done=true; save(); } arc.mode="daily"; arc.phase="done"; arc.xp=0; arc.best=false; arc.log=(dd.items||[]).map((it,i)=>({item:it, ok:dd.log[i]})); renderArcade(); return; }
  }
  clearInterval(arc.timer);
  Object.assign(arc,{mode, phase:"play", i:0, score:0, right:0, lives:3, log:[], xp:0, best:false, locked:false, t0:Date.now(), items:[], base:[], bi:0});
  resetCombo();
  if(mode==="daily"){
    const rng=rngFrom("daily-"+today()), core=DATA.filter(d=>d.id<5000 && taught(d.t) && !heldItem(d.t, d.q+" "+d.a));
    const items=taught("RM") ? shuffleR(core,rng).slice(0,6).concat(shuffleR(EXAM_ITEMS(),rng).slice(0,2), [genRM(rng,"maths"), genRM(rng,"rm")]) : shuffleR(core,rng).slice(0,7).concat(shuffleR(EXAM_ITEMS(),rng).slice(0,3));
    { const L=stageInfo().locked; if(L.size){ const used=new Set(items.map(x=>x.id)), spare=shuffleR(core.filter(d=>!L.has(d.t) && !used.has(d.id)), rngFrom("daily-spare-"+today()));
        for(let i=0;i<items.length;i++) if(items[i] && L.has(items[i].t) && spare.length) items[i]=spare.shift(); } }   // locked topics stay locked, even in the Daily 10
    arc.items=shuffleR(items,rng); arc.rng=rng;
    G.daily[today()]={started:true, done:false, score:0, time:0, log:[], items:arc.items.map(slim)}; save();
  } else if(mode==="exam"){
    arc.items=taught("RM") ? shuffle(shuffle(EXAM_ITEMS()).slice(0,6).concat([genRM(Math.random,"rm"),genRM(Math.random,"rm"),genRM(Math.random,"rm"),genRM(Math.random,"maths")])) : shuffle(EXAM_ITEMS()).slice(0,10); arc.rng=Math.random;
  } else if(mode==="maths"){
    arc.items=Array.from({length:10},(_,i)=>genRM(Math.random, i<7?"maths":"rm")); arc.items=shuffle(arc.items); arc.rng=Math.random;
  } else if(mode==="fix"){
    const ok=unlockedNow(); arc.items=shuffle(DATA.filter(d=>G.mistakes[d.id]!==undefined && gameOK(d) && ok(d))).slice(0,10); arc.rng=Math.random;
    if(!arc.items.length){ arc.phase="menu"; renderArcade(); return; }
  } else if(mode==="terms"){
    const s=new Set(store.sel), L=stageInfo().locked; let p=TERMS.filter(x=>s.has(x.t) && taught(x.t) && !L.has(x.t) && !heldItem(x.t, x.term+" "+x.def)); if(p.length<10) p=TERMS.filter(x=>taught(x.t) && !L.has(x.t));
    arc.items=shuffle(p).slice(0,10);
  } else {
    const ok=unlockedNow(); arc.base=shuffle(pool().filter(gameOK)); if(!arc.base.length) arc.base=shuffle(DATA.filter(d=>d.id<5000 && gameOK(d) && ok(d))); arc.rng=Math.random;
    if(mode==="blitz") arc.end=Date.now()+60000;
    arc.timer=setInterval(arcTick,100);
  }
  arcNewQ(); renderArcade(); arcToTop();
}
function arcNewQ(){
  if(arc.i>=arc.items.length) arc.items.push(streamItem());
  const d=arc.items[arc.i];
  arc.cur = arc.mode==="terms" ? null : mcFor(d, arc.rng||Math.random);
  arc.locked=false; arc.tries=0; arc.hints=0;
  if(arc.mode==="surv") arc.qEnd=Date.now()+12000;
  if(arc.mode==="boss") arc.qEnd=Date.now()+bossSecs();
}
function arcTick(){
  if(arc.phase!=="play" || !(arc.mode==="blitz"||arc.mode==="surv"||arc.mode==="boss")) return;
  const now=Date.now(), left = arc.mode==="blitz" ? arc.end-now : arc.qEnd-now, total = arc.mode==="blitz"?60000:arc.mode==="boss"?bossSecs():12000;
  const f=$("#tbFill"), tm=$("#arcTime"), tb=$("#tb");
  if(f && !arc.locked){ f.style.width=Math.max(0,left/total*100)+"%"; tb.classList.toggle("low", left<(arc.mode==="blitz"?10000:4000)); }
  if(tm && !arc.locked) tm.textContent=Math.max(0,Math.ceil(left/1000))+"s";
  if(arc.mode==="blitz" && left<=0) return arcFinish();
  if((arc.mode==="surv"||arc.mode==="boss") && left<=0 && !arc.locked) arcPick(-1);
}
function logResult(d, ok, el){
  arc.log.push({item:d, ok});
  if(d.id) trackMistake(d.id, ok);
  if(arc.mode==="daily"){ const dd=G.daily[today()]; if(dd){ dd.log=arc.items.map((x,j)=>arc.log[j]?arc.log[j].ok:false); dd.score=dd.log.filter(Boolean).length; dd.time=Date.now()-arc.t0; } }
  if(ok && d.kind==="maths") G.st.maths++;
  if(ok && d.t==="Exam skills") G.st.examR++;
  arc.xp += answer({ok, el, mode:"arcade", x2: arc.mode==="exam" || (d.t==="Exam skills"), topic:d.t, boss:arc.mode==="boss"});
  if(ok) arc.right++;
  if(!ok && d.id && status(d.id)!=="k") mark(d.id,"l");
}
function arcPick(i){
  if(arc.locked || arc.phase!=="play") return;
  arc.locked=true;
  const d=arc.items[arc.i], ok=i===arc.cur.correct, btns=[...document.querySelectorAll(".opt")];
  btns.forEach((b,j)=>{ b.disabled=true; if(j===arc.cur.correct) b.classList.add("right"); else if(j===i) b.classList.add("wrong"); else b.classList.add("dim"); });
  logResult(d, ok, btns[i]||btns[arc.cur.correct]);
  if(ok && arc.mode==="boss"){ const dmg=comboMult()>1?2:1; arc.hp=Math.max(0,arc.hp-dmg); const f=$("#hpFill"), tx=$("#hpTxt"), ic=$("#bossIco"); if(f) f.style.width=(arc.hp/bossMax()*100)+"%"; if(tx) tx.textContent=`${arc.hp}/${bossMax()} HP${arc.hard?" · 🔥 HARD MODE":""}`; if(ic){ ic.classList.remove("hit"); void ic.offsetWidth; ic.classList.add("hit"); } floater(dmg>1?"CRITICAL! −2 HP":"−1 HP", ic, dmg>1?"big":""); }
  if(ok){ if(arc.mode==="blitz"){ arc.score+=Math.round(100*comboMult()); const s=$("#arcScore"); if(s) s.textContent=arc.score.toLocaleString(); } }
  else {
    if(arc.mode==="blitz"){ arc.end-=3000; floater("−3s", $("#arcTime"), "meh"); }
    if(arc.mode==="surv"||arc.mode==="boss") arc.lives--;
    if(arc.mode==="boss"){ const say=$("#bossSay"); if(say) say.textContent=`“${bossLine(BOSSES[arc.boss])}”`; const a=$("#arcArea"); a.classList.remove("hurt"); void a.offsetWidth; a.classList.add("hurt"); const hs=document.querySelector(".bossbar .hearts"); if(hs) hs.textContent="❤️".repeat(Math.max(0,arc.lives))+"🖤".repeat(3-Math.max(0,arc.lives)); }
    if(i===-1) floater("Time's up!", btns[arc.cur.correct], "meh");
  }
  const full=BY_ID[d.id]; if(!ok){ const qq=document.querySelector("#arcArea .quiz-q"); if(qq) qq.insertAdjacentHTML("beforeend", full ? mcExplainHTML(full, i>=0 ? arc.cur.opts[i] : "") : `<div class="why" style="background:var(--good-bg)"><b>✓ Answer:</b> ${esc(arc.cur.opts[arc.cur.correct])}</div>`); }
  if(ok && full && full.why && arc.mode!=="blitz"){ const qq=document.querySelector("#arcArea .quiz-q"); if(qq) qq.insertAdjacentHTML("beforeend", whyHTML(full)); }   // explain right answers too (not in Blitz: the clock is running)
  const wait = ok ? (full && full.why && arc.mode!=="blitz" ? 1800 : 380) : arc.mode==="blitz" ? 1600 : 2800;   // time to read the explanation (Blitz keeps it short: the clock is running)
  setTimeout(arcAdvance, wait);
}
function arcAdvance(){
  if(arc.phase!=="play") return;
  arc.i++;
  if(((arc.mode==="surv"||arc.mode==="boss") && arc.lives<=0) || (ROUND10[arc.mode] && arc.i>=10) || (arc.mode==="fix" && arc.i>=arc.items.length) || (arc.mode==="boss" && arc.hp<=0)) return arcFinish();
  if(arc.mode==="blitz" && arc.end<=Date.now()) return arcFinish();
  arcNewQ(); renderArcade();
}
/* gap-fill handlers */
function blanksHTML(d){ let li=0; return d.term.split("").map(ch=>{ if(/\s/.test(ch)) return '<span class="gapsp"></span>'; if(!/[a-z0-9]/i.test(ch)) return `<span class="gapch">${esc(ch)}</span>`; const show=li++<arc.hints; return `<span class="gapbox ${show?"on":""}">${show?esc(ch.toUpperCase()):""}</span>`; }).join(""); }
function gapHint(){ if(arc.locked) return; const d=arc.items[arc.i], letters=d.term.replace(/[^a-z0-9]/gi,"").length; if(arc.hints>=letters-1) return; arc.hints++; $("#blanks").innerHTML=blanksHTML(d); $("#gapIn").focus(); sfx("tick"); }
function gapCheck(){
  if(arc.locked) return; const inp=$("#gapIn"), d=arc.items[arc.i];
  if(!inp.value.trim()){ inp.focus(); return; }
  if(normT(inp.value)==="pavlov") setTimeout(()=>foundScroll("pavlov"),900);
  if(termMatch(inp.value,d)) return gapDone(true);
  arc.tries++;
  if(arc.tries>=2) return gapDone(false);
  inp.classList.remove("shake"); void inp.offsetWidth; inp.classList.add("shake");
  $("#gapFb").innerHTML=`<span style="color:var(--warn)">Not quite. One more go, or take a hint.</span>`; sfx("no"); inp.select();
}
function gapDone(ok){
  if(arc.locked) return; arc.locked=true;
  const d=arc.items[arc.i], pts = ok ? Math.max(1,3-arc.hints) : 0;
  arc.score+=pts;
  arc.hints=99; $("#blanks").innerHTML=blanksHTML(d);
  $("#gapIn").disabled=true;
  $("#gapFb").innerHTML = ok ? `<b style="color:var(--good)">✓ ${esc(d.term)}</b> · +${pts} point${pts>1?"s":""}` : `<b style="color:var(--warn)">The answer is: ${esc(d.term)}</b>`;
  logResult(d, ok, $("#gapGo"));
  $("#gapActs").innerHTML=`<button class="btn" id="gapNext">${arc.i>=9?"See results":"Next"}<kbd>Enter</kbd></button>`;
  const nx=$("#gapNext"); nx.focus({preventScroll:true}); nx.onclick=arcAdvance;
  if(ok) setTimeout(()=>{ if(arc.phase==="play" && $("#gapNext")===nx) arcAdvance(); }, 1100);
}
function arcFinish(){
  if(arc.phase!=="play") return;
  clearInterval(arc.timer); arc.phase="done"; arc.best=false; track("game_finish", `${arc.mode==="boss"?"boss "+arc.boss:arc.mode}: ${arc.right} right${arc.quit?" (ended early)":""}`);
  let bonus=0; const st=G.st;
  if(arc.mode==="blitz"){ bonus=arc.right*2; if(arc.score>st.blitz && arc.score>0){ st.blitz=arc.score; arc.best=true; } if(arc.right>st.blitzR) st.blitzR=arc.right; }
  if(arc.mode==="surv"){ bonus=arc.right*3; if(arc.right>st.surv && arc.right>0){ st.surv=arc.right; arc.best=true; } }
  const fin=!arc.quit && arc.right>0; arc.quit=false;
  if(arc.mode==="exam"){ bonus=(fin?20:0)+arc.right*6; if(arc.right>st.exam){ st.exam=arc.right; arc.best=true; } }
  if(arc.mode==="maths"){ bonus=(fin?10:0)+arc.right*4; if(arc.right>st.mathsBest){ st.mathsBest=arc.right; arc.best=true; } }
  if(arc.mode==="boss"){
    const win=arc.hp<=0, flaw=win&&arc.lives===3, r=G.bosses[arc.boss]||{tries:0,wins:0,bestHp:BOSS_HP};
    r.tries++; r.bestHp=Math.min(r.bestHp,arc.hp);
    if(win) addCoins(25);
    if(win && arc.hard){ if(!r.hardWon) arc.best=true; r.hardWon=true; G.st.hardWins=(G.st.hardWins||0)+1; }
    else if(win){ if(!r.won) arc.best=true; r.won=true; r.wins=(r.wins||0)+1; if(flaw){ if(!r.flawless) arc.best=true; r.flawless=true; } }
    G.bosses[arc.boss]=r; bonus = win ? (arc.hard?200:100)+(flaw?50:0) : arc.right*3;
    if(win){ G.st.bossWins=(G.st.bossWins||0)+1; if(flaw) G.st.flawless=(G.st.flawless||0)+1; }
  }
  if(arc.mode==="fix"){ bonus=arc.right*3; }
  if(arc.mode==="terms"){ bonus=(fin?10:0)+arc.score*2; if(arc.score>st.terms){ st.terms=arc.score; arc.best=true; } }
  if(arc.mode==="daily"){
    const log=arc.items.map((x,i)=>arc.log[i]?arc.log[i].ok:false), score=log.filter(Boolean).length;
    G.daily[today()]={started:true, done:true, score, time:Date.now()-arc.t0, log, items:arc.items.map(slim)};
    arc.log=arc.items.map((x,i)=>({item:x, ok:log[i]}));
    bonus=(fin?30:0)+score*5; if(score===10) bonus+=50;   // no base bonus for opening it and quitting
  }
  if(Date.now()-arc.t0<5000) G.flags.ragequit=1;
  if(arc.mode==="blitz" && arc.score===450) G.flags.shock450=1;
  if(arc.mode==="boss"){ const win=arc.hp<=0;
    if(win && arc.lives===1) G.flags.comeback=1;
    if(!win && arc.lives<=0 && arc.log.length<=3) G.flags.ouch=1;
    if(win){ const t=today(); G.bossDays={[t]:[...new Set([...(G.bossDays[t]||[]), arc.boss])]}; if(G.bossDays[t].length>=3) G.flags.bossrush=1; } }
  bonus*=gotdMult(); arc.xp+=bonus; addXP(bonus,false); checkPal();
  if(arc.best || (arc.mode==="daily" && G.daily[today()].score>=8)){ confetti(200); sfx("lvl"); }
  checkBadges(); save(); renderArcade();
}


/* ================= SPOT THE FLAW + PUT IT IN ORDER ================= */
// [scenario, flaw, [wrong flaws], fix, [wrong fixes], why]
const FLAWS = [
 ["A sociologist studied attitudes to marriage by interviewing 10 of her own friends.","The sample is small and unrepresentative: only 10 of her friends",["The interviews were too structured","There is no hypothesis","Marriage can't be studied"],"Use a larger random or stratified sample of adults",["Interview the same friends again","Use shorter questions","Only ask married people"],"Her friends are likely to share her background and views, so the findings can't be generalised."],
 ["A researcher studied domestic violence by asking victims to fill in a questionnaire handed out at the police station.","Victims may not answer honestly, and those who never report to police are missed",["The sample is too big","Questionnaires take too long to analyse","It is a covert study"],"Use a confidential victim survey or sensitive unstructured interviews with support in place",["Ask the abusers instead","Make the questionnaire longer","Read out the answers publicly"],"Many victims never contact the police, and a police setting may make them unwilling to disclose."],
 ["To study gangs, a researcher handed out a postal questionnaire to addresses in an area with high crime.","Gang members are hard to reach and unlikely to reply honestly to a questionnaire",["The questionnaire is too cheap","It produces qualitative data","There is no sampling frame needed"],"Use snowball sampling and participant observation or unstructured interviews",["Post the questionnaire twice","Use a random sample of the whole country","Ask only police officers"],"Low response rates and dishonest answers would make the data invalid."],
 ["A researcher secretly joined a group of shoplifters and took part in thefts to gain their trust.","It is unethical and illegal: no informed consent and the researcher is committing crimes",["The sample is too large","The data is quantitative","It lacks validity because people act naturally"],"Use overt observation or interviews with offenders who give informed consent",["Join a bigger group","Steal more expensive items","Publish their names"],"Covert research involving crime puts the researcher and others at risk and breaks ethical guidelines."],
 ["A study of housework asked couples one closed question: 'Do you share housework equally? Yes or No'.","It lacks depth and validity: 'equally' means different things to different people",["The sample is too representative","It is too time-consuming","It uses qualitative data"],"Use time-use diaries or semi-structured interviews to measure who actually does what",["Add a 'maybe' option only","Ask only the husbands","Use the same question in another country"],"Oakley showed men who 'help' occasionally may be counted as sharing, so a yes/no question exaggerates equality."],
 ["A researcher used official crime statistics alone to argue that crime has fallen by 20%.","Official statistics miss the dark figure of crime and can be affected by police recording practices",["Statistics are qualitative","The sample is too small","Official statistics are primary data"],"Compare the figures with victim surveys such as the CSEW (triangulation)",["Use statistics from one year only","Ask the police to guess","Ignore unreported crime"],"A fall in recorded crime might reflect fewer reports or recording changes, not less crime."],
 ["A teacher studied whether setting affects behaviour by observing her own classes and telling pupils what she was looking for.","Observer bias and the Hawthorne effect: pupils know the aim and she is not neutral",["The sample is random","It is a secondary source","There is no data"],"Use a neutral observer and don't reveal the exact aim (while still getting consent)",["Tell pupils the aim twice","Observe for only one lesson","Only observe top sets"],"Pupils may change behaviour because they know what is being studied, and she may see what she expects."],
 ["To study the impact of divorce on children, a researcher did a one-off questionnaire with 8-year-olds about their feelings.","Young children may not understand the questions and it only gives a snapshot",["The sample is too old","It produces too much data","It is a longitudinal study"],"Use a longitudinal study with age-appropriate interviews and parental consent",["Use longer words","Only ask the parents' lawyers","Survey adults about their childhood only"],"The effects of divorce change over time, and a single questionnaire can't capture this or be sure the children understood."],
 ["A survey on attitudes to the police was carried out online using a link shared on one social media page.","A voluntary sample from one page is biased and unrepresentative",["It is too expensive","It uses unstructured interviews","It is covert"],"Use a stratified random sample drawn from the electoral roll",["Share it on the same page again","Only accept the first 10 replies","Ask people who already like the police"],"People who follow one page and choose to reply may have strong or similar views."],
 ["A study claimed 'working-class parents don't care about education' after counting how few attended parents' evening.","It assumes a reason without evidence: attendance may reflect work shifts, cost or confidence",["The sample is too representative","The data is qualitative","It is unethical"],"Use interviews to find out parents' reasons and attitudes",["Count attendance for another year","Only study middle-class parents","Use content analysis of school menus"],"Quantitative counts alone can't explain meanings, so the conclusion lacks validity."],
 ["A researcher asked men in a busy pub 'You don't think women should be paid less, do you?'","It is a leading question, and the setting encourages social desirability",["The sample is random","It is an open question","It is secondary data"],"Use neutral wording in a private, anonymous questionnaire",["Ask louder","Only ask the bar staff","Ask the same question to women only"],"Wording pushes respondents towards an answer, so responses don't reflect true views."],
 ["A study of Year 11 achievement used results from one private girls' school to make claims about all UK pupils.","The sample is unrepresentative: one private, single-sex school",["It uses too much data","It is a longitudinal study","It lacks reliability because it can't be repeated"],"Use a stratified sample of state and private, mixed and single-sex schools",["Use two years from the same school","Only include high achievers","Ask the head teacher"],"Pupils at one private girls' school differ in class and gender from the national population."],
 ["A researcher published interview transcripts from a small village using the real names of the women who described their family lives.","It breaks confidentiality and anonymity",["The sample is too big","The data is quantitative","There is no aim"],"Use pseudonyms and remove identifying details",["Add their addresses","Only use first names","Interview fewer women"],"Participants could be identified and harmed, which breaks ethical guidelines."],
 ["To find how much crime young people commit, a researcher asked teenagers to name their crimes face to face in front of their teachers.","Teenagers are unlikely to admit crimes in front of authority figures, so data lacks validity",["The sample is random","It is a victim survey","It uses official statistics"],"Use an anonymous self-report questionnaire completed privately",["Have the head teacher ask instead","Make it a group discussion","Use a smaller sample"],"Fear of punishment leads to under-reporting, so the true level of offending is hidden."],
];

// [title, steps in order]
const ORDERS = [
 ["The steps of research design",["Review the existing literature","Develop a research aim or hypothesis","Choose the research method","Carry out a pilot study","Select the sample","Collect the data","Analyse the data","Evaluate the project"]],
 ["Willmott and Young's stages of the family",["Pre-industrial family: a unit of production","Early industrial family: wider family gives support","Symmetrical family: more equal, home-centred","Stratified diffusion: changes spread from middle to working class"]],
 ["Key changes in UK divorce law",["Before 1857: divorce needs an Act of Parliament","1923: grounds equalised for men and women","1949: legal aid makes divorce affordable","1969: Divorce Reform Act ('irretrievable breakdown')","1984: can divorce after one year of marriage","2022: no-fault divorce comes into effect"]],
 ["The history of UK schooling",["1870 Forster Act: state elementary schools","1944 Butler Act: free secondary education and the 11+","1965: comprehensive schools introduced","1988 Education Reform Act: marketisation and league tables","2000s: academies introduced","2010s: free schools set up"]],
 ["How labelling leads to a deviant career",["A person commits an act","Others notice and publicly label it deviant","The label becomes a master status","The person is excluded and treated differently","They join a deviant subculture","The self-fulfilling prophecy: further deviance"]],
 ["Marx's view of how capitalism will end",["The bourgeoisie exploit the proletariat","The petty bourgeoisie sink into a growing, poorer proletariat","The proletariat become aware of their exploitation","Revolution overthrows the bourgeoisie","A classless, communist society"]],
 ["Writing a 12-mark answer",["Introduction: define key terms and set out the argument","Paragraph for the statement (PEEL)","Evaluate the 'for' paragraph","Paragraph against the statement (PEEL)","Evaluate the 'against' paragraph","Conclusion: how far sociologists agree"]],
 ["A PEEL paragraph",["Point","Evidence or example","Explanation","Link back to the question"]],
 ["Deviancy amplification",["Media exaggerate an event","A group is defined as folk devils","Moral panic and public concern","Police and courts crack down","More deviance is detected and reported","The media report even more"]],
 ["Stanley Cohen's mods and rockers",["Minor scuffles in Brighton on a bank holiday","Newspapers report riots and violence","Mods and rockers labelled as folk devils","Moral panic and calls for action","More police at seaside resorts","More arrests, 'proving' the problem"]],
 ["Hall's 'Policing the Crisis'",["Capitalism faces an economic crisis","Media report a rise in muggings","Black youths are scapegoated","More police target Black communities","More arrests confirm the stereotype","Attention is diverted from the crisis"]],
 ["Carlen: how women's deals break down",["Women are promised the class deal and the gender deal for conforming","Poverty, time in care or addiction mean the rewards never come","They feel they have nothing to lose","Crime becomes a rational choice"]],
 ["Feudalism, from top to bottom",["The king","Nobles","Knights","Peasants (serfs)"]],
 ["The caste system, from highest to lowest",["Brahmins (priests, teachers)","Kshatriyas (soldiers, landowners)","Vaishyas (merchants, traders)","Shudras (servants, manual workers)","Dalits (outcasts)"]],
 ["Townsend's poverty research",["Choose indicators of deprivation (diet, fuel, housing, activities)","Questionnaires to over 2,000 households","Score each household on the deprivation index","Compare with the state's measure of poverty","Conclude over 22% were in relative poverty"]],
 ["The tripartite system",["1944: the Butler Act creates three types of secondary school","Pupils take the 11+ at the end of primary school","Results decide the school: grammar, technical or secondary modern","1965: councils are asked to switch to comprehensives"]],
 ["Merton's strain theory",["Society sets a shared goal: material success (the American Dream)","Legitimate means, like good jobs, are blocked for some people","The gap between goals and means creates strain (anomie)","People adapt: some turn to innovation, such as theft"]],
];

const gm = {kind:null, items:[], i:0, step:0, score:0, max:0, picked:[], wrongs:0, xp:0, log:[], locked:false};
function gmStart(kind){ anPlay(kind);
  clearInterval(arc.timer); arc.phase="game"; arc.mode=kind;
  Object.assign(gm,{kind, i:0, step:0, score:0, picked:[], wrongs:0, xp:0, log:[], locked:false});
  if(kind==="flaw"){ gm.items=shuffle(FLAWS).slice(0,8).map(f=>({f, o1:shuffle([f[1],...f[2]]), o2:shuffle([f[3],...f[4]])})); gm.max=16; }
  else { gm.items=shuffle(ORDERS).slice(0,6).map(o=>({o, pool:shuffle(o[1].map((s,i)=>({s,i})))})); gm.max=gm.items.reduce((a)=>a+3,0); }
  resetCombo(); gmRender(); arcToTop();
}
function gmTop(){ const m=MODES[gm.kind]; return `<div class="arc-top"><span class="big">${m.icon} ${m.name}</span><span class="spacer"></span><span>Points</span><span class="big">${gm.score}</span><span class="big">${gm.i+1}/${gm.items.length}</span></div><div class="progressline"><i style="width:${gm.i/gm.items.length*100}%"></i></div>`; }
function gmRender(){
  const area=$("#arcArea"), quit=`<p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">End game</button></p>`;
  if(gm.i>=gm.items.length) return gmFinish();
  const it=gm.items[gm.i];
  if(gm.kind==="flaw"){
    const f=it.f, opts=gm.step===0?it.o1:it.o2;
    area.innerHTML=gmTop()+`<div class="quiz-q" style="--c:#9A6324"><div class="tag">🔍 Spot the flaw <span class="muted">Step ${gm.step+1} of 2</span></div><div class="sc">${esc(f[0])}</div>
      <div class="q has-sc">${gm.step===0?"What is the main flaw in this study?":`Flaw: <i>${esc(f[1])}</i>. What is the best fix?`}</div>
      <div class="opts">${opts.map((o,i)=>`<button class="opt" data-i="${i}"><span class="k">${"ABCDEF"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div><div id="gmFb" class="gapfb" aria-live="polite"></div></div>`+quit;
    area.querySelectorAll(".opt").forEach(b=>b.onclick=()=>gmPick(+b.dataset.i));
  } else {
    const o=it.o, n=o[1].length;
    area.innerHTML=gmTop()+`<div class="quiz-q" style="--c:#9A6324"><div class="tag">🔢 Put it in order <span class="muted">Tap the steps in the right order · ${3-Math.min(3,gm.wrongs)} point${3-gm.wrongs===1?"":"s"} left</span></div><div class="q">${esc(o[0])}</div>
      <ol class="ord-done">${gm.picked.map(i=>`<li>${esc(o[1][i])}</li>`).join("")}${Array.from({length:n-gm.picked.length},()=>'<li class="ord-empty"></li>').join("")}</ol>
      <div class="ord-pool">${it.pool.filter(p=>!gm.picked.includes(p.i)).map(p=>`<button class="opt ord-step" draggable="true" data-s="${p.i}"><span class="ord-grip" aria-hidden="true">⠿</span><span>${esc(p.s)}</span></button>`).join("")}</div>
      <p class="muted ord-tip">Tap the steps in order, or drag them into the next empty slot.</p><div id="gmFb" class="gapfb" aria-live="polite"></div></div>`+quit;
    area.querySelectorAll("[data-s]").forEach(b=>{ b.onclick=()=>gmOrder(+b.dataset.s, b);
      b.ondragstart=e=>{ e.dataTransfer.setData("text/plain", b.dataset.s); e.dataTransfer.effectAllowed="move"; b.classList.add("dragging"); };
      b.ondragend=()=>{ b.classList.remove("dragging"); document.querySelectorAll(".ord-done li").forEach(l=>l.classList.remove("over")); }; });
    const slot=document.querySelector(".ord-done .ord-empty"), list=document.querySelector(".ord-done");
    if(list){ list.ondragover=e=>{ e.preventDefault(); if(slot) slot.classList.add("over"); };
      list.ondragleave=e=>{ if(!list.contains(e.relatedTarget) && slot) slot.classList.remove("over"); };
      list.ondrop=e=>{ e.preventDefault(); const s=e.dataTransfer.getData("text/plain"); const btn=document.querySelector(`[data-s="${s}"]`); if(btn) gmOrder(+s, btn); }; }
  }
  $("#arcQuit").onclick=()=>{ gm.quit=true; gmFinish(); };
}
function gmPick(i){
  if(gm.locked) return; gm.locked=true;
  const it=gm.items[gm.i], f=it.f, opts=gm.step===0?it.o1:it.o2, right=gm.step===0?f[1]:f[3], ok=opts[i]===right, btns=[...document.querySelectorAll(".opt")];
  btns.forEach((b,j)=>{ b.disabled=true; if(opts[j]===right) b.classList.add("right"); else if(j===i) b.classList.add("wrong"); else b.classList.add("dim"); });
  if(ok) gm.score++;
  gm.xp+=answer({ok, el:btns[i], mode:"arcade", topic:"Exam skills"});
  if(gm.step===1){ $("#gmFb").innerHTML=`<span class="muted">💡 ${esc(f[5])}</span>`; gm.log.push({t:f[0], ok:ok&&gm.stepOk, ans:`${f[1]} → ${f[3]}`}); }
  gm.stepOk = gm.step===0 ? ok : gm.stepOk;
  setTimeout(()=>{ gm.locked=false; if(gm.step===0){ gm.step=1; } else { gm.step=0; gm.i++; } gmRender(); }, gm.step===1 ? (ok?1600:2600) : (ok?500:1300));
}
function gmOrder(s, btn){
  if(gm.locked) return;
  const it=gm.items[gm.i], next=gm.picked.length;
  if(s===next){ gm.picked.push(s); sfx("tick");
    if(gm.picked.length===it.o[1].length){ gm.locked=true; const pts=Math.max(0,3-gm.wrongs), ok=pts>0; gm.score+=pts;
      gm.log.push({t:it.o[0], ok:pts===3, ans:it.o[1].join(" → ")});
      gm.xp+=answer({ok, el:btn, mode:"arcade", topic:"Exam skills"});
      gmRender(); $("#gmFb").innerHTML=`<b style="color:var(--good)">✓ ${pts}/3 points</b>`;
      setTimeout(()=>{ gm.locked=false; gm.i++; gm.picked=[]; gm.wrongs=0; gmRender(); }, 1400); return; }
    gmRender();
  } else { gm.wrongs++; sfx("no"); btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake","wrong"); setTimeout(()=>btn.classList.remove("wrong"),500);
    const fb=$("#gmFb"); if(fb) fb.innerHTML=`<span style="color:var(--warn)">Not that one yet.</span>`; const tg=document.querySelector(".quiz-q .tag .muted"); if(tg) tg.textContent=`Tap the steps in the right order · ${Math.max(0,3-gm.wrongs)} point${3-gm.wrongs===1?"":"s"} left`; }
}
document.addEventListener("keydown",e=>{
  if(e.target.matches("input,textarea") || e.metaKey||e.ctrlKey||e.altKey) return;
  const oi=optKey(e.key); if(oi<0) return;
  if(arc.phase==="game" && gm.kind==="flaw" && document.querySelector(`.opt[data-i="${oi}"]`)){ e.preventDefault(); gmPick(oi); }
  else if(arc.phase==="which" && document.querySelector(`[data-ws="${oi}"]:not(:disabled)`)){ e.preventDefault(); wsPick(oi, document.querySelector(`[data-ws="${oi}"]`)); }
});
function gmFinish(){
  if(arc.phase!=="game") return; arc.phase="gdone"; track("game_finish", `${gm.kind}: ${gm.score}${gm.quit?" (ended early)":""}`);
  const key=gm.kind==="flaw"?"flawBest":"orderBest", best=gm.score>(G.st[key]||0);
  if(best) G.st[key]=gm.score;
  const fin=!gm.quit && gm.score>0; gm.quit=false; const bonus=((fin?10:0)+gm.score*3)*2*gotdMult(); gm.xp+=bonus; addXP(bonus,false);
  if(best && gm.score>0){ confetti(150); sfx("lvl"); }
  checkBadges(); save();
  const m=MODES[gm.kind], missed=gm.log.filter(x=>!x.ok);
  $("#arcArea").innerHTML=`<div class="empty">${best&&gm.score>0?'<div class="newbest">🏆 NEW PERSONAL BEST</div>':""}<h3>${m.icon} ${m.name} over</h3><p class="score">${gm.score}/${gm.max}</p>
    <p style="margin-top:10px">+${gm.xp} XP earned (2× exam skills XP)</p><button class="btn" id="arcAgain">Play again</button> <button class="btn ghost" id="arcMenu">Arcade menu</button>
    ${missed.length?`<ul class="results" style="margin-top:22px"><li style="padding-left:14px;background:none;border:0"><b>Learn from these:</b></li>${missed.map(x=>`<li class="no"><b>${esc(x.t)}</b><div class="ans">${esc(x.ans)}</div></li>`).join("")}</ul>`:""}</div>`;
  $("#arcAgain").onclick=()=>gmStart(gm.kind);
  $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
}

/* ================= STUDY MATCHER ================= */
// [study, aim, procedure, finding, conclusion]
const STUDY_FACTS = [
 ["Murdock","To find out whether the nuclear family exists in every society","Studied 250 societies using existing anthropological evidence","Some form of nuclear family existed in every society, performing four functions","The nuclear family is a universal institution with sexual, reproductive, economic and educational functions"],
 ["Parsons","To explain the functions of the modern nuclear family","Theoretical analysis of how the family has changed since industrialisation","The family has lost functions to other institutions but keeps two key ones","The nuclear family is vital for primary socialisation and stabilising adult personalities"],
 ["Rapoport and Rapoport","To describe how UK family life was changing","Analysed family patterns in the UK in 1982","The nuclear family was no longer the main type: they found five types of diversity","Diversity shows freedom and choice, and there is no single 'right' family"],
 ["Zaretsky","To explain how the family supports capitalism","Historical analysis of family life since the early 19th century","The family moved from a unit of production to a separate private sphere","The family serves capitalism through unpaid labour, reproducing workers, inheritance and consumption"],
 ["Delphy and Leonard","To show how women are exploited within the family","Feminist analysis of housework and family hierarchy","Women do most unpaid housework and men make the important decisions","The family is patriarchal and economically exploits women"],
 ["Oakley","To study women's experience of housework and the conventional family","Interviews with housewives in London","70% were dissatisfied, disliked housework most and worked 77 hours a week","The conventional family is patriarchal and women carry a dual burden"],
 ["Willmott and Young","To trace how family life developed from pre-industrial times","Historical research and social surveys with nearly 2,000 people in London","Roles were becoming more shared, with more leisure at home","The family is becoming symmetrical, spreading through stratified diffusion"],
 ["Bowles and Gintis","To see how schooling prepares pupils for work","Studied 237 New York high school students plus other research","Schools rewarded obedience and gave lower grades to creative, independent pupils","The correspondence principle: school produces an obedient workforce for capitalism"],
 ["Willis","To understand why working-class kids get working-class jobs","Participant observation and interviews with 12 working-class 'lads'","The lads formed a counter-school culture and rejected school","Their rebellion prepared them for manual jobs, reproducing class inequality"],
 ["Ball (Beachside)","To see how banding affects pupils in a comprehensive","Three years of participant observation in one school","Higher-class pupils were placed in top bands; teacher expectations shaped behaviour","Teacher labelling and banding affect achievement"],
 ["Ball, Bowe and Gewirtz","To study the effects of parental choice and league tables","Research in 15 schools across 3 local education authorities","Schools focused on able pupils and neglected less able and SEN pupils","Marketisation has made education less equal, favouring middle-class parents"],
 ["Halsey","To measure class inequality in education","Longitudinal study of over 8,000 males born 1913–1952","Service-class boys were 11 times more likely to reach university than working-class boys","Class strongly shapes educational opportunities"],
 ["Rosenthal and Jacobson","To test whether teacher expectations affect pupils","Told teachers a random 20% of pupils would 'spurt', then retested IQ a year later","The 'spurters' gained more IQ than other pupils","Teacher expectations create a self-fulfilling prophecy"],
 ["Becker","To explain how deviance is created","Interactionist analysis of how people come to be labelled deviant","Powerful groups label behaviour as deviant; labels become master statuses","Deviance is created by society's reaction, which can lead to deviant careers"],
 ["Merton","To explain why people commit crime in a society with shared goals","Analysis of American society and the American Dream","Blocked legitimate means create strain, leading to five responses","Crime results from the gap between society's goals and the means to reach them"],
 ["Cohen (Albert)","To explain delinquency among working-class boys","Analysis of delinquent gangs","Boys failing at school felt status frustration and formed delinquent subcultures","Non-utilitarian crime gives status that boys can't gain legitimately"],
 ["Heidensohn","To explain why women commit less crime","Feminist analysis of social control of women","Women are controlled at home, in public and at work","Patriarchal control leads to female conformity"],
 ["Carlen","To find out why some working-class women turn to crime","Unstructured interviews with 39 convicted women aged 15–45","Women offended when the class and gender deals broke down","Crime is a rational choice when the rewards of conforming are unavailable"],
 ["Townsend","To measure poverty in the UK","Questionnaires with over 2,000 households using a deprivation index","Over 22% were in poverty, compared to about 6% by the state measure","Poverty should be measured as relative deprivation"],
 ["Devine","To test whether working-class lifestyles had become privatised and individualistic","Intensive interviews with 62 Luton residents linked to Vauxhall","There was still solidarity and lives weren't purely home-centred","There was no 'new working class' as Goldthorpe suggested"],
 ["Davis and Moore","To explain why all societies are stratified","Functionalist theoretical analysis","Important roles need talented people and must offer high rewards","Stratification is functional and inevitable"],
 ["Walby","To explain how patriarchy works in modern society","Feminist theoretical analysis","Patriarchy operates through six structures and has moved from private to public","Men still dominate and exploit women, though changes in the law have reduced patriarchy"],
];
const MT_TYPES = {aim:["🎯","Aims",1], method:["🧪","Procedures",2], find:["📊","Findings",3], conc:["💡","Conclusions",4]};
const MT_MODES = {mixed:["🔀","Mixed","One round each of aims, procedures, findings and conclusions"], aim:["🎯","Aims","Match each study to what it was trying to find out"], method:["🧪","Procedures","Match each study to what the researchers did"], find:["📊","Findings","Match each study to its results"], conc:["💡","Conclusions","Match each study to what it showed"]};
const mt = {mode:"mixed", rounds:[], r:0, sel:null, done:new Set(), wrong:0, t0:0, pen:0, timer:null, xp:0, missed:[], right:[]};
const mtBestKey = m => "mt_"+m;
function mtStart(mode){ anPlay("match:"+mode);
  clearInterval(arc.timer); clearInterval(mt.timer); arc.phase="match"; arc.mode="match";
  if(!mode){ mtMenu(); return; }
  const types = mode==="mixed" ? shuffle(Object.keys(MT_TYPES)) : [mode,mode,mode];
  const used=new Set();
  const rounds=types.map(ty=>{ let pool=shuffle(STUDY_FACTS.filter(s=>!used.has(s[0]))); if(pool.length<5) pool=shuffle(STUDY_FACTS); const pick=pool.slice(0,5); pick.forEach(s=>used.add(s[0])); return {ty, items:pick}; });
  Object.assign(mt,{mode, rounds, r:0, sel:null, done:new Set(), wrong:0, t0:Date.now(), pen:0, xp:0, missed:[]});
  mt.right=shuffle([0,1,2,3,4]); resetCombo();
  mt.timer=setInterval(mtTick,200); mtRender(); arcToTop();
}
function mtMenu(){
  arc.phase="match";
  const best=k=>(G.st.mtBest||{})[k];
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🔗 Study Matcher</span><span class="spacer"></span><button class="btn ghost" id="arcMenu" style="padding:7px 14px">Back</button></div>
    <p class="muted">Match each study to its aim, procedure, finding or conclusion, against the clock. Wrong matches add 5 seconds.</p>
    <div class="modes">${Object.entries(MT_MODES).map(([k,m])=>`<button class="mode" style="--c:#9A6324" data-mt="${k}"><span class="mi">${m[0]}</span><h3>${m[1]}</h3><p>${m[2]}. ${k==="mixed"?"4 rounds":"3 rounds"} of 5.</p><span class="best">${best(k)?`Fastest: ${best(k)}s`:"No time yet"}</span></button>`).join("")}</div>`;
  $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
  document.querySelectorAll("[data-mt]").forEach(b=>b.onclick=()=>mtStart(b.dataset.mt));
}
const mtTime = () => (Date.now()-mt.t0)/1000 + mt.pen;
function mtTick(){ const el=$("#mtTime"); if(!el || arc.phase!=="match"){ clearInterval(mt.timer); return; } el.textContent=mtTime().toFixed(1)+"s"; }
function mtRender(){
  const R=mt.rounds[mt.r], ty=MT_TYPES[R.ty], col=MT_TYPES[R.ty][2], n=mt.rounds.length;
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🔗 ${ty[0]} ${ty[1]}</span><span class="spacer"></span><span class="big">${mt.r+1}/${n}</span><span class="big" id="mtTime">${mtTime().toFixed(1)}s</span></div>
    <div class="progressline"><i style="width:${(mt.r*5+mt.done.size)/(n*5)*100}%"></i></div>
    <p class="muted" style="margin:6px 0 10px">Tap a study, then its <b>${ty[1].toLowerCase().replace(/s$/,"")}</b>. Wrong matches add 5 seconds.</p>
    <div class="mt-grid"><div class="mt-col">${R.items.map((x,i)=>`<button class="opt mt-l ${mt.done.has(i)?"right":""} ${mt.sel===i?"sel":""}" data-l="${i}" ${mt.done.has(i)?"disabled":""}><span>${esc(x[0])}</span></button>`).join("")}</div>
      <div class="mt-col">${mt.right.map(i=>`<button class="opt mt-r ${mt.done.has(i)?"right":""}" data-r="${i}" ${mt.done.has(i)?"disabled":""}><span>${esc(R.items[i][col])}</span></button>`).join("")}</div></div>
    <p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">End game</button></p>`;
  document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{ mt.sel=+b.dataset.l; sfx("tick"); document.querySelectorAll("[data-l]").forEach(z=>z.classList.toggle("sel", z===b)); });
  document.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>mtPick(+b.dataset.r, b));
  $("#arcQuit").onclick=()=>mtFinish(true);
}
function mtPick(i, btn){
  if(mt.sel===null){ btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake"); return; }
  const R=mt.rounds[mt.r], ok=i===mt.sel;
  if(!ok){ const s=R.items[mt.sel]; if(!mt.missed.some(m=>m.s===s && m.ty===R.ty)) mt.missed.push({s, ty:R.ty}); }
  mt.xp+=answer({ok, el:btn, mode:"arcade", topic:"Exam skills"});
  if(ok){ mt.done.add(i); mt.sel=null;
    if(mt.done.size===5){ mt.r++; mt.done=new Set(); mt.right=shuffle([0,1,2,3,4]); if(mt.r>=mt.rounds.length) return mtFinish(false); }
    mtRender();
  } else { mt.wrong++; mt.pen+=5; floater("+5s", btn, "meh"); btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake","wrong"); setTimeout(()=>btn.classList.remove("wrong"),500); }
}
function mtFinish(quit){
  if(arc.phase!=="match") return; clearInterval(mt.timer); arc.phase="mdone";
  const t=Math.round(mtTime()*10)/10; G.st.mtBest=G.st.mtBest||{}; track("game_finish", `match ${mt.mode}: ${quit?"ended early":t+"s"}`);
  const prev=G.st.mtBest[mt.mode], best=!quit && (!prev || t<prev);
  if(best) G.st.mtBest[mt.mode]=t;
  if(!quit && mt.mode!=="mixed" && (!G.st.matchBest || t<G.st.matchBest)) G.st.matchBest=t;
  const pairs=mt.rounds.length*5, bonus=quit?0:Math.max(10, Math.round(pairs*8-t))*2*gotdMult(); mt.xp+=bonus; addXP(bonus,false);
  if(best){ confetti(150); sfx("lvl"); }
  checkBadges(); save();
  const m=MT_MODES[mt.mode];
  $("#arcArea").innerHTML=`<div class="empty">${best?'<div class="newbest">🏆 NEW FASTEST TIME</div>':""}<h3>🔗 Study Matcher: ${m[0]} ${m[1]} ${quit?"stopped":"complete"}</h3><p class="score">${quit?"—":t+"s"}</p>
    <p class="muted">${mt.wrong} wrong match${mt.wrong===1?"":"es"}${G.st.mtBest[mt.mode]?` · Fastest: ${G.st.mtBest[mt.mode]}s`:""}</p><p style="margin-top:10px">+${mt.xp} XP earned (2× exam skills XP)</p>
    <button class="btn" id="arcAgain">Play again</button> <button class="btn ghost" id="mtOther">Other rounds</button> <button class="btn ghost" id="arcMenu">Arcade menu</button>
    ${mt.missed.length?`<ul class="results" style="margin-top:22px"><li style="padding-left:14px;background:none;border:0"><b>Learn from these:</b></li>${mt.missed.map(x=>`<li class="no"><b>${esc(x.s[0])}: ${esc(MT_TYPES[x.ty][1].replace(/s$/,"").toLowerCase())}</b><div class="ans">${esc(x.s[MT_TYPES[x.ty][2]])}</div></li>`).join("")}</ul>`:""}</div>`;
  $("#arcAgain").onclick=()=>mtStart(mt.mode); $("#mtOther").onclick=()=>mtStart(); $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
}

/* ================= SWIPE SORT ================= */
// each deck: [title, left label, right label, [[statement, 0=left|1=right, why], ...]]
const SWIPE = [
 ["Consensus or conflict?","Consensus","Conflict",[
  ["Society is based on shared values that bind people together.",0,"Value consensus: functionalism."],
  ["The bourgeoisie exploit the proletariat to make profit.",1,"Class conflict: Marxism."],
  ["Institutions work together like organs in a body.",0,"The organic analogy: functionalism."],
  ["Patriarchy means men dominate and exploit women.",1,"Feminism is a conflict approach."],
  ["Education creates social cohesion by teaching shared norms.",0,"Durkheim: functionalist consensus."],
  ["School reproduces class inequality through the correspondence principle.",1,"Bowles and Gintis: Marxist conflict."],
  ["Unequal rewards make sure talented people fill important jobs.",0,"Davis and Moore: functionalism."],
  ["The family is a unit of consumption for capitalism.",1,"Zaretsky: Marxist."],
  ["Crime reaffirms boundaries and brings people together.",0,"Durkheim: positive functions of crime."],
  ["The law protects the interests of the ruling class.",1,"Marxist view of law."],
  ["The family stabilises adult personalities like a warm bath.",0,"Parsons: functionalism."],
  ["Housework is unpaid because of a patriarchal relationship.",1,"Delphy and Leonard: feminist."],
 ]],
 ["Qualitative or quantitative?","Qualitative","Quantitative",[
  ["An unstructured interview about someone's experience of divorce.",0,"Words and meanings: qualitative."],
  ["Official statistics on GCSE results.",1,"Numbers: quantitative."],
  ["A diary kept by a lone parent.",0,"A personal document: qualitative."],
  ["A questionnaire with tick-box answers.",1,"Closed questions give numbers."],
  ["Covert participant observation of a gang.",0,"Rich, detailed description."],
  ["The Crime Survey of England and Wales.",1,"A large-scale survey: quantitative."],
  ["Counting how often 'thug' appears in 100 headlines.",1,"Content analysis that counts: quantitative."],
  ["A focus group discussing attitudes to school.",0,"Discussion in words: qualitative."],
  ["The census.",1,"Numerical government data."],
  ["An autobiography.",0,"A life story in words."],
 ]],
 ["Primary or secondary data?","Primary","Secondary",[
  ["Your own questionnaire given to Year 10 pupils.",0,"You collected it first-hand."],
  ["Police-recorded crime figures.",1,"Already collected by others."],
  ["An interview you carry out with a head teacher.",0,"First-hand."],
  ["Newspaper articles.",1,"Existing media: secondary."],
  ["Another sociologist's interviews with prisoners.",1,"Collected by someone else."],
  ["Your observation of a school canteen.",0,"First-hand."],
  ["The census.",1,"Government data that already exists."],
  ["Letters written in the 1940s.",1,"Existing personal documents."],
  ["A focus group you run with parents.",0,"First-hand."],
  ["A pilot study you carry out.",0,"Your own data."],
 ]],
 ["Internal or external factor?","Internal (in school)","External (outside school)",[
  ["Teacher labelling.",0,"Inside school."],
  ["Material deprivation.",1,"Home background: outside school."],
  ["Setting and streaming.",0,"How the school organises pupils."],
  ["Cultural capital.",1,"Passed on by parents at home."],
  ["The hidden curriculum.",0,"Inside school."],
  ["Parents' attitudes to education.",1,"Outside school."],
  ["A counter-school subculture.",0,"Formed within school."],
  ["Overcrowded housing with no quiet place to study.",1,"Outside school."],
  ["An ethnocentric curriculum.",0,"What the school teaches."],
  ["The local job market.",1,"Outside school."],
  ["School ethos.",0,"The school's atmosphere and values."],
  ["Language spoken at home.",1,"Home socialisation."],
 ]],
 ["Formal or informal social control?","Formal","Informal",[
  ["A police officer issues a fine.",0,"An official agency enforcing laws."],
  ["Your friends laugh at your clothes.",1,"Peer disapproval."],
  ["A judge sends someone to prison.",0,"The courts: formal."],
  ["A parent grounds their teenager.",1,"Family: informal."],
  ["A parking ticket for double yellow lines.",0,"Official sanction."],
  ["Neighbours gossip about someone.",1,"Approval and disapproval."],
  ["The government passes a new law.",0,"Formal written rules."],
  ["A religious community shuns a member.",1,"Informal sanction."],
  ["Probation after release from prison.",0,"Part of the CJS."],
  ["A colleague praises you for helping.",1,"Informal positive sanction."],
 ]],
 ["Segregated or joint conjugal roles?","Segregated","Joint",[
  ["He earns the money; she does all the housework.",0,"A clear division of labour."],
  ["They share cooking and cleaning and go out together.",1,"Flexible, shared roles."],
  ["They have separate friends and hobbies.",0,"Separate leisure: segregated."],
  ["Both work and take turns with childcare.",1,"Shared roles."],
  ["She does the washing; he fixes the car, always.",0,"Fixed gender tasks."],
  ["They make big decisions together.",1,"Shared decision-making."],
  ["He goes to the pub with his mates every night while she stays in.",0,"Separate leisure."],
  ["They swap tasks depending on who is free.",1,"Interchangeable roles."],
 ]],
 ["Absolute or relative poverty?","Absolute","Relative",[
  ["Not having enough food to survive.",0,"Below the minimum to live."],
  ["Not being able to afford a school trip most classmates go on.",1,"Below the normal standard of living."],
  ["Having no shelter at all.",0,"A basic need."],
  ["Income below 60% of the median.",1,"The UK's relative measure."],
  ["No access to clean drinking water.",0,"Survival need."],
  ["Not being able to afford birthday presents for your children.",1,"Townsend's relative deprivation."],
  ["Lacking the clothing needed to survive the cold.",0,"Survival need."],
  ["Being unable to have friends round for a meal.",1,"Excluded from normal activities."],
 ]],
];
const sw = {deck:null, items:[], i:0, score:0, wrong:0, end:0, timer:null, xp:0, missed:[], drag:null, locked:false};
function swStart(di){ anPlay("swipe");
  clearInterval(arc.timer); clearInterval(sw.timer); arc.phase="swipe"; arc.mode="swipe";
  if(di===undefined){ swMenu(); return; }
  const d=SWIPE[di];
  Object.assign(sw,{deck:di, items:shuffle(d[3]), i:0, score:0, wrong:0, end:Date.now()+45000, xp:0, missed:[], locked:false});
  resetCombo(); sw.timer=setInterval(swTick,100); swRender(); arcToTop();
}
function swMenu(){
  arc.phase="swipe";
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">👉 Swipe Sort</span><span class="spacer"></span><button class="btn ghost" id="arcMenu" style="padding:7px 14px">Back</button></div>
    <p class="muted">Sort each statement left or right as fast as you can: swipe, tap the buttons or use the ← → keys. 45 seconds. Wrong answers cost a point.</p>
    <div class="modes">${SWIPE.map((d,i)=>d[3].length<SWIPE_MIN?"":`<button class="mode" style="--c:#9A6324" data-sw="${i}"><span class="mi">${["⚖️","🔢","📂","🏫","👮","🏠","💷","🌍","🧩","📈"][i]||"👉"}</span><h3>${esc(d[0])}</h3><p>${esc(d[1])} ← → ${esc(d[2])}</p><span class="best">${(G.st.swipe||{})[i]?`Best: ${G.st.swipe[i]}`:"No score yet"}</span></button>`).join("")}</div>`;
  $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
  document.querySelectorAll("[data-sw]").forEach(b=>b.onclick=()=>swStart(+b.dataset.sw));
}
function swTick(){ const left=sw.end-Date.now(), f=$("#swFill"), t=$("#swTime"); if(arc.phase!=="swipe"||!f){ clearInterval(sw.timer); return; }
  f.style.width=Math.max(0,left/45000*100)+"%"; t.textContent=Math.max(0,Math.ceil(left/1000))+"s"; $("#swTb").classList.toggle("low",left<8000);
  if(left<=0) swFinish(); }
function swRender(){
  if(sw.i>=sw.items.length){ sw.items=sw.items.concat(shuffle(SWIPE[sw.deck][3])); }
  const d=SWIPE[sw.deck], it=sw.items[sw.i];
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">👉 ${esc(d[0])}</span><span class="spacer"></span><span>Score</span><span class="big">${sw.score}</span><span class="big" id="swTime" style="min-width:2.2em;text-align:right"></span></div>
    <div class="timebar" id="swTb"><i id="swFill"></i></div>
    <div class="sw-stage"><div class="sw-card" id="swCard"><p>${esc(it[0])}</p></div><div id="swFb" class="sw-fb" aria-live="polite"></div></div>
    <div class="sw-btns"><button class="btn ghost sw-l" id="swL">← ${esc(d[1])}</button><button class="btn ghost sw-r" id="swR">${esc(d[2])} →</button></div>
    <p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">End game</button></p>`;
  $("#swL").onclick=()=>swPick(0); $("#swR").onclick=()=>swPick(1); $("#arcQuit").onclick=()=>{ sw.quit=true; swFinish(); };
  const c=$("#swCard"); let x0=null, dx=0;
  c.onpointerdown=e=>{ x0=e.clientX; dx=0; c.setPointerCapture(e.pointerId); c.style.transition="none"; };
  c.onpointermove=e=>{ if(x0===null) return; dx=e.clientX-x0; c.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`; c.classList.toggle("tl",dx<-40); c.classList.toggle("tr",dx>40); };
  c.onpointerup=()=>{ if(x0===null) return; x0=null; c.style.transition=""; if(Math.abs(dx)>70) swPick(dx<0?0:1); else { c.style.transform=""; c.classList.remove("tl","tr"); } };
  swTick();
}
function swPick(side){
  if(sw.locked || arc.phase!=="swipe") return; sw.locked=true;
  const it=sw.items[sw.i], ok=it[1]===side, c=$("#swCard");
  c.style.transform=`translateX(${side?400:-400}px) rotate(${side?20:-20}deg)`; c.style.opacity="0";
  if(ok) sw.score++; else { sw.score=Math.max(0,sw.score-1); sw.wrong++; sw.missed.push(it); }
  sw.xp+=answer({ok, el:$(side?"#swR":"#swL"), mode:"arcade", topic:"Exam skills"});
  $("#swFb").innerHTML = ok ? `<b style="color:var(--good)">✓</b>` : `<b style="color:var(--warn)">✗ ${esc(SWIPE[sw.deck][1+it[1]])}: ${esc(it[2])}</b>`;
  setTimeout(()=>{ sw.locked=false; if(arc.phase!=="swipe") return; sw.i++; swRender(); }, ok?260:1500);
}
document.addEventListener("keydown",e=>{ if(arc.phase!=="swipe" || !$("#swCard") || e.target.matches("input,textarea")) return; if(e.key==="ArrowLeft"){ e.preventDefault(); swPick(0); } if(e.key==="ArrowRight"){ e.preventDefault(); swPick(1); } });
function swFinish(){
  if(arc.phase!=="swipe") return; clearInterval(sw.timer); arc.phase="swdone"; track("game_finish", `swipe: ${sw.score}${sw.quit?" (ended early)":""}`);
  G.st.swipe=G.st.swipe||{}; const best=sw.score>(G.st.swipe[sw.deck]||0); if(best) G.st.swipe[sw.deck]=sw.score;
  const fin=!sw.quit && sw.score>0; sw.quit=false; const bonus=((fin?5:0)+sw.score*2)*2*gotdMult(); sw.xp+=bonus; addXP(bonus,false); if(best&&sw.score>0){ confetti(150); sfx("lvl"); }
  checkBadges(); save();
  const d=SWIPE[sw.deck];
  $("#arcArea").innerHTML=`<div class="empty">${best&&sw.score>0?'<div class="newbest">🏆 NEW PERSONAL BEST</div>':""}<h3>👉 ${esc(d[0])}</h3><p class="score">${sw.score}</p><p class="muted">${sw.wrong} wrong · +${sw.xp} XP (2× exam skills XP)</p>
    <button class="btn" id="arcAgain">Play again</button> <button class="btn ghost" id="swOther">Other decks</button> <button class="btn ghost" id="arcMenu">Arcade menu</button>
    ${sw.missed.length?`<ul class="results" style="margin-top:22px"><li style="padding-left:14px;background:none;border:0"><b>Learn from these:</b></li>${sw.missed.map(x=>`<li class="no"><b>${esc(x[0])}</b><div class="ans">${esc(d[1+x[1]])}: ${esc(x[2])}</div></li>`).join("")}</ul>`:""}</div>`;
  $("#arcAgain").onclick=()=>swStart(sw.deck); $("#swOther").onclick=()=>swStart(); $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
}

/* ================= WHICH STUDY? ================= */
const CLUESETS = [
 ["Murdock",["He was a functionalist.","His evidence came from many cultures.","He looked at 250 societies.","He said the nuclear family is universal.","Sexual, reproductive, economic, educational."]],
 ["Parsons",["He was a functionalist.","He said the family has lost some functions.","He also wrote about school as a bridge.","He described instrumental and expressive roles.","The 'warm bath' theory."]],
 ["Rapoport and Rapoport",["They were a married couple.","They wrote in 1982.","They were optimistic about change.","They said there is no 'right' family.","Five types of family diversity."]],
 ["Zaretsky",["He was a Marxist.","He wrote in 1976.","He said the family was once a unit of production.","He criticised Parsons' warm bath.","The family as a unit of consumption."]],
 ["Delphy and Leonard",["They were feminists.","They focused on unpaid work.","They mentioned booking holidays and sending cards.","They described the family as a hierarchy.","Wives are economically exploited by husbands."]],
 ["Oakley",["She was a feminist.","She studied housewives.","She described the 'conventional family'.","She found 70% were dissatisfied.","An average 77-hour working week."]],
 ["Willmott and Young",["They were functionalists.","They studied families in London.","They interviewed nearly 2,000 people.","They described four stages.","The symmetrical family and stratified diffusion."]],
 ["Bowles and Gintis",["They were American Marxists.","They wrote in 1976.","They studied 237 high school students.","Creative pupils got lower grades.","The correspondence principle."]],
 ["Willis",["He was a Marxist.","He used participant observation.","He studied a small group of boys.","They formed a counter-school culture.","The 12 'lads'."]],
 ["Halsey",["He used a longitudinal method.","His sample was over 8,000 males.","They were born between 1913 and 1952.","He compared service class and working class.","11 times more likely to go to university."]],
 ["Rosenthal and Jacobson",["The study took place in California.","It was in an elementary school.","Pupils were selected at random.","Teachers were told some would 'spurt'.","Evidence for the self-fulfilling prophecy."]],
 ["Becker",["He was an interactionist.","He said no act is deviant in itself.","He focused on powerful groups like the police.","He described deviant careers.","Labelling and master status."]],
 ["Merton",["He was a functionalist.","He wrote about American society.","He focused on goals and means.","He identified five responses.","Strain theory and the American Dream."]],
 ["Carlen",["She was a feminist.","She used unstructured interviews.","Her sample was 39 women.","Many had been in care or poverty.","The class deal and the gender deal."]],
 ["Heidensohn",["She was a feminist.","She focused on female conformity.","She described control at home.","Women fear male violence in public.","Women commit less crime because they are controlled more."]],
 ["Townsend",["He studied poverty.","He used questionnaires with over 2,000 households.","He created a deprivation index.","He found over 22% were poor.","Relative deprivation."]],
 ["Devine",["She revisited an earlier study.","It took place in Luton.","She interviewed 62 people.","Many worked at Vauxhall.","No 'new working class'."]],
 ["Walby",["She is a feminist.","She wrote in 1990.","She said patriarchy moved from private to public.","She identified six structures.","Paid work, the household, the state, violence, sexuality and culture."]],
];
const ws = {items:[], i:0, clue:0, score:0, xp:0, locked:false, opts:[], log:[]};
function wsStart(){ anPlay("which-study");
  clearInterval(arc.timer); arc.phase="which"; arc.mode="which";
  Object.assign(ws,{items:shuffle(CLUESETS).slice(0,8), i:0, clue:0, score:0, xp:0, locked:false, log:[]}); resetCombo(); wsNew(); arcToTop();
}
function wsNew(){ const s=ws.items[ws.i]; ws.clue=0; ws.locked=false; ws.opts=shuffle([s[0],...shuffle(CLUESETS.filter(x=>x!==s)).slice(0,5).map(x=>x[0])]); wsRender(); }
function wsRender(){
  const s=ws.items[ws.i], pts=5-ws.clue;
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🕵️ Which Study?</span><span class="spacer"></span><span>Points</span><span class="big">${ws.score}</span><span class="big">${ws.i+1}/8</span></div>
    <div class="progressline"><i style="width:${ws.i/8*100}%"></i></div>
    <div class="quiz-q" style="--c:#9A6324"><div class="tag">Clue ${ws.clue+1} of 5 <span class="muted">· worth ${pts} point${pts===1?"":"s"}</span></div>
      <ol class="ws-clues">${s[1].slice(0,ws.clue+1).map(c=>`<li>${esc(c)}</li>`).join("")}</ol>
      <div class="opts ws-opts">${ws.opts.map((o,i)=>`<button class="opt" data-ws="${i}"><span class="k">${"ABCDEF"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>
      <div class="card-actions"><button class="btn ghost" id="wsMore" ${ws.clue>=4?"disabled":""}>Another clue (−1 point)</button></div><div id="wsFb" class="gapfb" aria-live="polite"></div></div>
    <p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">End game</button></p>`;
  $("#wsMore").onclick=()=>{ if(ws.clue<4){ ws.clue++; sfx("tick"); wsRender(); } };
  document.querySelectorAll("[data-ws]").forEach(b=>b.onclick=()=>wsPick(+b.dataset.ws, b));
  $("#arcQuit").onclick=()=>{ ws.quit=true; wsFinish(); };
}
function wsPick(i, btn){
  if(ws.locked) return;
  const s=ws.items[ws.i], ok=ws.opts[i]===s[0];
  if(!ok && ws.clue<4){ btn.disabled=true; btn.classList.add("wrong"); ws.clue++; sfx("no"); $("#wsFb").innerHTML=`<span style="color:var(--warn)">Not ${esc(ws.opts[i])}. Here's another clue…</span>`;
    setTimeout(()=>{ if(!ws.locked) wsRender(); },900); return; }
  ws.locked=true; const pts=ok?5-ws.clue:0; ws.score+=pts; ws.log.push({s, ok, pts});
  document.querySelectorAll("[data-ws]").forEach((b,j)=>{ b.disabled=true; if(ws.opts[j]===s[0]) b.classList.add("right"); else if(j===i) b.classList.add("wrong"); });
  ws.xp+=answer({ok, el:btn, mode:"arcade", topic:"Exam skills"});
  $("#wsFb").innerHTML = ok ? `<b style="color:var(--good)">✓ ${esc(s[0])} · +${pts}</b>` : `<b style="color:var(--warn)">It was ${esc(s[0])}</b>`;
  setTimeout(()=>{ ws.i++; if(ws.i>=8) wsFinish(); else wsNew(); }, ok?1100:1900);
}
function wsFinish(){
  if(arc.phase!=="which") return; arc.phase="wdone"; track("game_finish", `which-study: ${ws.score}${ws.quit?" (ended early)":""}`);
  const best=ws.score>(G.st.whichBest||0); if(best) G.st.whichBest=ws.score;
  const fin=!ws.quit && ws.score>0; ws.quit=false; const bonus=((fin?10:0)+ws.score*2)*2*gotdMult(); ws.xp+=bonus; addXP(bonus,false); if(best&&ws.score>0){ confetti(150); sfx("lvl"); }
  checkBadges(); save();
  const missed=ws.log.filter(x=>!x.ok);
  $("#arcArea").innerHTML=`<div class="empty">${best&&ws.score>0?'<div class="newbest">🏆 NEW PERSONAL BEST</div>':""}<h3>🕵️ Which Study? over</h3><p class="score">${ws.score}/40</p><p class="muted">+${ws.xp} XP (2× exam skills XP)</p>
    <button class="btn" id="arcAgain">Play again</button> <button class="btn ghost" id="arcMenu">Arcade menu</button>
    ${missed.length?`<ul class="results" style="margin-top:22px"><li style="padding-left:14px;background:none;border:0"><b>Learn from these:</b></li>${missed.map(x=>`<li class="no"><b>${esc(x.s[0])}</b><div class="ans">${esc(x.s[1].join(" "))}</div></li>`).join("")}</ul>`:""}</div>`;
  $("#arcAgain").onclick=wsStart; $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
}

/* ================= NEW GAMES: Two Truths and a Lie, Odd One Out, Be the Examiner, TDEE Builder, Synoptic Links ================= */
// content written for this site (not taken from exam board materials)
const EXAMINER = [
 ["Key concepts","Describe what sociologists mean by the term 'socialisation'.",3,["The process of learning the norms, values and culture of society (1)","Primary socialisation happens in the family in early childhood (1)","Secondary socialisation continues through school, peers and the media (1)"],"Socialisation is when you learn how to behave. Your parents teach you.",1,"A basic definition only. It needs development (primary/secondary) and an example or agency for full marks."],
 ["Theories","Describe what sociologists mean by the term 'bourgeoisie'.",3,["The ruling class who own the means of production (1)","They exploit the proletariat to make profit (1)","Example or link to Marx, e.g. factory owners (1)"],"The bourgeoisie are the ruling class in Marxist theory who own the means of production, like factories. They exploit the proletariat by paying them less than their work is worth so they can make profit.",3,"Accurate definition, developed with exploitation and an example. Full marks."],
 ["RM","Identify and explain one advantage of using questionnaires to investigate changes in marriage.",4,["Identifies an advantage, e.g. large sample, cheap, reliable (1)","Explains why it is an advantage (1–2)","Applies it to marriage specifically (1)"],"Questionnaires are cheap and quick, so you can give them to lots of people.",2,"A valid advantage with some explanation, but it isn't applied to marriage at all, so it can't reach full marks."],
 ["RM","From Item A, examine one weakness of the research. (Item: 30 mothers in one town were interviewed about housework.)",2,["Identifies a weakness, e.g. not representative or generalisable (1)","Uses evidence from the item, e.g. only 30 mothers from one town (1)"],"It isn't representative because only 30 mothers from one town were interviewed, so you can't generalise to all families.",2,"Names the weakness and uses evidence from the item. Full marks."],
 ["Families","Identify and describe one function of the family identified by Parsons.",3,["Identifies primary socialisation or stabilisation of adult personalities (1)","Describes it accurately (1–2)"],"One function is the stabilisation of adult personalities. The family gives adults emotional support, like a warm bath that relaxes them after a stressful day at work.",3,"Identified and well described, with the warm bath idea. Full marks."],
 ["Families","Describe what sociologists mean by a 'reconstituted family'.",3,["A family where one or both partners have children from a previous relationship (1)","Often formed after divorce or separation and remarriage (1)","Example, e.g. a stepfather living with his partner's children (1)"],"A family with step children.",1,"Gets the basic idea for 1 mark but needs a fuller definition and an example."],
 ["Family roles","Identify and explain one reason for the rise in divorce since 1971.",4,["Identifies a reason, e.g. changes in the law (1)","Explains how it increased divorce (1–2)","Supports it with evidence or a sociologist (1)"],"Changes in the law. The Divorce Reform Act 1969 made irretrievable breakdown the only reason needed, so couples didn't have to prove adultery or cruelty. This made divorce quicker and easier, and divorces rose sharply after it came in.",4,"Clear reason, explained, with accurate evidence. Full marks."],
 ["Family roles","Describe what sociologists mean by the 'triple shift'.",3,["Women doing paid work, domestic work and emotional work (1)","Developed: emotional work means looking after family members' feelings (1)","Link to Duncombe and Marsden (1)"],"The triple shift is when women do paid work and housework.",1,"That's the dual burden. It misses emotional work and the sociologists, so only 1 mark."],
 ["Education","Describe one example of the hidden curriculum.",3,["A valid example, e.g. punctuality or obedience (1)","Explains it's taught through school organisation, not lessons (1)","Links to Bowles and Gintis or the workplace (1)"],"Punctuality. Pupils learn to arrive on time because they get detentions if they're late. Bowles and Gintis say this prepares them for work, where they have to be on time.",3,"Example, how it's taught and a link to Bowles and Gintis. Full marks."],
 ["Education","Identify and explain one internal factor that affects educational achievement.",4,["Identifies a factor, e.g. labelling (1)","Explains how it affects achievement (1–2)","Supports it with a study (1)"],"Labelling. Teachers might label a pupil as not very clever.",1,"Identifies a factor, but there's no explanation of how it affects achievement and no study."],
 ["Crime","Describe what sociologists mean by the 'dark figure of crime'.",3,["Crime not reported to or recorded by the police (1)","Means official statistics underestimate crime (1)","Evidence, e.g. the CSEW suggests about 4 in 10 crimes are reported (1)"],"The dark figure is crime that isn't reported or recorded, so official statistics don't show the real amount. The CSEW suggests only about 4 in 10 crimes get reported.",3,"Definition, consequence and evidence. Full marks."],
 ["Crime","Identify and explain one reason why women appear to commit less crime than men.",4,["Identifies a reason, e.g. social control (1)","Explains it (1–2)","Supports it with a sociologist (1)"],"Heidensohn says women are controlled more. At home they have housework and childcare, which gives them less time and opportunity to commit crime.",3,"Good reason and sociologist with some explanation. For 4 it needed more development, e.g. control in public or at work."],
 ["Stratification","Describe what sociologists mean by 'relative poverty'.",3,["Income well below average, so people can't afford the normal standard of living (1)","Contrasted with absolute poverty (1)","Example or Townsend (1)"],"Relative poverty is when people can't afford what most people in their society have, like school trips or holidays, even if they have food and shelter. Townsend called this relative deprivation.",3,"Definition, example and Townsend. Full marks."],
 ["Stratification","Identify and describe one form of stratification.",3,["Identifies a form, e.g. caste (1)","Describes how it works (1–2)"],"The caste system in India, where people are born into a caste and can't move.",2,"Identifies and partly describes it. A little more detail (e.g. castes linked to jobs) would get 3."],
], TDEE = [], SYNOPTIC = [
 ["Families","Parsons: primary socialisation in the family","Education","Parsons: school as a bridge to wider society","Both are functionalist: institutions pass on shared norms and values in stages, from family to school to society."],
 ["Families","Zaretsky: the family supports capitalism","Education","Bowles and Gintis: the correspondence principle","Both are Marxist: institutions reproduce the workforce and keep the capitalist system going."],
 ["Family roles","Oakley: women carry a dual burden","Stratification","Walby: the household as a structure of patriarchy","Both are feminist: unequal domestic work is part of wider gender inequality."],
 ["Education","Willis: the lads' counter-school culture","Crime","Albert Cohen: status frustration and delinquent subcultures","Both show working-class boys who fail at school forming subcultures with their own values."],
 ["Education","Rosenthal and Jacobson: the self-fulfilling prophecy","Crime","Becker: labelling and deviant careers","Both are interactionist: labels change how people see themselves and how they behave."],
 ["Crime","Merton: strain from blocked goals","Stratification","Unequal life chances by class","Inequality means some people can't reach society's goals legitimately, which can lead to crime."],
 ["Stratification","Murray: the underclass and welfare dependency","Families","New Right view of lone-parent families","Both blame family breakdown and welfare for social problems like crime and poverty."],
 ["Key concepts","Socialisation and canalisation","Family roles","Gendered conjugal roles","Children learn gender roles through socialisation, which shapes who does what at home later."],
 ["Education","Cultural capital helps middle-class pupils","Stratification","Social mobility is limited","Advantages passed on through education keep class positions the same across generations."],
 ["Theories","Durkheim: crime is functional","Crime","Punishment reaffirms boundaries","Durkheim's functionalism explains why society needs some deviance to remind people of the rules."],
 ["RM","Official statistics miss the dark figure","Crime","The CSEW finds more crime than police records","Comparing sources (triangulation) gives a more valid picture than one source alone."],
 ["Families","Delphy and Leonard: the family is patriarchal","Crime","Heidensohn: women are controlled at home","Both see the family as a place where men control women, which feminists link to wider inequality."],
];
const nxPick1 = a => a[Math.floor(Math.random()*a.length)];
// studies that share a perspective or topic: a 'lie' borrowed from one of these could be true of the other
const STUDY_GROUP = {"Murdock":"func","Parsons":"func","Willmott and Young":"func","Rapoport and Rapoport":"diversity","Zaretsky":"func","Bowles and Gintis":"marx","Willis":"marx","Delphy and Leonard":"fem","Oakley":"fem","Heidensohn":"fem","Carlen":"fem","Walby":"fem","Ball (Beachside)":"label","Ball, Bowe and Gewirtz":"label","Rosenthal and Jacobson":"label","Becker":"label","Halsey":"class","Townsend":"class","Devine":"class","Merton":"func","Cohen (Albert)":"func","Davis and Moore":"func"};
const NX_ROUNDS = {truths:6, odd:8, examiner:5, tdee:5, synoptic:6};
const nx = {kind:null, items:[], i:0, score:0, max:0, xp:0, log:[], locked:false, picked:[], wrongs:0, pool:[]};
// a key term only counts as 'belonging' to its topic if no other topic's cards use it (so 'cognitive psychology' isn't the odd one out among Perception terms)
const ODD_CLUSTER = t => t==="Family roles" ? "Families" : t==="Theories" ? "Key concepts" : t;
const ODD_NAME = {"Families":"Families", "Key concepts":"Key concepts and theories", "RM":"Research methods", "Education":"Education", "Crime":"Crime and deviance", "Stratification":"Social stratification"};
const ODD_KW = {"Families":/famil|marri|divorc|conjugal|household|parent|kinship|child/i, "Education":/school|educat|pupil|teacher|curricul|exam|academ/i, "Crime":/crim|devian|police|prison|court|offen|delinquen|polic/i, "RM":/sampl|interview|observ|questionnaire|data|survey|research|method|valid|reliab/i, "Stratification":/class|poverty|poor|wealth|income|mobility|stratif|caste|inequal|elite|power|welfare|benefit/i, "Key concepts":/socialis|norm|value|culture|perspective|theor|ism\b|ist\b/i};
const oddHint = (term, other) => !!(ODD_KW[other] && ODD_KW[other].test(term));   // wording that points to the other topic
const NX_OWN={}; function nxOwnTerm(x){ if(x.id in NX_OWN) return NX_OWN[x.id]; const t=x.term.toLowerCase(); return NX_OWN[x.id]=!DATA.some(d=>d.t!==x.t && d.t!=="Exam skills" && (d.q+" "+d.a).toLowerCase().includes(t)); }
const NX_BUILD = {
  truths(){
    const F=["Aim","Method","Finding","Conclusion"];
    return shuffle(STUDY_FACTS).slice(0,NX_ROUNDS.truths).map(s=>{
      const others=STUDY_FACTS.filter(x=>x!==s && STUDY_GROUP[x[0]]!==STUDY_GROUP[s[0]]); if(!others.length) return null;
      let lf=nxPick1([3,3,2,1]), o=nxPick1(others); if(lf===2 && /analysis/i.test(o[2]) && /analysis/i.test(s[2])) lf=nxPick1([1,3]); const keep=shuffle([1,2,3,4].filter(f=>f!==lf)).slice(0,2);
      const st=shuffle([...keep.map(f=>({label:F[f-1], text:s[f], lie:false})), {label:F[lf-1], text:o[lf], lie:true}]);
      return {s:s[0], st, why:`The lie was from ${o[0]}. ${s[0]}'s real ${F[lf-1].toLowerCase()}: ${s[lf]}.`, topic:nameTopic(s[0])||"Exam skills"};
    }).filter(Boolean);
  },
  odd(){
    const out=[];
    const decks=SWIPE.filter(d=>{ const a=d[3].filter(x=>x[1]===0).length, b=d[3].filter(x=>x[1]===1).length; return (a>=3&&b>=1)||(b>=3&&a>=1); });
    const tops=[...new Set(TERMS.filter(x=>taught(x.t) && x.t!=="Exam skills" && !heldItem(x.t, x.term+" "+x.def)).map(x=>ODD_CLUSTER(x.t)))];
    for(let n=0; n<NX_ROUNDS.odd*3 && out.length<NX_ROUNDS.odd; n++){
      if(decks.length && (n%2===0 || tops.length<2)){
        const d=nxPick1(decks), side=[0,1].filter(s=>d[3].filter(x=>x[1]===s).length>=3 && d[3].some(x=>x[1]!==s)); if(!side.length) continue;
        const s=nxPick1(side), same=shuffle(d[3].filter(x=>x[1]===s)).slice(0,3), odd=nxPick1(d[3].filter(x=>x[1]!==s));
        const opts=shuffle([...same.map(x=>x[0]), odd[0]]);
        if(out.some(o=>o.opts.includes(odd[0]))) continue;
        out.push({prompt:`${d[0].replace(/\?$/,"")}: which is the odd one out?`, opts, correct:opts.indexOf(odd[0]), why:`"${odd[0]}" is ${(s?d[1]:d[2]).toLowerCase()}: ${odd[2]} The others are all ${(s?d[2]:d[1]).toLowerCase()}.`, topic:"Exam skills"});
      } else if(tops.length>=2){
        const [a,b]=shuffle(tops), A=shuffle(TERMS.filter(x=>ODD_CLUSTER(x.t)===a && nxOwnTerm(x) && !oddHint(x.term,b))).slice(0,3), Bt=nxPick1(TERMS.filter(x=>ODD_CLUSTER(x.t)===b && nxOwnTerm(x) && !oddHint(x.term,a)));
        if(A.length<3 || !Bt) continue;
        const names=[...A.map(x=>x.term), Bt.term]; if(new Set(names.map(x=>x.toLowerCase())).size<4) continue;
        const opts=shuffle(names);
        out.push({prompt:"Key terms: which one belongs to a different topic?", opts, correct:opts.indexOf(Bt.term), why:`${Bt.term} is from ${ODD_NAME[b]}. ${A.map(x=>x.term).join(", ")} are all ${ODD_NAME[a]} terms.`, topic:A[0].t});
      }
    }
    return out;
  },
  examiner(){ return shuffle(EXAMINER.filter(e=>taught(e[0]))).slice(0,NX_ROUNDS.examiner); },
  tdee(){ return shuffle(TDEE.filter(e=>taught(e[0]))).slice(0,NX_ROUNDS.tdee).map(e=>({e, pool:shuffle([...e[2].map((s,i)=>({s,i})), ...e[3].map((s,j)=>({s,i:-1-j}))])})); },
  synoptic(){
    const ok=SYNOPTIC.filter(l=>taught(l[0]) && taught(l[2]));
    const persp = l => (l[4].match(/\b(functionalis|Marxis|Marxist|feminis|interactionis|New Right|Durkheim|socialisation|subculture|label)/i)||[""])[0].toLowerCase().slice(0,6);
    const fam = t => t==="Family roles" ? "Families" : t;
    return shuffle(ok).slice(0,NX_ROUNDS.synoptic).map(l=>{ const dist=ok.filter(x=>x[3]!==l[3] && fam(x[2])!==fam(l[0]) && fam(x[2])!==fam(l[2]) && (!persp(l) || persp(x)!==persp(l))); const opts=shuffle([l[3], ...shuffle(dist.length>=3?dist:ok.filter(x=>x[3]!==l[3] && x[2]!==l[0])).slice(0,3).map(x=>x[3])]); return {l, opts, correct:opts.indexOf(l[3])}; });
  },
};
const NX_PTS = {truths:1, odd:1, examiner:3, tdee:3, synoptic:2};
const NX_BEST = {truths:"truthsBest", odd:"oddBest", examiner:"examinerBest", tdee:"tdeeBest", synoptic:"synopticBest"};
const NX_EXAM = {examiner:1, tdee:1, synoptic:1};   // exam-technique games: 2× XP
function nxStart(kind){ anPlay(kind);
  clearInterval(arc.timer); arc.phase="nx"; arc.mode=kind;
  Object.assign(nx,{kind, i:0, score:0, xp:0, log:[], locked:false, picked:[], wrongs:0});
  nx.items=NX_BUILD[kind](); nx.max=nx.items.length*NX_PTS[kind];
  if(!nx.items.length){ arc.phase="menu"; renderArcade(); return; }
  resetCombo(); nxRender(); arcToTop();
}
function nxTop(){ const m=MODES[nx.kind], n=nx.items.length; return `<div class="arc-top"><span class="big">${m.icon} ${m.name}</span><span class="spacer"></span><span>Points</span><span class="big">${nx.score}</span><span class="big">${nx.i+1}/${n}</span></div><div class="progressline"><i style="width:${nx.i/n*100}%"></i></div>`; }
const nxQuit = `<p style="text-align:right;margin-top:10px"><button class="linkbtn" id="arcQuit">End game</button></p>`;
function nxOpts(opts){ return `<div class="opts">${opts.map((o,i)=>`<button class="opt" data-nx="${i}"><span class="k">${"ABCDEF"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>`; }
function nxRender(){
  if(nx.i>=nx.items.length) return nxFinish();
  const it=nx.items[nx.i], a=$("#arcArea"), k=nx.kind;
  if(k==="truths"){
    a.innerHTML=nxTop()+`<div class="quiz-q" style="--c:#9A6324"><div class="tag">🤥 Two truths and a lie</div><div class="q">Which statement about <b>${esc(it.s)}</b> is the lie?</div>
      <div class="opts">${it.st.map((s,i)=>`<button class="opt" data-nx="${i}"><span class="k">${"ABC"[i]}</span><span><b>${esc(s.label)}:</b> ${esc(s.text)}</span></button>`).join("")}</div><div id="nxFb" class="gapfb" aria-live="polite"></div></div>`+nxQuit;
  } else if(k==="odd"){
    a.innerHTML=nxTop()+`<div class="quiz-q" style="--c:#9A6324"><div class="tag">🧩 Odd one out</div><div class="q">${esc(it.prompt)}</div>${nxOpts(it.opts)}<div id="nxFb" class="gapfb" aria-live="polite"></div></div>`+nxQuit;
  } else if(k==="examiner"){
    const [t,q,max,ms,ans]=it;
    a.innerHTML=nxTop()+`<div class="quiz-q" style="--c:${TMAP[t].c}"><div class="tag">📝 Be the examiner <span class="muted">${esc(TMAP[t].name)} · ${max} mark${max===1?"":"s"}</span></div>
      <div class="q">${esc(q)} <span class="muted">[${max}]</span></div>
      <div class="ex-answer"><span class="muted">A student wrote:</span><p>${esc(ans)}</p></div>
      <details class="ex-ms"><summary>Mark scheme</summary><ul>${ms.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>
      <p class="muted" style="margin:10px 0 6px">How many marks would you give it?</p>
      <div class="ex-marks">${Array.from({length:max+1},(_,m)=>`<button class="btn ghost" data-nx="${m}">${m}</button>`).join("")}</div><div id="nxFb" class="gapfb" aria-live="polite"></div></div>`+nxQuit;
  } else if(k==="tdee"){
    const e=it.e;
    a.innerHTML=nxTop()+`<div class="quiz-q" style="--c:${TMAP[e[0]].c}"><div class="tag">🧱 TDEE builder <span class="muted">${3-Math.min(3,nx.wrongs)} point${3-nx.wrongs===1?"":"s"} left</span></div>
      <div class="q">${esc(e[1])}: build one TDEE paragraph</div>
      <ol class="ord-done tdee-done">${nx.picked.map(i=>`<li><b>${"TDEE"[i]}</b> ${esc(e[2][i])}</li>`).join("")}${Array.from({length:4-nx.picked.length},(_,j)=>`<li class="ord-empty"><b>${"TDEE"[nx.picked.length+j]}</b></li>`).join("")}</ol>
      <div class="ord-pool">${it.pool.filter(p=>!nx.picked.includes(p.i) && !(it.gone||[]).includes(p.i)).map(p=>`<button class="opt ord-step" data-tdee="${p.i}"><span>${esc(p.s)}</span></button>`).join("")}</div>
      <p class="muted ord-tip">Tap Term, Define, Evidence, Explain in order. Two of the sentences don't belong in an evaluation paragraph.</p><div id="nxFb" class="gapfb" aria-live="polite"></div></div>`+nxQuit;
    a.querySelectorAll("[data-tdee]").forEach(b=>b.onclick=()=>nxTdee(+b.dataset.tdee, b));
  } else if(k==="synoptic"){
    const l=it.l;
    a.innerHTML=nxTop()+`<div class="quiz-q" style="--c:${TMAP[l[0]].c}"><div class="tag">🔗 Synoptic links <span class="muted">${esc(TMAP[l[0]].name)}</span></div>
      <div class="q">Which idea from another topic links best to: <b>${esc(l[1])}</b>?</div>${nxOpts(it.opts)}<div id="nxFb" class="gapfb" aria-live="polite"></div></div>`+nxQuit;
  }
  a.querySelectorAll("[data-nx]").forEach(b=>b.onclick=()=>nxPick(+b.dataset.nx, b));
  $("#arcQuit").onclick=()=>{ nx.quit=true; nxFinish(); };
}
function nxNext(ms){ setTimeout(()=>{ nx.locked=false; nx.i++; nx.picked=[]; nx.wrongs=0; nxRender(); }, ms); }
function nxPick(i, btn){
  if(nx.locked) return; nx.locked=true;
  const it=nx.items[nx.i], k=nx.kind, fb=$("#nxFb"), btns=[...document.querySelectorAll("[data-nx]")];
  let ok=false, pts=0, why="", topic="Exam skills";
  if(k==="truths"){ const c=it.st.findIndex(s=>s.lie); ok=i===c; pts=ok?1:0; why=it.why; topic=it.topic; btns.forEach((b,j)=>{ b.disabled=true; b.classList.add(j===c?"right":j===i?"wrong":"dim"); }); nx.log.push({t:`${it.s}`, ok, ans:it.why}); }
  else if(k==="odd"||k==="synoptic"){ ok=i===it.correct; pts=ok?NX_PTS[k]:0; why=k==="odd"?it.why:it.l[4]; topic=k==="odd"?it.topic:"Exam skills";
    btns.forEach((b,j)=>{ b.disabled=true; b.classList.add(j===it.correct?"right":j===i?"wrong":"dim"); });
    nx.log.push({t:k==="odd"?it.prompt:it.l[1], ok, ans:k==="odd"?it.why:`${it.l[3]}: ${it.l[4]}`}); }
  else if(k==="examiner"){ const real=it[5], d=Math.abs(i-real); pts=d===0?3:d===1?1:0; ok=d===0;
    btns.forEach((b,m)=>{ b.disabled=true; if(m===real) b.classList.add("good"); else if(m===i) b.classList.add("warn-b"); });
    why=`<b>The examiner gave ${real}/${it[2]}.</b> ${esc(it[6])}`; nx.log.push({t:it[1], ok, ans:`${real}/${it[2]}: ${it[6]}`}); }
  nx.score+=pts; nx.xp+=answer({ok, el:btn, mode:"arcade", topic: NX_EXAM[k] ? "Exam skills" : topic});
  fb.innerHTML = (ok?`<b style="color:var(--good)">✓ ${k==="examiner"?"Spot on! +3":"Correct"}</b> `:k==="examiner"&&pts?`<b style="color:var(--good)">Close: +1</b> `:`<b style="color:var(--warn)">Not quite.</b> `) + `<span class="muted">${k==="examiner"?why:esc(why)}</span>`;
  fb.insertAdjacentHTML("beforeend",`<div class="card-actions" style="margin-top:8px"><button class="btn" id="nxGo">${nx.i+1>=nx.items.length?"See results":"Next →"}</button></div>`);
  $("#nxGo").onclick=()=>nxNext(0); $("#nxGo").focus({preventScroll:true});
}
function nxTdee(s, btn){
  if(nx.locked) return;
  const it=nx.items[nx.i], e=it.e, next=nx.picked.length, fb=$("#nxFb");
  if(s===next){ nx.picked.push(s); sfx("tick");
    if(nx.picked.length===4){ nx.locked=true; const pts=Math.max(0,3-nx.wrongs); nx.score+=pts;
      nx.xp+=answer({ok:pts>0, el:btn, mode:"arcade", topic:"Exam skills"}); nx.log.push({t:e[1], ok:pts===3, ans:e[2].join(" ")});
      nxRender(); $("#nxFb").innerHTML=`<b style="color:var(--good)">✓ ${pts}/3 points</b><ul class="tdee-why"><li><b>Not evaluation:</b> "${esc(e[3][0])}" just describes, so it's AO1.</li><li><b>Too vague:</b> "${esc(e[3][1])}" doesn't say what or why.</li></ul><div class="card-actions" style="margin-top:8px"><button class="btn" id="nxGo">${nx.i+1>=nx.items.length?"See results":"Next →"}</button></div>`;
      $("#nxGo").onclick=()=>nxNext(0); return; }
    nxRender(); return; }
  nx.wrongs++; sfx("no"); btn.classList.remove("shake"); void btn.offsetWidth; btn.classList.add("shake","wrong");
  if(s<0){ it.gone=(it.gone||[]).concat(s); fb.innerHTML=`<span style="color:var(--warn)">${s===-1?"That one just describes, it doesn't evaluate.":"Too vague to earn marks."}</span>`; setTimeout(()=>{ if(!nx.locked) nxRender(); },900); }
  else { fb.innerHTML=`<span style="color:var(--warn)">Right paragraph, wrong order. What comes ${["first (Term)","second (Define)","third (Evidence)","last (Explain)"][next]}?</span>`; setTimeout(()=>btn.classList.remove("wrong"),500); }
  const tg=document.querySelector(".quiz-q .tag .muted"); if(tg) tg.textContent=`${Math.max(0,3-nx.wrongs)} point${3-nx.wrongs===1?"":"s"} left`;
}
function nxFinish(){
  if(arc.phase!=="nx") return; arc.phase="nxdone"; track("game_finish", `${nx.kind}: ${nx.score}/${nx.max}${nx.quit?" (ended early)":""}`);
  const k=nx.kind, m=MODES[k], key=NX_BEST[k], best=nx.score>(G.st[key]||0); if(best) G.st[key]=nx.score;
  const fin=!nx.quit && nx.score>0; nx.quit=false; const bonus=((fin?10:0)+nx.score*2)*(NX_EXAM[k]?2:1)*gotdMult(); nx.xp+=bonus; addXP(bonus,false);
  if(best&&nx.score>0){ confetti(150); sfx("lvl"); }
  checkBadges(); save();
  const missed=nx.log.filter(x=>!x.ok);
  $("#arcArea").innerHTML=`<div class="empty">${best&&nx.score>0?'<div class="newbest">🏆 NEW PERSONAL BEST</div>':""}<h3>${m.icon} ${m.name} over</h3><p class="score">${nx.score}/${nx.max}</p><p class="muted">+${nx.xp} XP${NX_EXAM[k]?" (2× exam skills XP)":""}</p>
    <button class="btn" id="arcAgain">Play again</button> <button class="btn ghost" id="arcMenu">Arcade menu</button>
    ${missed.length?`<ul class="results" style="margin-top:22px"><li style="padding-left:14px;background:none;border:0"><b>Learn from these:</b></li>${missed.map(x=>`<li class="no"><b>${esc(x.t)}</b><div class="ans">${esc(x.ans)}</div></li>`).join("")}</ul>`:""}</div>`;
  $("#arcAgain").onclick=()=>nxStart(k); $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
}
document.addEventListener("keydown",e=>{
  if(tab!=="arcade" || arc.phase!=="nx" || e.target.matches("input,textarea") || e.metaKey||e.ctrlKey||e.altKey) return;
  if(nx.kind==="examiner" && /^[0-9]$/.test(e.key)){ const b=document.querySelector(`[data-nx="${e.key}"]:not(:disabled)`); if(b){ e.preventDefault(); b.click(); } return; }
  const oi=optKey(e.key); if(oi<0) return; const b=document.querySelector(`[data-nx="${oi}"]:not(:disabled)`); if(b && nx.kind!=="examiner"){ e.preventDefault(); b.click(); }
});

/* ================= PSYCH LAB: be the participant ================= */
const LAB = {
  murdock:{icon:"📋", name:"Murdock's word list", topic:"Memory", desc:"Watch 15 words, then recall as many as you can in any order. See your own serial position curve."},
  digits:{icon:"🔢", name:"Digit span and chunking", topic:"Memory", desc:"Remember long numbers, with and without chunking. Does grouping help you beat Miller's 7 ± 2?"},
  muller:{icon:"↔️", name:"The Müller-Lyer illusion", topic:"Perception", desc:"Stretch a line until it looks the same length as another. How far does the illusion fool you?"},
  bruner:{icon:"🅱️", name:"B or 13?", topic:"Perception", desc:"A quick-fire perceptual set experiment, like Bruner and Minturn's. What will you see?"},
};
const LAB_WORDS = ["apple","bridge","candle","dolphin","engine","forest","guitar","hammer","island","jacket","kettle","ladder","marble","needle","orange","pencil","rabbit","saddle","tunnel","umbrella","violin","wallet","yacht","zebra","anchor","basket","castle","desert","feather","garden","helmet","iceberg","jungle","lemon","mirror","napkin","oyster","parrot","rocket","spider","tiger","velvet","window","button","cactus","drum","eagle","fridge","glove","honey","kite","lantern","magnet","nest","pillow","quilt","river","shovel","teapot","wheel"];
const lab = {exp:null, step:0, data:{}, timer:null};
function labMenu(){
  clearInterval(arc.timer); clearTimeout(lab.timer); arc.phase="lab"; arc.mode="lab";
  $("#arcArea").innerHTML=`<div class="arc-top"><span class="big">🧪 Lab</span><span class="spacer"></span><button class="btn ghost" id="arcMenu" style="padding:7px 14px">Back</button></div>
    <p class="muted">Be the participant! Take part in mini versions of classic studies, then see your own results and what they show.</p>
    <div class="modes">${Object.entries(LAB).map(([k,x])=>{ const off=!taught(x.topic); return `<button class="mode" style="--c:${TMAP[x.topic].c}" data-lab="${k}" ${off?"disabled":""}>${(G.st.lab||{})[k]?'<span class="new" style="background:var(--good)">✓ Done</span>':""}<span class="mi">${x.icon}</span><h3>${esc(x.name)}</h3><p>${off?`🔒 Joins your games with ${esc(TMAP[x.topic].name)} on ${esc(niceDate(unlockDate(YR,x.topic)))}.`:esc(x.desc)}</p><span class="best">${esc(TMAP[x.topic].name)}</span></button>`; }).join("")}</div>`;
  $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
  document.querySelectorAll("[data-lab]").forEach(b=>b.onclick=()=>labStart(b.dataset.lab));
  arcToTop();
}
function labShell(inner){ const x=LAB[lab.exp]; return `<div class="arc-top"><span class="big">${x.icon} ${esc(x.name)}</span><span class="spacer"></span><button class="btn ghost" id="labBack" style="padding:7px 14px">Lab menu</button></div><div class="quiz-q lab-q" style="--c:${TMAP[x.topic].c}">${inner}</div>`; }
function labWire(){ const b=$("#labBack"); if(b) b.onclick=()=>{ clearTimeout(lab.timer); labMenu(); }; }
function labDone(xp, html){ track("game_finish", "lab: "+lab.exp);
  G.st.lab=G.st.lab||{}; G.st.lab[lab.exp]=(G.st.lab[lab.exp]||0)+1;
  if(!G.labDay || G.labDay.d!==today()) G.labDay={d:today()}; const run=G.labDay[lab.exp]=(G.labDay[lab.exp]||0)+1;
  const full=xp; xp = run===1 ? full : run<=3 ? Math.max(1,Math.round(full/5)) : 0;
  const note = run===1 ? "" : xp ? " (repeat runs today earn less)" : " (you've had today's XP for this experiment: try another one, or come back tomorrow)";
  if(xp) addXP(xp,false); checkBadges(); save();
  $("#arcArea").innerHTML=labShell(html+`<p class="muted" style="margin-top:10px">+${xp} XP${note}</p><div class="card-actions"><button class="btn" id="labAgain">Try again</button><button class="btn ghost" id="labMenuB">Another experiment</button></div>`);
  labWire(); $("#labAgain").onclick=()=>labStart(lab.exp); $("#labMenuB").onclick=labMenu; confetti(80);
}
function labStart(k){ anPlay("lab:"+k);
  clearTimeout(lab.timer); lab.exp=k; lab.step=0; lab.data={}; arc.phase="lab";
  ({murdock:labMurdock, digits:labDigits, muller:labMuller, bruner:labBruner})[k]();
}
// --- Murdock ---
function labMurdock(){
  const words=shuffle(LAB_WORDS).slice(0,15); lab.data.words=words;
  $("#arcArea").innerHTML=labShell(`<div class="q">You'll see 15 words, one at a time. Just watch and try to remember them.</div><p class="muted">Afterwards, type all the words you can remember, in any order.</p><div class="card-actions"><button class="btn" id="labGo">Start</button></div>`); labWire();
  $("#labGo").onclick=()=>{ let i=0; const show=()=>{ if(i>=words.length) return recall();
      $("#arcArea").innerHTML=labShell(`<div class="lab-word" aria-live="assertive">${esc(words[i])}</div><p class="muted" style="text-align:center">Word ${i+1} of 15</p>`); labWire(); i++; lab.timer=setTimeout(show,1500); }; show(); };
  const recall=()=>{ $("#arcArea").innerHTML=labShell(`<div class="q">Type every word you can remember, in any order.</div><textarea id="labIn" class="search" style="width:100%;min-height:110px" placeholder="e.g. apple, bridge, candle…"></textarea><div class="card-actions"><button class="btn" id="labOk">I'm done</button></div>`); labWire(); $("#labIn").focus();
    $("#labOk").onclick=()=>{ const got=new Set(($("#labIn").value.toLowerCase().match(/[a-z]+/g)||[])); const hit=words.map(w=>got.has(w)); const n=hit.filter(Boolean).length;
      const f=hit.slice(0,4).filter(Boolean).length, mid=hit.slice(4,11).filter(Boolean).length, l=hit.slice(11).filter(Boolean).length;
      const ushape = (f/4+l/4)/2 > mid/7;
      labDone(15+n*2, `<div class="q">You recalled <b>${n}/15</b> words.</div>
        <div class="lab-curve">${hit.map((h,i)=>`<div class="lab-bar ${i<4?"p":i>10?"r":"m"}" title="${esc(words[i])}"><i style="height:${h?100:6}%"></i><span>${i+1}</span></div>`).join("")}</div>
        <p class="muted" style="font-size:14px;margin:4px 0 10px">Position in the list → <span class="lab-key p">first 4</span> <span class="lab-key m">middle</span> <span class="lab-key r">last 4</span></p>
        <p>First 4 words: <b>${f}/4</b> · Middle 7: <b>${mid}/7</b> · Last 4: <b>${l}/4</b></p>
        <p>${ushape?"🎯 <b>Just like Murdock!</b> You remembered more from the start and end than the middle: a U-shaped serial position curve.":"Your curve isn't the classic U shape this time. That's normal for one person and one list: Murdock averaged lots of participants and lists."}</p>
        <p class="muted">Murdock explained it with the multi-store model: early words were rehearsed into <b>LTM</b> (primacy effect), and the last words were still in <b>STM</b> when you started recalling (recency effect).</p>`); };
  };
}
// --- Digit span ---
function labDigits(){
  const trials=[["u",9],["c",9],["u",10],["c",10]]; let t=0; const res=[];
  const digits=n=>Array.from({length:n},(_,i)=>i===0?1+Math.floor(Math.random()*9):Math.floor(Math.random()*10)).join("");
  const chunk=s=>s.match(/.{1,3}/g).join(" ");
  $("#arcArea").innerHTML=labShell(`<div class="q">You'll see a long number for 4 seconds. Then type it back.</div><p class="muted">Four goes: some plain, some split into chunks.</p><div class="card-actions"><button class="btn" id="labGo">Start</button></div>`); labWire();
  const run=()=>{ if(t>=trials.length) return done(); const [kind,n]=trials[t], s=digits(n);
    $("#arcArea").innerHTML=labShell(`<p class="muted" style="text-align:center">Go ${t+1} of 4 · ${kind==="c"?"chunked":"not chunked"}</p><div class="lab-word lab-digits">${kind==="c"?chunk(s):s}</div>`); labWire();
    lab.timer=setTimeout(()=>{ $("#arcArea").innerHTML=labShell(`<div class="q">Type the number you saw.</div><input id="labIn" class="search" inputmode="numeric" autocomplete="off" style="width:100%;font-size:22px;letter-spacing:2px"><div class="card-actions"><button class="btn" id="labOk">Check</button></div>`); labWire();
      const go=()=>{ const v=($("#labIn").value.match(/\d/g)||[]).join(""); let c=0; for(let i=0;i<s.length;i++) if(v[i]===s[i]) c++; res.push({kind,n,c}); t++; run(); };
      $("#labIn").focus(); $("#labOk").onclick=go; $("#labIn").onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); go(); } }; }, 4000); };
  $("#labGo").onclick=run;
  const done=()=>{ const u=res.filter(r=>r.kind==="u"), c=res.filter(r=>r.kind==="c"), su=u.reduce((a,r)=>a+r.c,0), sc=c.reduce((a,r)=>a+r.c,0), tot=u.reduce((a,r)=>a+r.n,0);
    labDone(15+su+sc, `<div class="q">Digits remembered in the right place</div>
      <div class="lab-vs"><div><b>${su}/${tot}</b><span>Not chunked</span></div><div><b>${sc}/${tot}</b><span>Chunked</span></div></div>
      <p>${sc>su?"🎯 <b>Chunking helped you!</b>":sc===su?"It came out even this time.":"Chunking didn't help you this time, but on average it does."} Miller said STM holds about <b>7 ± 2</b> items. A 9 or 10-digit number is too many single items, but grouped into chunks of three it's only 3 or 4 items.</p>
      <p class="muted">That's why phone numbers are written in chunks, like 0121 456 7890.</p>`); };
}
// --- Müller-Lyer ---
function labMuller(){
  const refs=[170,190,150]; let t=0; const errs=[];
  const line=(x1,x2,y,out)=>{ const d=out?-16:16; return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/><polyline points="${x1+d},${y-13} ${x1},${y} ${x1+d},${y+13}"/><polyline points="${x2-d},${y-13} ${x2},${y} ${x2-d},${y+13}"/>`; };
  const draw=(ref,len)=>`<svg class="lab-ml" viewBox="0 0 340 170" role="img" aria-label="Two lines with arrow fins"><g stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">${line(170-ref/2,170+ref/2,50,false)}${line(170-len/2,170+len/2,125,true)}</g><text x="10" y="22" font-size="13" fill="currentColor" opacity=".6">A</text><text x="10" y="100" font-size="13" fill="currentColor" opacity=".6">B</text></svg>`;
  const run=()=>{ if(t>=refs.length) return done(); const ref=refs[t]; let len=Math.round(ref*(Math.random()<.5?.7:1.3));
    const render=()=>{ $("#arcArea").innerHTML=labShell(`<p class="muted" style="text-align:center">Go ${t+1} of 3</p><div class="q" style="text-align:center">Make line <b>B</b> the same length as line <b>A</b>.</div>${draw(ref,len)}
      <input type="range" id="mlR" min="80" max="300" value="${len}" style="width:100%" aria-label="Length of line B">
      <div class="card-actions" style="justify-content:center"><button class="btn ghost" id="mlM">− shorter</button><button class="btn ghost" id="mlP">+ longer</button><button class="btn" id="mlOk">They look the same</button></div>`); labWire();
      const upd=v=>{ len=Math.max(80,Math.min(300,v)); $(".lab-ml").outerHTML=draw(ref,len); $("#mlR").value=len; };
      $("#mlR").oninput=e=>upd(+e.target.value); $("#mlM").onclick=()=>upd(len-3); $("#mlP").onclick=()=>upd(len+3);
      $("#mlOk").onclick=()=>{ errs.push((len-ref)/ref*100); t++; run(); }; };
    render(); };
  $("#arcArea").innerHTML=labShell(`<div class="q">Two lines, two kinds of fins. Adjust the bottom line until both lines look exactly the same length.</div><p class="muted">Trust your eyes: no measuring!</p><div class="card-actions"><button class="btn" id="labGo">Start</button></div>`); labWire();
  $("#labGo").onclick=run;
  const done=()=>{ const avg=errs.reduce((a,b)=>a+b,0)/errs.length, r=Math.round(Math.abs(avg));
    labDone(25, `<div class="q">On average you made line B <b>${r}% ${avg<0?"shorter":"longer"}</b> than line A.</div>
      <p>${avg<-3?"🎯 <b>The illusion fooled you!</b> The line with outward fins looks longer, so you made it shorter to compensate.":Math.abs(avg)<=3?"👀 <b>Eagle eyes!</b> The illusion barely fooled you.":"Interesting: you went the other way. Most people make line B shorter."}</p>
      <p class="muted"><b>Gregory's explanation:</b> the fins look like the corners of buildings. Outward fins (B) look like the inside corner of a room, far away; inward fins (A) look like the outside corner of a building, close by. Our brain applies size constancy, so the 'further away' line looks longer.</p>`); };
}
// --- B or 13 ---
function labBruner(){
  const group=Math.random()<.5?"letters":"numbers", primes=group==="letters"?["L","M","Y","A"]:["16","10","12","17"];
  const fig=`<svg class="lab-b13" viewBox="0 0 120 110" role="img" aria-label="An ambiguous figure"><g stroke="currentColor" stroke-width="9" fill="none" stroke-linecap="round"><line x1="40" y1="14" x2="40" y2="96"/><path d="M50 15 Q88 13 88 34 Q88 52 60 54 Q92 56 92 76 Q92 97 50 95"/></g></svg>`;
  $("#arcArea").innerHTML=labShell(`<div class="q">You'll see five things flash up very quickly, one after another.</div><p class="muted">Watch closely, then say what the last one was.</p><div class="card-actions"><button class="btn" id="labGo">Start</button></div>`); labWire();
  $("#labGo").onclick=()=>{ let i=0; const show=()=>{ if(i<primes.length){ $("#arcArea").innerHTML=labShell(`<div class="lab-word">${primes[i]}</div>`); labWire(); i++; lab.timer=setTimeout(show,800); }
      else if(i===primes.length){ $("#arcArea").innerHTML=labShell(`<div class="lab-word">${fig}</div>`); labWire(); i++; lab.timer=setTimeout(show,450); }
      else ask(); }; show(); };
  const ask=()=>{ $("#arcArea").innerHTML=labShell(`<div class="q">What was the last thing you saw?</div><div class="card-actions" style="justify-content:center"><button class="btn" data-b="B" style="font-size:22px;min-width:90px">B</button><button class="btn" data-b="13" style="font-size:22px;min-width:90px">13</button></div>`); labWire();
    document.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{ const saw=b.dataset.b, expect=group==="letters"?"B":"13";
      labDone(20, `<div class="q">You saw <b>${saw}</b>. You were in the <b>${group}</b> group.</div><div style="text-align:center;margin:6px 0">${fig}</div>
        <p>${saw===expect?`🎯 <b>Perceptual set in action!</b> After seeing ${group}, your brain expected ${group==="letters"?"a letter":"a number"}.`:`You went against your set this time. Most people in the ${group} group see ${expect}.`}</p>
        <p class="muted">The figure is ambiguous: it can be read as a B or a 13. Bruner and Minturn found that 92% of people shown letters first saw a B, and 83% shown numbers first saw 13. <b>Expectation</b> creates a perceptual set.</p>`); }); };
}

/* ================= SOCIODLE (daily key term) ================= */
const PSY_WORDS = (()=>{ const seen=new Set(); return TERMS.filter(x=>taught(x.t) && !heldItem(x.t, x.term+" "+x.def) && /^[a-z]{5,8}$/i.test(x.term) && !/[A-Z].*[A-Z]/.test(x.term) && !seen.has(x.term.toLowerCase()) && seen.add(x.term.toLowerCase())); })();
const psyNo = () => dayNum(today())-dayNum("2026-11-01")+1;
const PSY_ORDER = shuffleR(PSY_WORDS, rngFrom("sociodle-order-v1"));
function psyToday(){ const n=psyNo(); return PSY_ORDER[((n%PSY_ORDER.length)+PSY_ORDER.length)%PSY_ORDER.length]; }
function psyState(){ G.psychle=G.psychle||{}; return G.psychle[today()] = G.psychle[today()] || {g:[], done:false, won:false}; }
function psyMarks(guess, ans){
  const g=guess.split(""), a=ans.split(""), res=g.map(()=>"b"), left={};
  a.forEach((ch,i)=>{ if(g[i]===ch) res[i]="g"; else left[ch]=(left[ch]||0)+1; });
  g.forEach((ch,i)=>{ if(res[i]!=="g" && left[ch]){ res[i]="y"; left[ch]--; } });
  return res;
}
/* ---- Rare Find: a new round every Monday and Thursday. 7 prompts; type any right answer; rarer answers dig deeper ---- */
// each answer: "main|other accepted spellings"
const RARE = [
  // Key concepts
  {t:"Key concepts", q:"Name an agency of socialisation", a:["family","school|education","peer group|peers|friends","religion|church","mass media|media|social media","workplace|work"]},
  {t:"Key concepts", q:"Name a source of social inequality in the UK", a:["social class|class","gender","ethnicity|race","age","disability","sexuality","religion"]},
  {t:"Key concepts", q:"Name one of the three main social classes", a:["upper class|upper","middle class|middle","working class|working"]},
  {t:"Key concepts", q:"Name something that is part of culture", a:["norms","values","customs","beliefs","language","knowledge","skills","food","dress|clothes"]},
  {t:"Key concepts", q:"Name a founder of sociology", a:["Marx|karl marx","Durkheim|emile durkheim","Weber|max weber","Martineau|harriet martineau","Comte|auguste comte"]},
  {t:"Key concepts", q:"Name a life chance that can differ between social classes", a:["health","life expectancy","education","housing","income","employment|jobs","wealth"]},
  // Theories
  {t:"Theories", q:"Name a sociological perspective", a:["functionalism|functionalist","marxism|marxist","feminism|feminist","interactionism|interactionist","new right","postmodernism|postmodernist","weberian"]},
  {t:"Theories", q:"Name a type of feminism", a:["liberal|liberal feminism","radical|radical feminism","marxist|marxist feminism","intersectional|intersectional feminism"]},
  {t:"Theories", q:"Name one of Walby's six structures of patriarchy", a:["paid employment|paid work|employment","household|the household|household production","culture","sexuality","male violence|violence","the state|state"]},
  {t:"Theories", q:"Name one of Weber's types of authority", a:["traditional","charismatic","rational-legal|rational legal|legal"]},
  {t:"Theories", q:"Name a conflict perspective", a:["marxism|marxist","feminism|feminist","weberian|weber"]},
  {t:"Theories", q:"Name a key idea of the New Right", a:["culture of dependency|dependency","underclass","traditional family|nuclear family","free market|market capitalism","less welfare|reduced welfare|cut benefits","competition|choice","individual responsibility|self-reliance"]},
  // RM
  {t:"RM", q:"Name a research method", a:["questionnaire|survey","structured interview|interview","unstructured interview","semi-structured interview","participant observation|observation","non-participant observation","covert observation","overt observation","content analysis","official statistics","longitudinal study","case study","focus group|group interview"]},
  {t:"RM", q:"Name a sampling method", a:["random","systematic","stratified","snowball","quota","voluntary|volunteer|self-selecting","opportunity","multi-stage"]},
  {t:"RM", q:"Name an ethical issue in research", a:["informed consent|consent","confidentiality","anonymity","deception","harm|harm to participants|protection from harm","right to withdraw|withdrawal","safety"]},
  {t:"RM", q:"Name a practical issue in research", a:["time","cost|money","funding","access|gaining access","response rate|low response rate","sample size|getting a big enough sample"]},
  {t:"RM", q:"Name a source of secondary data", a:["official statistics|statistics","census","newspapers|media|mass media","diaries","letters","autobiographies|biographies","other sociologists' studies|previous research","photographs","websites|internet|blogs"]},
  {t:"RM", q:"Name a way of evaluating research", a:["reliability","validity","representativeness|representative","generalisability|generalisable","ethics|ethical issues"]},
  // Families
  {t:"Families", q:"Name a type of family", a:["nuclear","extended","reconstituted|step|blended","lone-parent|lone parent|single parent","same-sex","beanpole","empty nest","dual-worker|dual worker"]},
  {t:"Families", q:"Name one of the Rapoports' five types of family diversity", a:["organisational","cultural","social class|class","life-course|life course","cohort"]},
  {t:"Families", q:"Name one of Murdock's four functions of the family", a:["sexual","reproductive","economic","educational"]},
  {t:"Families", q:"Name an alternative to the nuclear family household", a:["commune","kibbutz|kibbutzim","single-person household|living alone","shared house|flat share","care home"]},
  {t:"Families", q:"Name a way the family serves capitalism, according to Zaretsky", a:["unpaid labour|unpaid domestic labour|housework","reproducing the workforce|reproducing labour","inheritance|passing on wealth","unit of consumption|consumption"]},
  {t:"Families", q:"Name a change in marriage patterns in the UK", a:["fewer marriages|decline in marriage","marrying later|later marriage","more cohabitation|cohabitation","same-sex marriage","fewer religious ceremonies|fewer church weddings","more births outside marriage","serial monogamy"]},
  // Family roles
  {t:"Family roles", q:"Name a reason for the rise in divorce", a:["changes in the law|law|divorce law","changing attitudes|less stigma|attitudes","secularisation","women's position|women working|financial independence","media|media influence|romantic love"]},
  {t:"Family roles", q:"Name a sociologist who studied conjugal roles or power in the family", a:["Bott","Willmott|willmott and young","Young","Oakley","Edgell","Pahl","Scott|scott and clery","Duncombe|duncombe and marsden","Marsden"]},
  {t:"Family roles", q:"Name one of Willmott and Young's stages of the family", a:["pre-industrial","early industrial|industrial","symmetrical","stratified diffusion"]},
  {t:"Family roles", q:"Name one part of the triple shift", a:["paid work|paid employment","domestic work|housework|childcare","emotional work|emotion work"]},
  // Education
  {t:"Education", q:"Name a type of school", a:["comprehensive","academy","free school","faith school","grammar school","private school|independent school","public school","secondary modern","state school"]},
  {t:"Education", q:"Name an internal factor affecting achievement", a:["labelling","setting","streaming","banding","hidden curriculum","school ethos|ethos","subcultures|counter-school culture|anti-school subculture","self-fulfilling prophecy","ethnocentric curriculum","teacher expectations"]},
  {t:"Education", q:"Name an external factor affecting achievement", a:["material deprivation|poverty","cultural deprivation","cultural capital","parents' attitudes|parental attitudes|parents","language|speech codes","housing|overcrowding","diet","job market"]},
  {t:"Education", q:"Name a sociologist who studied education", a:["Durkheim","Parsons","Bowles|bowles and gintis","Gintis","Willis","Ball","Gewirtz","Halsey","Rosenthal|rosenthal and jacobson","Illich","Wright","Mirza"]},
  {t:"Education", q:"Name something taught through the hidden curriculum", a:["punctuality|being on time","obedience|obeying authority|respect for authority","hierarchy","competition","conformity","wearing uniform|uniform","waiting your turn"]},
  // Crime
  {t:"Crime", q:"Name one of Merton's responses to strain", a:["conformity","innovation","ritualism","retreatism","rebellion"]},
  {t:"Crime", q:"Name an agency of formal social control", a:["police","courts","prison|prison service","government","probation|probation service","home office","ministry of justice","serious fraud office"]},
  {t:"Crime", q:"Name a way of measuring crime", a:["official statistics|police recorded crime","victim survey|crime survey|csew","self-report study|self-report survey"]},
  {t:"Crime", q:"Name a sociologist who studied crime", a:["Becker","Merton","Cohen|albert cohen","Stanley Cohen","Heidensohn","Carlen","Durkheim","Hall","Wilson|wilson and kelling","Chambliss","Murray"]},
  {t:"Crime", q:"Name a news value", a:["violence","children","celebrities|celebrity","local|local event","graphic images|images","extraordinary|unusual","easy to understand|simple"]},
  {t:"Crime", q:"Name a reason why people don't report crime", a:["too trivial|minor","fear|fear of revenge","don't trust the police|distrust","privacy|embarrassment|shame","didn't know|unaware","victimless"]},
  // Stratification
  {t:"Stratification", q:"Name a form of social stratification", a:["social class|class","caste","feudalism|feudal","apartheid","slavery"]},
  {t:"Stratification", q:"Name a way of defining or measuring poverty", a:["absolute|absolute poverty","relative|relative poverty","relative deprivation|deprivation index","subjective poverty|subjective","environmental poverty|environmental","60% of median income|low income threshold"]},
  {t:"Stratification", q:"Name a sociologist who studied stratification", a:["Marx","Weber","Davis|davis and moore","Moore","Townsend","Devine","Goldthorpe","Walby","Murray"]},
  {t:"Stratification", q:"Name a type of social mobility", a:["intra-generational|intragenerational","inter-generational|intergenerational","upward","downward"]},
  {t:"Stratification", q:"Name one of Weber's sources of inequality", a:["class","status","power"]},
];
const RARE_ORDER = shuffleR(RARE.map((p,i)=>i), rngFrom("rare-order-v1"));
const RARE_SECS = 20;
const rareNorm = s => String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/'s\b/g,"s").replace(/\bet al\b/g," ").replace(/[^a-z0-9]+/g," ").replace(/\b(the|a|an|and)\b/g," ").replace(/\s+/g,"");
/** Which round today belongs to: rounds start on Mondays and Thursdays. */
function rareRound(dt){ const d=new Date((dt||today())+"T12:00:00"), sinceMon=(d.getDay()+6)%7, back=sinceMon>=3?sinceMon-3:sinceMon;
  const s=new Date(d); s.setDate(d.getDate()-back); const start=`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`;
  const nx=new Date(s); nx.setDate(s.getDate()+(sinceMon>=3?4:3));
  if(dayNum(start)<dayNum("2026-11-30")) return {n:1, key:"2026-11-23", next:"Monday"};   // round 1 runs from launch until Monday 30 November
  return {n:Math.round((dayNum(start)-dayNum("2026-11-30"))*2/7)+2, key:start, next:nx.toLocaleDateString("en-GB",{weekday:"long"})}; }
function rarePrompts(){ const r=rareRound(); if(G.rare && G.rare.k===r.key && G.rare.qs){ const got=G.rare.qs.map(q=>RARE.find(p=>p.q===q)).filter(Boolean); if(got.length) return got; }
  const out=[], L=RARE_ORDER.length, lock=stageInfo().locked;
  for(let j=0; out.length<7 && j<L; j++){ const p=RARE[RARE_ORDER[((r.n*7+j)%L+L)%L]]; if(!NOT_YET.has(p.t) && !lock.has(p.t)) out.push(p); }
  return out; }
let RARE_FREQ=null;
/** How rare an answer is: the less our own cards mention it, the more it's worth (10 to 100 points). */
function rareScores(p){
  if(!RARE_FREQ) RARE_FREQ=" "+DATA.map(d=>((d.q||"")+" "+(d.a||"")).toLowerCase()).join(" \n ")+" ";
  const text=RARE_FREQ;
  const f=p.a.map(a=>{ let m=0; a.split("|").forEach(v=>{ const w=v.toLowerCase().trim(); if(w.length<2) return; const re=new RegExp("(^|[^a-z])"+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"([^a-z]|$)","g"); m=Math.max(m,(text.match(re)||[]).length); }); return m; });
  const lo=Math.min(...f), hi=Math.max(...f);
  return f.map(x=> hi===lo ? 50 : Math.round(10+90*(1-Math.log(1+x-lo)/Math.log(1+hi-lo)))); }
const rareMemo={};
function rareScoresFor(p){ return rareMemo[p.q] || (rareMemo[p.q]=rareScores(p)); }
const RARE_TIERS=[[80,"Ultra rare","💎","#7B2FF7"],[55,"Rare","🟣","#B04BD6"],[30,"Uncommon","🔵","#2563EB"],[0,"Common","⚪","#6B7280"]];
const rareTier = pts => RARE_TIERS.find(t=>pts>=t[0]);
const RARE_ZONES=[[0,"🏠 The micro level"],[700,"🏙️ Local communities"],[1500,"🌍 The macro level"],[2500,"🔥 The deepest structures"]];
const rareZone = m => RARE_ZONES.filter(z=>m>=z[0]).pop()[1];
function rareMatch(p, typed){
  const t=rareNorm(typed); if(t.length<2) return -1;
  for(let i=0;i<p.a.length;i++) for(const v of p.a[i].split("|")){ const n=rareNorm(v); if(!n) continue;
    if(t===n) return i;
    const tol=n.length>=8?2:n.length>=5?1:0; if(tol && Math.abs(t.length-n.length)<=tol && lev(t,n)<=tol) return i;
    if(n.length>=5 && t.includes(n) && t.length<=n.length+10) return i; }
  return -1; }
function rareState(){ const r=rareRound(); if(!G.rare || G.rare.k!==r.key){ G.rare={k:r.key, n:r.n, i:0, res:[], done:false, t0:0}; G.rare.qs=rarePrompts().map(p=>p.q); } else if(!G.rare.qs) G.rare.qs=rarePrompts().map(p=>p.q); return G.rare; }
function rareStart(){ anPlay("rare"); clearInterval(arc.timer); arc.phase="rare"; arc.mode="rare"; const st=rareState();
  if(st.t0 && !st.done && st.res.length===st.i && Date.now()-st.t0>(RARE_SECS+2)*1000) rareSubmit(true, true);   // left mid-question: that one counts as missed
  rareRender(); arcToTop(); }
const rareMetres = st => st.res.reduce((t,r)=>t+r.pts*5,0);
function rareGauge(m){ const pct=Math.min(100, m/3500*100);
  return `<div class="rare-gauge" aria-label="Depth ${m} metres"><div class="rg-water"><i style="height:${pct}%;--w:${pct}%"></i>${RARE_ZONES.map(z=>`<span style="top:${z[0]/3500*100}%">${z[1].split(" ")[0]}</span>`).join("")}</div><b>${m.toLocaleString()} m</b><small>${esc(rareZone(m).replace(/^\S+\s/,""))}</small></div>`; }
function rareRender(){
  const st=rareState(), ps=rarePrompts(), r=rareRound(), m=rareMetres(st);
  clearInterval(arc.timer);
  const head=`<div class="arc-top"><span class="big">💎 Rare Find #${r.n}</span><span class="spacer"></span><button class="btn ghost" id="arcMenu" style="padding:7px 14px">Back</button></div>`;
  if(st.done || st.i>=ps.length){
    if(!st.done) rareFinish(st, ps);
    $("#arcArea").innerHTML=`${head}<div class="rare-wrap">${rareGauge(m)}<div class="rare-main">
      <h3 style="margin:0">You dug ${m.toLocaleString()} metres!</h3><p class="muted" style="margin:4px 0 12px">Deepest zone: <b>${esc(rareZone(m))}</b>${G.st.rareBest?` · Your record: ${G.st.rareBest.toLocaleString()} m`:""}</p>
      <ul class="results">${st.res.map((x,i)=>{ const p=ps[i]; if(!p) return ""; const tr=x.pts?rareTier(x.pts):null; return `<li class="${x.pts?"ok":"no"}"><b>${esc(p.q)}</b><div class="ans">${x.pts?`${esc(x.typed)} · ${tr[2]} ${tr[1]} · ${x.pts*5} m`:(x.typed?`“${esc(x.typed)}” wasn't on the list`:"No answer")}</div></li>`; }).join("")}</ul>
      <div class="share">${esc(rareShare(st))}</div>
      <div class="card-actions" style="justify-content:center"><button class="btn ghost" id="rareCopy">Copy result</button></div>
      <p class="muted" style="text-align:center">New round on ${r.next}. Rounds start every Monday and Thursday.</p></div></div>`;
    $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
    const c=$("#rareCopy"); if(c) c.onclick=()=>{ navigator.clipboard && navigator.clipboard.writeText(rareShare(st)).then(()=>{ c.textContent="Copied ✓"; }).catch(()=>{}); };
    return;
  }
  const p=ps[st.i], t=TMAP[p.t], answered=st.res.length>st.i;
  let body;
  if(!answered){
    if(!st.t0) { st.t0=Date.now(); save(); }
    body=`<p class="rare-q">${esc(p.q)}</p>
      <div class="rare-in"><input id="rareIn" class="search" maxlength="40" autocomplete="off" placeholder="Type any right answer…" aria-label="Your answer"><button class="btn" id="rareGo">Dig<kbd>Enter</kbd></button></div>
      <div class="rare-time"><i id="rareBar"></i></div>
      <p class="muted" style="font-size:13px;margin:6px 0 0">One answer only. The rarer it is, the deeper you dig. Spelling slips are fine.</p>`;
  } else {
    const x=st.res[st.i], sc=rareScoresFor(p), order=p.a.map((a,i)=>i).sort((a,b)=>sc[b]-sc[a]), tr=x.pts?rareTier(x.pts):null;
    body=`<p class="rare-q">${esc(p.q)}</p>
      <div class="rare-fb ${x.pts?"ok":"no"}">${x.pts?`<b>✓ ${esc(p.a[x.hit].split("|")[0])}</b> <span class="rare-tier" style="--tc:${tr[3]}">${tr[2]} ${tr[1]}</span> <b>+${x.pts*5} m</b>`:(x.typed?`<b>“${esc(x.typed)}” isn't on our list.</b> No metres this time.`:`<b>⏰ Time's up!</b> No metres this time.`)}</div>
      <p class="muted" style="margin:10px 0 6px;font-size:14px">All the answers we'd accept, rarest first:</p>
      <div class="rare-chips">${order.map(i=>{ const tt=rareTier(sc[i]); return `<span class="rare-chip ${x.hit===i?"mine":""}" style="--tc:${tt[3]}" title="${tt[1]}">${tt[2]} ${esc(p.a[i].split("|")[0])} <small>${sc[i]*5} m</small></span>`; }).join("")}</div>
      <div class="card-actions" style="justify-content:flex-end"><button class="btn" id="rareNext">${st.i<ps.length-1?"Next prompt":"See how deep you got"}<kbd>Enter</kbd></button></div>`;
  }
  $("#arcArea").innerHTML=`${head}<div class="rare-wrap">${rareGauge(m)}<div class="rare-main">
    <div class="tag"><span style="color:${t.c};font-weight:700">${esc(t.name)}</span> <span class="muted">Prompt ${st.i+1} of ${ps.length}</span></div>${body}</div></div>`;
  $("#arcMenu").onclick=()=>{ clearInterval(arc.timer); arc.phase="menu"; renderArcade(); };
  if(!answered){
    const inp=$("#rareIn"); inp.focus({preventScroll:true});
    inp.onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); rareSubmit(false); } };
    $("#rareGo").onclick=()=>rareSubmit(false);
    const tick=()=>{ const left=RARE_SECS-(Date.now()-st.t0)/1000, b=$("#rareBar"); if(b) b.style.width=Math.max(0,left/RARE_SECS*100)+"%"; if(b) b.classList.toggle("low", left<6); if(left<=0) rareSubmit(true); };
    tick(); arc.timer=setInterval(tick, 100);
  } else { const nx=$("#rareNext"); nx.focus({preventScroll:true}); nx.onclick=()=>{ st.i++; st.t0=0; save(); rareRender(); }; }
}
function rareSubmit(timeout, quiet){
  const st=rareState(), ps=rarePrompts(), p=ps[st.i]; if(!p || st.res.length>st.i) return; clearInterval(arc.timer);
  const inp=$("#rareIn"), typed=(!quiet && inp ? inp.value : "").trim().slice(0,40);
  if(!timeout && !typed){ if(inp){ inp.classList.remove("shake"); void inp.offsetWidth; inp.classList.add("shake"); } arc.timer=setInterval(()=>{ const left=RARE_SECS-(Date.now()-st.t0)/1000, b=$("#rareBar"); if(b) b.style.width=Math.max(0,left/RARE_SECS*100)+"%"; if(left<=0) rareSubmit(true); },100); return; }
  const hit=rareMatch(p, typed), pts=hit>=0?rareScoresFor(p)[hit]:0;
  st.res.push({typed, hit, pts}); save();
  if(!quiet){ try{ fxStudy(); }catch(e){} anAnswer("rare", hit>=0); sfx(hit>=0?(pts>=80?"lvl":"ok"):"no"); if(pts>=80) confetti(90); rareRender(); }
}
function rareFinish(st, ps){
  st.done=true; const m=rareMetres(st), got=st.res.filter(x=>x.pts).length;
  G.st.rareRounds=(G.st.rareRounds||0)+1; if(m>(G.st.rareBest||0)) G.st.rareBest=m;
  if(st.res.some(x=>x.pts>=80)) G.flags.rareGem=1;
  addXP(10+Math.round(m/25), false); G.hist[today()]=(G.hist[today()]||0)+1;
  track("game_finish", `rare find: ${m} m, ${got}/${ps.length}`); save(); checkBadges();
}
function rareShare(st){ return `💎 Rare Find #${rareRound().n} · ${rareMetres(st).toLocaleString()} m\n`+st.res.map(x=>x.pts?rareTier(x.pts)[2]:"⬛").join(""); }

/* ---- Escape room: a new room every Monday, five locks, beat the clock ---- */
const ESC_ROOMS = [
 {t:"Key concepts", icon:"🧩", name:"The Culture Club", story:"You've been locked in a club where nobody will tell you the rules. Crack five locks by learning the norms, before you're thrown out for deviance…", locks:[
  {k:"code", q:"The keypad needs two numbers side by side: how many founders of sociology are usually named (Marx, Durkheim, Weber), then the century sociology developed in.", a:"319", hint:"Three founders. Sociology developed in the 1800s, the 19th century."},
  {k:"word", q:"Spell the password from the first letter of each answer.", clues:["Rules that define expected behaviour in a situation","The hierarchy of jobs in a society: the ___ structure","The behaviour expected of someone in a social position, like parent or pupil","A status that overrides all others, like 'criminal': ___ status","Learning the culture, norms and values of your society"], a:"NORMS", hint:"Norms, Occupational…"},
  {k:"order", q:"Put the life course in order to open the door.", items:["Primary socialisation in the family","Starting school","Peer group influence as a teenager","Starting work","Becoming a parent"]},
  {k:"match", q:"Connect each term to its example to power the lift.", pairs:[["Norm","Queueing at a bus stop"],["Value","Respect for human life"],["Canalisation","Giving girls dolls"],["Ascribed status","Being born a prince"],["Achieved status","Becoming a doctor"]]},
  {k:"truth", q:"Three of these are true. Pull the lever by the FALSE one to escape.", opts:["Sex is biological; gender is social", "Sociologists mostly favour the nature side of the debate", "Primary socialisation usually happens in the family", "Ethnicity is based on shared cultural traditions"], a:1}]},
 {t:"Theories", icon:"🏛️", name:"The Founders' Library", story:"Marx, Durkheim and Weber have locked you in their library. Prove you know their ideas to get out…", locks:[
  {k:"code", q:"The safe opens with Weber's birth year, then Durkheim's death year.", a:"18641917", hint:"Weber: 1864–1920. Durkheim: 1858–1917."},
  {k:"word", q:"Spell the password from the first letter of each answer.", clues:["The economic system Marx said generates wealth for the bourgeoisie","Interactionist idea: a name given to someone that changes how they behave","Durkheim's word for normlessness","Weber's word for prestige or social standing","An approach that says society shapes our behaviour: a ___ approach"], a:"CLASS", hint:"Capitalism, Labelling…"},
  {k:"order", q:"Put Marx's prediction in order to open the door.", items:["The bourgeoisie exploit the proletariat","The proletariat grow poorer","The proletariat become class conscious","Revolution","A classless, communist society"]},
  {k:"match", q:"Connect each perspective to its key idea to power the lift.", pairs:[["Functionalism","Value consensus"],["Marxism","Class conflict"],["Feminism","Patriarchy"],["Interactionism","Labelling"],["New Right","Culture of dependency"]]},
  {k:"truth", q:"Three of these are true. Pull the lever by the FALSE one to escape.", opts:["Durkheim helped found functionalism", "Marx predicted a proletarian revolution", "Weber said class is the only form of inequality", "Martineau is often called the first female sociologist"], a:2}]},
 {t:"RM", icon:"📋", name:"The Research Office", story:"The ethics committee has locked the office until you design a proper study. Five locks stand between you and the exit…", locks:[
  {k:"code", q:"The keypad: how many steps of research design are in your booklet, then how many people the CSEW asks (in thousands).", a:"850", hint:"Eight steps. Around 50,000 people."},
  {k:"word", q:"Spell the password from the first letter of each answer.", clues:["A survey asking people about crimes done to them: a ___ survey","Neither researcher nor reader can identify a respondent","A study of the same group over a long period","Agreeing to take part once the study is explained: ___ consent","Misleading participants about the real aim of a study"], a:"VALID", hint:"Victim, Anonymity…"},
  {k:"order", q:"Put the research process in order to open the door.", items:["Review the literature","Set a research aim","Choose a method","Carry out a pilot study","Select a sample","Collect and analyse the data"]},
  {k:"match", q:"Connect each sampling method to how it works to power the lift.", pairs:[["Random","Everyone has an equal chance"],["Systematic","Every nth name on a list"],["Stratified","Matches the population's proportions"],["Snowball","Participants introduce others"],["Quota","Set numbers from each category"]]},
  {k:"truth", q:"Three of these are true. Pull the lever by the FALSE one to escape.", opts:["Positivists prefer quantitative methods", "Covert observation raises the issue of informed consent", "The census is secondary data for a sociologist", "Unstructured interviews are usually high in reliability"], a:3}]},
 {t:"Families", icon:"👪", name:"The Cereal Packet House", story:"You're trapped inside the perfect advert family. Prove families are more diverse than this to escape…", locks:[
  {k:"code", q:"The keypad: how many societies Murdock studied, then how many functions he said the family has.", a:"2504", hint:"A quarter of a thousand societies. Sexual, reproductive, economic, educational."},
  {k:"word", q:"Spell the password from the first letter of each answer.", clues:["People living at the same address who share facilities","Feminist who found housewives worked 77 hours a week","Being married to only one person at a time","A family stretching beyond parents and children, e.g. grandparents","The decline of religion's influence in society"], a:"HOMES", hint:"Household, Oakley…"},
  {k:"order", q:"Put these in order of time to open the door.", items:["Pre-industrial family works together on the land","Industrial revolution: work moves to factories","Murdock studies 250 societies (1949)","Rapoports identify five types of diversity (1982)","Same-sex marriage becomes legal (2014)"]},
  {k:"match", q:"Connect each sociologist to their idea to power the lift.", pairs:[["Murdock","Universal nuclear family"],["Parsons","Warm bath theory"],["Rapoport and Rapoport","Five types of family diversity"],["Zaretsky","Unit of consumption"],["Delphy and Leonard","Wives' labour is exploited"]]},
  {k:"truth", q:"Three of these are true. Pull the lever by the FALSE one to escape.", opts:["The Rapoports were pessimistic about family diversity", "A household can be one person living alone", "Kibbutzim are found in Israel", "China's one-child policy ended in 2016"], a:0}]},
 {t:"Education", icon:"🔔", name:"The Detention Room", story:"The hidden curriculum has kept you behind after school. Answer correctly before the bell rings…", locks:[
  {k:"code", q:"The keypad: the year of the Butler Act, then how many students Bowles and Gintis studied.", a:"1944237", hint:"Free secondary education for all came during the Second World War. A little under 250 students."},
  {k:"word", q:"Spell the password from the first letter of each answer.", clues:["Lacking the goods and resources typical in society: ___ deprivation","A curriculum that reflects one culture: an ___ curriculum","Parsons: sorting people into the jobs that suit them: ___ allocation","He argued schools should be abolished (de-schooling)","The 1944 system of grammar, technical and secondary modern schools: the ___ system"], a:"MERIT", hint:"Material, Ethnocentric…"},
  {k:"order", q:"Put the history of schooling in order to open the door.", items:["1870 Forster Act","1944 Butler Act","1965 comprehensives","1988 Education Reform Act","2000s academies"]},
  {k:"match", q:"Connect each study to its finding to power the lift.", pairs:[["Willis","Counter-school culture"],["Rosenthal and Jacobson","Self-fulfilling prophecy"],["Ball","Banding affects behaviour"],["Halsey","Class affects university entry"],["Ball, Bowe and Gewirtz","League tables and parental choice"]]},
  {k:"truth", q:"Three of these are true. Pull the lever by the FALSE one to escape.", opts:["About 7% of UK children go to private schools", "Illich wanted every child to stay in school longer", "Girls have outperformed boys at GCSE since the late 1980s", "Durkheim said education creates social cohesion"], a:1}]},
 {t:"Crime", icon:"🕶️", name:"The Interview Room", story:"You've been labelled a suspect. Clear your name by cracking five locks before your label becomes a master status…", locks:[
  {k:"code", q:"The keypad: the age of criminal responsibility in England and Wales, then the number of women in Carlen's study.", a:"1039", hint:"Double figures for the age. Just under 40 women."},
  {k:"word", q:"Spell the password from the first letter of each answer.", clues:["He claimed criminals could be identified by their physical features","Durkheim's word for normlessness","Interactionist who said deviance is created by labelling","Risky behaviour done for the thrill, often by young people","A formal written rule enforced by the state"], a:"LABEL", hint:"Lombroso, Anomie…"},
  {k:"order", q:"Put the labelling process in order to open the door.", items:["An act is committed","It is labelled as deviant","The label becomes a master status","The person is treated differently","They act on the label: a self-fulfilling prophecy"]},
  {k:"match", q:"Connect each sociologist to their theory to power the lift.", pairs:[["Merton","Strain theory"],["Albert Cohen","Status frustration"],["Becker","Labelling"],["Heidensohn","Control of women"],["Carlen","Class deal and gender deal"]]},
  {k:"truth", q:"Three of these are true. Pull the lever by the FALSE one to escape.", opts:["The CSEW suggests only around 4 in 10 crimes are reported", "About 4% of prisoners are women", "Durkheim said all crime is harmful and avoidable", "Stanley Cohen studied the mods and rockers"], a:2}]},
 {t:"Stratification", icon:"🎩", name:"The Penthouse", story:"The bourgeoisie have locked you in their penthouse. Climb down the social hierarchy and out through the door…", locks:[
  {k:"code", q:"The keypad: the % in poverty Townsend found, then how many people Devine interviewed.", a:"2262", hint:"Just over a fifth of the population. A little over 60 interviews."},
  {k:"word", q:"Spell the password from the first letter of each answer.", clues:["Marx's working class, who sell their labour","A stratification system where people can move between layers: an ___ system","Assets such as property, land and savings","Goldthorpe tested the ___ thesis in Luton","Townsend's preferred measure of poverty: ___ deprivation"], a:"POWER", hint:"Proletariat, Open…"},
  {k:"order", q:"Put feudal society in order, from top to bottom, to open the door.", items:["The king","Nobles","Knights","Peasants"]},
  {k:"match", q:"Connect each sociologist to their idea to power the lift.", pairs:[["Davis and Moore","Functionally important roles"],["Townsend","Relative deprivation"],["Murray","The underclass"],["Walby","Six structures of patriarchy"],["Devine","No new working class"]]},
  {k:"truth", q:"Three of these are true. Pull the lever by the FALSE one to escape.", opts:["Wealth is distributed more unequally than income", "Caste is a closed system", "The NS-SEC replaced the Registrar General's scale", "Davis and Moore said inequality is harmful and should end"], a:3}]},
];
const ESC_KINDS = {code:"🔢 Keypad", word:"🔤 Password", order:"🔀 Sequence", match:"🔌 Wiring", truth:"🕹️ Lever"};
function escWeek(){ const wk=weekDays()[0]; return {key:wk, n:Math.round((dayNum(wk)-dayNum("2026-11-30"))/7)+1}; }
function escRoom(){ const w=escWeek(), lock=stageInfo().locked, ok=ESC_ROOMS.filter(r=>!NOT_YET.has(r.t) && !lock.has(r.t)); const pool=ok.length?ok:ESC_ROOMS; return pool[((w.n-1)%pool.length+pool.length)%pool.length]; }
function escState(){ const w=escWeek(); if(!G.esc || G.esc.k!==w.key) G.esc={k:w.key, room:escRoom().name, i:0, t0:0, pen:0, hints:0, done:false, time:0, used:{}}; return G.esc; }
const escRoomOf = st => ESC_ROOMS.find(r=>r.name===st.room) || escRoom();
const escElapsed = st => st.done ? st.time : st.t0 ? Math.floor((Date.now()-st.t0)/1000)+st.pen : 0;
const mmss = s => `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
let escOrder=[], escTick=null;
function escStart(){ anPlay("escape"); clearInterval(arc.timer); arc.phase="escape"; arc.mode="escape"; escOrder=[]; escRender(); arcToTop(); }
function escRender(){
  const st=escState(), room=escRoomOf(st), w=escWeek(), area=$("#arcArea"); clearInterval(escTick);
  const doors=room.locks.map((l,i)=>`<span class="esc-door ${i<st.i||st.done?"open":i===st.i?"now":""}" title="${ESC_KINDS[l.k]}">${i<st.i||st.done?"🔓":"🔒"}</span>`).join("");
  const head=`<div class="arc-top"><span class="big">🔐 Escape room #${w.n}</span><span class="spacer"></span><span class="esc-clock" id="escClock">⏱ ${mmss(escElapsed(st))}</span><button class="btn ghost" id="arcMenu" style="padding:7px 14px">Back</button></div>
    <div class="esc-room"><div class="esc-title"><span class="esc-ic">${room.icon}</span><div><b>${esc(room.name)}</b><small>${esc(room.story)}</small></div></div><div class="esc-doors">${doors}</div></div>`;
  if(st.done){
    area.innerHTML=`${head}<div class="empty"><p class="score" style="font-size:44px">🎉 You escaped!</p><p>Time: <b>${mmss(st.time)}</b>${st.hints?` · ${st.hints} hint${st.hints>1?"s":""} used`:""}${G.st.escBest?` · Your best: ${mmss(G.st.escBest)}`:""}</p>
      <div class="share" id="escShare">${esc(escShareText(st, room))}</div><div class="card-actions" style="justify-content:center"><button class="btn ghost" id="escCopy">Copy result</button></div>
      <p class="muted">A new room opens on Monday.</p></div>`;
    $("#arcMenu").onclick=()=>{ arc.phase="menu"; renderArcade(); };
    const c=$("#escCopy"); c.onclick=()=>{ navigator.clipboard && navigator.clipboard.writeText(escShareText(st, room)).then(()=>{ c.textContent="Copied ✓"; }).catch(()=>{}); };
    return;
  }
  if(!st.t0){ st.t0=Date.now(); save(); }
  const L=room.locks[st.i], used=!!st.used[st.i];
  let body="";
  if(L.k==="code") body=`<div class="esc-pad"><input id="escIn" class="search" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="Enter the code"><button class="btn" id="escGo">Unlock<kbd>Enter</kbd></button></div>`;
  else if(L.k==="word") body=`<ol class="esc-clues">${L.clues.map(c=>`<li>${esc(c)}</li>`).join("")}</ol><div class="esc-pad"><input id="escIn" class="search" maxlength="12" autocomplete="off" placeholder="Password" style="text-transform:uppercase"><button class="btn" id="escGo">Unlock<kbd>Enter</kbd></button></div>`;
  else if(L.k==="order"){ const sh=L._sh||(L._sh=shuffleR(L.items.map((x,i)=>i), rngFrom("esc"+w.key+room.name+st.i)));
    body=`<div class="esc-picked">${escOrder.map((j,n)=>`<span>${n+1}. ${esc(L.items[j])}</span>`).join("")||'<span class="muted">Tap the steps in order…</span>'}</div><div class="esc-opts">${sh.filter(j=>!escOrder.includes(j)).map(j=>`<button class="opt" data-eo="${j}">${esc(L.items[j])}</button>`).join("")}</div>`; }
  else if(L.k==="match"){ const rights=L._r||(L._r=shuffleR(L.pairs.map(p=>p[1]), rngFrom("escm"+w.key+room.name)));
    body=`<div class="esc-match">${L.pairs.map((p,i)=>`<label><b>${esc(p[0])}</b><select id="escM${i}"><option value="">Choose…</option>${rights.map(r=>`<option${used&&i===0&&r===p[1]?" selected":""}>${esc(r)}</option>`).join("")}</select></label>`).join("")}</div><div class="card-actions"><button class="btn" id="escGo">Connect the wires</button></div>`; }
  else if(L.k==="truth") body=`<div class="esc-opts">${shuffleR(L.opts.map((o,i)=>[o,i]), rngFrom("esct"+w.key+room.name)).map(([o,i])=>`<button class="opt ${used&&i===(L.a+1)%L.opts.length?"dim":""}" data-et="${i}" ${used&&i===(L.a+1)%L.opts.length?"disabled":""}>${esc(o)}</button>`).join("")}</div>`;
  const hintTxt = used ? (L.hint || (L.k==="order"?`It starts with “${L.items[0]}”.`:L.k==="match"?"One wire has been connected for you.":"One true statement has been crossed out.")) : "";
  area.innerHTML=`${head}<div class="esc-lock"><div class="tag">${ESC_KINDS[L.k]} · Lock ${st.i+1} of ${room.locks.length}</div><p class="esc-q">${esc(L.q)}</p>${body}
    <div id="escMsg" class="gapfb" aria-live="polite"></div>
    <p class="esc-hint">${used?`💡 ${esc(hintTxt)}`:`<button class="linkbtn" id="escHint">💡 Need a hint? (+60 seconds)</button>`}</p></div>`;
  $("#arcMenu").onclick=()=>{ clearInterval(escTick); arc.phase="menu"; renderArcade(); };
  const h=$("#escHint"); if(h) h.onclick=()=>{ st.used[st.i]=1; st.hints++; st.pen+=60; save(); escRender(); };
  const inp=$("#escIn"); if(inp){ inp.focus({preventScroll:true}); inp.onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); escTry(); } }; }
  const go=$("#escGo"); if(go) go.onclick=escTry;
  document.querySelectorAll("[data-eo]").forEach(b=>b.onclick=()=>{ const j=+b.dataset.eo, need=escOrder.length;
    if(j===need){ escOrder.push(j); if(escOrder.length===L.items.length) return escSolve(); escRender(); }
    else { st.pen+=10; save(); escOrder=[]; escRender(); escMsg("❌ Wrong order. The sequence resets (+10 s).", true); } });
  document.querySelectorAll("[data-et]").forEach(b=>b.onclick=()=>{ if(+b.dataset.et===L.a) escSolve(); else { st.pen+=30; save(); b.disabled=true; b.classList.add("wrong"); escMsg("❌ That one's actually true! (+30 s)", true); } });
  escTick=setInterval(()=>{ const c=$("#escClock"); if(!c || arc.phase!=="escape"){ clearInterval(escTick); return; } c.textContent="⏱ "+mmss(escElapsed(st)); }, 1000);
}
function escMsg(t, bad){ const m=$("#escMsg"); if(m) m.innerHTML=`<b style="color:var(--${bad?"warn":"good"})">${esc(t)}</b>`; }
function escTry(){
  const st=escState(), L=escRoomOf(st).locks[st.i];
  if(L.k==="code" || L.k==="word"){ const v=($("#escIn").value||"").replace(/\s+/g,"").toUpperCase(); if(!v) return;
    if(v===L.a.toUpperCase()) return escSolve(); st.pen+=15; save(); const i=$("#escIn"); i.value=""; i.classList.remove("shake"); void i.offsetWidth; i.classList.add("shake"); escMsg("❌ Not quite. Try again (+15 s).", true); return; }
  if(L.k==="match"){ let right=0; L.pairs.forEach((p,i)=>{ if(($("#escM"+i)||{}).value===p[1]) right++; });
    if(right===L.pairs.length) return escSolve(); st.pen+=15; save(); escMsg(`⚡ ${right} of ${L.pairs.length} wires are right. Keep going (+15 s).`, true); }
}
function escSolve(){
  const st=escState(), room=escRoomOf(st); sfx("badge"); escOrder=[]; st.i++; try{ fxStudy(); }catch(e){}
  if(st.i>=room.locks.length){ st.done=true; st.time=Math.floor((Date.now()-st.t0)/1000)+st.pen;
    if(!G.st.escBest || st.time<G.st.escBest) G.st.escBest=st.time; G.st.escapes=(G.st.escapes||0)+1;
    const xp=60+Math.max(0, 60-Math.floor(st.time/60)*5); addXP(xp,false); if(typeof addCoins==="function") addCoins(30, "escaping the room");
    G.hist[today()]=(G.hist[today()]||0); confetti(220); track("game_finish", `escape: ${room.name} in ${st.time}s, ${st.hints} hints`);
    setTimeout(()=>toast("🔓","You escaped! +"+xp+" XP", `${room.name} in ${mmss(st.time)}. A new room opens on Monday.`), 300); checkBadges(); }
  save(); escRender();
}
function escShareText(st, room){ return `🔐 Fount Escape #${escWeek().n} · ${room.name}\nEscaped in ${mmss(st.time)}${st.hints?` (${st.hints} hint${st.hints>1?"s":""})`:""}\n${"🔓".repeat(room.locks.length)}`; }

/* ================= 12-MARK EXTENDED ANSWER PRACTICE (content) ================= */
const EXT = [
 // ---------- FAMILIES ----------
 {id:"f1", t:"Families", q:"Discuss how far sociologists would agree that the nuclear family is a beneficial institution.",
  model:"The nuclear family is a family of two parents and their dependent children living together. Functionalists see it as beneficial for individuals and society, but Marxists and feminists argue it mainly benefits capitalism or men.\n\nFunctionalists would strongly agree. Murdock studied 250 societies and argued the nuclear family is a universal institution performing four vital functions: sexual, reproductive, economic and educational. Parsons added that it carries out primary socialisation, teaching children society's shared norms and values, and stabilises adult personalities like a 'warm bath'. This suggests the nuclear family benefits both individuals and society by creating stable, well-socialised members. However, critics argue this view is outdated and ignores the darker side of family life, such as domestic violence and child abuse, as well as the growth of family diversity identified by the Rapoports.\n\nMarxists would disagree. Zaretsky argues the family benefits capitalism rather than everyone: women's unpaid domestic labour supports the workforce for free, the family reproduces the next generation of workers, the bourgeoisie pass on wealth through inheritance, and the family acts as a unit of consumption buying capitalism's products. This means the family maintains class inequality rather than benefiting all. However, functionalists would argue Marxists ignore the emotional support and positive functions families provide, and most people say they are happy with family life.\n\nFeminists such as Delphy and Leonard argue the nuclear family is patriarchal. Men exploit women's unpaid labour, sit at the top of the family hierarchy and make the important decisions. Oakley found housewives worked on average 77 hours a week and 70% were dissatisfied, and Duncombe and Marsden argue women now work a triple shift. This shows the family benefits men more than women. However, liberal feminists would point out that roles are becoming more equal, supporting Willmott and Young's idea of the symmetrical family.\n\nIn conclusion, functionalists would agree that the nuclear family is beneficial, but conflict theorists show these benefits are not shared equally. Overall, sociologists would only partly agree: the family can benefit individuals, but it can also reproduce class and gender inequality.",
  ao:{AO1:["Accurate definition of the nuclear family","Murdock's four functions and Parsons' two functions","Zaretsky's ways the family serves capitalism","Delphy and Leonard / Oakley / triple shift"],
      AO2:["Applies each perspective directly to whether the family is 'beneficial'","Uses evidence (250 societies, 77 hours, 70% dissatisfied) to support points"],
      AO3:["Evaluates functionalism (dark side, diversity)","Evaluates Marxism and feminism (positive functions, symmetrical family)","Clear conclusion saying how far sociologists agree"]}},
 {id:"f2", t:"Family roles", q:"Discuss how far sociologists would agree that the changing social position of women is the main reason for the rise in divorce over the past 50 years.",
  model:"Divorce is the legal ending of a marriage. Divorce rose sharply after 1971, and sociologists offer several explanations, including women's changing position, changes in the law, secularisation and changing attitudes.\n\nMany sociologists, especially feminists, would agree that women's changing position is the main reason. More women are now in paid employment, giving them financial independence, so they no longer have to stay in unhappy marriages for economic security. Women file most divorce petitions, which suggests they are more willing to end marriages that don't meet their expectations of equality. Feminists such as Oakley argue the conventional family is patriarchal, so rising divorce may show women rejecting this. However, financial independence alone does not explain why the divorce rate rose so quickly after a single point in time.\n\nOthers argue changes in the law were more important. The Divorce Reform Act 1969 made 'irretrievable breakdown' the only ground for divorce, so couples no longer had to prove adultery or cruelty, and legal aid from 1949 made divorce affordable. More recently, no-fault divorce in 2022 made the process even easier. This explains the sudden jumps in divorce after new laws. However, laws only make divorce possible: they don't explain why people want to divorce, so they work alongside other factors.\n\nSecularisation and changing attitudes also matter. As religion has declined, fewer people see divorce as morally wrong, and the stigma attached to divorce has fallen. The media's focus on romantic love may also raise expectations of marriage, so more marriages fail to meet them. Functionalists even see divorce as positive, as it ends dysfunctional marriages and allows people to remarry. However, these explanations are hard to measure, and religion still matters to some groups.\n\nIn conclusion, the changing position of women is a very important reason for rising divorce, but most sociologists would argue it works together with legal change, secularisation and changing attitudes. Sociologists would therefore only partly agree that it is the main reason.",
  ao:{AO1:["Women's employment and financial independence","Divorce law changes (1949, 1969, 2022)","Secularisation, attitudes and media influence"],
      AO2:["Links each factor to the rise in divorce","Uses facts such as women filing most petitions"],
      AO3:["Evaluates whether each factor alone explains the rise","Considers functionalist and feminist views of divorce","Reaches a clear judgement on 'main reason'"]}},
 {id:"f3", t:"Family roles", q:"Discuss how far sociologists would agree that conjugal roles have become more equal.",
  model:"Conjugal roles are the domestic roles of married or cohabiting partners. Bott distinguished between segregated roles, with a clear division of labour, and joint roles, where tasks and leisure are shared.\n\nWillmott and Young, functionalists, would agree. Using historical research and surveys of nearly 2,000 people in London, they argued the family had become symmetrical: husbands and wives still did different tasks but made similar contributions, sharing chores, decisions and leisure time at home. Through stratified diffusion, they predicted these changes would spread from the middle class to the working class. British Social Attitudes data supports changing attitudes: agreement that 'a man's job is to earn money and a woman's is to look after the home' fell from 28% in 1989 to 13% in 2012. However, attitudes are not the same as behaviour.\n\nFeminists would disagree. Oakley criticised Willmott and Young for counting a husband who helped once a week as sharing, and found housewives worked 77 hours a week. Scott and Clery (2013) found that although attitudes had changed, women still did most of the laundry and housework, working a double shift. Duncombe and Marsden argue women now work a triple shift of paid work, housework and emotional work. This shows inequality continues even when women are in paid work.\n\nPower and decision-making also remain unequal. Edgell found that men made the important decisions, such as moving house, while women made minor ones, and Pahl found money management reflects who earns more. However, Pahl also found more financial independence among younger couples and where women worked full time, suggesting some change.\n\nIn conclusion, there is evidence that conjugal roles have become more equal in attitudes and in some couples, as Willmott and Young suggest. But feminist research shows women still do most domestic work and men hold more power. Sociologists would therefore only partly agree.",
  ao:{AO1:["Bott's segregated and joint roles","Willmott and Young's symmetrical family and stratified diffusion","Oakley, Scott and Clery, triple shift, Edgell, Pahl"],
      AO2:["Uses statistics (28% to 13%) and findings to address 'more equal'","Distinguishes attitudes from behaviour"],
      AO3:["Evaluates Willmott and Young using Oakley","Weighs evidence of change against continuing inequality","Clear conclusion"]}},
 // ---------- EDUCATION ----------
 {id:"e1", t:"Education", q:"Discuss how far sociologists would agree that the main function of education is to create social cohesion.",
  model:"Social cohesion is a sense of belonging to wider society, where people are bound together by shared values. Functionalists see this as education's main role, while Marxists argue education mainly serves the ruling class.\n\nFunctionalists would agree. Durkheim argued the main function of education is to pass on society's norms and values, making society a united whole. Teaching subjects like history gives pupils a shared sense of identity and links the individual to wider society, while learning to cooperate at school prepares them for adult life. Parsons saw school as a bridge between the family and wider society, where pupils are judged by universalistic standards that apply to everyone. However, critics argue that an ethnocentric curriculum may exclude minority ethnic pupils, so education may not create cohesion for everyone.\n\nParsons also highlighted other functions, such as role allocation: education sorts people into the jobs that suit their talents through a meritocratic system. This suggests cohesion is not the only function. However, Halsey's longitudinal study found service-class boys were 11 times more likely than working-class boys to go to university, which challenges the idea that education is meritocratic.\n\nMarxists would disagree. Bowles and Gintis argue that through the correspondence principle, school mirrors the workplace: the hidden curriculum teaches obedience and acceptance of hierarchy, producing a passive workforce for capitalism. The myth of meritocracy makes working-class pupils blame themselves for failure. Willis' study of 12 working-class 'lads' showed how a counter-school culture prepared them for manual jobs. However, Willis also shows that pupils don't passively accept the hidden curriculum, and Bowles and Gintis' study of American pupils is now dated.\n\nIn conclusion, functionalists would agree that education creates social cohesion, but Marxists argue its main function is to reproduce class inequality. Since evidence shows class still shapes achievement, sociologists would only partly agree.",
  ao:{AO1:["Durkheim on norms, values and social cohesion","Parsons: bridge, universalistic standards, role allocation","Bowles and Gintis, Willis, Halsey"],
      AO2:["Applies examples (history lessons, hidden curriculum) to the question","Uses Halsey's figures as evidence"],
      AO3:["Evaluates functionalism (ethnocentric curriculum, meritocracy myth)","Evaluates Marxism (Willis, dated study)","Clear conclusion"]}},
 {id:"e2", t:"Education", q:"Discuss how far sociologists would agree that social class is the biggest factor affecting educational achievement.",
  model:"Educational achievement varies by social class, gender and ethnicity. Many sociologists see class as the most important factor, but others highlight gender and ethnicity.\n\nMany sociologists would agree that class is the biggest factor. Material deprivation means working-class pupils may lack a quiet place to study, books or a computer, while pupils on free school meals are much less likely to get good GCSEs. Middle-class pupils benefit from cultural capital: the knowledge, values and experiences schools reward. Halsey found service-class boys were 11 times more likely to reach university, and Ball, Bowe and Gewirtz showed middle-class parents use their knowledge and money to get into the best schools. Marxists such as Bowles and Gintis argue education reproduces class inequality. However, this can overlook pupils who succeed despite disadvantage, and it may underestimate other factors.\n\nInternal factors also link to class. Ball found in Beachside Comprehensive that higher-class pupils were more likely to be placed in top bands, and teacher expectations shaped behaviour. Rosenthal and Jacobson's study shows the power of the self-fulfilling prophecy. This suggests class works through labelling inside school, not just home background.\n\nOthers would argue gender is now more important. Girls have outperformed boys at GCSE since the late 1980s, which liberal feminists link to changing ambitions (the 'genderquake') and equal opportunities policies. Some argue a crisis of masculinity leads boys to underachieve. However, the gender gap is smaller than the class gap, and middle-class boys still do better than working-class girls.\n\nEthnicity also matters: Chinese and Indian pupils achieve highest, while Black Caribbean pupils achieve less. Wright found teachers stereotyped Black Caribbean boys as troublemakers, showing labelling and institutional racism. However, Reid argued ethnicity often 'doubles up' with class disadvantage.\n\nIn conclusion, gender and ethnicity matter, but they often interact with class. Most sociologists would largely agree that social class is the biggest single factor in educational achievement.",
  ao:{AO1:["Material and cultural deprivation, cultural capital","Halsey, Ball, Ball Bowe and Gewirtz, Rosenthal and Jacobson","Gender (genderquake) and ethnicity (Wright, Reid)"],
      AO2:["Applies factors to differences in achievement between groups","Uses statistics and studies as evidence"],
      AO3:["Weighs class against gender and ethnicity","Recognises interaction between factors (doubling up)","Clear conclusion"]}},
 {id:"e3", t:"Education", q:"Discuss how far sociologists would agree that private schools create inequality in society.",
  model:"Private (independent) schools are funded by fees rather than the state. About 7% of UK children attend them, and sociologists disagree about whether they create inequality.\n\nMarxists would strongly agree. They argue private schools allow the wealthy to buy advantage and pass privilege to their children, reproducing class inequality. Private schools often have smaller classes and better resources, and in 2021 47.5% of private school students got A or A* at A-level compared to 25.3% in state schools. The Sutton Trust found that although only 7% attend private schools, former private pupils hold around 65% of top jobs. Pupils also gain cultural and social capital, such as networks that help them into elite careers. However, some of this difference reflects family background rather than the school itself.\n\nFunctionalists might disagree. They could argue private schools offer choice, high standards and competition, and help to allocate talented people into functionally important roles. Parents also have a right to spend their money on education. However, this assumes society is meritocratic, when access to private schools depends on wealth rather than talent.\n\nOthers argue the state system creates inequality too. Grammar schools select by ability, and Ball, Bowe and Gewirtz found marketisation meant middle-class parents could use their knowledge and money to get into the best state schools. This suggests inequality comes from class advantages throughout education, not just private schools. Also, many successful people attended state schools.\n\nIn conclusion, Marxists would argue private schools clearly create and reproduce inequality, and the evidence on top jobs supports this. However, inequality also exists within the state system. Sociologists would largely agree that private schools add to inequality, though they are not the only cause.",
  ao:{AO1:["Definition and 7% figure","Marxist view, cultural and social capital","Functionalist view, marketisation (Ball, Bowe and Gewirtz)"],
      AO2:["Uses statistics (47.5% vs 25.3%, 65% of top jobs)","Applies perspectives to private schools specifically"],
      AO3:["Evaluates whether results reflect school or background","Considers inequality within state schools","Clear conclusion"]}},
 // ---------- CRIME ----------
 {id:"c1", t:"Crime", q:"Discuss how far sociologists would agree that strain theory is the best explanation of crime in society today.",
  model:"Merton's strain theory argues that crime happens when people can't reach society's goals, such as the American Dream of wealth and success, through legitimate means. Other theories offer different explanations.\n\nFunctionalists such as Merton would agree. He argued society sets goals for everyone, but not everyone has equal access to legitimate means like education and good jobs. This creates strain and anomie, leading to five responses: conformity, innovation, ritualism, retreatism and rebellion. Innovation, such as theft or fraud to get money, explains why working-class people appear more in crime statistics. Reiner argues Merton also explains middle-class crime, because there is no limit to success. However, Valier argues not everyone shares the same goals, and the theory can't explain non-utilitarian crime such as vandalism.\n\nCohen's status frustration theory develops Merton. Working-class boys who fail at school feel frustrated by their low status and form delinquent subcultures where they gain status through non-utilitarian crime. This explains group crime and vandalism, which Merton doesn't. However, not all working-class boys who fail turn to crime, and it ignores girls.\n\nMarxists would argue capitalism is a better explanation. Crime results from poverty and the greed and materialism capitalism encourages, and laws protect the ruling class. Chambliss argues crime happens at all levels, including corporate crime, which strain theory largely ignores (Taylor, Walton and Young). However, Marxism doesn't explain why most poor people don't commit crime.\n\nInteractionists such as Becker argue crime is created by labelling: police target certain groups, and labels become a master status. Feminists like Heidensohn and Carlen explain gender differences that strain theory ignores.\n\nIn conclusion, strain theory explains utilitarian working-class crime well but can't explain non-utilitarian crime, crimes of the powerful or gender differences. Sociologists would only partly agree it is the best explanation.",
  ao:{AO1:["Merton's goals, means and five responses","Cohen's status frustration","Marxist, interactionist and feminist explanations"],
      AO2:["Applies responses to types of crime (innovation, vandalism, fraud)","Links to crime statistics"],
      AO3:["Criticisms (Valier; Taylor, Walton and Young; Reiner's defence)","Weighs alternatives","Clear conclusion"]}},
 {id:"c2", t:"Crime", q:"Discuss how far sociologists would agree that official statistics give an accurate picture of crime.",
  model:"Official crime statistics are government figures based on crimes recorded by the police. Sociologists disagree about how accurate they are.\n\nSome would argue they are useful. They have been collected since 1857, so they allow trends to be compared over time, and they are cheap and easy to access. Positivists value them as reliable quantitative data covering the whole country. They are fairly accurate for crimes that are almost always reported, such as car theft, because victims need to report for insurance. However, they still miss much crime.\n\nMany sociologists would disagree because of the dark figure of crime. The Crime Survey of England and Wales suggests only around 4 in 10 crimes are reported to the police. People may not report crimes because they see them as trivial, fear revenge or distrust the police. Domestic violence is heavily under-reported due to fear, shame and a desire for privacy. The police also don't record all reported crimes, for example when there is little evidence. However, victim surveys also have weaknesses: they exclude people not in private households and miss crimes without a direct victim.\n\nMarxists argue statistics are biased. Corporate and white-collar crimes are hard to detect and rarely prosecuted, so crimes of the powerful are under-represented, while police focus on working-class areas. Interactionists add that statistics reflect labelling: for example, Black people are about 4.5 times more likely to be stopped and searched, so more of their crime is recorded. This means statistics may tell us more about policing than about crime.\n\nFeminists point to the chivalry thesis, which suggests women may be treated more leniently, so female crime may be under-recorded.\n\nIn conclusion, official statistics are useful for trends but miss the dark figure and reflect biased policing. Most sociologists would disagree that they give an accurate picture, and recommend using them alongside victim surveys and self-report studies.",
  ao:{AO1:["Definition of official statistics and the dark figure","CSEW, reasons for non-reporting and non-recording","Marxist, interactionist and feminist critiques"],
      AO2:["Applies examples (car theft, domestic violence, stop and search)","Uses 4 in 10 and 4.5 times statistics"],
      AO3:["Evaluates strengths and weaknesses of statistics and alternatives","Considers theoretical perspectives","Clear conclusion"]}},
 {id:"c3", t:"Crime", q:"Discuss how far sociologists would agree that women commit less crime than men because they are more controlled.",
  model:"Official statistics show women commit much less crime than men: around 4% of the prison population are women, and in 2023 87% of those found guilty or cautioned for serious offences were men.\n\nFeminists such as Heidensohn would agree. She argues women's behaviour is marked by conformity because patriarchal society controls them more closely. At home, housework and childcare limit their time and movement, and partners may use violence or financial control. In public, fear of male violence and of losing their reputation restrict women. At work, they are often supervised by men. This reduces women's opportunities to offend. However, Heidensohn has been criticised for generalising about all women and not always supporting her ideas with strong evidence.\n\nCarlen offers a related explanation. She interviewed 39 convicted working-class women and found they are controlled through the promise of rewards: the class deal and the gender deal. When poverty, care or addiction blocked these rewards, crime became worth the risk. This suggests control explains conformity, and its breakdown explains female crime. However, the sample of 39 women is small and can't be generalised.\n\nOthers argue the statistics are misleading. The chivalry thesis suggests women are treated more leniently by the police and courts, so less female crime is recorded. However, the double deviance thesis argues some women, like Myra Hindley, are punished more harshly for breaking gender norms, which challenges this.\n\nDifferent socialisation could also explain the gap: girls may be taught to be caring and passive, while boys are encouraged to be tough and take risks. Functionalists might link this to expressive and instrumental roles.\n\nIn conclusion, control theory offers a strong explanation, supported by Heidensohn and Carlen, but socialisation and how the CJS treats women also matter. Sociologists would largely agree, but not completely.",
  ao:{AO1:["Statistics on gender and crime","Heidensohn's control at home, in public and at work","Carlen's class and gender deals; chivalry and double deviance"],
      AO2:["Applies control theory to explain the gender gap","Uses examples such as Myra Hindley"],
      AO3:["Criticisms of Heidensohn and Carlen","Alternative explanations (chivalry, socialisation)","Clear conclusion"]}},
 // ---------- STRATIFICATION ----------
 {id:"s1", t:"Stratification", q:"Discuss how far sociologists would agree that inequality is beneficial for society.",
  model:"Social inequality is the uneven distribution of resources and life chances. Functionalists see inequality as beneficial, while Marxists and feminists see it as harmful.\n\nFunctionalists Davis and Moore would agree. They argue every society must fill functionally important roles, such as doctors, which need exceptional talent and long, costly training. These roles must offer high pay and status to attract the most talented people. Inequality therefore ensures the best people do the most important jobs, which benefits everyone, and people accept it as fair because society is meritocratic. However, many vital jobs, such as nurses and refuse collectors, have low pay or status, while footballers and celebrities earn huge amounts.\n\nMarxists would disagree. Marx argued inequality comes from the bourgeoisie owning the means of production and exploiting the proletariat. Inequality benefits only the ruling class, who use ruling-class ideology to create false class consciousness so workers accept it. Today, the richest 10% own around 45% of wealth while the bottom half own about 9%, and Scambler argues a tiny global elite holds real power. However, Marx's prediction of revolution hasn't happened and a large middle class has grown.\n\nFeminists such as Walby argue inequality benefits men. Patriarchy operates through six structures, including paid employment (the gender pay gap of about 8.9%) and the household (the triple shift). This inequality harms women's life chances. However, Walby accepts that changes in the law have reduced patriarchy.\n\nInequality also affects life chances: the Marmot Review found people in lower socio-economic positions have worse health and die earlier, which suggests inequality harms society as a whole.\n\nIn conclusion, functionalists would agree that inequality is beneficial, but evidence on pay, wealth and health suggests inequality mainly benefits the powerful. Most sociologists would disagree.",
  ao:{AO1:["Davis and Moore: functionally important roles, meritocracy","Marx: bourgeoisie, proletariat, ideology","Walby's six structures; Marmot Review"],
      AO2:["Applies examples of jobs and pay","Uses wealth and pay gap statistics"],
      AO3:["Criticisms of Davis and Moore and of Marx","Considers life chances evidence","Clear conclusion"]}},
 {id:"s2", t:"Stratification", q:"Discuss how far sociologists would agree that social class is the most important factor affecting life chances.",
  model:"Life chances are people's chances of achieving positive or negative outcomes, such as good health, education and income. Sociologists disagree about whether class, gender or ethnicity matters most.\n\nMarxists would agree that class is the most important. Marx argued society is divided into the bourgeoisie, who own the means of production, and the exploited proletariat. Class shapes access to education, health and jobs. The Marmot Review found people in higher socio-economic positions have better health and live longer, and Halsey showed service-class boys were far more likely to reach university. Weber also saw class as linked to market situation and life chances, though he added status and power. However, critics argue Marxism ignores other inequalities, such as gender and ethnicity.\n\nFeminists would argue gender is just as important. Walby identifies six structures of patriarchy, including paid employment and the household. Women face a gender pay gap of about 8.9%, and many work part-time because of childcare, as well as carrying the triple shift. This limits women's life chances whatever their class. However, Carlen shows class still shapes women's lives: working-class women face harsher conditions when the class deal fails.\n\nOthers highlight ethnicity. Black people are more likely to be stopped and searched and over-represented in prisons, and Li found some ethnic groups face disadvantage in employment while Indian and Chinese people do as well as white British peers. Interactionists like Becker show how labelling affects life chances. However, ethnic disadvantage often overlaps with class, as Reid's idea of 'doubling up' suggests.\n\nIntersectional feminists argue we must consider how these factors combine.\n\nIn conclusion, class remains a crucial factor affecting life chances, but gender and ethnicity also matter and interact with class. Sociologists would partly agree that class is the most important single factor.",
  ao:{AO1:["Definition of life chances","Marx and Weber on class; Marmot; Halsey","Walby, pay gap, ethnicity evidence (Li), intersectionality"],
      AO2:["Applies factors to health, education and income","Uses statistics as evidence"],
      AO3:["Evaluates Marxism (ignores gender/ethnicity)","Shows interaction between factors","Clear conclusion"]}},
 {id:"s3", t:"Stratification", q:"Discuss how far sociologists would agree that poverty is caused by the behaviour of the poor.",
  model:"Poverty can be absolute (lacking the minimum needed to survive) or relative (falling well below the normal standard of living). Explanations divide into individual (cultural) and structural accounts.\n\nThe New Right would agree. Murray argues generous welfare benefits create a culture of dependency and an underclass who don't work, have children outside marriage and are linked to crime. Lewis's culture of poverty suggests the poor develop values such as fatalism and living for the present, which are passed down generations, creating a cycle of deprivation. This places responsibility on the behaviour of the poor. However, critics argue this blames and scapegoats the poor and fails to explain why people fall into poverty in the first place.\n\nStructural explanations would disagree. Townsend found over 22% of people were living in relative deprivation, far more than the state measure suggested, showing poverty is widespread rather than limited to a small group with bad values. Butler and Watt link rising poverty to a growing pay gap, tax changes that benefit the rich and more low-income groups like pensioners. Marxists argue capitalism creates poverty through low wages and keeping a pool of cheap labour, so poverty benefits the bourgeoisie. However, structural theories may underestimate individual choices.\n\nFeminists highlight that women are more likely to be poor because of the gender pay gap, part-time work, caring responsibilities and lone parenthood, which are structural rather than behavioural causes.\n\nIn conclusion, the New Right would agree that poverty is caused by the behaviour of the poor, but evidence of widespread relative deprivation and structural inequality suggests poverty mainly results from how society is organised. Most sociologists would disagree.",
  ao:{AO1:["Absolute and relative poverty","Murray's underclass and Lewis's culture of poverty","Townsend, Butler and Watt, Marxist and feminist views"],
      AO2:["Applies explanations to the question of behaviour","Uses Townsend's 22% finding"],
      AO3:["Criticises cultural explanations (blaming the poor)","Evaluates structural explanations","Clear conclusion"]}},
 // ---------- THEORIES / KEY CONCEPTS ----------
 {id:"t1", t:"Theories", q:"Discuss how far sociologists would agree that society is generally harmonious and free from conflict.",
  model:"Sociologists divide into consensus approaches, which see society as based on shared values, and conflict approaches, which see society as divided.\n\nFunctionalists such as Durkheim would agree. They use the organic analogy, comparing society to a body in which institutions like the family, education and religion act as organs, each performing functions that keep society stable. Value consensus, taught through socialisation, binds people together. Durkheim even argued crime can be functional because punishment reaffirms shared values and creates social cohesion. However, critics argue functionalism ignores the negative effects of institutions, such as religious conflict and the harm crime causes victims.\n\nMarxists would disagree. Marx argued capitalist society is based on class conflict between the bourgeoisie, who own the means of production, and the proletariat, who are exploited. Any apparent harmony is the result of ruling-class ideology and false class consciousness. Bowles and Gintis argue schools teach obedience to prepare a passive workforce. However, the revolution Marx predicted hasn't happened, which may suggest more consensus than Marxists claim.\n\nFeminists would also disagree. They see society as patriarchal, with conflict between men and women. Walby identifies six structures, including paid employment and male violence, through which men dominate women. Radical feminists argue patriarchy runs through all institutions, especially the family. However, liberal feminists argue progress such as the Equal Pay Act shows conflict can be reduced through reform.\n\nInteractionists focus on small-scale interactions rather than whether society is harmonious, showing how labelling can create conflict between groups such as the police and young people.\n\nIn conclusion, functionalists would agree that society is generally harmonious, but Marxists and feminists provide strong evidence of conflict based on class and gender. Most sociologists would disagree with the statement.",
  ao:{AO1:["Consensus vs conflict","Durkheim, organic analogy, value consensus","Marx, ideology; Walby, types of feminism"],
      AO2:["Applies perspectives to whether society is harmonious","Uses examples (schools, crime, Equal Pay Act)"],
      AO3:["Evaluates functionalism, Marxism and feminism","Brings in interactionism","Clear conclusion"]}},
 {id:"t2", t:"Theories", q:"Discuss how far sociologists would agree that human behaviour is shaped by social structures.",
  model:"Structural approaches argue that social structures such as the family, education and the economy shape behaviour. Social action approaches argue individuals actively create their social world through interaction.\n\nFunctionalists would agree. Durkheim argued education teaches shared norms and values, and Parsons argued the family carries out primary socialisation, shaping children's personalities. Behaviour is shaped by institutions that keep society stable. However, this is deterministic: it suggests people are passive and can't explain why individuals behave differently.\n\nMarxists also agree, but see structures as shaping behaviour in the interests of the ruling class. The capitalist economy determines life chances, and institutions like education pass on ruling-class ideology so that workers accept their position. Bowles and Gintis' correspondence principle shows how school shapes behaviour for work. However, Willis' lads actively rebelled, suggesting people are not simply shaped by structures.\n\nFeminists argue patriarchal structures shape behaviour: canalisation and gender socialisation in the family teach girls and boys different roles, and Walby shows how six structures limit women's choices. However, changing gender roles suggest people can resist these pressures.\n\nInteractionists would disagree. They argue behaviour comes from the meanings people give to situations. Becker shows that labels applied in interaction, rather than structures, can create a self-fulfilling prophecy and deviant career. However, critics argue interactionism ignores how wider structures such as class and racism affect who gets labelled.\n\nIn conclusion, most perspectives agree social structures shape behaviour, though they disagree about whether this is positive. Interactionists show individuals also have agency. Sociologists would largely agree, but recognise that behaviour is shaped by both structure and action.",
  ao:{AO1:["Structural vs social action approaches","Functionalist, Marxist and feminist examples","Interactionism, labelling (Becker)"],
      AO2:["Applies examples of socialisation and institutions to behaviour","Uses studies (Willis, Bowles and Gintis)"],
      AO3:["Criticises determinism","Uses Willis and interactionism as counter-evidence","Clear conclusion"]}},
 {id:"k1", t:"Key concepts", q:"Discuss how far sociologists would agree that gender is a social construct.",
  model:"Sex refers to biological differences between males and females, while gender refers to the social expectations attached to masculinity and femininity. A social construct is something created by society rather than nature.\n\nMany sociologists would agree. Gender norms vary between cultures and over time: in some cultures men wear long, flowing garments, and pink was once seen as a masculine colour in North America. If gender were purely biological, it would not vary like this. Gender is learned through socialisation: canalisation means parents channel children into gender-'appropriate' toys and activities, and the media present stereotyped role models. This suggests gender is created by society. However, some argue that biological differences, such as hormones, may also influence behaviour.\n\nFeminists would strongly agree. They argue gender roles have been constructed to benefit men. Oakley showed how women are expected to take on the domestic role, and Walby argues patriarchal structures such as culture and paid employment reinforce gender roles. Liberal feminists point to changing gender roles, such as more women in paid work, as evidence that gender can change because it is social. However, Scott and Clery found behaviour changes more slowly than attitudes.\n\nFunctionalists such as Parsons might partly disagree, seeing the expressive role as women's 'natural' role, linked to biology and childbearing. Murdock argued the sexual division of labour arose from biological differences in strength. However, these views are criticised as outdated and as justifying inequality.\n\nIn conclusion, the variation of gender norms across time and cultures, and the role of socialisation, provide strong evidence that gender is a social construct. Most sociologists would agree, although some accept biology may play a small part.",
  ao:{AO1:["Sex vs gender; social construct","Socialisation, canalisation, media","Feminist and functionalist views"],
      AO2:["Applies cross-cultural and historical examples","Links to gender roles in families"],
      AO3:["Considers biological arguments","Evaluates functionalism","Clear conclusion"]}},
];

// GRAVE (studies) / SPACER (theories) letter for each TDEE paragraph, in order
const EXT_TAGS = {};
const GRAVE_N = {G:"Generalisability", R:"Reliability", A:"Application", V:"Validity", E:"Ethics"};
const SPACER_N = {S:"Scientific", P:"Practical applications", A:"Alternative theories", C:"Credibility", E:"Ethical issues", R:"Reductionism"};
EXT.forEach(x=>{ if(!x.model) x.model=[x.desc, x.apply||"", ...(x.tdee||[]).map(p=>p.join(" "))].filter(Boolean).join("\n\n"); });


/* ================= 12-MARK PRACTICE (UI) ================= */
const EXT_LEVELS = [
  [1,"Level 1 (1–3 marks)","Limited knowledge, little application to the question, and little or no evaluation or conclusion."],
  [2,"Level 2 (4–6 marks)","Some relevant knowledge and application, with basic evaluation. May be one-sided or lack a clear conclusion."],
  [3,"Level 3 (7–9 marks)","Good knowledge of more than one view, applied to the question, with developed evaluation and a conclusion."],
  [4,"Level 4 (10–12 marks)","Detailed, accurate knowledge from several perspectives with evidence, clearly applied, well evaluated throughout, with a reasoned conclusion on how far sociologists agree."],
];
const ext = {phase:"list", filter: mockPeriod() ? "mock" : "all", cur:null, timer:null, end:0, ticks:new Set(), level:0};
G.ext = G.ext || {done:{}, drafts:{}};
/* ---- Essay plan builder: drag (or tap) idea cards into a 9-mark frame, or type your own notes, then compare with the model plan ---- */
const PL_PARTS=[["T","Term","One strength / weakness is…"],["D","Define","This means that…"],["E","Evidence","For example…"],["X","Explain","This is a strength / weakness because…"]];
const plCan = x => false;
function plSlots(x){ const S=[], a1=(x.ao&&x.ao.AO1)||[];
  a1.forEach((_,i)=>S.push({id:"d"+i, sec:"d", lab:`Point ${i+1}`}));
  if(x.sc && x.ao && x.ao.AO2 && x.ao.AO2.length) S.push({id:"a0", sec:"a", lab:"Link to the scenario"});
  x.tdee.forEach((p,i)=>PL_PARTS.forEach((pt,j)=>S.push({id:`t${i}${j}`, sec:"t", p:i, j, lab:pt[1], hint:pt[2]})));
  return S; }
function plCards(x){ if(x._plc) return x._plc; const C=[], a1=(x.ao&&x.ao.AO1)||[];
  a1.forEach((s,i)=>C.push({k:"d", i, txt:s}));
  if(x.sc && x.ao && x.ao.AO2) x.ao.AO2.slice(0,1).forEach((s,i)=>C.push({k:"a", i, txt:s}));
  x.tdee.forEach((p,i)=>p.forEach((s,j)=>C.push({k:"t", p:i, j, txt:s})));
  // two decoys from another topic: they don't belong in this answer
  const others=EXT.filter(o=>o.t!==x.t && o.tdee && o.tdee.length), r=seeded(x.id.split("").reduce((a,c)=>a*31+c.charCodeAt(0),7));
  for(let n=0;n<2 && others.length;n++){ const o=others.splice(Math.floor(r()*others.length),1)[0]; const usesAO1=n===0 && o.ao && o.ao.AO1 && o.ao.AO1.length; C.push({k:"x", from:o.t, txt: usesAO1 ? o.ao.AO1[0] : o.tdee[0][0]}); }
  C.forEach((c,i)=>c.n=i); const order=C.map(c=>c.n); for(let i=order.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [order[i],order[j]]=[order[j],order[i]]; }
  return x._plc={cards:C, order}; }
function seeded(s){ let a=s>>>0; return ()=>{ a=(a+0x6D2B79F5)>>>0; let t=a; t=Math.imul(t^t>>>15,t|1); t^=t+Math.imul(t^t>>>7,t|61); return ((t^t>>>14)>>>0)/4294967296; }; }
function plState(x){ G.ext.plans=G.ext.plans||{}; return G.ext.plans[x.id]=G.ext.plans[x.id]||{}; }
let plPick=null;   // card number picked by tapping, waiting for a gap
function plSlotHTML(x, s, st, cmp){ const v=st[s.id], C=plCards(x).cards;
  let body;
  if(v && v.c!==undefined){ const c=C[v.c]; body=`<div class="pl-card placed" data-pc="${c.n}"><span>${esc(c.txt)}</span>${cmp?"":`<button class="pl-x" data-unplace="${s.id}" aria-label="Take this card out">✕</button>`}</div>`; }
  else body=`<textarea class="pl-note" data-note="${s.id}" rows="1" placeholder="${esc(s.hint||"Type a note, or drop a card here")}" ${cmp?"readonly":""}>${esc(v&&v.t||"")}</textarea>`;
  let fb="";
  if(cmp){ const r=plJudge(x, s, st); fb=`<div class="pl-fb pf-${r[0]}">${r[1]}</div>`; }
  return `<div class="pl-slot ${v&&v.c!==undefined?"full":""}" data-slot="${s.id}"><span class="pl-lab">${esc(s.lab)}</span>${body}${fb}</div>`; }
function plJudge(x, s, st){ const v=st[s.id], C=plCards(x).cards;
  if(!v || (v.c===undefined && !(v.t||"").trim())) return ["empty","Empty. "+plModelFor(x,s)];
  if(v.c===undefined) return ["own","✍️ Your own note: check it against the model. "+plModelFor(x,s)];
  const c=C[v.c];
  if(c.k==="x") return ["no",`✗ This is about ${esc(TMAP[c.from].name)}, not this question. `+plModelFor(x,s)];
  if(s.sec==="d") return c.k==="d" ? ["ok","✓ A describe (AO1) point."] : ["no","✗ This isn't a describe point. "+plModelFor(x,s)];
  if(s.sec==="a") return c.k==="a" ? ["ok","✓ Applied to the scenario."] : ["no","✗ This doesn't link to the scenario. "+plModelFor(x,s)];
  if(c.k!=="t") return ["no",`✗ This belongs in the describe section, not the ${PL_PARTS[s.j][1]} step.`];
  if(c.j!==s.j) return ["no",`✗ Wrong step: this is the ${PL_PARTS[c.j][1]} sentence.`];
  const T=st[`t${s.p}0`], first = T && T.c!==undefined ? C[T.c] : null;
  if(s.j>0 && first && first.k==="t" && first.j===0 && first.p!==c.p) return ["half","◐ Right step, but it's from a different paragraph to your Term sentence."];
  return ["ok",`✓ ${PL_PARTS[s.j][1]}.`]; }
function plModelFor(x,s){ if(s.sec==="d"){ return `<span class="muted">Model point: ${esc(x.ao.AO1[+s.id.slice(1)]||x.ao.AO1[0])}</span>`; }
  if(s.sec==="a") return `<span class="muted">Model: ${esc(x.ao.AO2[0])}</span>`;
  return `<span class="muted">Model: ${esc(x.tdee[s.p][s.j])}</span>`; }
function renderEssayPlan(area, head, x){
  const st=plState(x), S=plSlots(x), cmp=ext.planCmp, {cards, order}=plCards(x);
  const used=new Set(Object.values(st).filter(v=>v.c!==undefined).map(v=>v.c));
  const sec=(k,h,sub)=>{ const L=S.filter(s=>s.sec===k); if(!L.length) return "";
    if(k!=="t") return `<div class="pl-sec"><h4>${h} <small>${sub}</small></h4>${L.map(s=>plSlotHTML(x,s,st,cmp)).join("")}</div>`;
    return `<div class="pl-sec"><h4>${h} <small>${sub}</small></h4>${x.tdee.map((_,p)=>`<div class="pl-para"><b>Paragraph ${p+1}</b>${L.filter(s=>s.p===p).map(s=>plSlotHTML(x,s,st,cmp)).join("")}</div>`).join("")}</div>`; };
  let score="";
  if(cmp){ const R=S.map(s=>plJudge(x,s,st)[0]); const ok=R.filter(r=>r==="ok").length, own=R.filter(r=>r==="own").length;
    score=`<div class="pl-score"><b>${ok}/${S.length}</b> cards in the right place${own?` · ${own} note${own>1?"s":""} of your own to check`:""}. ${ok===S.length?"Perfect plan! 🎉":"Read the model under each gap, then fix your plan or write it up."}</div>`; }
  area.innerHTML=head+`
    <div class="pl-intro"><b>🧩 Plan it first.</b> Drag idea cards into the gaps (or tap a card, then tap a gap). You can type your own notes in any gap instead. Watch out: two cards don't belong in this answer.</div>
    ${score}
    <div class="pl-wrap ${cmp?"cmp":""}">
      <div class="pl-frame">${sec("d","Describe (AO1)","4 marks: key points")}${sec("a","Apply (AO2)","use the scenario")}${sec("t","Evaluate (AO3)","TDEE: Term, Define, Evidence, Explain")}</div>
      ${cmp?"":`<div class="pl-bank"><h4>Idea cards <small>${cards.length-used.size} left</small></h4><div class="pl-cards">${order.filter(n=>!used.has(n)).map(n=>`<div class="pl-card ${plPick===n?"picked":""}" data-card="${n}" tabindex="0" role="button" aria-pressed="${plPick===n}">${esc(cards[n].txt)}</div>`).join("")||'<p class="muted">All cards used.</p>'}</div></div>`}
    </div>
    <div class="card-actions"><button class="btn ghost" id="plBack">← Back to the question</button>${cmp?`<button class="btn ghost" id="plFix">✏️ Fix my plan</button>`:`<button class="btn ghost" id="plClear">Clear plan</button><button class="btn" id="plCmp">Compare with the model plan</button>`}${cmp?`<button class="btn" id="plWrite">Write it up →</button>`:""}</div></div>`;
  const place=(n, slotId)=>{ Object.keys(st).forEach(k=>{ if(st[k].c===n) delete st[k]; }); st[slotId]={c:n}; plPick=null; save(); sfx("tick"); renderExt(); };
  area.querySelectorAll("[data-note]").forEach(t=>{ const fit=()=>{ t.style.height="auto"; t.style.height=t.scrollHeight+"px"; }; fit();
    t.oninput=()=>{ fit(); const v=t.value; if(v.trim()) st[t.dataset.note]={t:v}; else delete st[t.dataset.note]; clearTimeout(t._s); t._s=setTimeout(save,400); };
    t.onfocus=()=>{ if(plPick!==null){ place(plPick, t.dataset.note); } }; });
  area.querySelectorAll("[data-unplace]").forEach(b=>b.onclick=e=>{ e.stopPropagation(); delete st[b.dataset.unplace]; save(); renderExt(); });
  area.querySelectorAll("[data-slot]").forEach(s=>s.addEventListener("click",()=>{ if(plPick!==null && !cmp) place(plPick, s.dataset.slot); }));
  area.querySelectorAll("[data-card]").forEach(el=>{ const n=+el.dataset.card;
    el.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); plPick = plPick===n?null:n; renderExt(); const f=area.querySelector(`[data-card="${n}"]`); if(f) f.focus(); } };
    el.onpointerdown=e=>{ if(e.button>0) return; const sx=e.clientX, sy=e.clientY; let ghost=null, over=null;
      const mv=ev=>{ if(!ghost && Math.hypot(ev.clientX-sx, ev.clientY-sy)<7) return; ev.preventDefault();
        if(!ghost){ ghost=el.cloneNode(true); ghost.classList.add("pl-ghost"); ghost.style.width=el.offsetWidth+"px"; document.body.appendChild(ghost); el.classList.add("dragging"); }
        ghost.style.left=ev.clientX+"px"; ghost.style.top=ev.clientY+"px";
        ghost.hidden=true; const u=document.elementFromPoint(ev.clientX, ev.clientY); ghost.hidden=false;
        const sl=u && u.closest(".pl-slot"); if(over && over!==sl) over.classList.remove("over"); if(sl) sl.classList.add("over"); over=sl;
        if(ev.clientY<60) scrollBy(0,-12); else if(ev.clientY>innerHeight-60) scrollBy(0,12); };
      const up=ev=>{ removeEventListener("pointermove",mv); removeEventListener("pointerup",up); removeEventListener("pointercancel",up);
        if(ghost){ ghost.remove(); el.classList.remove("dragging"); if(over){ over.classList.remove("over"); place(n, over.dataset.slot); } }
        else { plPick = plPick===n?null:n; renderExt(); } };
      addEventListener("pointermove",mv,{passive:false}); addEventListener("pointerup",up); addEventListener("pointercancel",up); };
    el.style.touchAction="none"; });
  $("#plBack").onclick=()=>{ plPick=null; ext.phase="write"; ext.planCmp=false; renderExt(); };
  const c=$("#plCmp"); if(c) c.onclick=()=>{ plPick=null; ext.planCmp=true; track("plan_compare", x.id); renderExt(); area.scrollIntoView({behavior:reduced()?"auto":"smooth"}); };
  const fx=$("#plFix"); if(fx) fx.onclick=()=>{ ext.planCmp=false; renderExt(); };
  const cl=$("#plClear"); if(cl) cl.onclick=()=>{ if(!Object.keys(st).length || confirm("Clear your whole plan?")){ G.ext.plans[x.id]={}; plPick=null; save(); renderExt(); } };
  const w=$("#plWrite"); if(w) w.onclick=()=>{ ext.phase="write"; ext.planCmp=false; renderExt(); const ta=$("#extAns"); if(ta) ta.focus({preventScroll:true}); };
}
/** Your plan as a short list, shown above the answer box while you write */
function plSummaryHTML(x){ if(!plCan(x)) return ""; const st=(G.ext.plans||{})[x.id]; if(!st || !Object.keys(st).length) return "";
  const C=plCards(x).cards, S=plSlots(x), line=s=>{ const v=st[s.id]; if(!v) return ""; const t=v.c!==undefined?C[v.c].txt:v.t; return t&&t.trim()?`<li><b>${esc(s.sec==="t"?`P${s.p+1} ${s.lab}`:s.lab)}:</b> ${esc(t)}</li>`:""; };
  return `<details class="pl-sum" open><summary>📋 Your plan</summary><ul>${S.map(line).join("")}</ul></details>`; }

function extList(){ return EXT.filter(x=> ext.filter==="all" ? true : ext.filter==="mock" ? MOCK_TOPICS.includes(x.t) : x.t===ext.filter); }
function renderExt(){
  const area=$("#extArea"); clearInterval(ext.timer);
  if(ext.phase==="list"){
    const list=extList(), done=Object.keys(G.ext.done).length;
    const chip=(k,label,c)=>`<button class="extf" style="--c:${c||"var(--ink)"}" aria-pressed="${ext.filter===k}" data-ef="${esc(k)}">${label}</button>`;
    area.innerHTML=`<div class="ext-intro"><div><h3>✍️ 12-mark practice <span class="sticky" aria-label="Double XP">2× XP<small>every answer!</small></span></h3><p class="muted">Questions start 'Discuss how far sociologists would agree…'. Write a short introduction, at least two PEEL paragraphs (Point, Evidence, Explain, Link) looking at different views, then a conclusion that answers 'how far'. Aim for 12–15 minutes. Then mark it yourself against the model answer. ${done}/${EXT.length} done.</p></div>
      <button class="btn" id="extRand" ${list.length?"":"disabled"}>🎲 Random question</button></div>
      <div class="ext-filters">${chip("mock","🎯 Mock topics")}${chip("all","All")}${TOPICS.filter(t=>EXT.some(x=>x.t===t.key)).map(t=>chip(t.key,esc(t.name),t.c)).join("")}</div>
      <div class="ext-list">${list.map(x=>{ const t=TMAP[x.t], d=G.ext.done[x.id], dr=G.ext.drafts[x.id];
        return `<button class="ext-item" style="--c:${t.c}" data-ex="${x.id}"><span class="tag">${esc(t.name)}${x.sc?' · <span class="muted">Scenario</span>':""}</span><b>${esc(x.q)}</b><span class="ext-st">${d?`✅ Done · you said Level ${d.lvl}`:dr?"✏️ Draft saved":"12 marks"}</span></button>`; }).join("")}</div>`;
    area.querySelectorAll("[data-ef]").forEach(b=>b.onclick=()=>{ ext.filter=b.dataset.ef; renderExt(); });
    area.querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>extOpen(b.dataset.ex));
    $("#extRand").onclick=()=>{ const l=extList(), fresh=l.filter(x=>!G.ext.done[x.id]); const p=(fresh.length?fresh:l); extOpen(p[Math.floor(Math.random()*p.length)].id); };
    return;
  }
  const x=ext.cur, t=TMAP[x.t];
  const head=`<div class="quiz-q ext-q" style="--c:${t.c}"><div class="tag">${esc(t.name)} <span class="muted">12 marks · about 15 minutes</span></div>${x.sc?`<div class="sc">${esc(x.sc)}</div>`:""}<div class="q has-sc">${esc(x.q)}</div>`;
  if(ext.phase==="plan"){ renderEssayPlan(area, head, x); return; }
  if(ext.phase==="write"){
    const draft=G.ext.drafts[x.id]||"";
    area.innerHTML=head+`
      <div class="ext-tools">${plCan(x)?`<button class="btn ghost" id="extPlan">🧩 ${(G.ext.plans||{})[x.id]&&Object.keys(G.ext.plans[x.id]).length?"Edit my plan":"Plan it first"}</button>`:""}<button class="btn ghost" id="extTimer">⏱️ Start 15-minute timer</button><span class="ext-time" id="extTime" aria-live="off"></span><span class="spacer"></span><span class="muted" id="extWc"></span></div>
      ${plSummaryHTML(x)}
      <label for="extAns" class="muted" style="display:block;margin:4px 0 6px;font-size:15px">Your answer (saved in this browser as you type)</label>
      <textarea id="extAns" class="ext-ans" placeholder="Introduction: define the key term. Then PEEL paragraphs: one view with evidence, then the opposing view with evidence. Finish with a conclusion: how far would sociologists agree?">${esc(draft)}</textarea>
      <div class="card-actions"><button class="btn ghost" id="extBack">← All questions</button><button class="btn" id="extReveal">Reveal model answer and mark scheme</button></div></div>`;
    const ta=$("#extAns"), wc=()=>{ const n=(ta.value.trim().match(/\S+/g)||[]).length; $("#extWc").textContent=`${n} word${n===1?"":"s"}`; };
    let st; ta.oninput=()=>{ wc(); clearTimeout(st); st=setTimeout(()=>{ if(ta.value.trim()) G.ext.drafts[x.id]=ta.value; else delete G.ext.drafts[x.id]; save(); },400); };
    wc();
    $("#extTimer").onclick=()=>{ ext.end=Date.now()+15*60000; clearInterval(ext.timer); ext.timer=setInterval(extTick,500); extTick(); $("#extTimer").textContent="↺ Restart timer"; };
    $("#extBack").onclick=()=>{ ext.phase="list"; renderExt(); };
    const pb=$("#extPlan"); if(pb) pb.onclick=()=>{ G.ext.drafts[x.id]=ta.value; if(!ta.value.trim()) delete G.ext.drafts[x.id]; save(); clearInterval(ext.timer); ext.phase="plan"; ext.planCmp=false; anPlay("plan"); renderExt(); $("#extArea").scrollIntoView({behavior:reduced()?"auto":"smooth"}); };
    $("#extReveal").onclick=()=>{ G.ext.drafts[x.id]=ta.value; save(); ext.phase="review"; ext.ticks=new Set(); ext.level=0; renderExt(); $("#extArea").scrollIntoView({behavior:reduced()?"auto":"smooth"}); };
    return;
  }
  // review
  const mine=(G.ext.drafts[x.id]||"").trim(); let n=0;
  const aoGroups=Object.entries(x.ao);
  aoGroups.push(["TDEE", ["Introduction defines the key term", "At least two PEEL paragraphs covering different views", "Used named sociologists and evidence", "Evaluated each view, not just described it", "Conclusion answers how far sociologists agree"]]);
  const groups=aoGroups.map(([ao,pts])=>`<div class="ext-ao"><h4>${ao==="TDEE"?"Structure":ao} <span class="muted">${{AO1:"Knowledge and understanding",AO2:"Application",AO3:"Analysis and evaluation",TDEE:"Introduction, PEEL paragraphs, conclusion"}[ao]}</span></h4>${pts.map(p=>{ const i=n++; return `<label class="ext-pt"><input type="checkbox" data-pt="${i}" ${ext.ticks.has(i)?"checked":""}><span>${esc(p)}</span></label>`; }).join("")}</div>`).join("");
  area.innerHTML=head+`</div>
    <div class="compare ext-compare"><div><h4>Your answer</h4>${mine?esc(mine).replace(/\n/g,"<br>"):'<span class="muted">You didn\'t write anything. Try writing your own answer before reading the model next time.</span>'}</div>
      <div class="model" style="--c:${t.c}"><h4>Model answer</h4>${extModelHTML(x)}</div></div>
    <div class="box ext-mark"><h3>Mark it yourself <small>Tick each point your answer includes</small></h3>${groups}
      <h4 style="margin:16px 0 8px">Which level do you think you reached?</h4>
      <div class="ext-levels">${EXT_LEVELS.map(([v,l,dsc])=>`<button class="ext-lvl" aria-pressed="${ext.level===v}" data-lv="${v}"><b>${l}</b><span>${dsc}</span></button>`).join("")}</div>
      <p class="muted" style="font-size:14px">This is self-marked practice: be honest, and ask your teacher if you're not sure.</p>
      <div class="card-actions"><button class="btn ghost" id="extEdit">← Keep editing</button><button class="btn good" id="extDone" ${ext.level?"":"disabled"}>Finish and claim XP</button></div></div>`;
  area.querySelectorAll("[data-pt]").forEach(c=>c.onchange=()=>{ const i=+c.dataset.pt; c.checked?ext.ticks.add(i):ext.ticks.delete(i); });
  area.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{ ext.level=+b.dataset.lv; area.querySelectorAll("[data-lv]").forEach(z=>z.setAttribute("aria-pressed", +z.dataset.lv===ext.level)); $("#extDone").disabled=false; });
  $("#extEdit").onclick=()=>{ ext.phase="write"; renderExt(); };
  $("#extDone").onclick=()=>{
    const prevE=G.ext.done[x.id], first=!prevE, words=String(G.ext.drafts[x.id]||"").trim().split(/\s+/).filter(Boolean).length;
    const xp = words<30 ? 0 : (first ? Math.min(30+5*ext.ticks.size, 80) : prevE.d===today() ? 0 : 10) * 2;   // 9-mark answers earn double XP; needs a real attempt, and repeats pay once a day
    G.ext.done[x.id]={lvl:ext.level, ticks:ext.ticks.size, d:today()}; delete G.ext.drafts[x.id]; track("nine_mark_done", `${x.id}: level ${ext.level}`);
    G.st.ext=(G.st.ext||0)+1; G.hist[today()]=(G.hist[today()]||0)+1;
    if(xp) addXP(xp, $("#extDone"), `+${xp} XP`); sfx("badge"); if(ext.level===4) confetti(120);
    toast("✍️", `Extended answer done!${xp?` +${xp} XP`:""}`, words<30?"Write at least 30 words to earn XP for a 12-mark answer.":!xp?"You've already had XP for this one today.":first?`${ext.ticks.size} creditworthy point${ext.ticks.size===1?"":"s"} ticked.`:"Repeat answers earn a smaller bonus.");
    checkBadges(); save(); ext.phase="list"; renderExt();
  };
}
function extModelHTML(x){
  if(!x.tdee) return x.model.split("\n\n").map(p=>`<p>${esc(p)}</p>`).join("");
  const lab=["T","D","E","E"], cls=["td-t","td-d","td-e","td-x"];
  return `<p class="ext-sec">Description <span>(AO1)</span></p><p>${esc(x.desc)}</p>`
    + (x.apply?`<p class="ext-sec">Application <span>(AO2)</span></p><p>${esc(x.apply)}</p>`:"")
    + `<p class="ext-sec">Evaluation <span>(AO3) · three TDEE paragraphs</span></p>`
    + x.tdee.map((par,pi)=>{ const L=(EXT_TAGS[x.id]||"")[pi], fw=x.kind==="study"?"GRAVE":"SPACER", nm=L&&(x.kind==="study"?GRAVE_N:SPACER_N)[L];
        return (nm?`<span class="fw-tag">${fw}: <b>${L}</b> · ${nm}</span>`:"")+`<p class="tdeep">${par.map((s,i)=>`<span class="${cls[i]}"><b class="tdl">${lab[i]}</b>${esc(s)}</span>`).join(" ")}</p>`; }).join("")
    + `<p class="td-key"><span class="td-t"><b class="tdl">T</b>Term</span> <span class="td-d"><b class="tdl">D</b>Define</span> <span class="td-e"><b class="tdl">E</b>Evidence</span> <span class="td-x"><b class="tdl">E</b>Explain</span></p>`;
}
function extOpen(id){ anPlay("12-mark"); ext.cur=EXT.find(x=>x.id===id); ext.phase="write"; renderExt(); const ta=$("#extAns"); if(ta) ta.focus({preventScroll:true}); $("#extArea").scrollIntoView({behavior:reduced()?"auto":"smooth"}); }
function extTick(){ const el=$("#extTime"); if(!el){ clearInterval(ext.timer); return; } const left=ext.end-Date.now();
  if(left<=0){ clearInterval(ext.timer); el.textContent="⏰ Time's up! Finish your sentence."; el.classList.add("low"); sfx("no"); return; }
  const s=Math.ceil(left/1000); el.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")} left`; el.classList.toggle("low", left<120000); }
document.querySelectorAll("[data-qm]").forEach(b=>b.onclick=()=>setQuizMode(b.dataset.qm));

const SKILLS = window.FOUNT_SKILLS;   // from content.js

/* ================= EXAM SKILLS (Skills strand workbook + homework booklet) ================= */
G.skills = G.skills || {done:{}, drafts:{}};
const sk = {cur:null, idx:0, rev:{}, marks:{}};
const skItemMax = it => it.parts.reduce((a,p)=>a+p.m,0);
function skStimHTML(blocks){
  return (blocks||[]).map(b=>{
    if(b.p) return `<p>${esc(b.p)}</p>`;
    const w=Math.max(...b.table.map(r=>r.length));
    return `<div class="sk-tw"><table class="sk-t">${b.table.map((r,i)=>{ const row=Array(w-r.length).fill("").concat(r);
      return `<tr>${row.map((c,j)=>i===0||j===0?`<th>${esc(c)}</th>`:`<td>${esc(c)}</td>`).join("")}</tr>`; }).join("")}</table></div>`;
  }).join("");
}
function skProgress(s){ const its=s.items, d=its.filter(it=>G.skills.done[it.id]);
  const got=d.reduce((a,it)=>a+G.skills.done[it.id].m,0), of=d.reduce((a,it)=>a+G.skills.done[it.id].of,0);
  return {n:d.length, tot:its.length, pct: of? Math.round(got/of*100) : null}; }
function renderSkills(){
  const area=$("#skillArea");
  if(!sk.cur){
    const all=SKILLS.flatMap(s=>s.items), done=all.filter(it=>G.skills.done[it.id]).length;
    area.innerHTML=`<div class="ext-intro"><div><h3>🧩 Exam skills <span class="sticky" aria-label="Double XP">2× XP<small>every question!</small></span></h3><p class="muted">One section for each type of question, in the order they come in every 50-mark section of the exam (Q01–02 up to the two 12-markers). Learn the method, try the practice questions, then mark yourself against the mark scheme. ${done}/${all.length} questions done.</p></div>
      <button class="btn" id="skDrill">📋 Drill exam-skills cards</button></div>
      <div class="sk-grid">${SKILLS.map(s=>{ const p=skProgress(s);
        return `<button class="sk-card" data-sk="${s.n}"><span class="sk-ic" aria-hidden="true">${s.icon}</span><span class="sk-tx"><span class="muted sk-no">Skill ${s.n}${s.qs?` · ${s.qs}`:""}</span><b>${esc(s.title)}</b><span class="sk-tag">${esc(s.tag)}</span>
          <span class="sk-pr"><span class="bar"><i style="width:${p.n/p.tot*100}%"></i></span><span>${p.n}/${p.tot}${p.pct!==null?` · ${p.pct}%`:""}</span></span></span></button>`; }).join("")}</div>`;
    area.querySelectorAll("[data-sk]").forEach(b=>b.onclick=()=>{ sk.cur=SKILLS.find(s=>s.n===+b.dataset.sk); const f=sk.cur.items.findIndex(it=>!G.skills.done[it.id]); sk.idx=f<0?0:f; renderSkills(); $("#skillArea").scrollIntoView({behavior:reduced()?"auto":"smooth"}); });
    $("#skDrill").onclick=()=>{ $("#tab-arcade").click(); setTimeout(()=>startArc("exam"),0); };
    return;
  }
  const s=sk.cur;
  area.innerHTML=`<div class="card-actions" style="justify-content:flex-start;margin:0 0 10px"><button class="btn ghost" id="skBack">← All exam skills</button></div>
    <div class="box sk-method"><div class="muted sk-no">Skill ${s.n}${s.qs?` · ${s.qs}`:""} · the method</div><h3>${s.icon} ${esc(s.title)}</h3><p class="sk-lead">${esc(s.tag)}</p>
      <ol class="sk-steps">${s.steps.map(([l,t])=>`<li><b>${esc(l)}</b><span>${esc(t)}</span></li>`).join("")}</ol>
      <p class="sk-watch"><b>⚠️ Watch out:</b> ${esc(s.watch)}</p>
      ${s.n===8?`<button class="btn" id="sk9">✍️ Go to 12-mark practice</button>`:""}</div>
    <h3 class="sk-h">Practice questions <span class="muted">write → reveal the mark scheme → mark yourself</span></h3>
    <div class="sk-nav"><button class="btn ghost" id="skPrev" ${sk.idx?"":"disabled"} aria-label="Previous question">◀</button>
      <div class="sk-dots">${s.items.map((it,ii)=>`<button class="sk-dot ${G.skills.done[it.id]?"done":""}" aria-current="${ii===sk.idx}" data-skgo="${ii}" aria-label="Question ${ii+1}${G.skills.done[it.id]?", done":""}">${ii+1}</button>`).join("")}</div>
      <button class="btn ghost" id="skNext" ${sk.idx<s.items.length-1?"":"disabled"} aria-label="Next question">▶</button><button class="btn ghost" id="skRand">🎲 Random</button></div>
    ${skItemHTML(s.items[sk.idx], sk.idx)}`;
  $("#skBack").onclick=()=>{ sk.cur=null; renderSkills(); };
  if($("#sk9")) $("#sk9").onclick=()=>setQuizMode("ext");
  renderSkillsBind(s.items[sk.idx].id);
  const go=i=>{ sk.idx=i; renderSkills(); document.querySelector(".sk-nav").scrollIntoView({behavior:reduced()?"auto":"smooth", block:"start"}); };
  $("#skPrev").onclick=()=>go(sk.idx-1); $("#skNext").onclick=()=>go(sk.idx+1);
  $("#skRand").onclick=()=>{ const fresh=s.items.map((it,i)=>i).filter(i=>!G.skills.done[s.items[i].id] && i!==sk.idx), pool=fresh.length?fresh:s.items.map((_,i)=>i).filter(i=>i!==sk.idx); if(pool.length) go(pool[Math.floor(Math.random()*pool.length)]); };
  area.querySelectorAll("[data-skgo]").forEach(b=>b.onclick=()=>go(+b.dataset.skgo));
}
function skRerender(id){ const s=sk.cur, ii=s.items.findIndex(it=>it.id===id), el=document.querySelector(`[data-ski="${id}"]`);
  const tmp=document.createElement("div"); tmp.innerHTML=skItemHTML(s.items[ii],ii); el.replaceWith(tmp.firstElementChild); renderSkillsBind(id); }
function renderSkillsBind(id){ // re-bind handlers inside one item
  const el=document.querySelector(`[data-ski="${id}"]`);
  el.querySelectorAll("textarea[data-skp]").forEach(ta=>{ let st; ta.oninput=()=>{ clearTimeout(st); st=setTimeout(()=>{ const no=ta.dataset.skp.split("|")[1]; const d=G.skills.drafts[id]=G.skills.drafts[id]||{}; if(ta.value.trim()) d[no]=ta.value; else delete d[no]; if(!Object.keys(d).length) delete G.skills.drafts[id]; save(); },400); }; });
  el.querySelectorAll("[data-skrev]").forEach(b=>b.onclick=()=>{ const it=sk.cur.items.find(x=>x.id===id); sk.rev[id]=true; sk.marks[id]={};
    if(it.mc){ const ch=(G.skills.drafts[id]||{})[""]; sk.marks[id][""]= ch!==undefined && +ch===it.mc.a ? 1 : 0; } skRerender(id); });
  el.querySelectorAll("[data-skmc]").forEach(b=>b.onclick=()=>{ (G.skills.drafts[id]=G.skills.drafts[id]||{})[""]=b.dataset.skmc; save(); el.querySelectorAll("[data-skmc]").forEach(z=>z.setAttribute("aria-pressed", z===b)); });
  el.querySelectorAll("[data-skm]").forEach(b=>b.onclick=()=>{ const [,no,v]=b.dataset.skm.split("|"); sk.marks[id][no]=+v; skRerender(id); });
  el.querySelectorAll("[data-skdone]").forEach(b=>b.onclick=()=>skClaim(id, b));
  el.querySelectorAll("[data-sknext]").forEach(b=>b.onclick=()=>{ sk.idx++; renderSkills(); document.querySelector(".sk-nav").scrollIntoView({behavior:reduced()?"auto":"smooth", block:"start"}); });
}
function skItemHTML(it, ii){
  const max=skItemMax(it), d=G.skills.done[it.id], rev=sk.rev[it.id], mk=sk.marks[it.id]||{}, dr=G.skills.drafts[it.id]||{};
  const allMarked=it.parts.every(p=>mk[p.no]!==undefined), got=it.parts.reduce((a,p)=>a+(mk[p.no]||0),0);
  const mcHTML=()=>{ const ch=dr[""]; return `<div class="mock-opts">${it.mc.opts.map((o,i)=>`<button class="opt ${rev?(i===it.mc.a?"right":String(i)===ch?"wrong":"dim"):""}" ${rev?"disabled":""} aria-pressed="${String(i)===ch}" data-skmc="${i}"><span class="k">${"ABCD"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>`; };
  return `<div class="box sk-item" data-ski="${it.id}"><div class="sk-ih"><b>Question ${ii+1}</b><span class="muted">${max} mark${max===1?"":"s"}${it.src?` · ${esc(it.src)}`:""}</span>${d?`<span class="sk-done">✅ Best: ${d.m}/${d.of}</span>`:""}</div>
    ${it.stim&&it.stim.length?`<div class="sc sk-stim">${skStimHTML(it.stim)}</div>`:""}
    ${it.mc?`<div class="sk-part"><p class="sk-q">${esc(it.parts[0].q)} <span class="sk-m">[1 mark]</span></p>${mcHTML()}${rev?`<div class="sk-ms"><b>Mark scheme</b><ul>${it.parts[0].ms[0].b.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div><p class="muted">${mk[""]?"✅ 1 mark":"❌ 0 marks"}</p>`:""}</div>`:
    it.parts.map(p=>`<div class="sk-part"><p class="sk-q"><b>${esc(p.no)}</b> ${esc(p.q)} <span class="sk-m">[${p.m} mark${p.m===1?"":"s"}]</span></p>
      ${rev?`<div class="sk-mine">${dr[p.no]?esc(dr[p.no]).replace(/\n/g,"<br>"):'<span class="muted">No answer written.</span>'}</div>
        ${p.ms.length?`<div class="sk-ms"><b>Mark scheme</b>${p.ms.map(m=>`<ul>${m.b.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`).join("")}</div>`:""}
        <div class="sk-give"><span>Your mark:</span>${Array.from({length:p.m+1},(_,v)=>`<button class="sk-mb" aria-pressed="${mk[p.no]===v}" data-skm="${it.id}|${p.no}|${v}">${v}</button>`).join("")}</div>`
      :`<textarea class="sk-ans" rows="${p.m>=4?6:p.m>=2?3:2}" data-skp="${it.id}|${p.no}" aria-label="Your answer to ${esc(p.no)}" placeholder="Your answer (saved as you type)">${esc(dr[p.no]||"")}</textarea>`}</div>`).join("")}
    ${rev&&it.gms&&it.gms.length?`<div class="sk-ms"><b>Mark scheme</b>${it.gms.map(m=>`<ul>${m.b.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`).join("")}</div>`:""}
    <div class="card-actions">${rev?`<span class="sk-tot">${allMarked?`${got}/${max}`:"Give yourself a mark for each part"}</span><button class="btn good" data-skdone="${it.id}" ${allMarked?"":"disabled"}>Claim XP</button>`
      :`${d&&ii<sk.cur.items.length-1?`<button class="btn ghost" data-sknext>Next question ▶</button>`:""}<button class="btn" data-skrev="${it.id}">Reveal mark scheme</button>`}</div></div>`;
}
function skClaim(id, btn){
  const it=sk.cur.items.find(x=>x.id===id), mk=sk.marks[id], max=skItemMax(it), got=it.parts.reduce((a,p)=>a+(mk[p.no]||0),0);
  const prev=G.skills.done[id], first=!prev, wrote=it.mc ? (G.skills.drafts[id]||{})[""]!==undefined : Object.values(G.skills.drafts[id]||{}).some(v=>String(v).trim().split(/\s+/).filter(Boolean).length>=2);
  const xp = !wrote ? 0 : (first ? 10+3*got : prev.d===today() ? 0 : 4) * 2;   // exam skills earn double XP; needs a written answer, repeats pay once a day
  if(!prev || got>=prev.m) G.skills.done[id]={m:got, of:max, d:today()};
  delete G.skills.drafts[id]; delete sk.rev[id]; delete sk.marks[id];
  G.st.skillsQ=(G.st.skillsQ||0)+1; G.hist[today()]=(G.hist[today()]||0)+1;
  if(xp) addXP(xp, btn, `+${xp} XP`); sfx(got===max?"badge":"ok"); if(got===max && max>=4) confetti(80);
  toast("🧩", `${got}/${max}${xp?` · +${xp} XP`:""}`, !wrote ? (it.mc ? "Pick an answer before revealing the mark scheme to earn XP." : "Write your answer before revealing the mark scheme to earn XP.") : !xp ? "You've already had XP for this one today." : first? (got===max?"Full marks! Examiner-proof.":"Check the mark scheme for what you missed, then try again later.") : "Repeat answers earn a smaller bonus.");
  checkBadges(); save(); renderSkills();
}


/* ================= MOCK PAPERS ================= */
// each section (50 marks, in exam order): [topic, item ids for Q01-09 (from SKILLS), two 12-markers (EXT or SKILLS ids)]
const MOCKS = [
 {id:"p1a", paper:1, name:"Paper 1 · Mock A", sub:"Families and education", secs:[
   ["Families",["q1-f1","q1-f2","q2-f1","s2-1","q4-f1","s5-1","s6-1","q7-f1"],["f1","f2"]],
   ["Education",["q1-e1","q1-e2","s1-5","s2-8","q4-e1","s5-6","s6-2","s7-1"],["e1","e2"]]]},
 {id:"p1b", paper:1, name:"Paper 1 · Mock B", sub:"Families and education", secs:[
   ["Families",["q1-f3","q1-f4","q2-f2","s2-2","q4-f2","s5-4","s6-3","q7-f2"],["s9-1","q8-f1"]],
   ["Education",["q1-e3","q1-e4","q2-e2","q3-e2","q4-e2","q5-e2","q6-e2","s7-5"],["e3","q8-e1"]]]},
 {id:"p2a", paper:2, name:"Paper 2 · Mock A", sub:"Crime and deviance, social stratification", secs:[
   ["Crime",["q1-c1","q1-c2","q2-c1","s2-4","q4-c1","s5-3","s6-4","s7-3"],["c1","c2"]],
   ["Stratification",["q1-s1","q1-s2","s1-9","s2-5","q4-s1","s5-7","s6-6","s7-6"],["s1","s2"]]]},
 {id:"p2b", paper:2, name:"Paper 2 · Mock B", sub:"Crime and deviance, social stratification", secs:[
   ["Crime",["q1-c3","q1-c4","q2-c2","s2-6","q4-c2","s5-2","q6-c2","q7-c1"],["c3","s9-2"]],
   ["Stratification",["q1-s3","q1-s4","q2-s2","s2-7","q4-s2","s5-8","s6-5","q7-s1"],["s3","q8-s1"]]]},
];
const MOCK_MIN=105;   // per paper (two sections)
const SK_ITEM = Object.fromEntries(SKILLS.flatMap(s=>s.items.map(it=>[it.id,{...it, skill:s.n}])));
// approximate AO split by question type (skill number)
const SKILL_AO = {1:{AO1:1},2:{AO1:1},3:{AO1:1},4:{AO1:1/6,AO2:1/2,AO3:1/3},5:{AO1:.25,AO2:.75},6:{AO1:.25,AO2:.75},7:{AO1:.25,AO3:.75},8:{AO1:1/3,AO2:1/3,AO3:1/3}};
function mockBuild(m){
  return m.secs.map(([topic, ids, essays], si)=>{
    const qs=[]; let no=si*11+1;
    const pad=n=>String(n).padStart(2,"0");
    ids.map(id=>SK_ITEM[id]).filter(Boolean).forEach((it,k)=>{
      if(it.mc){ qs.push({key:`${si}-q${k}`, type:"mcq", q:it.parts[0].q, opts:it.mc.opts, correct:it.mc.a, m:1, ao:{AO1:1}, no:pad(no++)}); return; }
      qs.push({key:`${si}-s${k}`, type:"item", it, m:it.parts.reduce((b,p)=>b+p.m,0), ao:SKILL_AO[it.skill]||{AO1:1}, nos:it.parts.map(()=>pad(no++))});
    });
    essays.forEach((id,k)=>{ const x=EXT.find(e=>e.id===id), it=SK_ITEM[id];
      if(x) qs.push({key:`${si}-e${k}`, type:"ext", x, m:12, ao:{AO1:1/3,AO2:1/3,AO3:1/3}, no:pad(no++)});
      else if(it) qs.push({key:`${si}-e${k}`, type:"item", it, m:12, ao:SKILL_AO[8], nos:[pad(no++)]}); });
    return {topic, qs, of:qs.reduce((a,q)=>a+q.m,0)};
  });
}
G.mocks = G.mocks || {done:{}, cur:null};
const mkp = {phase:"list", built:null, sec:0, timer:null};
function mockCur(){ if(G.mocks.cur && G.mocks.cur.v!==2) G.mocks.cur=null;   // papers in progress from the old four-section layout can't be resumed
  return G.mocks.cur; }
function mockDef(id){ return MOCKS.find(m=>m.id===id); }
function renderMocks(){
  const area=$("#mockArea"); clearInterval(mkp.timer);
  const cur=mockCur();
  if(mkp.phase==="results") return mockResultsHTML();
  if(!cur && (mkp.phase==="write"||mkp.phase==="mark")) mkp.phase="list";
  if(mkp.phase==="list"){
    const rm=cur&&mockDef(cur.id);
    area.innerHTML=`<div class="ext-intro"><div><h3>📝 Mock papers <span class="sticky" aria-label="Double XP">2× XP<small>full paper bonus</small></span></h3><p class="muted">Practice papers in the shape of the real exams: two sections of 50 marks, each running from two multiple-choice questions, through short answers and Item A and B questions, to two 12-markers. Questions are numbered as on the real paper. Multiple choice is marked for you; you mark the rest against the mark scheme. Results break down by topic and AO.</p></div></div>
      ${rm?`<div class="box mock-resume"><b>✏️ ${esc(rm.name)} in progress</b> <span class="muted">${cur.phase==="mark"?"Marking":"Answers saved"}</span><span class="spacer"></span><button class="btn" id="mResume">Resume</button><button class="btn ghost" id="mAbandon">Abandon</button></div>`:""}
      <div class="mock-list">${MOCKS.map(m=>{ const d=G.mocks.done[m.id];
        return `<button class="ext-item mock-item" data-mock="${m.id}" style="--c:${m.paper===1?"#2C6BE0":"#C2410C"}"><span class="tag">Paper ${m.paper} · ${esc(m.sub)}</span><b>${esc(m.name)}</b>
          <span class="muted" style="font-size:14px">${m.secs.map(s=>esc(shortName(s[0]))).join(" · ")}</span><span class="ext-st">${d?`✅ Best: ${d.score}/${d.of} (${Math.round(d.score/d.of*100)}%)`:"Not tried yet"}</span></button>`; }).join("")}</div>
      <p class="muted" style="font-size:14px">The real papers are 1 hour 45 minutes for 100 marks. You can do just some sections, and your answers are saved as you go, so you can stop and come back.</p>`;
    area.querySelectorAll("[data-mock]").forEach(b=>b.onclick=()=>{ if(cur && cur.id===b.dataset.mock){ mkp.phase=cur.phase||"write"; mkp.sec=cur.secs[0]; return renderMocks(); } mkp.setup=b.dataset.mock; mkp.phase="setup"; renderMocks(); });
    if(rm){ $("#mResume").onclick=()=>{ mkp.phase=cur.phase||"write"; mkp.sec=cur.secs[0]; renderMocks(); };
      $("#mAbandon").onclick=()=>{ if(confirm("Abandon this paper? Your answers will be deleted.")){ G.mocks.cur=null; save(); renderMocks(); } }; }
    return;
  }
  if(mkp.phase==="setup"){
    const m=mockDef(mkp.setup), skip=k=>mockPeriod() && !MOCK_TOPICS.includes(k);
    area.innerHTML=`<div class="box"><h3 style="margin-top:0">${esc(m.name)}</h3><p class="muted">Choose the sections to sit. Each one is 50 marks (about 52 minutes).</p>
      ${m.secs.map((s,i)=>`<label class="ext-pt"><input type="checkbox" data-msec="${i}" ${skip(s[0])?"":"checked"}><span><b>Section ${"AB"[i]}:</b> ${esc(TMAP[s[0]]?TMAP[s[0]].name:s[0])}${skip(s[0])?' <span class="muted">(not in your December mock)</span>':""}</span></label>`).join("")}
      <label class="ext-pt"><input type="checkbox" id="mTimed" checked><span>⏱️ Timed (52 minutes per section, 1 hour 45 minutes for both)</span></label>
      <div class="card-actions"><button class="btn ghost" id="mBack">← Back</button><button class="btn" id="mGo">Start the paper</button></div></div>`;
    $("#mBack").onclick=()=>{ mkp.phase="list"; renderMocks(); };
    $("#mGo").onclick=()=>{ if(mockCur() && !confirm("You have another paper in progress. Start this one instead? The other one's answers will be deleted.")) return; const secs=[...area.querySelectorAll("[data-msec]")].filter(c=>c.checked).map(c=>+c.dataset.msec); if(!secs.length) return toast("📝","Pick at least one section","",true);
      const mins=Math.round(MOCK_MIN*secs.length/m.secs.length);
      G.mocks.cur={v:2, id:m.id, secs, ans:{}, marks:{}, phase:"write", end: $("#mTimed").checked ? Date.now()+mins*60000 : 0, mins}; save(); mkp.sec=0; mkp.phase="write"; renderMocks(); $("#mockArea").scrollIntoView({behavior:reduced()?"auto":"smooth"}); };
    return;
  }
  const m=mockDef(cur.id), built=mockBuild(m), secs=cur.secs; mkp.built=built;
  if(mkp.phase==="write"){
    if(!secs.includes(mkp.sec)) mkp.sec=secs[0];
    const S=built[mkp.sec];
    area.innerHTML=`<div class="mock-bar"><b>${esc(m.name)}</b><span class="spacer"></span><span class="ext-time" id="mTime"></span></div>
      <div class="seg mock-tabs" role="group" aria-label="Sections">${secs.map(i=>`<button aria-pressed="${i===mkp.sec}" data-mtab="${i}">${"AB"[i]}: ${esc(shortName(built[i].topic))}</button>`).join("")}</div>
      <h3 class="sk-h">Section ${"AB"[mkp.sec]}: ${esc(TMAP[S.topic]?TMAP[S.topic].name:S.topic)} <span class="muted">${S.of} marks</span></h3>
      ${S.qs.map((q,qi)=>mockQHTML(q,qi,"write")).join("")}
      <div class="card-actions"><button class="btn ghost" id="mQuit">Save and leave</button>${secs.indexOf(mkp.sec)<secs.length-1?`<button class="btn ghost" id="mNextSec">Next section ▶</button>`:""}<button class="btn good" id="mFinish">Finish and mark</button></div>`;
    area.querySelectorAll("[data-mtab]").forEach(b=>b.onclick=()=>{ mkp.sec=+b.dataset.mtab; renderMocks(); $("#mockArea").scrollIntoView(); });
    area.querySelectorAll("[data-mopt]").forEach(b=>b.onclick=()=>{ const [k,i]=b.dataset.mopt.split("|"); cur.ans[k]=+i; save(); b.parentElement.querySelectorAll("[data-mopt]").forEach(z=>z.setAttribute("aria-pressed", z===b)); });
    area.querySelectorAll("textarea[data-mans]").forEach(ta=>{ let st; ta.oninput=()=>{ clearTimeout(st); st=setTimeout(()=>{ cur.ans[ta.dataset.mans]=ta.value; save(); },400); }; });
    $("#mQuit").onclick=()=>{ area.querySelectorAll("textarea[data-mans]").forEach(ta=>cur.ans[ta.dataset.mans]=ta.value); save(); mkp.phase="list"; renderMocks(); };
    const nx=$("#mNextSec"); if(nx) nx.onclick=()=>{ mkp.sec=secs[secs.indexOf(mkp.sec)+1]; renderMocks(); $("#mockArea").scrollIntoView(); };
    $("#mFinish").onclick=()=>{ area.querySelectorAll("textarea[data-mans]").forEach(ta=>cur.ans[ta.dataset.mans]=ta.value);
      const blank=secs.flatMap(i=>built[i].qs).filter(q=>cur.ans[q.key]===undefined && !(q.type==="item"&&q.it.parts.some(p=>cur.ans[q.key+"|"+p.no]))).length;
      if(!confirm(blank?`You have ${blank} unanswered question${blank===1?"":"s"}. Finish and mark anyway?`:"Finish the paper and start marking?")) return;
      cur.phase="mark"; mkp.phase="mark"; mkp.sec=secs[0]; save(); renderMocks(); $("#mockArea").scrollIntoView(); };
    if(cur.end){ mkp.timer=setInterval(mockTick,500); mockTick(); } else $("#mTime").textContent="Untimed";
    return;
  }
  if(mkp.phase==="mark"){
    const S=built[mkp.sec], all=secs.flatMap(i=>built[i].qs);
    const need=all.filter(q=>q.type!=="mcq").flatMap(q=>q.type==="item"?q.it.parts.map(p=>q.key+"|"+p.no):[q.key]);
    const left=need.filter(k=>cur.marks[k]===undefined).length;
    area.innerHTML=`<div class="mock-bar"><b>Marking: ${esc(m.name)}</b><span class="spacer"></span><span class="muted">${left?`${left} part${left===1?"":"s"} left to mark`:"All marked ✓"}</span></div>
      <div class="seg mock-tabs" role="group" aria-label="Sections">${secs.map(i=>`<button aria-pressed="${i===mkp.sec}" data-mtab="${i}">${"AB"[i]}: ${esc(shortName(built[i].topic))}</button>`).join("")}</div>
      <h3 class="sk-h">Section ${"AB"[mkp.sec]}: ${esc(TMAP[S.topic]?TMAP[S.topic].name:S.topic)}</h3>
      ${S.qs.map((q,qi)=>mockQHTML(q,qi,"mark")).join("")}
      <div class="card-actions">${secs.indexOf(mkp.sec)<secs.length-1?`<button class="btn ghost" id="mNextSec">Next section ▶</button>`:""}<button class="btn good" id="mResults" ${left?"disabled":""}>See my results</button></div>`;
    area.querySelectorAll("[data-mtab]").forEach(b=>b.onclick=()=>{ mkp.sec=+b.dataset.mtab; renderMocks(); $("#mockArea").scrollIntoView(); });
    area.querySelectorAll("[data-mm]").forEach(b=>b.onclick=()=>{ const [k,v]=b.dataset.mm.split("="); cur.marks[k]=+v; save(); const y=scrollY; renderMocks(); scrollTo(0,y); });
    const nx=$("#mNextSec"); if(nx) nx.onclick=()=>{ mkp.sec=secs[secs.indexOf(mkp.sec)+1]; renderMocks(); $("#mockArea").scrollIntoView(); };
    $("#mResults").onclick=()=>mockResults();
    return;
  }
}
function mockTick(){ const el=$("#mTime"), cur=mockCur(); if(!el||!cur){ clearInterval(mkp.timer); return; } const left=cur.end-Date.now();
  if(left<=0){ el.textContent="⏰ Time's up! Finish your answer, then mark it."; el.classList.add("low"); clearInterval(mkp.timer); return; }
  const s=Math.ceil(left/1000); el.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")} left`; el.classList.toggle("low", left<300000); }
function mockQHTML(q, qi, mode){
  const cur=mockCur(), no=q.no||(q.nos&&q.nos[0])||qi+1;
  const markBtns=(key,max)=>`<div class="sk-give"><span>Your mark:</span>${Array.from({length:max+1},(_,v)=>`<button class="sk-mb" aria-pressed="${cur.marks[key]===v}" data-mm="${key}=${v}">${v}</button>`).join("")}</div>`;
  if(q.type==="mcq"){
    const a=cur.ans[q.key];
    return `<div class="box sk-item"><p class="sk-q"><b>${no}</b> ${esc(q.q)} <span class="sk-m">[1 mark]</span></p><div class="mock-opts">${q.opts.map((o,i)=>{
      const cls = mode==="mark" ? (i===q.correct?"right":i===a?"wrong":"dim") : "";
      return `<button class="opt ${cls}" ${mode==="mark"?"disabled":""} aria-pressed="${a===i}" data-mopt="${q.key}|${i}"><span class="k">${"ABCD"[i]}</span><span>${esc(o)}</span></button>`; }).join("")}</div>
      ${mode==="mark"?`<p class="muted" style="margin:6px 0 0">${a===q.correct?"✅ Correct: 1 mark":a===undefined?"Not answered: 0":"❌ 0 marks"}</p>`:""}</div>`;
  }
  if(q.type==="item"){
    const it=q.it;
    return `<div class="box sk-item"><div class="sk-ih"><b>Question${q.nos.length>1?"s "+q.nos.join(" and "):" "+no}</b><span class="muted">${q.m} marks</span></div>${it.stim&&it.stim.length?`<div class="sc sk-stim">${skStimHTML(it.stim)}</div>`:""}
      ${it.parts.map((p,pi)=>{ const key=q.key+"|"+p.no, mine=cur.ans[key]||"";
        return `<div class="sk-part"><p class="sk-q"><b>${q.nos.length>1?q.nos[pi]:""}</b> ${esc(p.q)} <span class="sk-m">[${p.m} mark${p.m===1?"":"s"}]</span></p>${mode==="write"
          ? `<textarea class="sk-ans" rows="${p.m>=6?10:p.m>=4?6:p.m>=2?3:2}" data-mans="${key}" aria-label="Your answer">${esc(mine)}</textarea>`
          : `<div class="sk-mine">${mine.trim()?esc(mine).replace(/\n/g,"<br>"):'<span class="muted">No answer written.</span>'}</div><div class="sk-ms"><b>Mark scheme</b>${p.ms.map(s=>`<ul>${s.b.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`).join("")}</div>${markBtns(key,p.m)}`}</div>`; }).join("")}</div>`;
  }
  const x=q.x, mine=cur.ans[q.key]||"";
  return `<div class="box sk-item"><div class="sk-ih"><b>Question ${no}</b><span class="muted">12 marks · discuss both sides, then conclude</span></div>
    ${x.sc?`<div class="sc">${esc(x.sc)}</div>`:""}<p class="sk-q">${esc(x.q)} <span class="sk-m">[12 marks]</span></p>
    ${mode==="write" ? `<textarea class="sk-ans ext-ans" data-mans="${q.key}" aria-label="Your answer" placeholder="Introduction, PEEL paragraphs on different views, then a conclusion.">${esc(mine)}</textarea>`
      : `<div class="sk-mine">${mine.trim()?esc(mine).replace(/\n/g,"<br>"):'<span class="muted">No answer written.</span>'}</div>
        <details class="mock-model"><summary>Show the model answer</summary><div class="model" style="--c:#9A6324">${extModelHTML(x)}</div></details>
        <div class="sk-ms">${EXT_LEVELS.map(([,l,d])=>`<p style="margin:4px 0"><b>${l}:</b> ${esc(d)}</p>`).join("")}</div>${markBtns(q.key,12)}`}</div>`;
}
function mockScore(){
  const cur=mockCur(), built=mkp.built, res={score:0, of:0, secs:{}, ao:{AO1:[0,0],AO2:[0,0],AO3:[0,0]}};
  cur.secs.forEach(i=>{ const S=built[i]; let got=0;
    S.qs.forEach(q=>{ let g=0;
      if(q.type==="mcq") g = cur.ans[q.key]===q.correct ? 1 : 0;
      else if(q.type==="item") g = q.it.parts.reduce((a,p)=>a+(cur.marks[q.key+"|"+p.no]||0),0);
      else g = cur.marks[q.key]||0;
      got+=g; Object.entries(q.ao).forEach(([ao,f])=>{ res.ao[ao][0]+=g*f; res.ao[ao][1]+=q.m*f; });
    });
    res.secs[S.topic]=[got,S.of]; res.score+=got; res.of+=S.of; });
  return res;
}
function mockResults(){
  const cur=mockCur(), r=mockScore(), prev=G.mocks.done[cur.id], full=cur.secs.length===mockDef(cur.id).secs.length;
  const xp=((r.score>0?(prev?20:40):0)+r.score)*(full?2:1);   // no base XP for a blank paper
  r.d=today(); r.secsDone=cur.secs.length; r.secsTot=mockDef(cur.id).secs.length;
  if(!prev || r.score/r.of >= prev.score/prev.of) G.mocks.done[cur.id]={score:r.score, of:r.of, d:r.d};
  G.mocks.topic=G.mocks.topic||{}; Object.entries(r.secs).forEach(([t,x])=>G.mocks.topic[t]=x);
  G.mocks.last={...r, id:cur.id, xp}; G.mocks.cur=null; G.st.mocks=(G.st.mocks||0)+1; G.hist[today()]=(G.hist[today()]||0)+1;
  addXP(xp,false); sfx("lvl"); if(r.score/r.of>=.7) confetti(200);
  checkBadges(); save(); mkp.phase="results"; renderMocks(); $("#mockArea").scrollIntoView({behavior:reduced()?"auto":"smooth"});
}
function mockResultsHTML(){
  const r=G.mocks.last, m=mockDef(r.id), pct=x=>x[1]?Math.round(x[0]/x[1]*100):0;
  const bar=(label,x,c)=>`<div class="mock-row"><span>${label}</span><span class="bar"><i style="width:${pct(x)}%;background:${c||"#9A6324"}"></i></span><b>${Math.round(x[0]*10)/10}/${Math.round(x[1]*10)/10}</b></div>`;
  const worst=Object.entries(r.secs).sort((a,b)=>pct(a[1])-pct(b[1]))[0];
  $("#mockArea").innerHTML=`<div class="empty"><h3>📝 ${esc(m.name)}: results</h3><p class="score">${r.score}/${r.of}</p><p class="muted">${pct([r.score,r.of])}%${r.secsDone<(r.secsTot||2)?` · ${r.secsDone} of ${r.secsTot||2} sections`:""} · +${r.xp} XP${r.secsDone===(r.secsTot||2)?" (2× for a full paper)":""}</p></div>
    <div class="box"><h4 style="margin-top:0">By topic</h4>${Object.entries(r.secs).map(([t,x])=>bar(esc(TMAP[t]?TMAP[t].name:t),x,TMAP[t]&&TMAP[t].c)).join("")}
      <h4>By assessment objective <span class="muted" style="font-weight:400;font-size:14px">(approximate)</span></h4>
      ${bar("AO1 Knowledge",r.ao.AO1,"#2C6BE0")}${r.ao.AO2[1]?bar("AO2 Application",r.ao.AO2,"#1C8A5E"):""}${bar("AO3 Evaluation",r.ao.AO3,"#C2410C")}
      ${worst?`<p class="sk-watch" style="margin-top:14px"><b>🎯 Work on next:</b> ${esc(TMAP[worst[0]]?TMAP[worst[0]].name:worst[0])} (${pct(worst[1])}%). ${r.ao.AO3[1]&&pct(r.ao.AO3)<pct(r.ao.AO1)?"Your evaluation marks were lower than your knowledge marks, so practise 12-mark answers in ✍️ 12-mark practice.":"Revise its flashcards and try its Boss Battle."}</p>`:""}
      <div class="card-actions"><button class="btn" id="mList">All mock papers</button></div></div>`;
  $("#mList").onclick=()=>{ mkp.phase="list"; renderMocks(); };
}


/* ================= PARENT MODE ================= */
const pm = {phase:"setup", items:[], i:0, shown:false, res:[], topics:null, n:10, kind:"mix"};
function pmPickTopics(){ const W=weakData().filter(w=>w.t.key!=="Exam skills" && taught(w.t.key)); const started=W.filter(w=>w.seen).sort((a,b)=>a.strength-b.strength); return (started.length?started:W).slice(0,3).map(w=>w.t.key); }
function pmBuild(){
  const topics=pm.topics, prio=d=>status(d.id)==="l"?0:G.mistakes[d.id]!==undefined?0:isDue(d.id)?1:status(d.id)===""?2:3;
  let qs=[];
  if(pm.kind!=="terms") qs=qs.concat(DATA.filter(d=>topics.includes(d.t) && d.id<5000 && d.a.length<=160).map(d=>({id:d.id, t:d.t, q:d.q, a:d.a, kind:"q"})));
  if(pm.kind!=="qs") qs=qs.concat(TERMS.filter(x=>topics.includes(x.t)).map(x=>({id:x.id, t:x.t, q:`What is the key term for this? “${x.def}”`, a:x.term, kind:"term"})));
  qs=shuffle(qs).sort((a,b)=>prio(a)-prio(b));
  const seen=new Set(); pm.items=qs.filter(x=>!seen.has(x.id) && seen.add(x.id)).slice(0,pm.n);
}
function renderParent(){
  const area=$("#parentArea");
  if(pm.phase==="setup"){
    if(!pm.topics) pm.topics=pmPickTopics();
    area.innerHTML=`<div class="box parent-box"><h3 style="margin-top:0">👪 Parent mode <small>Test your child, no sociology knowledge needed</small></h3>
      <ol class="parent-how"><li>Read each question out loud.</li><li>Let your child answer in their own words.</li><li>Tap <b>Show answer</b> and compare. Close enough counts: it doesn't need to be word for word.</li><li>Tap how they did. Their progress and XP update automatically.</li></ol>
      <h4>Topics <small class="muted">${!pm.topics.length?"Pick at least one":weakData().some(w=>w.seen)?"We've picked their weakest topics. Change them if you like.":"Pick the topics they're revising."}</small></h4>
      <div class="parent-topics">${TOPICS.filter(t=>t.key!=="Exam skills").map(t=>`<button class="extf" style="--c:${t.c}" aria-pressed="${pm.topics.includes(t.key)}" data-pt="${esc(t.key)}">${esc(t.name)}</button>`).join("")}</div>
      <h4>Type of question</h4>
      <div class="seg" role="group" aria-label="Type of question">${[["mix","A mix"],["qs","Questions"],["terms","Key terms"]].map(([k,l])=>`<button aria-pressed="${pm.kind===k}" data-pk="${k}">${l}</button>`).join("")}</div>
      <h4>How many?</h4>
      <div class="seg" role="group" aria-label="Number of questions">${[5,10,20].map(n=>`<button aria-pressed="${pm.n===n}" data-pn="${n}">${n} questions</button>`).join("")}</div>
      <div class="card-actions"><button class="btn" id="pmGo" ${pm.topics.length?"":"disabled"}>Start testing</button></div>
      <p class="muted" style="font-size:14px;margin:8px 0 0">Questions they find hardest come up first: ones they're still learning, have got wrong before, or are due to review. <a href="guide.html">Printable guide for parents</a>.</p></div>`;
    area.querySelectorAll("[data-pt]").forEach(b=>b.onclick=()=>{ const k=b.dataset.pt; pm.topics=pm.topics.includes(k)?pm.topics.filter(x=>x!==k):[...pm.topics,k]; renderParent(); });
    area.querySelectorAll("[data-pk]").forEach(b=>b.onclick=()=>{ pm.kind=b.dataset.pk; renderParent(); });
    area.querySelectorAll("[data-pn]").forEach(b=>b.onclick=()=>{ pm.n=+b.dataset.pn; renderParent(); });
    $("#pmGo").onclick=()=>{ pmBuild(); if(!pm.items.length) return toast("👪","No questions found for those topics","",true); pm.i=0; pm.res=[]; pm.shown=false; pm.phase="run"; resetCombo(); renderParent(); area.scrollIntoView({behavior:reduced()?"auto":"smooth"}); };
    return;
  }
  if(pm.phase==="run"){
    const d=pm.items[pm.i], t=TMAP[d.t];
    area.innerHTML=`<div class="arc-top"><span class="big">👪 Parent mode</span><span class="spacer"></span><span class="big">${pm.i+1}/${pm.items.length}</span></div>
      <div class="progressline"><i style="width:${pm.i/pm.items.length*100}%"></i></div>
      <div class="quiz-q parent-q" style="--c:${t.c}"><div class="tag">${esc(t.name)} <span class="muted">${d.kind==="term"?"Key term":"Question"} · read it out loud</span></div>
        <div class="q">${esc(d.q)}</div>
        ${pm.shown?`<div class="parent-ans"><span class="muted">Answer</span><b>${esc(d.a)}</b>${whyHTML(BY_ID[d.id])}</div>
          <p class="muted" style="margin:6px 0 10px;font-size:15px">How did they do?</p>
          <div class="parent-rate"><button class="btn good" data-pr="k">✅ Got it</button><button class="btn ghost" data-pr="h">🟨 Partly</button><button class="btn ghost" data-pr="l">❌ Not yet</button></div>`
        :`<div class="card-actions"><button class="btn" id="pmShow">Show answer</button></div>`}</div>
      <p style="text-align:right;margin-top:10px"><button class="linkbtn" id="pmStop">Finish early</button></p>`;
    const sh=$("#pmShow"); if(sh){ sh.onclick=()=>{ pm.shown=true; renderParent(); }; sh.focus({preventScroll:true}); }
    area.querySelectorAll("[data-pr]").forEach(b=>b.onclick=()=>pmRate(b.dataset.pr, b));
    $("#pmStop").onclick=()=>{ pm.phase="done"; renderParent(); };
    return;
  }
  // done
  const got=pm.res.filter(r=>r.r==="k").length, part=pm.res.filter(r=>r.r==="h").length, n=pm.res.length;
  const revisit=pm.res.filter(r=>r.r!=="k");
  const msg = !n ? "No questions answered this time." : got/n>=.8 ? "Brilliant! They really know this." : got/n>=.5 ? "Good effort. A few to go over again." : "These topics need more practice. Little and often is best.";
  if(n && !pm.claimed){ pm.claimed=true; const bonus=n>=5 ? 10+got*3 : 0;   // at least 5 questions before the bonus, so start-and-stop pays nothing
    addXP(bonus,false); G.st.parent=(G.st.parent||0)+1; checkBadges(); save(); }
  area.innerHTML=`<div class="empty"><h3>👪 Parent quiz complete</h3><p class="score">${got}/${n}</p><p class="muted">${part?`${part} partly right · `:""}${msg}</p>
    <button class="btn" id="pmAgain">Test again</button> <button class="btn ghost" id="pmBack">Change topics</button></div>
    ${revisit.length?`<div class="box"><h3 style="margin-top:0">To go over together</h3><ul class="results">${revisit.map(r=>`<li class="no"><b>${esc(r.d.q)}</b><div class="ans">${esc(r.d.a)}</div>${whyHTML(BY_ID[r.d.id])}</li>`).join("")}</ul>
      <p class="muted" style="font-size:14px">These have been added to your child's "still learning" pile and their 🩹 Fix my mistakes list, so the site will bring them back.</p></div>`:""}`;
  $("#pmAgain").onclick=()=>{ pmBuild(); pm.i=0; pm.res=[]; pm.shown=false; pm.claimed=false; pm.phase="run"; renderParent(); };
  $("#pmBack").onclick=()=>{ pm.phase="setup"; pm.claimed=false; renderParent(); };
}
function pmRate(r, el){
  const d=pm.items[pm.i]; pm.res.push({d, r});
  const ok=r==="k";
  if(BY_ID[d.id]){ if(ok) mark(d.id,"k"); else if(status(d.id)!=="k" || r==="l") mark(d.id,"l"); trackMistake(d.id, ok); }
  answer({ok, el, mode:"cards", topic:d.t});
  pm.i++; pm.shown=false;
  if(pm.i>=pm.items.length){ pm.phase="done"; pm.claimed=false; }
  renderParent();
}


// strip not-yet-taught material from the untagged game decks
(function(){
  const open = (...ks) => ks.every(k=>!k || taught(k));
  const strip=(arr,keep)=>{ for(let i=arr.length-1;i>=0;i--) if(!keep(arr[i])) arr.splice(i,1); };
  strip(STUDY_FACTS, s=>open(nameTopic(s[0])) && !heldItem(null, s.join(" "))); strip(CLUESETS, s=>open(nameTopic(s[0])) && !heldItem(null, JSON.stringify(s)));
  strip(ORDERS, o=>open(ideaTopic(o[0])) && !heldItem(null, JSON.stringify(o))); strip(FLAWS, f=>open("RM", nameTopic(f.join(" "))) && !heldItem(null, f.join(" ")));
  const DECK_TOPIC = {"Consensus or conflict?":"Theories","Qualitative or quantitative?":"RM","Primary or secondary data?":"RM","Internal or external factor?":"Education","Formal or informal social control?":"Crime","Segregated or joint conjugal roles?":"Family roles","Absolute or relative poverty?":"Stratification"};
  SWIPE.forEach(d=>strip(d[3], it=>open(DECK_TOPIC[d[0]], ideaTopic(it[0]+" "+it[2])) && !heldItem(null, it.join(" "))));
})();
// which arcade games have enough content for this year group right now
const SWIPE_MIN = 6;
function modeLock(k){
  const nx=nextUnlocks()[0], when = nx ? ` More topics join on ${niceDate(nx[1])}.` : "";
  const rmWhen = unlockDate(YR,"RM") && !taught("RM") ? `Joins your games with Research methods on ${niceDate(unlockDate(YR,"RM"))}.` : "";
  if((k==="maths"||k==="flaw") && !taught("RM")) return rmWhen || "Not available yet.";
  if(k==="maths" && rmPartial()) return `RM maths joins your games on ${niceDate(RM_Y10_UNTIL)}, once you've been taught it.`;
  if(k==="flaw" && FLAWS.length<4) return "Needs a few more research methods first.";
  if(k==="match" && STUDY_FACTS.length<5) return "Needs a few more studies first."+when;
  if(k==="which" && CLUESETS.length<4) return "Needs a few more studies first."+when;
  if(k==="order" && ORDERS.length<3) return "Needs a few more topics first."+when;
  if(k==="swipe" && !SWIPE.some(d=>d[3].length>=SWIPE_MIN)) return "Needs a few more topics first."+when;
  if(k==="terms" && TERMS.filter(x=>taught(x.t)).length<10) return "Needs a few more topics first."+when;
  if(k==="synoptic" && YR==="y10") return "A Year 11 game: synoptic links come up in the 12-mark questions.";
  if(k==="truths" && STUDY_FACTS.length<4) return "Needs a few more studies first."+when;
  if(k==="examiner" && EXAMINER.filter(e=>taught(e[0])).length<3) return "Needs a few more topics first."+when;
  if(k==="tdee" && TDEE.filter(e=>taught(e[0])).length<3) return "Needs a few more topics first."+when;
  if(k==="synoptic" && SYNOPTIC.filter(l=>taught(l[0])&&taught(l[2])).length<6) return "Needs a few more topics first."+when;
  if(k==="odd" && NX_BUILD.odd().length<4) return "Needs a few more topics first."+when;
  return "";
}
