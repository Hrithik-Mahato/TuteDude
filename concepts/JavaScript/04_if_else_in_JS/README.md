# JavaScript Conditional Statements — Voting Machine

> Beginner-friendly Hinglish notes | Learn → Understand → Practice → Revise

## 1. Conditional statements kya hain?

Conditional statements JavaScript ko decision lene ki ability dete hain.
Socho school mein teacher bolta hai: agar homework complete hai, toh playground jao, warna homework complete karo.

- **Condition:** Homework complete hai?
- **True:** Playground jao.
- **False:** Homework complete karo.

Programming mein bhi condition ka result `true` ya `false` hota hai. Iske according code ka block execute hota hai.

Hum voting machine ka simplified example use karenge. Is exercise mein 18+ ko eligible aur 65+ ko senior category maan rahe hain. Ye programming rules hain, complete legal voting eligibility rules nahi.

## 2. Pehle basic syntax samjho

| Symbol / keyword | Kaise padhein | Meaning |
|---|---|---|
| `let` | Let | Variable declare karna |
| `=` | Assign | Variable mein value rakhna |
| `>=` | Greater than or equal to | Bada ya barabar |
| `<` | Less than | Chhota |
| `&&` | AND | Dono conditions true honi chahiye |
| `()` | Parentheses | Yahan condition likhte hain |
| `{ }` | Curly braces | Code ka block |
| `console.log()` | Console log | Console mein output dikhana |
| `//` | Comment | JavaScript is line ke comment ko execute nahi karta |

Example: `age >= 18` ko padho: "Kya age 18 se badi ya 18 ke barabar hai?"

## 3. If-Else Statement — Do raste, ek decision

### What & Why

Developer ko aisa mechanism chahiye tha jo condition true hone par ek kaam aur false hone par doosra kaam kare.

```javascript
let age = 2;

if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}
```

### How it works

```mermaid
flowchart TD
    A[Start: age = 2] --> B{age >= 18?}
    B -->|True| C[Eligible]
    B -->|False| D[Not eligible]
    C --> E[End]
    D --> E
```

1. `age` mein 2 store hua.
2. JavaScript check karta hai `2 >= 18`.
3. Result `false` hai, isliye `if` block skip hota hai.
4. `else` block execute hota hai.

Output:
```text
You are not eligible to vote.
```

Agar age 18 kar do toh output `You are eligible to vote.` hoga.

**Remember:** IF = Agar, ELSE = Warna. `else` ki apni condition nahi hoti. Sirf `if` bhi likh sakte hain; `else` optional hai.

## 4. Nested If-Else — Decision ke andar decision

### What & Why

Nested ka matlab hai ek cheez ke andar doosri cheez. Socho railway station mein pehle ticket check hota hai, phir ticket valid hone par coach check hota hai.

```javascript
let age = 70;

if (age >= 18) {
    console.log("You are eligible to vote.");

    if (age >= 65) {
        console.log("You are a senior citizen.");
    } else {
        console.log("You are an adult.");
    }
} else {
    console.log("You are not eligible to vote.");
}
```

```mermaid
flowchart TD
    A[Start] --> B{age >= 18?}
    B -->|False| C[Not eligible]
    B -->|True| D[Eligible]
    D --> E{age >= 65?}
    E -->|True| F[Senior citizen]
    E -->|False| G[Adult category]
```

### Dry run (computer ki tarah manually sochna)

| Step | Condition | Result |
|---|---|---|
| 1 | `70 >= 18` | true |
| 2 | Print eligible | Executed |
| 3 | `70 >= 65` | true |
| 4 | Print senior citizen | Executed |

Output:
```text
You are eligible to vote.
You are a senior citizen.
```

Agar age 10 hai toh inner condition check bhi nahi hogi. Agar age 25 hai toh eligible aur adult category print hogi.

**When:** Jab second decision pehle decision par depend karta ho.

**Remember:** Nested IF = Agar ke andar ek aur Agar.

## 5. Else-If Ladder — Multiple choices

### What & Why

Jab do se zyada categories mein se ek select karni ho, tab `else if` useful hai. Jaise exam marks se grade decide karna.

```javascript
let age = 70;

if (age < 0) {
    console.log("Invalid age. Age cannot be negative.");
} else if (age < 18) {
    console.log("You are not eligible to vote.");
} else if (age >= 18 && age < 65) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are a senior citizen. You have the right to vote.");
}
```

JavaScript conditions ko top to bottom check karta hai. Jo pehli condition true milti hai, uska block execute hota hai. Baaki ladder skip ho jaati hai.

| Age | `age < 0` | `age < 18` | `age >= 18 && age < 65` | Result |
|---|---|---|---|---|
| -5 | true | Skip | Skip | Invalid |
| 10 | false | true | Skip | Not eligible |
| 18 | false | false | true | Eligible |
| 64 | false | false | true | Eligible |
| 65 | false | false | false | Senior |
| 70 | false | false | false | Senior |

### AND operator `&&`

`age >= 18 && age < 65` ko padho: "Age kam se kam 18 ho AUR 65 se chhoti ho."

| First condition | Second condition | AND result |
|---|---|---|
| true | true | true |
| true | false | false |
| false | true | false |
| false | false | false |

JavaScript `&&` mein left condition false ho toh right condition evaluate nahi karta (short-circuiting).

### Kya condition ko simplify kar sakte hain?

Haan! Valid numeric age ke liye pehle `age < 18` false ho chuka hai, isliye dobara `age >= 18` check karna zaroori nahi.

```javascript
if (age < 0) {
    console.log("Invalid age");
} else if (age < 18) {
    console.log("Not eligible");
} else if (age < 65) {
    console.log("Eligible");
} else {
    console.log("Senior citizen");
}
```

**Remember:** Ladder = Seedhi. Upar se neeche check karo, pehla true milte hi ruk jao.

## 6. Ternary Operator `? :` — Chhota decision, ek expression

Ternary ka naam isliye hai kyunki iske teen operands hote hain: condition, true hone par value aur false hone par value.

Syntax:
```javascript
condition ? valueIfTrue : valueIfFalse
```

- `?` ko padho: "Agar condition true hai toh..."
- `:` ko padho: "Warna..."

```javascript
let age = 70;
let eligibility = (age >= 18)
    ? "You are eligible to vote."
    : "You are not eligible to vote.";

console.log(eligibility);
```

Output:
```text
You are eligible to vote.
```

Equivalent if-else:
```javascript
let eligibility;
if (age >= 18) {
    eligibility = "You are eligible to vote.";
} else {
    eligibility = "You are not eligible to vote.";
}
console.log(eligibility);
```

Ternary ek expression hai, yani ye ek value produce karta hai. `if-else` ek statement hai. Simple value selection ke liye ternary achha hai; complex logic ke liye `if-else` zyada readable hota hai.

## 7. Kaunsa statement kab use karein?

| Statement | Use case | Analogy |
|---|---|---|
| `if` | Sirf ek condition check karni ho | Barish hai toh umbrella lo |
| `if-else` | Do alternative actions | Pass ya fail |
| Nested `if` | Dependent decisions | Ticket valid hai, phir coach check karo |
| `else if` ladder | Multiple exclusive categories | Marks se grade |
| Ternary | Condition se ek value choose karna | Light ON ya OFF label |

## 8. Original code mein important improvements

### Mistake 1: Variable declare nahi kiya

Original code mein `let age = parseInt(prompt(...))` commented hai aur `age = 2` directly likha hai.

```javascript
let age = 2; // Declare once
age = 70;   // Update existing variable
```

Undeclared variable ko assign karna strict mode aur JavaScript modules mein `ReferenceError` de sakta hai. Non-strict scripts mein accidental global property ban sakti hai. Isliye `let` use karo.

Note: Sections 3–6 independent snippets hain. Unhe same scope mein combine karte waqt `let age` baar-baar declare mat karo.

### Mistake 2: Input message hai, input liya nahi ja raha

`console.log("Enter your age...")` sirf message print karta hai. `prompt()` browser mein input dialog kholta hai. `parseInt()` string ko integer mein convert karta hai, lekin `parseInt("18abc", 10)` bhi 18 de sakta hai. Isliye strict input validation ke liye neeche `Number()` aur `Number.isInteger()` use kiye gaye hain.

### Mistake 3: Invalid age handle karna

Sirf negative age check karna kaafi nahi. Empty input, Cancel, text aur fractional age bhi handle karni chahiye. `NaN` ke saath comparisons false hote hain; bina validation ke ladder ka final `else` galat category print kar sakta hai.

### Mistake 4: Age ki previous value reuse hona

Original program pehle 2 set karta hai, phir 70. Ladder aur ternary mein nayi value assign nahi hui, isliye dono 70 use karte hain.

## 9. Complete improved practice program (browser)

```javascript
const input = prompt("Enter your age:");

if (input === null || input.trim() === "") {
    console.log("Please enter your age.");
} else {
    const age = Number(input);

    if (!Number.isInteger(age) || age < 0) {
        console.log("Invalid age. Enter a non-negative whole number.");
    } else if (age < 18) {
        console.log("You are not eligible to vote.");
    } else if (age < 65) {
        console.log("You are eligible to vote.");
    } else {
        console.log("You are eligible to vote. Senior category.");
    }
}
```

New concepts: `||` means OR, `!` means NOT, `===` checks strict equality, `trim()` removes surrounding whitespace, `Number.isInteger()` checks whether a value is an integer. `const` declares a variable that will not be reassigned.

Run this in a browser console or a JavaScript file linked to HTML. Standard Node.js does not provide browser `prompt()`.

## 10. Active recall — Practice without looking

### Q1. Age 18 hai. `age >= 18` ka result?
<details><summary>Answer:</summary>

`true`. Equality bhi allowed hai.
</details>

### Q2. Age 17 hai. If-else kaunsa block execute karega?
<details><summary>Answer:</summary>

`else` block, because `17 >= 18` is false.
</details>

### Q3. Nested example mein age 12 hai. Inner IF check hoga?
<details><summary>Answer:</summary>

Nahi, outer IF false hai.
</details>

### Q4. Age 65 hai. `age >= 18 && age < 65` ka result?
<details><summary>Answer:</summary>

`false`, because second condition false hai.
</details>

### Q5. Else-if ladder mein kitne blocks execute hote hain?
<details><summary>Answer:</summary>

Maximum ek. Final else present ho toh exactly ek (normal execution mein).
</details>

### Q6. Ternary se pass/fail decide karo. Passing marks 40 hain.
<details><summary>Answer:</summary>

```javascript
let marks = 45;
let result = marks >= 40 ? "Pass" : "Fail";
console.log(result);
```
</details>

### Q7. Independent IF statements aur else-if mein kya difference hai?
<details><summary>Answer:</summary>

Independent IF statements sab check hote hain; multiple blocks execute ho sakte hain. Else-if ladder pehle true block ke baad baaki conditions skip karti hai.
</details>

## 11. Mini project — Student Grade Calculator

Without copying, ek program banao jo marks ke according grade print kare:

- Invalid: marks below 0 or above 100
- A: 90–100
- B: 75–89
- C: 40–74
- Fail: below 40

Assume integer marks; test -1, 0, 39, 40, 74, 75, 89, 90, 100, 101.

<details><summary>Answer:</summary>

```javascript
let marks = 75;
if (!Number.isInteger(marks) || marks < 0 || marks > 100) {
    console.log("Invalid marks");
} else if (marks >= 90) {
    console.log("A");
} else if (marks >= 75) {
    console.log("B");
} else if (marks >= 40) {
    console.log("C");
} else {
    console.log("Fail");
}
```
</details>

## 12. One-minute revision cheat sheet

```javascript
if (condition) { /* true */ }

if (condition) { /* true */ }
else { /* false */ }

if (condition1) {
    if (condition2) { /* nested */ }
}

if (condition1) { /* choice 1 */ }
else if (condition2) { /* choice 2 */ }
else { /* fallback */ }

let result = condition ? value1 : value2;
```

- IF = Agar
- ELSE = Warna
- ELSE IF = Warna agar
- NESTED IF = Decision ke andar decision
- TERNARY = True toh ye value, warna wo value
- `&&` = Dono true, `||` = Kam se kam ek true, `!` = Ulta boolean result

## 13. Revision tracker

- [ ] Today: Read and manually trace the voting machine.
- [ ] Tomorrow: Write all four conditional forms without notes.
- [ ] After 3 days: Solve the grade calculator independently.
- [ ] After 7 days: Build a new decision-based program, such as a discount calculator.

> Code dekh kar samajhna learning hai. Bina dekhe code likh pana skill hai.
