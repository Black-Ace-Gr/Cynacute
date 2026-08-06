document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const whatsapp = document.getElementById("whatsapp").value;
    const country = document.getElementById("country").value;
    const destination = document.getElementById("destination").value;
    const travellers = document.getElementById("travellers").value;
    const budget = document.getElementById("budget").value;
    const requests = document.getElementById("requests").value;

    const message =
`Hello Cynacute,
Name: ${name}
Email: ${email}

Safari Details:
WhatsApp Number: ${whatsapp}
Country: ${country}
Destination: ${destination}
Number of travellers: ${travellers}
My Budget: ${budget}
Special requests: ${requests}
`
    ;

    const whatsappURL =
        `https://wa.me/254110381991?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener, noreferrer");
})
;
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");

    menuToggle.textContent =
        nav.classList.contains("active") ? "✕" : "☰";
});
document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});