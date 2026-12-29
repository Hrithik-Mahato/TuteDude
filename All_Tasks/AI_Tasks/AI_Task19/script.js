// 1. Har object ek service hai. Array ka first index 0 hota hai.
const services = [
    { name: "Wash & Fold", price: 99, image: "images/0.jpg" },
    { name: "Dry Cleaning", price: 149, image: "images/1.jpg" },
    { name: "Steam Ironing", price: 29, image: "images/2.jpg" },
    { name: "Shoe Cleaning", price: 249, image: "images/3.jpg" }
];

let currentIndex = 0;
let cart = [];

// 2. HTML ke elements ko unki id se select karo.
const photo = document.getElementById("photo");
const serviceName = document.getElementById("serviceName");
const price = document.getElementById("price");
const position = document.getElementById("position");
const items = document.getElementById("items");
const empty = document.getElementById("empty");
const total = document.getElementById("total");
const hint = document.getElementById("hint");
const form = document.getElementById("bookingForm");
const fullName = document.getElementById("fullName");

// 3. Current service ki details right side par dikhao.
function showService() {
    const service = services[currentIndex];

    photo.src = service.image;
    photo.alt = service.name;
    serviceName.textContent = service.name;
    price.textContent = "₹" + service.price;
    position.textContent = "Service " + (currentIndex + 1) + " of " + services.length;
}

function nextService() {
    currentIndex++;

    // Last service ke baad first service par wapas aao.
    if (currentIndex === services.length) {
        currentIndex = 0;
    }

    showService();
}

// 4. Cart badalne par list aur total dobara banao.
function showCart() {
    items.textContent = "";
    let amount = 0;

    if (cart.length === 0) {
        empty.style.display = "block";
        hint.textContent = "Add to Cart keeps this service on screen.";
    } else {
        empty.style.display = "none";
        hint.textContent = "Items in cart: " + cart.length + ". Book Now opens the form.";
    }

    for (let i = 0; i < cart.length; i++) {
        const item = cart[i];
        amount = amount + item.price;

        const line = document.createElement("li");
        line.textContent = item.name + " — ₹" + item.price;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.onclick = function () {
            cart.splice(i, 1); // Index i se sirf ek item hatao.
            showCart();
        };

        line.appendChild(removeButton);
        items.appendChild(line);
    }

    total.textContent = "₹" + amount;
}

function addToCart() {
    cart.push(services[currentIndex]);
    showCart();
}

// 5. Button click hone par kaunsa function chalega?
document.getElementById("skip").onclick = nextService;
document.getElementById("addToCart").onclick = addToCart;

document.getElementById("add").onclick = function () {
    addToCart();
    nextService();
};

document.getElementById("book").onclick = function () {
    if (cart.length === 0) {
        alert("Please add a service first.");
        return;
    }
    fullName.focus();
};

// 6. Form submit hone par page reload hone se roko.
form.onsubmit = function (event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Please add a service first.");
        return;
    }

    if (fullName.value.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    alert("Demo booking confirmed for " + fullName.value + ". Total: " + total.textContent);
    cart = [];
    showCart();
    form.reset();
};

document.getElementById("logout").onclick = function () {
    cart = [];
    currentIndex = 0;
    showCart();
    showService();
    form.reset();
    alert("Demo logout complete.");
};

// Page open hote hi pehli service dikhao.
showService();
