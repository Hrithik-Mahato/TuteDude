# Task 14 – JavaScript Loops and CSS Backgrounds

Beginner-friendly revision notes in simple Hinglish.

## 1. Project structure

```text
Task14-JavaScript-Loop/
├── index.html
├── script.js
├── calculator.jpg
└── README.md
```

HTML = structure, CSS = appearance, JavaScript = logic.

Connect JavaScript before closing `</body>`:

```html
<script src="script.js"></script>
```

Open `index.html` in Chrome and press `Ctrl + Shift + J` to see the console.

## 2. JavaScript fundamentals

| Concept | Meaning |
|---|---|
| `let` | Variable declare karo |
| `for` | Jab repetitions ka range pata ho |
| `while` | Jab tak condition true hai, repeat karo |
| `if / else` | Condition ke according decision lo |
| `i++` | i ko 1 se badhao |
| `%` | Division ka remainder |
| `===` | Strict equality check |
| `**` | Power, e.g. `5 ** 3 = 125` |
| `break` | Loop immediately stop karo |
| `Math.floor()` | Number ko neeche wale integer tak round karo |
| `console.log()` | Console mein result dikhao |

### How to read a for loop

```js
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
```

Read: i ko 1 se start karo, jab tak i 5 se chhota ya equal hai, code chalao aur har iteration ke baad i ko 1 se badhao.

Output: `1 2 3 4 5` (separate lines).

## 3. Six number operations — script.js

Assignment mein at least five different input variables use karne hain. Neeche six use kiye hain. Examples assume non-negative integers; factors are for positive integers.

### A. Sum of first N natural numbers

```js
let n = 10;
let sum = 0;
for (let i = 1; i <= n; i++) {
    sum = sum + i;
}
console.log("Sum: " + sum); // 55
```

Imagine ek piggy bank: har iteration mein naya number add karo. `sum` is an accumulator (running total).

### B. Multiplication table

```js
let tableNumber = 5;
for (let i = 1; i <= 10; i++) {
    console.log(tableNumber + " x " + i + " = " + (tableNumber * i));
}
```

Output: `5 x 1 = 5` through `5 x 10 = 50`.

### C. Prime number

Prime number ke exactly two positive factors hote hain: 1 and itself. 0 and 1 are not prime.

```js
let primeNumber = 17;
let isPrime = true;
if (primeNumber < 2) {
    isPrime = false;
} else {
    for (let i = 2; i < primeNumber; i++) {
        if (primeNumber % i === 0) {
            isPrime = false;
            break;
        }
    }
}
if (isPrime) {
    console.log("Prime? Yes");
} else {
    console.log("Prime? No");
}
```

Output: `Prime? Yes`. Agar koi divisor mil gaya, further checking ki zarurat nahi, isliye `break`.

### D. All factors

```js
let factorNumber = 153;
for (let i = 1; i <= factorNumber; i++) {
    if (factorNumber % i === 0) {
        console.log(i);
    }
}
```

Output: `1, 3, 9, 17, 51, 153` (separate lines).

Note: assignment sample missed 9, but 153 / 9 = 17.

### E. Sum of digits

```js
let digitNumber = 139;
let temp = digitNumber;
let digitSum = 0;
while (temp > 0) {
    let digit = temp % 10;
    digitSum = digitSum + digit;
    temp = Math.floor(temp / 10);
}
console.log("Sum of digits: " + digitSum); // 13
```

| temp before | Last digit (`% 10`) | Running sum | temp after (`Math.floor(temp / 10)`) |
|---:|---:|---:|---:|
| 139 | 9 | 9 | 13 |
| 13 | 3 | 12 | 1 |
| 1 | 1 | 13 | 0 |

`temp` use karne se original number safe rehta hai.

### F. Armstrong number

Assignment uses the cube rule: 153 = 1³ + 5³ + 3³ = 153.

```js
let armstrongNumber = 153;
let tempArmstrong = armstrongNumber;
let armstrongSum = 0;
while (tempArmstrong > 0) {
    let digit = tempArmstrong % 10;
    armstrongSum = armstrongSum + digit ** 3;
    tempArmstrong = Math.floor(tempArmstrong / 10);
}
if (armstrongSum === armstrongNumber) {
    console.log("Armstrong? Yes");
} else {
    console.log("Armstrong? No");
}
```

Output: `Armstrong? Yes`.

The general Armstrong definition raises each digit to the number of digits; this assignment specifically asks for cubes, which is the rule for three-digit Armstrong numbers.

**Remember:** `% 10` = last digit nikalo; `Math.floor(temp / 10)` = last digit hatao.

## 4. HTML image vs CSS background

```html
<img src="calculator.jpg" alt="Calculator">
```

Use `img` when the picture is part of the page content. Use CSS when the picture is decoration behind the content.

```css
body {
    background-image: url("calculator.jpg");
}
```

### Why the Unsplash image did not work

The original `https://unsplash.com/photos/...` URL points to an HTML webpage, not the actual image file. An image source needs a URL that returns image data.

Open the Unsplash photo, right-click the actual image and save it in your project folder. Use its actual filename and extension (e.g. `calculator.jpg`). A local image also works offline.

| Location (relative to inline CSS in index.html) | CSS path |
|---|---|
| Same folder | `url("calculator.jpg")` |
| images subfolder | `url("images/calculator.jpg")` |
| Parent folder | `url("../calculator.jpg")` |
| Online | `url("https://images.unsplash.com/...")` (replace with actual direct URL) |

For an external stylesheet, relative CSS URLs are resolved from the stylesheet location.

## 5. Background contrast: dark overlay

White text on a bright photo can be hard to read. Put a transparent black layer between the photograph and the text.

```css
background-image: linear-gradient(
    rgba(0, 0, 0, 0.75),
    rgba(0, 0, 0, 0.75)
), url("calculator.jpg");
```

CSS draws the first listed background above the second. Both gradient endpoints have the same colour, so this creates a uniform overlay.

`rgba(red, green, blue, alpha)` — zero RGB means black. Alpha controls opacity: 0 = transparent, 0.5 = half opaque, 0.75 = 75% opaque, 1 = fully opaque. Try 0.65–0.80 and check text visibility.

Avoid setting `opacity` on the whole body: it would fade the text too.

| Property | Meaning |
|---|---|
| `background-size: cover` | Pura area cover karo; image crop ho sakti hai |
| `background-position: center` | Image centre mein rakho |
| `background-repeat: no-repeat` | Image repeat mat karo |
| `background-attachment: fixed` | Background ko viewport ke relative fixed rakho |
| `min-height: 100vh` | Minimum height viewport ke barabar |
| `box-sizing: border-box` | Padding/border ko specified size mein count karo |
| `padding` | Box ke andar space |
| `margin` | Box ke bahar space |
| `max-width` | Container ki maximum width |
| `margin: auto` | Fixed/max-width block ko horizontally centre karo |
| `border-radius` | Rounded corners |
| `color` | Text colour |

## 6. Complete index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Task14: JavaScript Loop</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 30px;
            min-height: 100vh;
            box-sizing: border-box;
            background-image: linear-gradient(
                rgba(0, 0, 0, 0.75),
                rgba(0, 0, 0, 0.75)
            ), url("calculator.jpg");
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            background-attachment: fixed;
            background-color: #222;
            color: white;
        }
        h1, h2, h3 { text-align: center; }
        h2 { color: #ffcc00; }
        ul, ol { margin-left: 20px; line-height: 1.8; }
        .container {
            max-width: 800px;
            margin: auto;
            padding: 30px;
            background-color: rgba(0, 0, 0, 0.3);
            border: 1px solid rgba(255, 255, 255, 0.3);
            border-radius: 15px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>The JavaScript Loop</h1>
        <h2>Open the browser console to see the results.</h2>
        <h3>We are performing various operations such as:</h3>
        <ul>
            <li>Sum of first N numbers</li>
            <li>Multiplication table</li>
            <li>Checking prime numbers</li>
            <li>Sum of digits</li>
            <li>Checking Armstrong numbers</li>
            <li>Factors of a number</li>
        </ul>
        <h3>Example input numbers:</h3>
        <ol>
            <li>10</li><li>5</li><li>17</li>
            <li>153</li><li>139</li><li>153</li>
        </ol>
    </div>
    <script src="script.js"></script>
</body>
</html>
```

The six input entries match the JavaScript examples above. Change them if you use different inputs. Combine the six JS snippets in order into `script.js`.

## 7. Active recall — try before reading answers

1. What is the difference between `for` and `while`?
2. What are `159 % 10` and `Math.floor(159 / 10)`?
3. Is 19 prime? Is 1 prime?
4. What is the sum of digits of 159?
5. Why use a temporary variable in the digit loop?
6. Why did the Unsplash webpage URL fail inside `img`?
7. What happens when overlay alpha changes from 0.75 to 0.2?
8. What is the difference between `cover` and `no-repeat`?

### Answers

1. `for` commonly uses a known range; `while` repeats until a condition becomes false.
2. 9 and 15.
3. Yes; no.
4. 15.
5. To preserve the original number while removing digits.
6. It returns a webpage rather than image data.
7. The image becomes brighter and white text may be harder to read.
8. `cover` controls sizing; `no-repeat` prevents tiling.

## 8. Practice checklist

- [ ] Write all six operations without copying.
- [ ] Test prime inputs 1, 2, 19 and 20.
- [ ] Test Armstrong inputs 153, 370 and 123.
- [ ] Find factors of 13 and 159.
- [ ] Extract digits of 159 on paper.
- [ ] Add a local background image.
- [ ] Compare overlay values 0.2, 0.5 and 0.75.
- [ ] Open the console and verify the results.

> Revision rule: Sirf notes read mat karo. Code band karke khud likho, output predict karo, phir browser mein test karo.
