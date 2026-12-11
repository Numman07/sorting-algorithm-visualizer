// Race mode — runs two algorithms on the exact same starting array
// and declares a winner by comparisons (ties reported as ties).
// Depends on ALGOS (js/pseudocode.js + js/algorithms/*) and on
// renderBars / baseArray from js/app.js — called only at run time.
let raceRunning=false;

function runRace(){
  if(raceRunning) return;
  const aKey=$('raceA').value, bKey=$('raceB').value;
  const arrA=[...baseArray], arrB=[...baseArray];
  const genA=ALGOS[aKey].gen(arrA), genB=ALGOS[bKey].gen(arrB);
  let compA=0,swapA=0,compB=0,swapB=0,doneA=false,doneB=false, sortedA=new Set(), sortedB=new Set();
  $('raceTitleA').textContent=ALGOS[aKey].name; $('raceTitleB').textContent=ALGOS[bKey].name;
  $('raceWinner').textContent='Racing…'; $('raceWinnerText').textContent='Same data, same speed. Watch comparisons climb.';
  raceRunning=true; $('raceBtn').disabled=true;
  const speed=parseInt($('speed').value); const delay=Math.max(4,110-speed*1.1);
  function stepRace(){
    let hlA={},hlB={};
    if(!doneA){ const r=genA.next(); if(r.done){doneA=true; for(let i=0;i<arrA.length;i++) sortedA.add(i)} else { if(r.value.compare)compA++; if(r.value.swap||r.value.overwrite)swapA++; if(r.value.sortedIdx!==undefined)sortedA.add(r.value.sortedIdx); hlA=r.value } }
    if(!doneB){ const r=genB.next(); if(r.done){doneB=true; for(let i=0;i<arrB.length;i++) sortedB.add(i)} else { if(r.value.compare)compB++; if(r.value.swap||r.value.overwrite)swapB++; if(r.value.sortedIdx!==undefined)sortedB.add(r.value.sortedIdx); hlB=r.value } }
    renderBars($('barsA'),arrA,{compare:hlA.compare,swap:hlA.swap,overwrite:hlA.overwrite,pivot:hlA.pivot,sorted:sortedA});
    renderBars($('barsB'),arrB,{compare:hlB.compare,swap:hlB.swap,overwrite:hlB.overwrite,pivot:hlB.pivot,sorted:sortedB});
    $('raceStatA').textContent=`${compA} comp · ${swapA} swaps ${doneA?'· ✓ done':''}`;
    $('raceStatB').textContent=`${compB} comp · ${swapB} swaps ${doneB?'· ✓ done':''}`;
    if(doneA && doneB){
      raceRunning=false; $('raceBtn').disabled=false;
      const winner = compA===compB ? 'It’s a tie on comparisons!' : (compA<compB? ALGOS[aKey].name : ALGOS[bKey].name)+' wins 🏆';
      $('raceWinner').textContent=winner;
      $('raceWinnerText').textContent=`${ALGOS[aKey].name}: ${compA} comparisons, ${swapA} swaps. ${ALGOS[bKey].name}: ${compB} comparisons, ${swapB} swaps. On ${baseArray.length} bars with the “${$('pattern').selectedOptions[0].text}” pattern. Try Reversed next — the gap usually widens dramatically.`;
      return;
    }
    setTimeout(stepRace, delay);
  }
  stepRace();
}
