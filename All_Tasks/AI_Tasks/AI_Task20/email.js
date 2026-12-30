// STEP 6. EmailJS settings. Ye values blank ho toh demo chalega.
// Public Key hi use karo. Password ya Private Key yahan mat likho.
let publicKey = "";
let serviceId = "";
let bookingTemplate = "";
let newsletterTemplate = "";

if (!publicKey || !serviceId || !bookingTemplate) {
    document.getElementById("bookingMode").textContent = "Demo mode. Pickup and email are disabled.";
}
if (!publicKey || !serviceId || !newsletterTemplate) {
    document.getElementById("newsletterMode").textContent = "Demo mode. No subscription will be sent.";
}

// script.js se form ka type aur uska data milta hai.
function sendRequest(type, data) {
    let template = newsletterTemplate;
    let message = newsletterMessage;

    if (type === "booking") {
        template = bookingTemplate;
        message = bookingMessage;
    }

    // Demo ke liye internet ya EmailJS account ki zaroorat nahi hai.
    if (!publicKey || !serviceId || !template) {
        finishRequest(type, true);
        return;
    }

    if (!window.emailjs) {
        message.textContent = "EmailJS has not loaded. Check your connection and retry.";
        return;
    }

    setSending(true);
    message.textContent = "Sending…";

    // send() ek Promise deta hai. Result baad mein milta hai.
    emailjs.send(serviceId, template, data, { publicKey: publicKey })
        .then(function () {
            // Request accept hui. Ab form clear kar sakte hain.
            setSending(false);
            finishRequest(type, false);
        })
        .catch(function () {
            // Request fail hui. Cart aur form ko rehne do.
            setSending(false);
            message.textContent = "Could not send. Please try again.";
        });
}

// Ek baar mein ek hi request bhejo.
function setSending(value) {
    sending = value;
    document.getElementById("bookButton").disabled = value;
    document.getElementById("subscribeButton").disabled = value;
}

function finishRequest(type, demo) {
    if (type === "booking") {
        bookingMessage.textContent = "Thank you For Booking the Service We will get back to you soon!";
        bookingForm.reset();
        clearCart();
    } else {
        if (demo) {
            newsletterMessage.textContent = "Demo only. No subscription was created.";
        } else {
            newsletterMessage.textContent = "Your newsletter request has been sent.";
        }
        newsletterForm.reset();
    }
}
