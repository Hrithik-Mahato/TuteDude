# JavaScript Operators — Hinglish Revision Notes

> **Goal:** Syntax ratna nahi, samajhna ki operators kyun banaye gaye, kaise kaam karte hain aur real web applications mein kab use hote hain.

## Table of Contents

1. [Basic foundation](#1-basic-foundation)
2. [Pre and post increment/decrement](#2-pre-and-post-incrementdecrement)
3. [Shorthand assignment operators](#3-shorthand-assignment-operators)
4. [Comparison operators](#4-comparison-operators)
5. [Logical operators](#5-logical-operators)
6. [Short-circuit evaluation](#6-short-circuit-evaluation)
7. [Truthy and falsy values](#7-truthy-and-falsy-values)
8. [Operator precedence](#8-operator-precedence)
9. [MERN stack practical examples](#9-mern-stack-practical-examples)
10. [Practice questions](#10-practice-questions)
11. [Quick revision cheat sheet](#11-quick-revision-cheat-sheet)

---

## 1. Basic foundation

Operator ek symbol hai jo JavaScript ko batata hai ki kisi value ke saath kya karna hai. Operand woh value hai jis par operation hota hai. Expression code ka woh part hai jo ek value produce karta hai.

```javascript
let x = 10 + 5;
```

- `10` aur `5` operands hain.
- `+` addition operator hai.
- `10 + 5` expression hai, jiski value `15` hai.
- `=` assignment operator hai, jo result `x` mein store karta hai.

| Operator | Purpose | Example | Result |
|---|---|---|---|
| `+` | Addition | `10 + 5` | 15 |
| `-` | Subtraction | `10 - 5` | 5 |
| `*` | Multiplication | `10 * 5` | 50 |
| `/` | Division | `10 / 5` | 2 |
| `%` | Remainder | `10 % 3` | 1 |
| `**` | Exponentiation | `2 ** 3` | 8 |
| `=` | Assignment | `x = 5` | x stores 5 |

---

## 2. Pre and post increment/decrement

### WHY: Developers ne kyun banaya?

Counting, array indexing, stock update aur ticket numbering mein value ko 1 se badhana ya ghatana common hai. Kabhi current expression ko purani value chahiye, kabhi updated value. Isliye prefix (pre) aur postfix (post) forms available hain.

### Story: Chintu ki chocolate shop

Chintu ke dabbe mein 5 chocolates hain.

- **Pre-increment:** Papa bolte hain, pehle ek chocolate add karo, phir nayi ginti batao. Jawab 6.
- **Post-increment:** Papa ko purani ginti 5 bataani hai, aur dabbe mein ek chocolate add bhi karni hai. Jawab 5, final stock 6.

```javascript
let p = 5;
let result = ++p + 5;
console.log(result); // 11
console.log(p);      // 6

let n = 10;
let result1 = n++ + 5;
console.log(result1); // 15
console.log(n);       // 11
```

`++p + 5` mein p pehle 6 hota hai aur expression 6 + 5 use karta hai.

`n++ + 5` mein expression ko old value 10 milti hai, n turant 11 ho jata hai, aur addition 10 + 5 hota hai. Post-increment poori expression finish hone ka wait nahi karta.

### All four operators

Har row mein independently `let x = 5;` assume karo.

| Operator | Returned value | Final x | Memory trick |
|---|---:|---:|---|
| `++x` | 6 | 6 | Badhao, naya return karo |
| `x++` | 5 | 6 | Purana return karo, value bhi badhao |
| `--x` | 4 | 4 | Ghatao, naya return karo |
| `x--` | 5 | 4 | Purana return karo, value bhi ghatao |

### Real use: Ticket counter and cricket scoreboard

```javascript
let nextTicket = 101;
let passenger1 = nextTicket++; // 101
let passenger2 = nextTicket++; // 102
console.log(nextTicket);        // 103

let runs = 99;
let scoreboard = ++runs;
console.log(scoreboard); // 100

let stock = 5;
let remaining = --stock;
console.log(remaining); // 4
```

### Real use: Read current array element and advance

```javascript
let questions = ["HTML?", "CSS?", "JavaScript?"];
let index = 0;
console.log(questions[index++]); // HTML?
console.log(questions[index++]); // CSS?
console.log(questions[index++]); // JavaScript?
```

`++index` se first element skip ho jata. Jab returned value use nahi hoti, `x++` aur `++x` ka final effect numeric variable par same hai. Normal `for` loop ke update part mein dono chalega.

**Remember:** Current operation ko old value chahiye ya new value?

---

## 3. Shorthand assignment operators

### WHY: Repetition kam karna

Chintu ke gullak mein ₹10 hain. Mummy ₹5 deti hain. Har baar `money = money + 5` likhne ki jagah `money += 5` likh sakte hain.

`+=` = addition (`+`) + assignment (`=`). Inko compound assignment operators bhi kehte hain.

| Shorthand | Equivalent for simple numeric x | Meaning |
|---|---|---|
| `x += 5` | `x = x + 5` | Jodo aur store karo |
| `x -= 5` | `x = x - 5` | Ghatao aur store karo |
| `x *= 5` | `x = x * 5` | Multiply aur store karo |
| `x /= 5` | `x = x / 5` | Divide aur store karo |
| `x %= 5` | `x = x % 5` | Remainder store karo |
| `x **= 5` | `x = x ** 5` | Power store karo |

### Original code: Gullak story

```javascript
let num = 10;
num += 5; // 15: mummy ne 5 diye
num -= 3; // 12: toffee kharidi
num *= 2; // 24: papa ne double kiya
num /= 4; // 6: chaar barabar shares mein divide kiya
console.log(num); // 6
```

Har operation updated value par hota hai: **10 → 15 → 12 → 24 → 6**.

### Real use: Shopping cart and string building

```javascript
let cartTotal = 0;
cartTotal += 500;
cartTotal += 800;
cartTotal += 300;
cartTotal -= 300;
console.log(cartTotal); // 1300

let price = 1000;
price *= 0.8; // 20% discount; 800

let message = "Hello";
message += " World";
console.log(message); // Hello World
```

Numeric variable ke liye standalone `x++`, `x += 1` aur `x = x + 1` same final update karte hain. Lekin `x++` old value return karta hai, jabki `x += 1` new value. Shorthand ka benefit readability hai, guaranteed speed nahi. Complex left-hand targets compound assignment mein ek baar evaluate hote hain.

**Remember:** Purani value lo, operation karo, nayi value usi variable mein store karo.

---

## 4. Comparison operators

### WHY: Computer ko sawal puchna sikhana

Chintu ke marks 40 hain aur passing marks 35. Teacher puchti hain: kya marks 35 se zyada ya barabar hain?

```javascript
let marks = 40;
console.log(marks >= 35); // true
```

Comparison operators Boolean result (`true` ya `false`) dete hain.

### WHY these symbols?

- `>` aur `<` maths se familiar symbols hain. Khula hua muh bade number ki taraf hota hai.
- `>=` aur `<=` mathematical ≥ aur ≤ ke keyboard-friendly forms hain.
- `=` value assign karta hai; `==` aur `===` comparison karte hain.
- `!` NOT ki C-style notation hai; `!=` aur `!==` equality ke opposite hain.

### Original code

```javascript
let x1 = 10;
let y1 = 5;
console.log(x1 === y1); // false
console.log(x1 !== y1); // true
console.log(x1 > y1);   // true
console.log(x1 < y1);   // false
console.log(x1 >= y1);  // true
console.log(x1 <= y1);  // false
```

### Assignment vs loose equality vs strict equality

| Symbol | Meaning | Example |
|---|---|---|
| `=` | Value store karo | `let x = 5` |
| `==` | Loose equality; conversion possible | `5 == "5"` → true |
| `===` | Strict equality; no type conversion | `5 === "5"` → false |
| `!=` | Loose inequality | `5 != "5"` → false |
| `!==` | Strict inequality | `5 !== "5"` → true |

Story: Ek flexible teacher number 5 aur string `"5"` ko conversion ke baad compare karti hai. Strict teacher conversion allow nahi karti.

Automatic type conversion ko **type coercion** kehte hain. `==` ke conversion rules situation par depend karte hain; woh har case mein types ignore nahi karta.

```javascript
console.log(0 == false);  // true
console.log(0 === false); // false
console.log(0 == "");     // true
console.log(0 === "");    // false
```

HTML input ki `.value` usually string hoti hai. Zarurat par explicitly convert karo:

```javascript
let enteredAge = "18";
console.log(Number(enteredAge) === 18); // true
```

**Best practice:** Normally `===` aur `!==` prefer karo. User input ko validate bhi karo. Objects ke liye strict equality reference identity check karti hai, contents nahi. `NaN === NaN` bhi false hai.

---

## 5. Logical operators

### WHY: Multiple conditions combine karna

Comparison ek sawal ka jawab deta hai. Logical operators kai conditions ko combine karte hain ya condition negate karte hain.

### AND (`&&`) — AUR

Story: Chintu cricket tabhi khel sakta hai jab homework complete ho **aur** khana kha liya ho.

```javascript
let homeworkCompleted = true;
let foodCompleted = false;
console.log(homeworkCompleted && foodCompleted); // false
```

Boolean inputs mein dono true hone chahiye. `&` ampersand ka meaning AND hai. C-style notation mein single `&` bitwise AND aur double `&&` logical AND ke liye hai.

### OR (`||`) — YA

Story: Chintu school bus **ya** auto se ja sakta hai. Ek available ho toh kaafi hai; dono available hon toh bhi true.

```javascript
let busAvailable = true;
let autoAvailable = false;
console.log(busAvailable || autoAvailable); // true
```

Vertical bar `|` (pipe) C-style notation mein bitwise OR hai; `||` logical OR hai. Do lines ko do alternative raaste samajhkar yaad rakho (ye mnemonic hai, historical explanation nahi).

### Combined truth table

| P | Q | `P && Q` | `P \|\| Q` |
|---|---|---|---|
| true | true | true | true |
| true | false | false | true |
| false | true | false | true |
| false | false | false | false |

### NOT (`!`) — NAHI

Story: Aaj holiday hai, toh school nahi jaana. School tab jaana hai jab holiday nahi hai.

```javascript
let isHoliday = true;
let shouldGoToSchool = !isHoliday;
console.log(shouldGoToSchool); // false
console.log(isHoliday);        // true: unchanged
```

Mathematical logic mein NOT ke liye ¬ use hota hai. JavaScript ne C-style `!` notation adopt ki.

| P | `!P` |
|---|---|
| true | false |
| false | true |

NOT original variable change nahi karta. Permanently toggle karne ke liye `p = !p` likho.

### Original code

```javascript
let p1 = true;
let q1 = false;
console.log(p1 && q1); // false
console.log(p1 || q1); // true
console.log(!p1);      // false
```

**Remember:** AUR → `&&`, YA → `||`, NAHI → `!`.

---

## 6. Short-circuit evaluation

JavaScript left se right evaluate karta hai aur jab result decide ho jaye toh unnecessary right operand evaluate nahi karta.

- `false && secondCondition`: second condition evaluate nahi hogi.
- `true || secondCondition`: second condition evaluate nahi hogi.

Story: Homework incomplete hai toh mummy ko khana check karne ki zarurat nahi. Bus mil gayi toh auto dhoondhne ki zarurat nahi.

```javascript
function check() {
    console.log("Checking...");
    return true;
}
console.log(false && check()); // false; no Checking...
console.log(true || check());  // true; no Checking...
```

React mein conditional rendering:

```jsx
{isLoggedIn && <Dashboard />}
```

Yahan Boolean `isLoggedIn` true ho toh Dashboard render hoga. Numeric 0 ke saath `&&` use karne par React 0 render kar sakta hai; explicit Boolean condition better hai.

---

## 7. Truthy and falsy values

JavaScript Boolean context mein non-Boolean values ko bhi true jaisa (truthy) ya false jaisa (falsy) treat karta hai.

| Falsy (common values) | Truthy (examples) |
|---|---|
| `false` | `true` |
| `0`, `-0`, `0n` | `10`, `-5` |
| `""` | `"Hello"`, `"false"`, `"0"` |
| `null`, `undefined` | `{}`, `[]` |
| `NaN` | Non-empty strings |

Browser ka legacy `document.all` ek exceptional falsy object hai.

**Actual return rules:**

- `a && b`: agar a falsy hai toh a return karo, warna b evaluate karke return karo.
- `a || b`: agar a truthy hai toh a return karo, warna b evaluate karke return karo.
- `!a`: hamesha Boolean return karta hai.

```javascript
console.log("Hello" && "World"); // World
console.log("" || "Guest");      // Guest
console.log(!"Hello");           // false
console.log(!0);                 // true
console.log(!!"Hello");          // true
```

Default username:

```javascript
let username = "";
let displayName = username || "Guest";
console.log(displayName); // Guest
```

**Caution:** `0 || 10` returns 10 even if 0 valid hai. Sirf null/undefined fallback ke liye `??` use kar sakte ho: `0 ?? 10` returns 0.

---

## 8. Operator precedence

In selected operators ke beech highest se lowest binding priority:

| Priority | Operator |
|---|---|
| 1 | Grouping `( )` |
| 2 | Logical NOT `!` |
| 3 | Relational `<`, `>`, `<=`, `>=` |
| 4 | Equality `==`, `===`, `!=`, `!==` |
| 5 | Logical AND `&&` |
| 6 | Logical OR `\|\|` |
| 7 | Assignment `=`, `+=`, etc. |

```javascript
console.log(true || false && false); // true
// Grouping: true || (false && false)
// Actual evaluation: left true, so right side is skipped.

console.log((true || false) && false); // false
```

Precedence expression ki grouping decide karti hai, lekin short-circuiting kisi operand ko skip kar sakti hai. Confusion ho toh parentheses use karo.

---

## 9. MERN stack practical examples

### Login — AND

```javascript
let emailCorrect = true;
let passwordCorrect = false;
if (emailCorrect && passwordCorrect) {
    console.log("Login successful");
} else {
    console.log("Login failed");
}
```

### Admin or moderator — OR

```javascript
let isAdmin = false;
let isModerator = true;
let canDelete = isAdmin || isModerator; // true
```

### Dark mode — NOT

```javascript
let darkMode = false;
function toggleTheme() {
    darkMode = !darkMode;
}
toggleTheme(); // true
toggleTheme(); // false
```

### IITM Meetup App — Comparison + AND

Diploma level ke 18–25 years old students filter karo.

```javascript
let level = "Diploma";
let age = 22;
let matches = level === "Diploma" && age >= 18 && age <= 25;
console.log(matches); // true
```

### MindfulTube — Shorthand + Comparison

```javascript
let balance = 500;
let watchTime = 0;
let limit = 30;

// Simulate one minute watched
watchTime++;
balance -= 10;

if (watchTime >= limit) {
    console.log("Time to study!");
}
console.log(balance); // 490 (virtual balance)
```

### E-commerce — Stock check + decrement

```javascript
let stock = 5;
if (stock > 0) {
    let remainingStock = --stock;
    console.log(remainingStock); // 4
} else {
    console.log("Out of stock");
}
```

These are simplified learning examples. Real MERN apps mein authentication, permissions, stock updates and unique ticket IDs server/database par securely handle hote hain. React state ko directly mutate karne ke bajay state setter use karo, e.g. `setDarkMode(previous => !previous)`.

---

## 10. Practice questions

Pehle bina answer dekhe output predict karo, phir browser console mein run karo.

### Q1. Post-increment

```javascript
let x = 7;
let y = x++;
console.log(x, y);
```

<details><summary>Answer:</summary>

`8 7` — y ko old value milti hai.

</details>

### Q2. Pre-increment

```javascript
let x = 7;
let y = ++x;
console.log(x, y);
```

<details><summary>Answer:</summary>

`8 8` — updated value dono mein hai.

</details>

### Q3. Post-decrement

```javascript
let x = 10;
let y = x-- + 2;
console.log(x, y);
```

<details><summary>Answer:</summary>

`9 12` — calculation 10 + 2 hai.

</details>

### Q4. Mixed increment

```javascript
let x = 5;
let y = x++ + ++x;
console.log(x, y);
```

<details><summary>Answer:</summary>

`7 12` — pehla operand 5, doosra 7. Production code mein aisi confusing expressions avoid karo.

</details>

### Q5. Assignment trap

```javascript
let x = 5;
x = x++;
console.log(x);
```

<details><summary>Answer:</summary>

`5` — increment ke baad old value assignment se overwrite ho jati hai.

</details>

### Q6. Shorthand

```javascript
let x = 10;
x += 10;
x *= 2;
x -= 5;
console.log(x);
```

<details><summary>Answer:</summary>

`35` — 10 → 20 → 40 → 35.

</details>

### Q7. Self addition

```javascript
let x = 10;
x += x;
x += x;
console.log(x);
```

<details><summary>Answer:</summary>

`40` — 10 → 20 → 40.

</details>

### Q8. Equality

```javascript
console.log(10 == "10");
console.log(10 === "10");
console.log(10 !== "10");
```

<details><summary>Answer:</summary>

`true`, `false`, `true` — strict equality conversion nahi karti.

</details>

### Q9. Passing marks

```javascript
let marks = 35;
console.log(marks > 35);
console.log(marks >= 35);
```

<details><summary>Answer:</summary>

`false`, `true` — barabar hona second condition mein valid hai.

</details>

### Q10. Logical expressions

```javascript
console.log(10 > 5 && 20 < 15);
console.log(10 === 10 || 5 > 20);
console.log(!(10 > 5 && 5 > 2));
```

<details><summary>Answer:</summary>

`false`, `true`, `false`.

</details>

### Q11. Truthy/falsy

```javascript
console.log("" || "Guest");
console.log(0 && "Hello");
console.log(!"false");
```

<details><summary>Answer:</summary>

`Guest`, `0`, `false` — non-empty string `"false"` truthy hai.

</details>

### Q12. Precedence

```javascript
console.log(true || false && false);
console.log((true || false) && false);
```

<details><summary>Answer:</summary>

`true`, `false`.

</details>

### Q13. Build a condition yourself

User tabhi video dekh sakta hai jab logged in ho aur watch time 30 minutes se kam ho. Expression likho.

<details><summary>Answer:</summary>

```javascript
let isLoggedIn = true;
let watchTime = 20;
let canWatch = isLoggedIn && watchTime < 30;
console.log(canWatch); // true
```

</details>

---

## 11. Quick revision cheat sheet

| Need | Operator | Recall question |
|---|---|---|
| Calculation | `+ - * / % **` | Kya calculate karna hai? |
| Store | `=` | Kahan value store karni hai? |
| Update by 1 | `++ --` | Old value chahiye ya new? |
| Update existing value | `+= -= *= /= %= **=` | Kaunsa operation aur store? |
| Compare equality | `=== !==` | Same hai ya different? |
| Compare magnitude | `> < >= <=` | Bada, chhota ya barabar? |
| Combine conditions | `&&` | Sab conditions true chahiye? |
| Alternatives | `\|\|` | Koi ek true bhi kaafi hai? |
| Negate | `!` | Opposite Boolean chahiye? |

### Learning connection

```text
Arithmetic       → Calculation karo
Assignment       → Value store karo
Increment        → Ek se update karo
Shorthand        → Existing value update karo
Comparison       → Sawal pucho
Logical          → Jawab combine ya reverse karo
if / else        → Jawab ke basis par action lo
```

### Revision checklist

- [ ] Pre/post increment ka output predict kar sakta hoon.
- [ ] Shorthand ko full form mein convert kar sakta hoon.
- [ ] `=`, `==`, `===` ka difference explain kar sakta hoon.
- [ ] AND, OR, NOT ki truth tables bina dekhe bana sakta hoon.
- [ ] Short-circuit aur truthy/falsy explain kar sakta hoon.
- [ ] Real application ke rules ko JavaScript expression mein translate kar sakta hoon.
- [ ] Practice questions bina notes ke solve kar sakta hoon.

**Revision method:** Aaj examples run karo. Kal bina dekhe cheat sheet recall karo. 3 aur 7 din baad practice questions phir solve karo.

> Programming symbols ratne ki jagah apni natural language ko JavaScript mein translate karna seekho.
