// Bubble Sort — generator-based: yields one step at a time so the
// visualizer can pause, step, and highlight each comparison / swap.
// Step shape: {line, compare:[i,j], swap:[i,j], sortedIdx, desc}
function* bubbleGen(a){
  let n=a.length;
  for(let i=0;i<n;i++){
    let swapped=false;
    for(let j=0;j<n-i-1;j++){
      yield{line:3,compare:[j,j+1],desc:`Compare ${a[j]} and ${a[j+1]}`};
      if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];swapped=true;yield{line:4,swap:[j,j+1],desc:`Swap → ${a[j]} before ${a[j+1]}`}}
    }
    yield{line:6,sortedIdx:n-i-1};
    if(!swapped){yield{line:5,desc:`No swaps in this pass — already sorted, stop early`};break}
  }
}
ALGOS.bubble.gen = bubbleGen;
