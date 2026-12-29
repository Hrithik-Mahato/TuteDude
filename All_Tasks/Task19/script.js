const services = [
    { name: "Wash & Fold", price: 199, image: "images/0.jpg" },
    { name: "Dry Cleaning", price: 149, image: "images/1.jpg" },
    { name: "Steam Ironing", price: 29, image: "images/2.jpg" },
    { name: "Shoe Cleaning", price: 249, image: "images/3.jpg" }
];

let currentIndex = 0;
let cart = [];

const photo = document.getElementById("photo");
const serviceName = document.getElementById("serviceName");
const price = document.getElementById("price");
const position = document.getElementById("position");
const items = document.getElementById("items");
const empty = document.getElementById("empty");
const total= document.getElementById("total");
const hint = document.getElementById("hint");
const form=document.getElementById("bookingForm");
const fullName = document.getElementById("fullName");

function showService() {const service = services[currentIndex];
    photo.src = service.image;
    photo.alt = service.name;
    serviceName.textContent = service.name;
    price.textContent = "₹" + service.price;
    position.textContent = "Service " + (currentIndex + 1) + " of " + services.length;
}

function nextService() {
    currentIndex++;
    if (currentIndex === services.length) {
        currentIndex = 0;}
    showService();
}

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
            cart.splice(i, 1);
            showCart(); };
        line.appendChild(removeButton);
        items.appendChild(line);
    }
    total.textContent = "₹" + amount;
}

function addToCart() {
    cart.push(services[currentIndex]);
    showCart();
}
document.getElementById("skip").onclick = nextService;
document.getElementById("addToCart").onclick = addToCart;

document.getElementById("add").onclick = function () {
    addToCart();
    nextService();
};
const warning = document.getElementById("warning");
document.getElementById("book").onclick = function () {
    if (cart.length === 0) {
        warning.textContent = "Please add a service first.";
        return;
    }
    warning.textContent = "";
    fullName.focus();
};
form.onsubmit = function (event) {
    event.preventDefault();
    if (cart.length === 0) {
        warning.textContent = "Please add a service first.";
        return;
    }
    if (fullName.value.trim() === "") {
        warning.textContent = "Please add a name first.";
        return;
    }
    success.textContent= "Booking Done Successfully";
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
    alert("Logout Done");
};

showService();
