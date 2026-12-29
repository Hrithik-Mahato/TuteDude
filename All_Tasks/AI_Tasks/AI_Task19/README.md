# FreshFold | Beginner practice

ZIP extract karke index.html browser mein open karo. VS Code mein index.html aur script.js side by side rakho. Node.js ya npm ki zarurat nahi hai.

## Ek click ko trace karo

1. HTML mein id="add" wala button dhundo. JS mein getElementById("add") search karo.
2. Click hote hi addToCart() chalta hai. Pehli baar currentIndex 0 hai, toh push() se Wash & Fold cart ke end mein jaata hai.
3. showCart() purani HTML list clear karta hai. Actual cart array abhi bhi bhara hua hai. Loop har item ke liye ek li banata hai aur price jodta hai.
4. nextService() index 1 karta hai. Ab right side Dry Cleaning dikhti hai, left mein ₹99 hi rehta hai.

## Khud test karo

| Click | Right side | Total |
| --- | --- | --- |
| Page open | Wash & Fold | ₹0 |
| Add Item | Dry Cleaning | ₹99 |
| Add to Cart | Dry Cleaning | ₹248 |
| Skip Item | Steam Ironing | ₹248 |
| Wash & Fold ka Remove | Steam Ironing | ₹149 |

## Common doubts

- onclick = nextService mein brackets kyun nahi hain? Function ko baad mein click par chalana hai. nextService() likhne se woh abhi chal jaayega.
- amount ko 0 kyun kiya? Har baar poore cart ka total shuru se jodte hain. Purana amount rakhenge toh same price dobara jud sakta hai.
- splice(i, 1) mein i us row ka index hai aur 1 batata hai kitni entries hatani hain.
- Right side Book Now naam ke input par cursor laata hai. Form ka Book Now submit karta hai. preventDefault() browser ko page reload karne se rokta hai.

## Practice

1. Wash & Fold ka price 100 karo. Upar wale steps mein kaun se totals badlenge?
2. Loop ke andar amount update ke baad console.log(i, item.name, amount) likho. DevTools Console mein output dekho.
3. CSS mein main par border: 2px solid red; lagao. Phir display: flex; temporarily hata kar layout compare karo.

Demo only. Use dummy inputs. Username and contact are examples. Logout resets the page state. No real account, password storage, payment or booking server.
