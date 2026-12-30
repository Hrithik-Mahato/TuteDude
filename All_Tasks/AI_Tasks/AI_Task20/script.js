// STEP 1. Har object ek service hai. Shuru mein cart khaali hai.
let services = [
    { name: "Wash & Fold",      unit: "1 kg",       price: 80,  added: false },
    { name: "Dry Cleaning",     unit: "1 garment",  price: 200, added: false },
    { name: "Steam Ironing",    unit: "1 garment",  price: 30,  added: false },
    { name: "Wash & Iron",      unit: "1 kg",       price: 120, added: false },
    { name: "Stain Removal",    unit: "1 garment",  price: 100, added: false },
    { name: "Express Laundry",  unit: "1 kg",       price: 150, added: false },
    { name: "Saree Care",       unit: "1 saree",    price: 250, added: false },
    { name: "Suit Cleaning",    unit: "1 suit",     price: 350, added: false },
    { name: "Wool Wash",        unit: "1 kg",       price: 180, added: false },
    { name: "Blanket Wash",     unit: "1 blanket",  price: 220, added: false },
    { name: "Curtain Cleaning", unit: "1 panel",    price: 150, added: false },
    { name: "Shoe Cleaning",    unit: "1 pair",     price: 300, added: false },
    { name: "Linen Care",       unit: "1 kg",       price: 90,  added: false },
    { name: "Jacket Cleaning",  unit: "1 jacket",   price: 250, added: false },
    { name: "Bag Cleaning",     unit: "1 bag",      price: 240, added: false },
    { name: "Rug Cleaning",     unit: "1 small rug",price: 400, added: false }
];

// STEP 2. HTML se woh elements lo jinhe JavaScript badlegi.
let serviceList = document.getElementById("serviceList");
let showMore = document.getElementById("showMore");
let cart = document.getElementById("cart");
let total = document.getElementById("total");
let bookingForm = document.getElementById("bookingForm");
let bookingMessage = document.getElementById("bookingMessage");
let newsletterForm = document.getElementById("newsletterForm");
let newsletterMessage = document.getElementById("newsletterMessage");

let visibleCount = 6;
let amount = 0;
let orderDetails = "";
let sending = false;  // Email send hote waqt cart ko badalne se rokta hai.

// STEP 3. Left side ki list banao.
function showServices() {
    serviceList.textContent = "";

    for (let i = 0; i < visibleCount && i < services.length; i++) {
        let service = services[i];
        let row = document.createElement("div");
        row.className = "row";

        let title = document.createElement("strong");
        title.textContent = service.name;

        let price = document.createElement("small");
        price.textContent = "₹" + service.price + " / " + service.unit;
        title.appendChild(price);

        let button = document.createElement("button");
        updateButton(button, service);

        // Har button apni row ke service object ko badalta hai.
        button.onclick = function () {
            if (sending) return;

            // ! boolean ko ulta karta hai. false se true, true se false.
            service.added = !service.added;
            updateButton(button, service);
            bookingMessage.textContent = "";
            updateCart();
        };

        row.appendChild(title);
        row.appendChild(button);
        serviceList.appendChild(row);
    }
}

function updateButton(button, service) {
    if (service.added) {
        button.textContent = "Remove Now";
        button.className = "remove";
    } else {
        button.textContent = "Add Items";
        button.className = "";
    }
}

showMore.onclick = function () {
    if (visibleCount === 6) {
        visibleCount = services.length;
        showMore.textContent = "Show fewer services";
    } else {
        visibleCount = 6;
        showMore.textContent = "View all services";
        document.getElementById("services").scrollIntoView();
    }
    showServices();
};

// STEP 4. Har click ke baad total zero se dobara calculate karo.
function updateCart() {
    cart.textContent = "";
    amount = 0;
    orderDetails = "";

    for (let i = 0; i < services.length; i++) {
        let service = services[i];

        if (service.added) {
            let item = document.createElement("p");
            item.textContent = service.name + " (" + service.unit + ") — ₹" + service.price;
            cart.appendChild(item);

            amount = amount + service.price;
            orderDetails = orderDetails + item.textContent + "; ";
        }
    }

    if (orderDetails === "") {
        cart.textContent = "No items added yet";
    }
    total.textContent = "₹" + amount;
}

// Page khulte hi ye do functions pehli baar chalte hain.
showServices();
updateCart();

function clearCart() {
    for (let i = 0; i < services.length; i++) {
        services[i].added = false;
    }
    showServices();
    updateCart();
}

// STEP 5. Form submit hone par browser ko page reload karne se roko.
bookingForm.onsubmit = function (event) {
    event.preventDefault();

    if (orderDetails === "") {
        bookingMessage.textContent = "Please add a service first.";
        return;
    }

    let name = document.getElementById("fullName").value.trim();
    if (name === "") {
        bookingMessage.textContent = "Please enter your name.";
        return;
    }

    let order = {
        full_name: name,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        services: orderDetails,
        total: "₹" + amount
    };

    // sendRequest ka code email.js mein hai.
    sendRequest("booking", order);
};

newsletterForm.onsubmit = function (event) {
    event.preventDefault();

    let reader = {
        full_name: document.getElementById("readerName").value.trim(),
        email: document.getElementById("readerEmail").value
    };

    if (reader.full_name === "") {
        newsletterMessage.textContent = "Please enter your name.";
        return;
    }

    sendRequest("newsletter", reader);
};

