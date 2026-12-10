# Data structures for interview coding

What Java, Python and JavaScript ship for each structure, what each operation costs, and when you're expected to build it yourself.

**The library rule.** Use the collections that aren't the point of the problem, and build the one that is. In an LRU cache the hash map is a tool and the linked list is the point, so you take the map from the library and write the list.

## Lookup

Find a key or a member in constant time on average.

### Hash map (dictionary)

Maps each key to a value. A hash of the key picks a bucket, so lookups skip the other keys.

| Operation | Cost |
| --- | --- |
| get, put, remove, contains | O(1) average |
| same, when many keys collide | O(n) worst |
| iterate all | O(n) |

In an interview: Use the built-in. It's almost never the point of the problem.

Costs from: [Java HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html) · [Python time complexity](https://docs.python.org/3/builtins/time-complexity.html)

#### Java: `HashMap`

```java
Map<String, Integer> count = new HashMap<>();
count.merge(word, 1, Integer::sum);          // add 1, or start at 1
int n = count.getOrDefault("x", 0);
Map<Integer, List<Integer>> g = new HashMap<>();
g.computeIfAbsent(u, k -> new ArrayList<>()).add(v);
```

- No iteration order, and the order can change over time. Need order? `LinkedHashMap` (insertion or access) or `TreeMap` (sorted).
- O(1) assumes the hash spreads keys well; that caveat is in the docs.
- Allows one `null` key and `null` values.

Docs: [HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html) · [Map](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html)

#### Python: `dict`, plus `collections.Counter` and `defaultdict`

```python
count = {}
count[w] = count.get(w, 0) + 1
from collections import Counter, defaultdict
Counter("abca")["a"]            # 2; a missing key counts 0
g = defaultdict(list); g[u].append(v)
```

- Iterates in insertion order, guaranteed since Python 3.7.
- `d[key]` on a missing key raises `KeyError`; `Counter` returns 0 instead.
- `defaultdict.get(k)` returns `None` and doesn't create the key; only `d[k]` calls the factory.
- Worst case O(n) per operation when every key hashes to the same value (official time-complexity page).

Docs: [dict](https://docs.python.org/3/library/stdtypes.html#dict) · [collections](https://docs.python.org/3/library/collections.html)

#### JavaScript: `Map`

```js
const count = new Map();
count.set(w, (count.get(w) || 0) + 1);
count.has("x");   // true or false
count.get("x");   // undefined if missing
```

- Prefer `Map` to a plain object: object keys are only strings or symbols, `Map` keys can be any value.
- Keys compare by identity: two equal arrays are two keys. Use a string key such as `` `${r},${c}` ``.
- The spec only requires sublinear average access; engines use hash tables, so treat it as O(1).
- Iterates in insertion order.

Docs: [Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)

### Hash set (set)

A hash map with keys and no values: answers “have I seen this?” in one step.

| Operation | Cost |
| --- | --- |
| add, remove, contains | O(1) average |
| iterate all | O(n) |

In an interview: Use the built-in.

Costs from: [Java HashSet](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashSet.html) · [Python time complexity](https://docs.python.org/3/builtins/time-complexity.html)

#### Java: `HashSet`

```java
Set<Integer> seen = new HashSet<>();
if (!seen.add(x)) { /* x was already there */ }
seen.contains(x);
seen.remove(x);
```

- `add` returns `false` when the element was already present: a free duplicate check.
- No iteration order. Sorted set: `TreeSet` (log(n) `add`, `remove`, `contains`, plus `floor` and `ceiling`).

Docs: [HashSet](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashSet.html)

#### Python: `set`

```python
seen = set()
seen.add(x)
x in seen          # O(1) average
seen.discard(x)    # no error if missing
```

- `remove(x)` raises `KeyError` if `x` is missing; `discard(x)` doesn't.
- Unordered: don't rely on iteration order.
- Members must be hashable: a `list` can't go in, a `tuple` can.

Docs: [set](https://docs.python.org/3/library/stdtypes.html#set) · [Tutorial: sets](https://docs.python.org/3/tutorial/datastructures.html#sets)

#### JavaScript: `Set`

```js
const seen = new Set();
seen.add(x);
seen.has(x);
seen.delete(x);
```

- Same identity rule as `Map`: `[1, 2]` and `[1, 2]` are two members. Use string keys.
- Iterates in insertion order; a member deleted and re-added goes to the end.

Docs: [Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)

## Lines

Items in a row: reach the ends cheaply, the middle not.

### Dynamic array (list, vector)

A contiguous array that grows by copying into a bigger one. Index access is instant; inserting near the front shifts everything after it.

| Operation | Cost |
| --- | --- |
| get, set by index | O(1) |
| append at the end | O(1) amortized |
| insert or remove at index k | O(n − k) |
| search by value | O(n) |

In an interview: Use the built-in.

Costs from: [Java ArrayList](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html) · [Python time complexity](https://docs.python.org/3/builtins/time-complexity.html)

#### Java: `ArrayList`

```java
List<Integer> a = new ArrayList<>();
a.add(7);                   // amortized O(1)
int x = a.get(0); a.set(0, 9);
a.remove(a.size() - 1);     // by index; O(1) at the end
```

- `remove(int)` removes by index, `remove(Object)` by value. On a `List<Integer>`, `a.remove(3)` removes index 3; write `a.remove(Integer.valueOf(3))` for the value.
- Removing by index shifts every later element left: O(n) near the front.

Docs: [ArrayList](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html)

#### Python: `list`

```python
a = []
a.append(7)        # amortized O(1)
a[-1]              # last item
a.pop()            # O(1) from the end
a.pop(0)           # O(n): moves every other item
```

- `pop(k)` and `insert(k, x)` cost O(n − k): free at the end, O(n) at the front.
- `[[]] * n` makes n references to one list. Use `[[] for _ in range(n)]`.

Docs: [list](https://docs.python.org/3/library/stdtypes.html#list) · [Time complexity](https://docs.python.org/3/builtins/time-complexity.html)

#### JavaScript: `Array`

```js
const a = [];
a.push(7);
a.at(-1);          // last item
a.pop();           // undefined if empty
a.sort((x, y) => x - y);   // numbers need a compare function
```

- **O(n) here:** `shift()` and `unshift()` move every other element by one (MDN describes the shift; it gives no Big-O).
- `sort()` with no compare function sorts as strings: `[10, 9, 80]` becomes `[10, 80, 9]`.
- `a[-1]` is `undefined`; use `a.at(-1)`.
- `new Array(n).fill([])` shares one inner array. Use `Array.from({ length: n }, () => [])`.

Docs: [Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) · [shift](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/shift) · [sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)

### Stack (LIFO)

Last in, first out: you only touch the top. Use it for undo, matching brackets, and depth-first search without recursion.

| Operation | Cost |
| --- | --- |
| push, pop, peek | O(1) amortized |

In an interview: Use the built-in.

Costs from: [Java ArrayDeque](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayDeque.html) · [Python tutorial: lists as stacks](https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks)

#### Java: `ArrayDeque` (not `Stack`)

```java
Deque<Integer> st = new ArrayDeque<>();
st.push(1);               // inserts at the front
Integer top = st.peek();  // null if empty
st.pop();                 // throws if empty
```

- Use `ArrayDeque`, not `Stack`: the `Stack` docs themselves say to prefer `Deque`, and `ArrayDeque` is likely faster.
- `pop()` throws `NoSuchElementException` when empty; `peek()` returns `null`. Unboxing that `null` into an `int` throws.
- `ArrayDeque` rejects `null` elements.

Docs: [ArrayDeque](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayDeque.html) · [Stack](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Stack.html)

#### Python: `list`

```python
st = []
st.append(1)
st[-1]             # peek
st.pop()           # IndexError if empty
```

- Check `if st:` before `st[-1]` or `st.pop()`: both raise `IndexError` on an empty list.

Docs: [Lists as stacks](https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks)

#### JavaScript: `Array`

```js
const st = [];
st.push(1);
st.at(-1);         // peek
st.pop();          // undefined if empty
```

- `pop()` on an empty array returns `undefined` instead of throwing, so a bug can run on silently.

Docs: [push](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push) · [pop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop)

### Queue (FIFO)

First in, first out: add at the back, take from the front. Breadth-first search runs on one.

| Operation | Cost |
| --- | --- |
| enqueue, dequeue, peek | O(1) amortized |

In an interview: Java and Python: use the built-in. JavaScript has none: use an array plus a head index.

Costs from: [Java ArrayDeque](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayDeque.html) · [Python deque](https://docs.python.org/3/library/collections.html#collections.deque)

#### Java: `ArrayDeque`

```java
Deque<Integer> q = new ArrayDeque<>();
q.offer(1);
Integer head = q.poll();     // null if empty
while (!q.isEmpty()) { /* BFS */ }
```

- `offer`/`poll`/`peek` return `false` or `null` on failure; `add`/`remove()`/`element()` throw.
- The docs say `ArrayDeque` is likely faster than `LinkedList` as a queue.

Docs: [ArrayDeque](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayDeque.html) · [Queue](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Queue.html)

#### Python: `collections.deque`

```python
from collections import deque
q = deque()
q.append(1)
q.popleft()        # IndexError if empty
```

- Not `list.pop(0)`: that's O(n), because every other item moves left.

Docs: [deque](https://docs.python.org/3/library/collections.html#collections.deque) · [Lists as queues](https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-queues)

#### JavaScript: None: array plus a head index

```js
const q = []; let head = 0;
q.push(x);                 // enqueue
const front = q[head++];   // dequeue, O(1)
const size = q.length - head;
```

- **O(n) here:** `q.shift()` moves every remaining element, so a BFS that shifts is O(n²).
- The head index never frees memory. Fine for one search; for a long-lived queue, build a ring buffer.

Docs: [Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) · [shift](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/shift)

### Deque (double-ended queue)

A queue you can push and pop at both ends. Sliding-window problems keep a monotonic deque of candidates.

| Operation | Cost |
| --- | --- |
| push or pop at either end | O(1) |
| peek either end | O(1) |
| access the middle | O(n) (Python) or none (Java) |

In an interview: Java and Python: use the built-in. JavaScript: build it.

Costs from: [Java ArrayDeque](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayDeque.html) · [Python deque](https://docs.python.org/3/library/collections.html#collections.deque)

#### Java: `ArrayDeque`

```java
Deque<Integer> dq = new ArrayDeque<>();
dq.offerFirst(1); dq.offerLast(2);
dq.peekFirst(); dq.peekLast();   // 1, 2
dq.pollFirst(); dq.pollLast();   // null if empty
```

- No index access: `ArrayDeque` has no `get(i)`.
- `contains` and `remove(Object)` are linear.

Docs: [ArrayDeque](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayDeque.html)

#### Python: `collections.deque`

```python
dq = deque([1, 2])
dq.appendleft(0); dq.append(3)
dq[0], dq[-1]      # peek both ends
dq.popleft(); dq.pop()
```

- Indexed access is O(1) at both ends but O(n) in the middle.
- `deque(maxlen=k)` drops items from the other end when full.

Docs: [deque](https://docs.python.org/3/library/collections.html#collections.deque)

#### JavaScript: None: build it

```js
const dq = []; let head = 0;   // live items: dq[head..]
dq.push(x);                     // back
dq.pop();                       // back (check size first)
dq[head++];                     // front
// peek: dq[head], dq.at(-1); size: dq.length - head
```

- **O(n) here:** pushing at the front needs `unshift`. If you only push at the back (a monotonic deque), the head index is enough.
- Need pushes at both ends? Build a ring buffer: a fixed array, a head and a size, indexes taken modulo the capacity.

Docs: [Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) · [pop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop)

### Linked list (doubly linked list)

Nodes that point to their neighbours. Holding a node lets you unlink it in O(1); finding it takes a walk.

| Operation | Cost |
| --- | --- |
| insert or remove at a node you hold | O(1) |
| insert or remove at the head | O(1) |
| access by index, search | O(n) |

In an interview: Build it when holding nodes is the point (LRU, LFU caches). Use sentinel head and tail nodes so there are no null checks.

Costs from: [Wikipedia: Linked list](https://en.wikipedia.org/wiki/Linked_list) · [Java LinkedList](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedList.html)

#### Java: `LinkedList` exists, but you can't hold its nodes: build one

```java
class Node { int key, val; Node prev, next; Node(int k, int v) { key = k; val = v; } }
Node head = new Node(0, 0), tail = new Node(0, 0);   // sentinels
head.next = tail; tail.prev = head;
void unlink(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }
```

- **O(n) here:** `java.util.LinkedList` exposes no nodes, so `remove(Object)` walks from the head to find the element.
- Index operations walk from whichever end is closer: `get(i)` is O(n).
- As a plain queue or stack, `ArrayDeque` is faster.

Docs: [LinkedList](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedList.html)

#### Python: None: build it

```python
class Node:
    def __init__(self, key=0, val=0):
        self.key, self.val, self.prev, self.next = key, val, None, None
head, tail = Node(), Node(); head.next, tail.prev = tail, head
def unlink(n): n.prev.next, n.next.prev = n.next, n.prev
```

- `collections.deque` is no substitute: you can't hold a reference to a position inside it.

Docs: [Classes (tutorial)](https://docs.python.org/3/tutorial/classes.html)

#### JavaScript: None: build it

```js
class Node { constructor(key, val) { this.key = key; this.val = val; this.prev = this.next = null; } }
const head = new Node(), tail = new Node();   // sentinels
head.next = tail; tail.prev = head;
const unlink = n => { n.prev.next = n.next; n.next.prev = n.prev; };
```

- No linked list in the standard library (MDN's list of global objects has none).

Docs: [Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)

## Order

Keep items sorted, prioritized, or in the order they arrived.

### Heap / priority queue (binary heap)

A tree stored in an array where each parent beats its children, so the best item is always at the root. Use it for “next smallest”, top-k and merging sorted streams.

| Operation | Cost |
| --- | --- |
| push | O(log n) |
| pop the top | O(log n) |
| peek the top | O(1) |
| build from n items | O(n) |
| remove or find an arbitrary item | O(n) |

In an interview: Java and Python: use the built-in. JavaScript has none: build it (about 25 lines).

Costs from: [Java PriorityQueue](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html) · [Python heapq](https://docs.python.org/3/library/heapq.html) · [Algorithms 4e: priority queues](https://algs4.cs.princeton.edu/24pq/)

#### Java: `PriorityQueue` (a min-heap)

```java
PriorityQueue<Integer> minH = new PriorityQueue<>();
PriorityQueue<Integer> maxH = new PriorityQueue<>(Comparator.reverseOrder());
PriorityQueue<int[]> byFirst = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
minH.offer(5); minH.peek(); minH.poll();   // poll: null if empty
```

- Min-heap: the head is the least element. For a max-heap, pass `Comparator.reverseOrder()`.
- Iterating or printing it is not in sorted order; only `poll` gives sorted order.
- `remove(Object)` and `contains` are linear.
- Write `Integer.compare(a[0], b[0])`, not `a[0] - b[0]`: the subtraction overflows for large values of opposite sign.

Docs: [PriorityQueue](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html) · [Comparator](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Comparator.html)

#### Python: `heapq` (a min-heap over a list)

```python
import heapq
h = []
heapq.heappush(h, (prio, count, item))   # count breaks ties
prio, _, item = heapq.heappop(h)         # smallest first
h[0]                                     # peek
```

- Functions over a plain `list`, not a class. `heapify(list)` builds a heap in place in linear time.
- Min-heap only before Python 3.14: push `-x` for a max-heap. 3.14 added `heappush_max`, `heappop_max` and friends.
- Tuples compare field by field: on a priority tie it compares the next field, which fails if items aren't comparable. Put a counter second, as the docs suggest.
- `heappop` on an empty list raises `IndexError`.

Docs: [heapq](https://docs.python.org/3/library/heapq.html)

#### JavaScript: None: build it

```js
// array heap: parent of i is (i - 1) >> 1, children 2i + 1 and 2i + 2
push(x) { this.a.push(x); this.siftUp(this.a.length - 1); }
pop() { const top = this.a[0], last = this.a.pop();
        if (this.a.length) { this.a[0] = last; this.siftDown(0); }
        return top; }
```

- No built-in heap or priority queue in JavaScript.
- **O(n log n) here:** re-sorting an array on every push is the slow shortcut; say so if you take it.
- Take a compare function `(a, b) => number` in the constructor, so one class serves min, max and tuple heaps.

Docs: [Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) · [Global objects (no heap)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/)

### Sorted map (ordered map, tree map)

Keys kept in sorted order, usually in a balanced tree. It answers “the largest key ≤ x” (floor) and “the smallest key ≥ x” (ceiling).

| Operation | Cost |
| --- | --- |
| get, put, remove | O(log n) |
| floor, ceiling | O(log n) |
| iterate in order | O(n) |

In an interview: Java: use `TreeMap`. Python and JavaScript have none: a sorted list plus binary search usually does it.

Costs from: [Java TreeMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeMap.html) · [Python bisect](https://docs.python.org/3/library/bisect.html)

#### Java: `TreeMap` (keys only: `TreeSet`)

```java
TreeMap<Integer, String> m = new TreeMap<>();
m.put(10, "a"); m.put(20, "b");
Integer f = m.floorKey(15);     // 10; null if no key <= 15
Integer c = m.ceilingKey(15);   // 20; null if no key >= 15
m.firstKey(); m.lastKey();      // throw if empty
```

- Orders by the keys' natural order or a `Comparator`. Compare `LinkedHashMap`, which orders by insertion or access.
- `floorKey` returns `null` when nothing fits: store it in an `Integer`, not an `int`.
- The docs state log(n) for `containsKey`, `get`, `put` and `remove`; `floor` and `ceiling` are walks of the same tree.

Docs: [TreeMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeMap.html) · [TreeSet](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeSet.html)

#### Python: None in the standard library: `bisect` on a sorted list

```python
import bisect
keys = [10, 20, 30]                     # kept sorted
i = bisect.bisect_right(keys, 15) - 1   # floor: keys[i] = 10; i == -1 means none
j = bisect.bisect_left(keys, 15)        # ceiling: keys[j] = 20; j == len means none
bisect.insort(keys, 25)                 # O(n): the insert shifts items
```

- **O(n) here:** search is O(log n) but `insort` is O(n), because the list insert dominates.
- Keys that arrive in increasing order (timestamps) can just be appended: the list stays sorted.
- The `bisect` docs point to the third-party Sorted Collections module; it isn't in the standard library.

Docs: [bisect](https://docs.python.org/3/library/bisect.html)

#### JavaScript: None: sorted array plus binary search

```js
// floor: index of the largest a[i] <= x, or -1
let lo = 0, hi = a.length - 1, ans = -1;
while (lo <= hi) { const mid = (lo + hi) >> 1;
  if (a[mid] <= x) { ans = mid; lo = mid + 1; } else hi = mid - 1; }
```

- `Map` keeps insertion order, not sorted order.
- **O(n) here:** inserting into a sorted array with `splice` shifts the later elements.

Docs: [Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) · [splice](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice)

### Insertion- or access-ordered map (linked hash map)

A hash map that also remembers an order: when keys were inserted, or when they were last used. Least-recently-used (LRU) eviction is this structure.

| Operation | Cost |
| --- | --- |
| get, put, remove | O(1) average |
| move a key to the newest end | O(1) |
| evict the oldest | O(1) |

In an interview: If it's the point of the problem (design an LRU cache), build it: hash map plus doubly linked list. Otherwise use the built-in.

Costs from: [Java LinkedHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html) · [Python OrderedDict](https://docs.python.org/3/library/collections.html#collections.OrderedDict)

#### Java: `LinkedHashMap`

```java
Map<Integer, Integer> lru = new LinkedHashMap<>(16, 0.75f, true) {   // true = access order
    protected boolean removeEldestEntry(Map.Entry<Integer, Integer> e) {
        return size() > capacity; }                                       // evict after put
};
```

- Insertion order by default; the three-argument constructor with `true` gives access order, eldest first.
- In insertion order, `put` on an existing key doesn't move it.
- In access order, `get` counts as a structural modification: don't call it while iterating.
- Ordering differs from `TreeMap`, which sorts by key.

Docs: [LinkedHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html)

#### Python: `collections.OrderedDict` (or a plain `dict`)

```python
from collections import OrderedDict
od = OrderedDict()
od[k] = v; od.move_to_end(k)            # mark k most recent
oldest, _ = od.popitem(last=False)      # evict the oldest
```

- `move_to_end` raises `KeyError` if the key is missing.
- A plain `dict` keeps insertion order but has no `move_to_end`: `d[k] = d.pop(k)` moves `k` to the end, and `next(iter(d))` is the oldest key.
- Assigning to an existing key keeps its position.

Docs: [OrderedDict](https://docs.python.org/3/library/collections.html#collections.OrderedDict) · [dict](https://docs.python.org/3/library/stdtypes.html#dict)

#### JavaScript: `Map` (insertion order)

```js
const m = new Map();
m.delete(k); m.set(k, v);               // (re)insert at the newest end
const oldest = m.keys().next().value;   // first inserted
m.delete(oldest);
```

- `set` on an existing key updates it in place and keeps its position: delete first to move it to the end.
- Insertion order only; there's no access-order mode.

Docs: [Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)

## Build it

No language ships these. Each is about ten lines.

### Trie (prefix tree)

A tree where each edge is one character, so words that share a prefix share a path. It answers “does any word start with this?” in time set by the prefix length, not the word count.

| Operation | Cost |
| --- | --- |
| insert, search, starts-with | O(m), m = key length |
| space | O(total characters stored) |

In an interview: Always build it: no language ships one.

Costs from: [Wikipedia: Trie](https://en.wikipedia.org/wiki/Trie)

#### Java: None: build it

```java
class TrieNode { Map<Character, TrieNode> next = new HashMap<>(); boolean end; }
void insert(TrieNode root, String w) {
    TrieNode n = root;
    for (char c : w.toCharArray()) n = n.next.computeIfAbsent(c, k -> new TrieNode());
    n.end = true; }
```

- For lowercase a–z only, `TrieNode[] next = new TrieNode[26]` indexed by `c - 'a'` is faster than a map.

Docs: [HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html)

#### Python: None: build it

```python
root = {}
def insert(w):
    n = root
    for c in w: n = n.setdefault(c, {})
    n["$"] = True          # end-of-word marker
```

- The marker key must never be a real character; a small `Node` class with `children` and `end` avoids the question.

Docs: [dict.setdefault](https://docs.python.org/3/library/stdtypes.html#dict.setdefault)

#### JavaScript: None: build it

```js
const root = new Map();
function insert(w) {
  let n = root;
  for (const c of w) { if (!n.has(c)) n.set(c, new Map()); n = n.get(c); }
  n.set("$", true); }   // end-of-word marker
```

- `for...of` over a string walks code points, so an emoji is one step; indexing `w[i]` walks UTF-16 units.

Docs: [Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)

### Union-find (disjoint set union, DSU)

Tracks which items are in the same group. `find` returns a group's root; `union` joins two groups by pointing one root at the other.

| Operation | Cost |
| --- | --- |
| find, union, with union by size and path compression | O(α(n)) amortized, effectively constant |
| union by size alone | O(log n) |
| build for n items | O(n) |

In an interview: Always build it: no language ships one. Use it for connectivity, cycle checks in undirected graphs, and Kruskal's algorithm.

Costs from: [Wikipedia: Disjoint-set](https://en.wikipedia.org/wiki/Disjoint-set_data_structure) · [Algorithms 4e: union-find](https://algs4.cs.princeton.edu/15uf/)

#### Java: None: build it

```java
int[] parent = new int[n], size = new int[n];
for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
int find(int x) { while (parent[x] != x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
boolean union(int a, int b) { a = find(a); b = find(b); if (a == b) return false;
    if (size[a] < size[b]) { int t = a; a = b; b = t; } parent[b] = a; size[a] += size[b]; return true; }
```

- `union` returning `false` means the two were already connected: in an undirected graph, that edge closes a cycle.

Docs: [Arrays (JLS)](https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html)

#### Python: None: build it

```python
parent, size = list(range(n)), [1] * n
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]; x = parent[x]   # path halving
    return x
```

- Prefer the loop to a recursive `find`: a long chain can hit Python's recursion limit (1,000 by default).
- `union`: find both roots, attach the smaller tree under the larger, add the sizes.

Docs: [list](https://docs.python.org/3/library/stdtypes.html#list)

#### JavaScript: None: build it

```js
const parent = Array.from({ length: n }, (_, i) => i);
const size = new Array(n).fill(1);
function find(x) {
  while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; }
  return x; }
```

- `new Array(n).fill(1)` is safe for numbers; only objects and arrays get shared by `fill`.

Docs: [Array.from](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/from)

### Graph (adjacency list) (adjacency list)

For each vertex, a list of its neighbours (and edge weights). It's the default graph representation for BFS, DFS, Dijkstra and topological sort.

| Operation | Cost |
| --- | --- |
| space | O(V + E) |
| list the neighbours of v | O(degree of v) |
| test one edge u–v | O(degree), or O(1) with a set per vertex |

In an interview: Always build it from the input edges: no language ships a graph type.

Costs from: [Wikipedia: Adjacency list](https://en.wikipedia.org/wiki/Adjacency_list)

#### Java: None: list of lists

```java
List<List<int[]>> adj = new ArrayList<>();
for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
adj.get(u).add(new int[]{v, w});        // edge u -> v with weight w
for (int[] e : adj.get(u)) { /* e[0] neighbour, e[1] weight */ }
```

- Undirected graph: add both directions.
- Vertices numbered 1..n: allocate n + 1 lists, or subtract 1 on input.

Docs: [ArrayList](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html) · [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html)

#### Python: None: `defaultdict(list)`

```python
from collections import defaultdict
adj = defaultdict(list)
for u, v, w in edges: adj[u].append((v, w))
for v, w in adj[u]: ...
```

- Reading `adj[x]` creates the key. Looping over `adj` while reading `adj[v]` for a new `v` raises `RuntimeError: dictionary changed size during iteration`.
- Vertices 0..n−1: `[[] for _ in range(n)]` works too; never `[[]] * n`.

Docs: [defaultdict](https://docs.python.org/3/library/collections.html#collections.defaultdict)

#### JavaScript: None: array of arrays

```js
const adj = Array.from({ length: n }, () => []);
for (const [u, v, w] of edges) adj[u].push([v, w]);
for (const [v, w] of adj[u]) { /* ... */ }
```

- `new Array(n).fill([])` gives every vertex the same array. Use `Array.from` as above.

Docs: [Array.from](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/from)

## Problem → structure

Twelve interview problems that are also infrastructure building blocks, with the structures each one uses. LeetCode numbers; no solutions.

| Problem | Structures | You build |
| --- | --- | --- |
| 146 LRU Cache | Hash map + doubly linked list | The linked list (Java: `LinkedHashMap` is the follow-up, not the answer) |
| 460 LFU Cache | Hash maps + a list per frequency | The per-frequency linked lists |
| 981 Time Based Key-Value Store | Hash map + sorted list, binary search (Java: `TreeMap`) | The binary search, in Python and JavaScript |
| 295 Find Median from Data Stream | Two heaps | JavaScript: the heap |
| 239 Sliding Window Maximum | Deque | JavaScript: the deque (head index) |
| Design: token-bucket rate limiter | Hash map (one bucket per key) | The limiter class itself |
| 621 Task Scheduler | Counts (hash map or array) + max-heap | JavaScript: the heap |
| 1834 Single-Threaded CPU | Sorted array + min-heap | JavaScript: the heap |
| 2402 Meeting Rooms III | Two min-heaps | JavaScript: the heap |
| 23 Merge k Sorted Lists | Min-heap | JavaScript: the heap |
| 743 Network Delay Time | Graph (adjacency list) + min-heap | The graph; JavaScript: the heap |
| 207 / 210 Course Schedule I and II | Graph (adjacency list) + queue | The graph |

Costs and API names are checked against the Java SE 21 API docs, docs.python.org and MDN. See also the [glossary](../glossary/index.md).
