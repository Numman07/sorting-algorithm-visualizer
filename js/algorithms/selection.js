// Selection Sort — generator-based: yields one step at a time.
function* selectionGen(a){
  let n=a.length;
  for(let i=0;i<n-1;i++){
    let min=i;
    yield{line:1,pivot:i,desc:`Pass ${i+1}: look for minimum from position ${i}`};
    for(let j=i+1;j<n;j++){
      yield{line:3,compare:[j,min],desc:`Is ${a[j]} smaller than current min ${a[min]}?`};
      if(a[j]<a[min]){min=j;yield{line:3,pivot:min,desc:`New minimum: ${a[min]}`}}
    }
    if(min!==i){[a[i],a[min]]=[a[min],a[i]];yield{line:4,swap:[i,min],desc:`Place minimum ${a[i]} at position ${i}`}}
    yield{line:4,sortedIdx:i}
  }
  yield{sortedIdx:n-1}
}
ALGOS.selection.gen = selectionGen;
