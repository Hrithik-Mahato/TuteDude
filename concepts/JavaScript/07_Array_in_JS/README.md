# JavaScript Arrays — Beginner to Intermediate

> Learning Journal | 17 December 2026 | Hinglish revision notes

**Goal:** Array ko sirf yaad nahi karna, balki samajhna, code likhna aur real web applications mein use karna.

## Table of contents

1. [Array fundamentals](#1-array-fundamentals)
2. [Aaj ka original learning example](#2-aaj-ka-original-learning-example)
3. [Memory, references and copying](#3-memory-references-and-copying)
4. [Array prototype](#4-array-prototype)
5. [Basic array methods](#5-basic-array-methods)
6. [Slice, splice and sorting](#6-slice-splice-and-sorting)
7. [Loops and modern syntax](#7-loops-and-modern-syntax)
8. [Intermediate methods](#8-intermediate-methods)
9. [Real-world project](#9-real-world-project-shopping-cart)
10. [Common mistakes](#10-common-mistakes)
11. [Practice and revision](#11-practice-and-revision)

## 1. Array fundamentals

Imagine karo school mein 30 students hain. Har student ke liye separate variable banana inconvenient hai.

```js
let stud1 = "abc";
let stud2 = "xyz";
let stud3 = "lkj";

let students = ["abc", "xyz", "lkj"];
console.log(students); // ["abc", "xyz", "lkj"]
```

Array ek ordered collection hai jo multiple values ko ek variable ke through manage karne deta hai. JavaScript arrays dynamic hain: inki length badh ya ghat sakti hai.

```text
Value:   abc    xyz    lkj
Index:    0      1      2
```

```js
console.log(students[0]); // abc
console.log(students[2]); // lkj
console.log(students.length); // 3
console.log(students[students.length - 1]); // lkj
console.log(students[8]); // undefined
console.log(students.at(-1)); // lkj
```

**Yaad rakho:** index position hai, length count hai (dense array mein). Index zero se start hota hai. `undefined` ka matlab yahan requested position par koi value nahi mili; ye error nahi hai.

Array banana aur check karna:

```js
const empty = [];
const numbers = [123, 456, 789];
console.log(Array.isArray(numbers)); // true
console.log(typeof numbers); // object
console.log(Array.from("ABC")); // ["A", "B", "C"]
console.log(Array.of(3)); // [3]
console.log(new Array(3).length); // 3 (three empty slots, not [3])
```

Generally `[]` use karo. `const` array ke variable ko reassign hone se rokta hai, elements ko change hone se nahi.

## 2. Aaj ka original learning example

Neeche aaj ke code ko formatting aur spelling corrections ke saath preserve kiya gaya hai. Har snippet independently run karo; same scope mein same `let`/`const` dobara declare mat karo.

```js
console.log("Array In JavaScript");
// let varName = 123;
// let arrName = [123, 456, 789];
let stud1 = "abc";
let stud2 = "xyz";
let stud3 = "lkj";

let studentArray = ["abc", "xyz", "lkj", 123, true,
    function dummyFunction() { console.log("Dummy Function"); }
];
// Index:           0      1      2    3    4     5
console.log(studentArray);
console.log(studentArray[8]); // undefined
console.log(studentArray.length); // 6
studentArray[5](); // Dummy Function

let newArr = studentArray;
studentArray[2] = "two";
console.log(studentArray[2]); // two
console.log(newArr[2]); // two
console.log(studentArray.indexOf("abc")); // 0
console.log(studentArray.includes("abc")); // true
```

JavaScript arrays heterogeneous ho sakte hain: string, number, boolean, object, function aur even another array store kar sakte hain.

```js
const mixed = ["abc", 123, true, { name: "Ravi" }, [10, 20], () => "Hello"];
console.log(mixed[3].name); // Ravi
console.log(mixed[4][1]); // 20
console.log(mixed[5]()); // Hello
```

Real projects mein similar structure wale elements rakhna usually easier hota hai, jaise array of student objects.

**JavaScript vs TypeScript:** tumhara snippet JavaScript hai (TypeScript mein bhi valid hai). TypeScript mein `const marks: number[] = [10, 20]` likhkar element types check kara sakte ho; ye annotation plain JavaScript mein valid nahi hai.

## 3. Memory, references and copying

Important correction: JavaScript language arrays ko contiguous memory locations mein store karne ki guarantee nahi deti. Engine dense arrays ko optimize kar sakta hai, lekin internal representation engine aur array contents par depend karta hai. C-style fixed array ki memory assumption JavaScript par apply mat karo.

`let newArr = studentArray` copy nahi banata. Dono variables same array object ko refer karte hain.

```text
studentArray ──┐
              ├──> [abc, xyz, two, 123, true, function]
newArr ────────┘
```

```js
const original = [10, 20, 30];
const alias = original;
alias[0] = 99;
console.log(original); // [99, 20, 30]
console.log(alias === original); // true

const copy = [...original]; // also original.slice() or Array.from(original)
copy[0] = 100;
console.log(original); // [99, 20, 30]
console.log(copy); // [100, 20, 30]
console.log(copy === original); // false
```

### Shallow vs deep copy

```js
const original = [{ name: "Ravi" }];
const shallow = [...original];
shallow[0].name = "Aman";
console.log(original[0].name); // Aman

const deep = structuredClone(original);
deep[0].name = "Neha";
console.log(original[0].name); // Aman
```

Shallow copy outer array naya banata hai, nested objects shared rehte hain. `structuredClone()` supported data ko deeply clone karta hai, lekin functions clone nahi kar sakta (tumhare original mixed array par use karoge to error aayega).

## 4. Array prototype

Browser console mein array expand karne par `[[Prototype]]` dikh sakta hai. Ye array ke inherited methods ka source hai, additional elements nahi.

```js
const arr = [10, 20];
console.log(Object.getPrototypeOf(arr) === Array.prototype); // true
console.log(arr.push === Array.prototype.push); // true
console.log(arr.length); // 2
```

```text
arr → Array.prototype → Object.prototype → null
```

Imagine karo har student ko separate library dene ki jagah school mein common library hai. Similarly arrays shared prototype se `push`, `map`, `filter` jaise methods access karte hain. `length` array ki apni property hai. `arr.length` property hai; `arr.push(30)` method call hai. Built-in prototype ko modify karna avoid karo.

## 5. Basic array methods

### indexOf and includes — searching

```js
const arr = ["abc", "xyz", "abc"];
console.log(arr.indexOf("abc")); // 0 (first match)
console.log(arr.lastIndexOf("abc")); // 2
console.log(arr.indexOf("missing")); // -1
console.log(arr.includes("xyz")); // true
console.log(arr.includes("XYZ")); // false (case-sensitive)
```

`indexOf`: kahan hai? `includes`: hai ya nahi? `indexOf` ko `if (arr.indexOf(...))` mein directly mat use karo: index 0 falsy aur -1 truthy hai. `includes` simpler hai for existence checks.

### push, pop, unshift, shift

```js
const queue = ["B", "C"];
console.log(queue.push("D")); // 3 (new length)
console.log(queue); // ["B", "C", "D"]
console.log(queue.unshift("A")); // 4 (new length)
console.log(queue); // ["A", "B", "C", "D"]
console.log(queue.pop()); // D (removed element)
console.log(queue); // ["A", "B", "C"]
console.log(queue.shift()); // A (removed element)
console.log(queue); // ["B", "C"]
```

| Method | Kaam | Return |
|---|---|---|
| `push(x)` | End mein add | New length |
| `pop()` | End se remove | Removed value |
| `unshift(x)` | Start mein add | New length |
| `shift()` | Start se remove | Removed value |

Sab original array mutate karte hain. Empty array par `pop()` aur `shift()` return `undefined`.

Memory trick: **Push/Pop = end; Unshift/Shift = start.** Stack (last in, first out) ke liye push/pop; simple queue (first in, first out) ke liye push/shift. Large queues mein repeated shift inefficient ho sakta hai.

## 6. Slice, splice and sorting

### slice(start, end) — portion ki copy

```js
const arr = [10, 20, 30, 40, 50];
console.log(arr.slice(1, 4)); // [20, 30, 40]
console.log(arr.slice(2)); // [30, 40, 50]
console.log(arr.slice(-2)); // [40, 50]
console.log(arr); // [10, 20, 30, 40, 50]
```

Start included, end excluded. `slice` original array truncate nahi karta; selected portion ki shallow copy return karta hai.

### splice(start, deleteCount, ...items) — actual surgery

```js
const arr = [10, 20, 30, 40];
console.log(arr.splice(1, 2)); // [20, 30] (removed)
console.log(arr); // [10, 40]
arr.splice(1, 0, 99); // insert
console.log(arr); // [10, 99, 40]
arr.splice(1, 1, 50); // replace
console.log(arr); // [10, 50, 40]
```

`slice` = photocopy; `splice` = original notebook mein editing.

Actual truncation: `arr.length = 2` array ko first two positions tak shorten karta hai (destructive).

### sort — ordering

```js
const names = ["Ravi", "Aman", "Neha"];
names.sort();
console.log(names); // ["Aman", "Neha", "Ravi"]

const nums = [100, 2, 30];
nums.sort();
console.log(nums); // [100, 2, 30] (default string comparison)
nums.sort((a, b) => a - b);
console.log(nums); // [2, 30, 100]
nums.sort((a, b) => b - a);
console.log(nums); // [100, 30, 2]
```

Comparator negative return kare to `a` pehle, positive ho to `b` pehle, zero ho to equivalent order (stable sort). `sort` original array change karta hai. `reverse()` bhi mutate karta hai.

```js
const scores = [30, 10, 20];
console.log(scores.toSorted((a, b) => a - b)); // [10, 20, 30]
console.log(scores.toReversed()); // [20, 10, 30]
console.log(scores.toSpliced(1, 1, 99)); // [30, 99, 20]
console.log(scores.with(0, 100)); // [100, 10, 20]
console.log(scores); // [30, 10, 20]
```

Ye modern non-mutating methods hain; older environments mein `[...scores].sort(...)` jaise alternatives use karo.

## 7. Loops and modern syntax

```js
const students = ["Aman", "Ravi", "Neha"];
for (let i = 0; i < students.length; i++) {
    console.log(i, students[i]);
}
for (const student of students) {
    console.log(student);
}
students.forEach((student, index) => console.log(index, student));
```

Output first and third loops: `0 Aman`, `1 Ravi`, `2 Neha`. Second loop: only names. `for...in` array iteration ke liye avoid karo; ye enumerable property keys deta hai. `forEach` ka return `undefined` hai, aur normal `break` use nahi kar sakte.

```js
const [first, second, ...remaining] = [10, 20, 30, 40];
console.log(first, second, remaining); // 10 20 [30, 40]
console.log([...remaining, 50]); // [30, 40, 50]
console.log([1, 2].concat([3, 4])); // [1, 2, 3, 4]
console.log(["HTML", "CSS", "JS"].join(" + ")); // HTML + CSS + JS
console.log("HTML,CSS,JS".split(",")); // ["HTML", "CSS", "JS"]
```

Destructuring = unpack karna; rest = baaki collect karna; spread = elements phaila dena. `split` string method hai, `join` array method.

## 8. Intermediate methods

### Callback function

Callback ek function hai jo doosre function ko argument ke roop mein dete hain. Array methods ise elements process karne ke liye call karte hain.

```js
const marks = [35, 80, 60, 20];
console.log(marks.map(mark => mark + 5)); // [40, 85, 65, 25]
console.log(marks.filter(mark => mark >= 40)); // [80, 60]
console.log(marks.find(mark => mark >= 40)); // 80
console.log(marks.findIndex(mark => mark >= 40)); // 1
console.log(marks.some(mark => mark >= 40)); // true
console.log(marks.every(mark => mark >= 40)); // false
console.log(marks.reduce((total, mark) => total + mark, 0)); // 195
```

| Method | Hinglish meaning | Result |
|---|---|---|
| map | Har element ko transform karo | New array |
| filter | Condition pass wale rakho | New array |
| find | Pehla matching element | Value or undefined |
| findIndex | Pehla matching index | Index or -1 |
| some | Kya kam se kam ek pass hai? | Boolean |
| every | Kya sab pass hain? | Boolean |
| reduce | Sabko combine karke result banao | Accumulator value |
| forEach | Har element par action karo | undefined |

`map`, `filter` original array ko khud mutate nahi karte, lekin callback ke andar mutation possible hai. Empty array par `some` false aur `every` true hota hai. `reduce` mein initial value dena good practice hai (empty array bhi handle hota hai).

### reduce step-by-step

```js
const total = [10, 20, 30].reduce((acc, current) => acc + current, 0);
console.log(total); // 60
```

| Round | acc | current | returned acc |
|---|---:|---:|---:|
| 1 | 0 | 10 | 10 |
| 2 | 10 | 20 | 30 |
| 3 | 30 | 30 | 60 |

Accumulator ek piggy bank hai jisme har round ki value add hoti hai. `0` starting balance hai.

### Nested arrays, flat and flatMap

```js
const matrix = [[1, 2], [3, 4]];
console.log(matrix[1][0]); // 3
console.log(matrix.flat()); // [1, 2, 3, 4]
console.log([1, [2, [3]]].flat(Infinity)); // [1, 2, 3]
console.log([1, 2].flatMap(n => [n, n * 10])); // [1, 10, 2, 20]
```

### Unique values and frequency

```js
const tags = ["js", "css", "js"];
console.log([...new Set(tags)]); // ["js", "css"]
const counts = tags.reduce((acc, tag) => {
    acc[tag] = (acc[tag] ?? 0) + 1;
    return acc;
}, Object.create(null));
console.log(counts.js); // 2
console.log(counts.css); // 1
```

`??` fallback tab use karta hai jab value null ya undefined ho. Set objects ko reference identity se compare karta hai, content se nahi.

## 9. Real-world project: Shopping cart

MERN frontend mein API se products array milna common hai. Is mini project mein search, update, filter aur total calculation practice karo.

```js
const products = [
    { id: 1, name: "Keyboard", price: 800, qty: 1, inStock: true },
    { id: 2, name: "Mouse", price: 400, qty: 2, inStock: true },
    { id: 3, name: "Monitor", price: 5000, qty: 1, inStock: false }
];
const available = products.filter(p => p.inStock);
const names = available.map(p => p.name);
const total = available.reduce((sum, p) => sum + p.price * p.qty, 0);
const mouse = products.find(p => p.id === 2);
const updated = products.map(p => p.id === 2 ? { ...p, qty: p.qty + 1 } : p);
const removed = products.filter(p => p.id !== 3);
const sorted = [...products].sort((a, b) => a.price - b.price);
console.log(names); // ["Keyboard", "Mouse"]
console.log(total); // 1600
console.log(mouse.name); // Mouse
console.log(updated[1].qty); // 3
console.log(products[1].qty); // 2 (original unchanged)
console.log(removed.length); // 2
console.log(sorted.map(p => p.name)); // ["Mouse", "Keyboard", "Monitor"]
```

React state update mein same principle:

```jsx
// Inside a React component with products state:
setProducts(prev => prev.map(p => p.id === 2 ? { ...p, qty: p.qty + 1 } : p));
setProducts(prev => prev.filter(p => p.id !== 3));
// Rendering inside JSX:
// {products.map(p => <li key={p.id}>{p.name}</li>)}
```

React snippet standalone JavaScript nahi hai; component aur state setup chahiye. Stable unique `id` ko key banao, especially jab list reorder/delete ho sakti hai.

Async intermediate pattern (Promise-returning function ke saath):

```js
async function demo() {
    const results = await Promise.all([1, 2, 3].map(async n => n * 2));
    console.log(results); // [2, 4, 6]
}
demo();
```

`map(async ...)` promises ka array deta hai. `Promise.all` sab resolve hone ka wait karta hai; sequential async processing ke liye `for...of` with `await` use karo.

## 10. Common mistakes

- `indexoff` wrong spelling; correct `indexOf` (capital O).
- Last index `length - 1` hota hai, not `length`.
- `arr = otherArr` reference share karta hai, independent copy nahi.
- `sort()` numeric sorting automatically nahi karta.
- `slice` original ko change nahi karta; `splice` karta hai.
- `delete arr[1]` hole banata hai, length kam nahi karta; removal ke liye `splice` ya `filter` use karo.
- `map(x => { x * 2; })` undefined values deta hai; braces ke saath `return` chahiye.
- `Array(3).fill({})` same object teen baar reference karta hai; independent objects ke liye `Array.from({ length: 3 }, () => ({}))`.
- `const arr = []` ke baad `arr.push(1)` valid hai, `arr = [1]` invalid hai.

Sparse array demo:

```js
const arr = [10, 20];
arr[5] = 60;
console.log(arr.length); // 6
console.log(arr[2]); // undefined
console.log(2 in arr); // false (hole)
```

### Mutation cheat sheet

| Original changes | New array / result without inherent mutation |
|---|---|
| push, pop, shift, unshift | slice, concat, spread |
| splice, sort, reverse | map, filter, flat, flatMap |
| fill, copyWithin | find, includes, indexOf, reduce, some, every |
| index assignment, length assignment | toSorted, toSpliced, toReversed, with |

### Performance intuition

Typical dense-array behavior, not JavaScript specification guarantees: indexed access O(1); push/pop usually amortized O(1); shift/unshift and middle insertion/removal often O(n); linear searches and map/filter/reduce usually O(n) assuming constant-time callbacks; sorting commonly O(n log n), but engine dependent. Use Set/Map when repeated membership/key lookups matter.

## 11. Practice and revision

Predict output first, then browser console mein run karo. Sirf padhna nahi — recall aur implementation bhi karo.

### Challenges

1. Five friends ka array banao, first aur last name print karo.
2. `[10, 20, 30]` ke end mein 40 aur start mein 5 add karo; then dono remove karo.
3. `[100, 2, 30]` ko ascending aur descending sort karo without changing original.
4. `[10, 15, 20, 25]` se even numbers nikalo.
5. Usi array ke numbers double karo.
6. Usi array ka sum calculate karo.
7. `[{id:1,name:"A"},{id:2,name:"B"}]` mein id 2 find karo.
8. Shopping cart mein new product add, quantity update aur out-of-stock items remove karo without mutation.
9. `["a", "b", "a"]` se duplicates remove karo.
10. Explain karo ki `const b = a` aur `const b = [...a]` mein kya difference hai.

<details>
<summary>Answer key (attempt karne ke baad open karo)</summary>

```js
const friends = ["A", "B", "C", "D", "E"];
console.log(friends[0], friends.at(-1)); // A E
const a = [10, 20, 30];
a.push(40); a.unshift(5); a.pop(); a.shift();
console.log(a); // [10, 20, 30]
const nums = [100, 2, 30];
console.log([...nums].sort((a,b) => a-b)); // [2, 30, 100]
console.log([...nums].sort((a,b) => b-a)); // [100, 30, 2]
const values = [10, 15, 20, 25];
console.log(values.filter(n => n % 2 === 0)); // [10, 20]
console.log(values.map(n => n * 2)); // [20, 30, 40, 50]
console.log(values.reduce((s,n) => s+n, 0)); // 70
console.log([{id:1,name:"A"},{id:2,name:"B"}].find(x => x.id === 2));
const cart = [{ id: 1, qty: 1, inStock: true }, { id: 2, qty: 1, inStock: false }];
const added = [...cart, { id: 3, qty: 1, inStock: true }];
const updated = added.map(p => p.id === 1 ? {...p, qty: 2} : p);
console.log(updated.filter(p => p.inStock)); // ids 1 and 3, quantities 2 and 1
console.log([...new Set(["a", "b", "a"])]); // ["a", "b"]
```

Q10: assignment same array share karta hai; spread new outer array banata hai, nested objects shared reh sakte hain.

</details>

### Self-assessment checklist

- [ ] Array creation, index and length explain kar sakta hoon.
- [ ] Mixed data, object aur function access kar sakta hoon.
- [ ] Prototype aur reference vs copy explain kar sakta hoon.
- [ ] Push/pop/shift/unshift ke return values yaad hain.
- [ ] Slice/splice aur numeric sort bina notes likh sakta hoon.
- [ ] Map/filter/reduce/find real data par use kar sakta hoon.
- [ ] React-style immutable update khud implement kar sakta hoon.
- [ ] Mini shopping cart bina solution dekhe bana sakta hoon.

### How to run

Browser DevTools (`F12` → Console) mein individual snippets run karo. Ya `script.js` file mein example save karke `node script.js` run karo (Node.js installed hona chahiye). Modern methods ke liye recent browser/Node version use karo. React aur TypeScript examples ko respective environment mein run karo.

### Suggested revision

Day 1: fundamentals and basic methods. Day 2: slice/splice/sort and references. Day 3: map/filter/reduce and shopping cart. Day 7: challenges again without notes.

### Further reading

- [MDN — Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [MDN — Indexed collections](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections)
- [React — Updating arrays in state](https://react.dev/learn/updating-arrays-in-state)

---

**My learning rule:** Pehle output predict karo, phir code run karo, phir apni language mein explain karo. Agar main explain aur implement kar sakta hoon, tabhi concept meri skill ban raha hai.
