// Merge Sort — generator-based: yields one step at a time.
function* mergeSortGen(a,l,r){
  if(l>=r) return;
  let m=Math.floor((l+r)/2);
  yield{line:2,desc:`Split [${l}…${r}] at ${m}`};
  yield* mergeSortGen(a,l,m); yield* mergeSortGen(a,m+1,r);
  let left=a.slice(l,m+1), right=a.slice(m+1,r+1), i=0,j=0,k=l;
  while(i<left.length && j<right.length){
    yield{line:4,compare:[l+i,m+1+j],desc:`Merge: compare ${left[i]} vs ${right[j]}`};
    if(left[i]<=right[j]){a[k]=left[i];i++}else{a[k]=right[j];j++}
    yield{line:4,overwrite:[k],desc:`Place ${a[k]} at ${k}`}; k++;
  }
  while(i<left.length){a[k]=left[i];yield{line:4,overwrite:[k]};i++;k++}
  while(j<right.length){a[k]=right[j];yield{line:4,overwrite:[k]};j++;k++}
}
function* mergeGen(a){ yield* mergeSortGen(a,0,a.length-1) }
ALGOS.merge.gen = mergeGen;
