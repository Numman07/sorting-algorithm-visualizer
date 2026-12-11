// Quick Sort — generator-based: yields one step at a time.
// Pivot is the last element of the current partition.
function* quickGen(a,lo,hi){
  if(lo>=hi){if(lo===hi) yield{sortedIdx:lo}; return}
  let pivot=a[hi]; yield{line:2,pivot:hi,desc:`Pivot = ${pivot}`};
  let i=lo;
  for(let j=lo;j<hi;j++){
    yield{line:2,compare:[j,hi],desc:`Is ${a[j]} ≤ pivot ${pivot}?`};
    if(a[j]<=pivot){if(i!==j){[a[i],a[j]]=[a[j],a[i]];yield{line:2,swap:[i,j],desc:`Swap ${a[i]} left of pivot`}} i++}
  }
  [a[i],a[hi]]=[a[hi],a[i]]; yield{line:2,swap:[i,hi],desc:`Pivot lands at ${i}`}; yield{sortedIdx:i};
  yield* quickGen(a,lo,i-1); yield* quickGen(a,i+1,hi);
}
function* quickSortGen(a){ yield* quickGen(a,0,a.length-1) }
ALGOS.quick.gen = quickSortGen;
