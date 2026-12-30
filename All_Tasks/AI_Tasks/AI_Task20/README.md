# Foldly | Laundry Services · Learner Edition

**Pehla goal** — Bina poora project yaad kiye samjho ki ek click se price kaise badalta hai.

## 1. Run karo

ZIP extract karke Foldly-Basic folder VS Code mein kholo. `index.html` ko browser ya Live Server mein open karo. Node.js aur npm ki zaroorat nahi hai. Ubuntu WSL mein isi folder se `python3 -m http.server 5500` bhi chala sakte ho. Phir [localhost](http://localhost:5500) kholo. Server rokne ke liye Ctrl+C dabao.

Blank email settings ke saath demo chalega. Test values use karo. Koi email ya real pickup request nahi jayegi. Page refresh par cart khaali hota hai.

| Pehle kya padhein | Kya dekhna hai |
| --- | --- |
| `index.html` | `id="serviceList"`, `id="cart"` aur `id="total"` dhoondo. |
| `script.js` steps 1–2 | Array mein service data aur HTML elements ke references dekho. |
| `script.js` steps 3–4 | Button click, cart ki list aur total ka connection dekho. |
| `style.css` | `display: flex` aur mobile par `flex-direction: column` dekho. |
| `script.js` step 5 | Form se values kaise milti hain? |
| `email.js` step 6 | Sabse last mein Promise aur EmailJS dekho. |

## 2. Screen par service aayi kahan se?

HTML mein `<div id="serviceList"></div>` khaali hai. Page load hone par `showServices()` chalta hai. Har baar loop ek service ke liye row banata hai.

```js
let service = services[0];
console.log(service.name);    // Wash & Fold
console.log(service.price);   // 80
console.log(service.added);   // false, agar abhi add nahi kiya
```

Browser mein F12 se Console kholo. Upar ka code run karo. Wash & Fold par **Add Items** click karo. Ab sirf `console.log(service.added)` run karo. Output `true` aana chahiye. `service` aur `services[0]` dono same object ko refer karte hain. Isliye ek se change karne par doosre se bhi change dikhta hai.

| Code | Simple meaning |
| --- | --- |
| `document.getElementById("cart")` | Page par pehle se maujood cart pakdo. |
| `document.createElement("p")` | Naya paragraph banao. Abhi page par nahi dikhega. |
| `item.textContent = "Wash"` | Paragraph ke andar text likho. |
| `cart.appendChild(item)` | Ab us paragraph ko cart mein lagao. |
| `button.onclick = function () { ... }` | Function abhi register hota hai. Andar ka code click par chalega. |
| `button.className = "remove"` | CSS ki `.remove` class lagao taaki button ka colour badle. |

Loop mein har round ke andar `let service` banta hai. Button ka function baad mein bhi apni row wali service ko yaad rakhta hai. Is behaviour ko **closure** kehte hain. Is project mein itna samajhna kaafi hai ki Dry Cleaning click karne par usi ka `added` badlega.

## 3. Ek click ka dry run

```js
service.added = !service.added;
updateButton(button, service);
updateCart();
```

Pehli line mein `!` ka matlab ulta karna hai. `!false` se `true` aur `!true` se `false` milta hai. Doosri line button ka text aur colour badalti hai. Teesri line selected services ko dobara ginti hai.

| Action | Wash & Fold | Dry Cleaning | Rug Cleaning | Total |
| --- | --- | --- | --- | --- |
| Start | false | false | false | ₹0 |
| Wash & Fold add | true | false | false | ₹80 |
| Dry Cleaning add | true | true | false | ₹280 |
| View all karke Rug Cleaning add | true | true | true | ₹680 |
| Show fewer services | true | true | true | ₹680 |
| Dry Cleaning remove | true | false | true | ₹480 |

**Har click par amount ko 0 kyun karte hain?** Pehle click ke baad ₹80 hai. Doosre click par loop dono selected prices ₹80 aur ₹200 dobara jodega. Agar purana ₹80 bhi rakha toh ₹360 ban jayega. Isliye har baar zero se calculate karte hain.

`visibleCount` decide karta hai kitni rows screen par dikhengi. `updateCart()` poore array ko dekhta hai. Isliye list chhoti karne par selected Rug Cleaning ka price bana rehta hai. Usse remove karne ke liye list dobara kholo.

## 4. HTML aur CSS ke useful shortcuts

- `href="#services"` browser ko matching `id="services"` tak le jaata hai. `scroll-behavior: smooth` movement smooth karta hai. `scrollIntoView()` list chhoti hone par services section par wapas laata hai.
- `.hero-content > div` sirf hero ke direct child divs ko select karta hai. `.hero-content div` andar ke nested divs ko bhi select karega.
- `@media (max-width: 800px)` ke rules 800px ya usse kam screen width par lagte hain. `10vw` ka matlab viewport ki width ka 10 percent hai.
- `@font-face` local font file load karta hai. Isko abhi skip karke bhi layout samajh sakte ho.
- `<details>` aur `<summary>` se FAQ open aur close hota hai.
- `required` empty field check karta hai. `type="email"` basic email format check karta hai. `pattern="[0-9]{10}"` exactly 10 digits leta hai. Country code ya spaces mat daalo.
- `<script>` body ke end par hai taaki JavaScript chalne se pehle HTML elements ban jaayen. EmailJS library par `async` laga hai, isliye download ke dauraan bhi baaki page kaam kar sakta hai.

**Visual experiment** — CSS file ke end mein neeche wala rule temporarily add karo. Phir browser ki width ghatao aur dono boxes ki position dekho. Experiment ke baad rule hata do.

```css
.hero-content > div {
    outline: 2px solid tomato;
}
```

## 5. Book Now se email tak

1. Submit par HTML required fields check karta hai.
2. `event.preventDefault()` form ka default page reload rokta hai. `.value` input ka text leta hai. `.trim()` naam ke shuru aur end ke spaces hatata hai.
3. Empty cart mein `return` function ko wahin rok deta hai.
4. Valid details `order` object mein jaati hain. `sendRequest("booking", order)` email ka kaam sambhalta hai.
5. Demo mein sample result turant dikh jaata hai. Live mode mein `emailjs.send()` ek Promise return karta hai. Browser baaki kaam kar sakta hai. Request accept hone par `.then()` ka function chalta hai. Request fail hone par `.catch()` ka function error dikhata hai. Cart retry ke liye bacha rehta hai.

**Promise ko yaad rakhne ka ek easy point** — `return` ko wait nahi karna padta. Promise abhi milta hai aur request ka result baad mein milta hai. `setSending(true)` us dauraan submit buttons disable karta hai.

## 6. Real EmailJS setup

[EmailJS dashboard](https://dashboard.emailjs.com/) mein apna email service connect karo. Account se Public Key aur connected service se Service ID copy karo. Password aur private key kabhi frontend code mein mat likho.

**Owner booking template** — To Email mein apna inbox address fix rakho. Reply To mein `{{email}}` lagao. Subject mein `New Foldly order from {{full_name}}` aur body mein ye content daalo.

```text
Customer   {{full_name}}
Phone      {{phone}}
Email      {{email}}
Services   {{services}}
Total      {{total}}

Please call the customer to confirm pickup.
```

**Customer receipt** — Doosra template banao. To Email mein `{{email}}` rakho. Body mein `Hi {{full_name}}, we received your request for {{services}}. Total is {{total}}. We will call to confirm pickup.` lagao. Owner template ke Auto-Reply tab mein is customer template ko link karo. [Auto-Reply guide](https://www.emailjs.com/docs/user-guide/auto-reply/)

**Newsletter** — Ek alag template mein To Email apna inbox aur body `Newsletter request from {{full_name}} at {{email}}` rakho. Ye email se signup request leta hai. Subscriber list manage karna ya regular campaigns send karna is frontend ka hissa nahi hai.

`email.js` ki pehli chaar settings mein blank quotes ke beech apni values bharo. `bookingTemplate` owner template ki ID hai. Customer template ki ID yahan nahi lagti. `newsletterTemplate` sirf newsletter ke liye hai. Save, refresh aur apne test email se verify karo. Agar live message na aaye toh history, spam folder, template variables aur ID check karo. Internet live email ke liye chahiye. [EmailJS send guide](https://www.emailjs.com/docs/sdk/send/)

Navbar ka naam, sample prices, placeholder email aur social links ko apni details se replace kar sakte ho. Pickup ka date, time aur address call par confirm hota hai. Har selection ek listed unit ka hai.

## 7. Practice without copying

1. **Predict** — Wash & Fold aur Steam Ironing select karke Wash & Fold hataoge toh kya bachega? Browser mein verify karo.
2. **Modify** — Dry Cleaning ki price ₹250 karo. Wash & Fold ke saath total ₹330 hona chahiye.
3. **Build** — Ek naya object add karo. View all services mein uski row, add aur remove test karo.
4. **Recall** — Blank file mein 2 services ka array banao. Ek ki `added` value true rakho. Sirf `for` aur `if` se selected total console par print karo. Phir DOM jodo.

**MCQ** — Agar `cart.textContent = "";` hata diya, lekin `amount = 0;` rehne diya, toh next click par kya ho sakta hai?

- A. Total aur display dono hamesha sahi rahenge.
- B. Purani rows screen par reh sakti hain, lekin total phir bhi sahi calculate ho sakta hai.
- C. Saari prices zero ho jayengi.

<details>
<summary>Answer dekhne se pehle predict karo</summary>

B. Purane HTML elements clear karna aur number ko zero karna do alag kaam hain.

</details>

Font license ke liye `assets/OFL.txt` dekho.
