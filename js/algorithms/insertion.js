// Insertion Sort — generator-based: yields one step at a time.
// Shifts are reported as overwrite steps (counted as swaps / writes).
function* insertionGen(a){
  for(let i=1;i<a.length;i++){
    let key=a[i];
    let j=i-1;
    yield{line:1,pivot:i,desc:`Take key ${key} and find where it belongs`};
    while(j>=0){
      yield{line:2,compare:[j,j+1],desc:`Compare key ${key} with ${a[j]}`};
      if(a[j]>key){a[j+1]=a[j];yield{line:3,overwrite:[j+1],desc:`Shift ${a[j+1]} right`};j--}
      else break
    }
    a[j+1]=key;
    yield{line:4,overwrite:[j+1],desc:`Insert key ${key} at position ${j+1}`}
  }
}
ALGOS.insertion.gen = insertionGen;
