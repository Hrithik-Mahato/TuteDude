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

function sendRequest(type, data) {
    let template = newsletterTemplate;
    let message = newsletterMessage;

    if (type === "booking") {
        template = bookingTemplate;
        message = bookingMessage;
    }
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
    emailjs.send(serviceId, template, data, { publicKey: publicKey })
        .then(function () {
            setSending(false);
            finishRequest(type, false);
        })
        .catch(function () {
            setSending(false);
            message.textContent = "Could not send. Please try again.";
        });
}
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
            newsletterMessage.textContent = "This is for Demo only. No subscription was created.";
        } else {
            newsletterMessage.textContent = "Your newsletter request has been sent.";
        }
        newsletterForm.reset();
    }
}
