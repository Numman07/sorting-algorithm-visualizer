// Main controller — array generation, bar rendering, animation loop,
// live stats, pseudocode highlighting, controls and keyboard shortcuts.
// Depends on: ALGOS (js/pseudocode.js), the six generators in
// js/algorithms/*, playTone (js/sound.js) and runRace (js/race.js).
// Load order in index.html matters: this file must load last.

// State
let currentAlgo='bubble';
let baseArray=[], working=[];
let generator=null, running=false, paused=false, timerId=null, startTime=0, elapsedBefore=0;
let comparisons=0, swaps=0, totalSteps=0, stepsDone=0;
let sortedSet=new Set();

const $=id=>document.getElementById(id);
const barsEl=$('bars'), codeBox=$('codeBox');

function makeArray(){
  const n=parseInt($('size').value);
  const pattern=$('pattern').value;
  let arr=Array.from({length:n},(_,i)=>Math.round(((i+1)/n)*92)+4);
  if(pattern==='random'){ for(let i=n-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]} }
  else if(pattern==='reversed'){ arr.reverse() }
  else if(pattern==='nearly'){ for(let k=0;k<Math.max(2,n/10);k++){let i=Math.floor(Math.random()*(n-1));[arr[i],arr[i+1]]=[arr[i+1],arr[i]]} }
  else if(pattern==='few'){ const vals=[18,38,58,78,94]; arr=Array.from({length:n},()=>vals[Math.floor(Math.random()*vals.length)]+Math.floor(Math.random()*4)) }
  // sorted: keep as is
  baseArray=[...arr]; resetRun();
}
function renderBars(container, arr, highlights={}){
  container.innerHTML='';
  const frag=document.createDocumentFragment();
  arr.forEach((v,i)=>{
    const d=document.createElement('div'); d.className='bar'; d.style.height=v+'%'; d.title=v;
    if(highlights.sorted && highlights.sorted.has(i)) d.classList.add('sorted');
    if(highlights.compare && highlights.compare.includes(i)) d.classList.add('compare');
    if(highlights.swap && highlights.swap.includes(i)) d.classList.add('swap');
    if(highlights.overwrite && highlights.overwrite.includes(i)) d.classList.add('swap');
    if(highlights.pivot===i) d.classList.add('pivot');
    frag.appendChild(d);
  });
  container.appendChild(frag);
}
function renderCode(activeLine=-1){
  const algo=ALGOS[currentAlgo];
  codeBox.innerHTML=algo.code.map((line,i)=>`<div class="${i===activeLine?'active':''}">${i+1}.  ${line}</div>`).join('');
}
function updateAlgoUI(){
  const a=ALGOS[currentAlgo];
  $('vizTitle').textContent=`${a.name} — ${a.tag}`;
  $('aboutTitle').textContent=`About ${a.name}`;
  $('aboutText').textContent=a.about;
  $('tipText').textContent=a.tip; $('shineText').textContent=a.shine;
  $('cBest').textContent=a.best; $('cAvg').textContent=a.avg; $('cWorst').textContent=a.worst; $('cSpace').textContent=a.space;
  $('cBestN').textContent=a.bestN; $('cAvgN').textContent=a.avgN; $('cWorstN').textContent=a.worstN; $('cSpaceN').textContent=a.spaceN;
  $('statComplex').textContent=a.avg; $('statComplexSub').textContent=`average · space ${a.space}`;
  renderCode();
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.algo===currentAlgo));
}
function resetRun(){
  stopTimer(); running=false; paused=false; comparisons=0; swaps=0; stepsDone=0; elapsedBefore=0; sortedSet=new Set();
  working=[...baseArray]; generator=null;
  $('statComp').textContent='0'; $('statSwap').textContent='0'; $('statTime').textContent='0.0s';
  $('progressBar').style.width='0%'; $('statusPill').textContent='READY'; $('playBtn').textContent='▶ Run sort';
  $('stepDesc').textContent='Press Run sort. Yellow = comparing two bars. Red = they swapped. Green sweeps in when the whole array is sorted.';
  renderBars(barsEl, working, {sorted:sortedSet}); renderCode();
}
function ensureGenerator(){
  if(!generator){ working=[...baseArray]; sortedSet=new Set(); comparisons=0; swaps=0; generator=ALGOS[currentAlgo].gen(working); startTime=Date.now(); }
}
function applyStep(step){
  if(!step) return false;
  if(step.compare) comparisons++;
  if(step.swap || step.overwrite) swaps++;
  if(step.sortedIdx!==undefined) sortedSet.add(step.sortedIdx);
  stepsDone++;
  $('statComp').textContent=comparisons; $('statSwap').textContent=swaps;
  if(step.desc) $('stepDesc').textContent=step.desc;
  renderCode(step.line!==undefined?step.line:-1);
  renderBars(barsEl, working, {compare:step.compare, swap:step.swap, overwrite:step.overwrite, pivot:step.pivot, sorted:sortedSet});
  const focus = step.swap? working[step.swap[0]] : step.compare? working[step.compare[0]] : step.pivot!==undefined? working[step.pivot] : step.overwrite? working[step.overwrite[0]] : 50;
  playTone(focus||50);
  // rough progress: sorted fraction + steps heuristic
  $('progressBar').style.width=Math.min(92, (sortedSet.size/working.length)*100 + stepsDone/8)+'%';
  return true;
}
function finishRun(){
  stopTimer(); running=false;
  $('statusPill').textContent='SORTED ✓'; $('playBtn').textContent='▶ Run again';
  $('progressBar').style.width='100%';
  // sweep
  let i=0; const sweep=setInterval(()=>{ sortedSet.add(i); renderBars(barsEl,working,{sorted:sortedSet}); playTone(working[i]||50); i++; if(i>=working.length) clearInterval(sweep); }, Math.max(6, 600/working.length));
  generator=null;
}
function stepOnce(){
  ensureGenerator();
  const {value,done}=generator.next();
  if(done){ // mark all sorted
    for(let i=0;i<working.length;i++) sortedSet.add(i); finishRun(); return;
  }
  applyStep(value);
}
function tick(){
  if(!running || paused) return;
  const speed=parseInt($('speed').value);
  const batch = working.length>90 ? 3 : working.length>50 ? 2 : 1;
  const reps = speed>85 ? batch*2 : batch;
  for(let k=0;k<reps;k++){
    const {value,done}=generator.next();
    if(done){ finishRun(); return; }
    applyStep(value);
  }
  const elapsed=(Date.now()-startTime+elapsedBefore)/1000;
  $('statTime').textContent=elapsed.toFixed(1)+'s';
  const delay=Math.max(0, 110 - speed*1.15);
  timerId=setTimeout(tick, delay);
}
function stopTimer(){ if(timerId) clearTimeout(timerId); timerId=null; }
function togglePlay(){
  if(running && !paused){ paused=true; elapsedBefore+=Date.now()-startTime; stopTimer(); $('playBtn').textContent='▶ Resume'; $('statusPill').textContent='PAUSED'; return; }
  if(running && paused){ paused=false; startTime=Date.now(); $('playBtn').textContent='⏸ Pause'; $('statusPill').textContent='RUNNING'; tick(); return; }
  // fresh run
  resetRun(); ensureGenerator(); running=true; paused=false; startTime=Date.now();
  $('playBtn').textContent='⏸ Pause'; $('statusPill').textContent='RUNNING'; tick();
}

// Init tabs & selects
const tabsEl=$('algoTabs');
Object.entries(ALGOS).forEach(([key,a])=>{
  const b=document.createElement('button'); b.className='tab'+(key===currentAlgo?' active':''); b.dataset.algo=key; b.textContent=a.name;
  b.onclick=()=>{ currentAlgo=key; updateAlgoUI(); resetRun(); };
  tabsEl.appendChild(b);
  const o1=document.createElement('option'); o1.value=key; o1.textContent=a.name; $('raceA').appendChild(o1);
  const o2=document.createElement('option'); o2.value=key; o2.textContent=a.name; $('raceB').appendChild(o2);
});
$('raceA').value='bubble'; $('raceB').value='quick';

$('size').addEventListener('input',e=>{ $('sizeVal').textContent=e.target.value; makeArray(); if($('raceToggle').checked){ renderBars($('barsA'),baseArray,{}); renderBars($('barsB'),baseArray,{}) } });
$('speed').addEventListener('input',e=>{ $('speedVal').textContent=e.target.value });
$('pattern').addEventListener('change',makeArray);
$('shuffleBtn').onclick=()=>{ makeArray(); if($('raceToggle').checked){ renderBars($('barsA'),baseArray,{}); renderBars($('barsB'),baseArray,{}) } };
$('playBtn').onclick=togglePlay;
$('stepBtn').onclick=()=>{ if(running && !paused) togglePlay(); stepOnce(); $('statusPill').textContent='STEPPED'; };
$('raceToggle').addEventListener('change',e=>{
  const on=e.target.checked;
  $('raceControls').style.display=on?'flex':'none';
  $('singleView').style.display=on?'none':'block';
  $('raceView').style.display=on?'block':'none';
  if(on){ renderBars($('barsA'),baseArray,{}); renderBars($('barsB'),baseArray,{}) }
  else resetRun();
});
$('raceBtn').onclick=runRace;
document.addEventListener('keydown',e=>{
  if(e.target.tagName==='SELECT'||e.target.tagName==='INPUT') return;
  if(e.code==='Space'){ e.preventDefault(); if(!$('raceToggle').checked) togglePlay(); }
  if(e.key==='r'||e.key==='R'){ makeArray(); }
});

updateAlgoUI(); makeArray();
