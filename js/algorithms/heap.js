// Heap Sort — generator-based: yields one step at a time.
function* heapifyGen(a,n,i,line){
  let largest=i,l=2*i+1,r=2*i+2;
  if(l<n){yield{line:line||1,compare:[l,largest]}; if(a[l]>a[largest]) largest=l}
  if(r<n){yield{line:line||1,compare:[r,largest]}; if(a[r]>a[largest]) largest=r}
  if(largest!==i){[a[i],a[largest]]=[a[largest],a[i]]; yield{line:line||1,swap:[i,largest],desc:`Heapify: swap ${a[largest]} up`}; yield* heapifyGen(a,n,largest,line)}
}
function* heapGen(a){
  let n=a.length;
  for(let i=Math.floor(n/2)-1;i>=0;i--) yield* heapifyGen(a,n,i,0);
  for(let i=n-1;i>0;i--){
    [a[0],a[i]]=[a[i],a[0]];
    yield{line:2,swap:[0,i],desc:`Move max ${a[i]} to position ${i}`};
    yield{line:2,sortedIdx:i};
    yield* heapifyGen(a,i,0,3)
  }
}
ALGOS.heap.gen = heapGen;
