// Pseudocode, complexity data, and explanations for every algorithm.
// The step generators live in js/algorithms/*.js and attach themselves
// as ALGOS.<key>.gen — keep this file data-only so it stays easy to edit.
const ALGOS = {
  bubble:{name:"Bubble Sort",tag:"watch neighbours swap",complex:"O(n²)",best:"O(n)",avg:"O(n²)",worst:"O(n²)",space:"O(1)",spaceN:"In-place, stable",bestN:"Already sorted",avgN:"Random data",worstN:"Reversed",
    about:"Repeatedly steps through the list, compares adjacent pairs and swaps them if they’re in the wrong order. After each pass the largest unsorted value “bubbles” to the end. This version uses a swapped flag: if a whole pass makes no swaps, the array is already sorted and it stops early — that’s what gives it an O(n) best case.",
    tip:"Bubble Sort is easy to explain but slow. Mention you’d never use it on large data — that honesty scores points.",shine:"Tiny or nearly-sorted lists, and teaching. That’s about it.",
    code:["for i ← 0 to n-1","  swapped ← false","  for j ← 0 to n-i-2","    if A[j] > A[j+1]","      swap; swapped ← true","  if not swapped → break","  mark A[n-i-1] sorted"]},
  selection:{name:"Selection Sort",tag:"find the minimum, place it, repeat",complex:"O(n²)",best:"O(n²)",avg:"O(n²)",worst:"O(n²)",space:"O(1)",spaceN:"In-place, not stable",bestN:"Still scans all",avgN:"Random data",worstN:"Reversed",
    about:"Divides the array into sorted and unsorted halves. Each round it scans the unsorted half for the smallest value and swaps it into place. It always makes the same number of comparisons, but very few swaps — at most n−1.",
    tip:"If a question says “minimise writes / swaps”, Selection Sort is your answer — it swaps at most once per pass.",shine:"When swapping is expensive (e.g. flash memory) and n is small.",
    code:["for i ← 0 to n-2","  min ← i","  for j ← i+1 to n-1","    if A[j] < A[min]  min ← j","  swap A[i], A[min]"]},
  insertion:{name:"Insertion Sort",tag:"like sorting playing cards in your hand",complex:"O(n²)",best:"O(n)",avg:"O(n²)",worst:"O(n²)",space:"O(1)",spaceN:"In-place, stable",bestN:"Already sorted",avgN:"Random data",worstN:"Reversed",
    about:"Builds the sorted array one item at a time. It takes the next value (the key), shifts larger values one step right, and inserts the key into the gap. On nearly-sorted data it’s surprisingly fast — which is why real libraries use it for small chunks.",
    tip:"Real sort implementations (TimSort, introsort) switch to Insertion Sort for tiny subarrays — mention that hybrid trick.",shine:"Small arrays and nearly-sorted data. Also great for online / streaming input.",
    code:["for i ← 1 to n-1","  key ← A[i];  j ← i-1","  while j ≥ 0 and A[j] > key","    A[j+1] ← A[j];  j--","  A[j+1] ← key"]},
  merge:{name:"Merge Sort",tag:"divide, sort, merge — always O(n log n)",complex:"O(n log n)",best:"O(n log n)",avg:"O(n log n)",worst:"O(n log n)",space:"O(n)",spaceN:"Extra array, stable",bestN:"Always divides",avgN:"Random data",worstN:"Still O(n log n)",
    about:"A divide-and-conquer classic. It splits the array in half recursively until each piece has one element, then merges pieces back together in order. The merge step is linear, and there are log n levels — so it’s guaranteed O(n log n), at the cost of extra memory.",
    tip:"Merge Sort is stable and predictable. If an interviewer asks for guaranteed O(n log n) + stability, this is it.",shine:"Large data, linked lists, external sorting, and when stability matters.",
    code:["mergeSort(A, l, r):","  if l ≥ r  return","  m ← (l+r)/2","  mergeSort(A,l,m); mergeSort(A,m+1,r)","  merge(A, l, m, r)"]},
  quick:{name:"Quick Sort",tag:"pick a pivot, partition, recurse",complex:"O(n log n)",best:"O(n log n)",avg:"O(n log n)",worst:"O(n²)",space:"O(log n)",spaceN:"In-place, not stable",bestN:"Balanced pivots",avgN:"Random data",worstN:"Bad pivot every time",
    about:"Picks a pivot (here, the last element), partitions the array so smaller values go left and larger go right, then recursively sorts each side. In practice it’s often the fastest general-purpose sort because it works in-place with great cache behaviour — but a bad pivot sequence degrades it to O(n²).",
    tip:"Quick Sort’s worst case is the trap. Say: “use a random or median-of-three pivot to make O(n²) vanishingly unlikely.”",shine:"General-purpose in-memory sorting. The default in many languages’ libraries (as introsort).",
    code:["quickSort(A, lo, hi):","  if lo ≥ hi  return","  p ← partition(A, lo, hi)","  quickSort(A, lo, p-1)","  quickSort(A, p+1, hi)"]},
  heap:{name:"Heap Sort",tag:"build a max-heap, extract the max repeatedly",complex:"O(n log n)",best:"O(n log n)",avg:"O(n log n)",worst:"O(n log n)",space:"O(1)",spaceN:"In-place, not stable",bestN:"Heapify is O(n)",avgN:"Random data",worstN:"Still O(n log n)",
    about:"Turns the array into a max-heap — a binary tree where every parent is ≥ its children, stored flat in the array. Then it repeatedly swaps the root (the maximum) to the end and restores the heap. Guaranteed O(n log n) with O(1) extra space.",
    tip:"Heap Sort gives you Merge Sort’s guarantee without its memory. Perfect answer when space is tight.",shine:"Priority queues, top-K problems, and guaranteed performance with no extra memory.",
    code:["build max-heap from A","for i ← n-1 down to 1","  swap A[0], A[i]  // max to end","  heapify(A, i, 0)","  // root is next max"]}
};
