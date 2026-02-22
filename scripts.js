function orderNow(productName, price) {
    const phoneNumber = "919347158032"; // Replace with your WhatsApp number

    const message = `Hello, I want to order:\n\nProduct: ${productName}\nPrice: ₹${price}\n\nPlease share payment details.`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
}
