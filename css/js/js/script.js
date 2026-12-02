
// THEME TOGGLE
const themeToggle = document.getElementById("theme-toggle");

// Memeriksa tema yang tersimpan
const savedTheme = localStorage.getItem("theme");

// Mengaktifkan tema saat halaman dibuka
if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "🌙";
} else {
    document.body.classList.remove("light-mode");
    themeToggle.textContent = "☀️";
}

// Mengganti dan menyimpan tema
themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
    } else {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
    }

});


// EMAILJS INITIALIZATION
emailjs.init({
    publicKey: "Ne0quj2YfxaKRXYx0"
});

// CONTACT FORM
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        emailjs.sendForm(
            "service_vrpq1po",
            "template_tqw0b08",
            contactForm
        )
        .then(function() {
            alert("Pesan berhasil dikirim! Terima kasih.");
            contactForm.reset();
        })
        .catch(function(error) {
            console.error("Gagal mengirim pesan:", error);
            alert("Pesan gagal dikirim. Silakan coba lagi.");
        });
    });
}



