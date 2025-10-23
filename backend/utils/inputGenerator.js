function generateArray(n) {
  return Array.from({ length: n }, () => Math.floor(Math.random() * 1000));
}

// Array of random sorted integers
function generateSortedArray(n) {
  return generateArray(n).sort((a, b) => a - b);
}

// Nearly sorted array (good for testing sorting algorithms)
function generateNearlySortedArray(n) {
  let arr = generateSortedArray(n);
  for (let i = 0; i < Math.floor(n * 0.1); i++) {
    const idx1 = Math.floor(Math.random() * n);
    const idx2 = Math.floor(Math.random() * n);
    [arr[idx1], arr[idx2]] = [arr[idx2], arr[idx1]];
  }
  return arr;
}

// 2D matrix
function generateMatrix(n) {
  return Array.from({ length: n }, () =>
    Array.from({ length: n }, () => Math.floor(Math.random() * 100))
  );
}

// Random string
function generateString(n) {
  const chars = "abcdefghijklmnopqrstuvwxyz";
  return Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

// Palindrome string
function generatePalindromeString(n) {
  let half = generateString(Math.floor(n / 2));
  return n % 2 === 0 ? half + half.split("").reverse().join("") : half + "a" + half.split("").reverse().join("");
}

// Random number
function generateNumber(n) {
  return Math.floor(Math.random() * n);
}

// Linked list as array of nodes
function generateLinkedList(n) {
  const list = [];
  for (let i = 0; i < n; i++) {
    list.push({ value: Math.floor(Math.random() * 1000), next: i + 1 < n ? i + 1 : null });
  }
  return list;
}

// Binary tree (array representation for simplicity)
function generateBinaryTree(n) {
  return generateArray(n);
}

// Heap (min-heap)
function generateMinHeap(n) {
  let arr = generateArray(n);
  arr.sort((a, b) => a - b);
  return arr;
}

// Hashmap (random key-value pairs)
function generateHashMap(n) {
  let map = {};
  for (let i = 0; i < n; i++) {
    map[`key${i}`] = Math.floor(Math.random() * 1000);
  }
  return map;
}

// Graph (adjacency list)
function generateGraph(n) {
  const graph = {};
  for (let i = 0; i < n; i++) {
    graph[i] = [];
    const edges = Math.floor(Math.random() * (n / 2));
    for (let j = 0; j < edges; j++) {
      const target = Math.floor(Math.random() * n);
      if (target !== i && !graph[i].includes(target)) {
        graph[i].push(target);
      }
    }
  }
  return graph;
}

// Weighted graph
function generateWeightedGraph(n) {
  const graph = {};
  for (let i = 0; i < n; i++) {
    graph[i] = [];
    const edges = Math.floor(Math.random() * (n / 2));
    for (let j = 0; j < edges; j++) {
      const target = Math.floor(Math.random() * n);
      const weight = Math.floor(Math.random() * 20) + 1;
      if (target !== i) {
        graph[i].push({ node: target, weight });
      }
    }
  }
  return graph;
}

// Stack
function generateStack(n) {
  return generateArray(n);
}

// Queue
function generateQueue(n) {
  return generateArray(n);
}

// ----- Main Export -----
export function generateInputs(n, type = "array") {
  switch (type.toLowerCase()) {
    case "array":
      return generateArray(n);
    case "sortedarray":
      return generateSortedArray(n);
    case "nearlysortedarray":
      return generateNearlySortedArray(n);
    case "matrix":
      return generateMatrix(n);
    case "string":
      return generateString(n);
    case "palindromestring":
      return generatePalindromeString(n);
    case "number":
      return generateNumber(n);
    case "linkedlist":
      return generateLinkedList(n);
    case "binarytree":
      return generateBinaryTree(n);
    case "minheap":
      return generateMinHeap(n);
    case "hashmap":
      return generateHashMap(n);
    case "graph":
      return generateGraph(n);
    case "weightedgraph":
      return generateWeightedGraph(n);
    case "stack":
      return generateStack(n);
    case "queue":
      return generateQueue(n);
    default:
      return n; // fallback
  }
}
