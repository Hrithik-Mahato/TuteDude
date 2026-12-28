// 1. Fill only the box that the user clicks.
const boxes = document.querySelectorAll(".box");

boxes.forEach(function (box) {
    box.addEventListener("click", function () {
        const color = box.dataset.color;
        box.style.backgroundColor = color;
        box.classList.add("filled");

        // Keep the text readable on each background.
        if (color === "blue" || color === "green") {
            box.style.color = "white";
        } else {
            box.style.color = "black";
        }
    });
});

// 2. Clicking Greet Me or pressing Enter submits the form.
const form = document.getElementById("greet-form");
const nameInput = document.getElementById("name");
const greeting = document.getElementById("greeting");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // Keep the page from reloading.
    const name = nameInput.value.trim();

    if (name === "") {
        greeting.textContent = "Hello";
    } else {
        greeting.textContent = "Hello, " + name;
    }
});
