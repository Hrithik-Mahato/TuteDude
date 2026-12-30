let services = [
    { name: "Wash & Fold",unit: "1 kg",price: 80,  added: false },
    { name: "Dry Cleaning", unit: "1 garment",price: 200, added: false },
    { name: "Steam Ironing", unit: "1 garment",price: 30,  added: false },
    { name: "Wash & Iron", unit: "1 kg", price: 120, added: false },
    { name: "Stain Removal",unit: "1 garment",  price: 100, added: false },
    { name: "Express Laundry",unit: "1 kg", price: 150, added: false },
    { name: "Saree Care",  unit: "1 saree",price: 250, added: false },
    { name: "Suit Cleaning", unit: "1 suit",price: 350, added: false },
];

let serviceList = document.getElementById("serviceList");
let showMore = document.getElementById("showMore");
let cart = document.getElementById("cart");
let total = document.getElementById("total");
let bookingForm = document.getElementById("bookingForm");
let bookingMessage = document.getElementById("bookingMessage");
let newsletterForm = document.getElementById("newsletterForm");
let newsletterMessage = document.getElementById("newsletterMessage");

let visibleCount = 5;
let amount = 0;
let orderDetails = "";
let sending = false;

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

        button.onclick = function () {
            if (sending) return;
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
    if (visibleCount === 5) {
        visibleCount = services.length;
        showMore.textContent = "Show fewer services";
    } else {
        visibleCount = 5;
        showMore.textContent = "View all services";
        document.getElementById("services").scrollIntoView();
    }
    showServices();
};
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
    }if (orderDetails === "") {
        cart.textContent = "No items added yet";}
    total.textContent = "₹" + amount;
}
showServices();
updateCart();

function clearCart() {
    for (let i = 0; i < services.length; i++) {
        services[i].added = false;
    }
    showServices();
    updateCart();
}showServices();
updateCart();

function clearCart() {
    for (let i = 0; i < services.length; i++) {
        services[i].added = false;
    }
    showServices();
    updateCart();
}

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