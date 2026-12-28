# Points to remember
- JavaScript mein Promise ek object hai jo kisi operation ke eventual result ya failure ko represent karta hai.
- example:
```txt
Imagine karo tumne Swiggy se food order kiya.
Order karte hi tumhe food nahi milta. Tumhe order confirmation aur tracking milti hai.
Ab teen possibilities hain.
```
| Real life | JavaScript Promise | Meaning |
|---|---|---|
| Food prepare ho raha hai | `pending` | Result abhi nahi mila |
| Food deliver ho gaya | `fulfilled` | Operation successful |
| Order cancel ho gaya | `rejected` | Operation unsuccessful |
 