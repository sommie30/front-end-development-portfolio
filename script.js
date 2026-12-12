// Welcome message
console.log("Welcome to my portfolio website!");

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Contact button message
const contactSection = document.querySelector('#contact');

if (contactSection) {
    contactSection.addEventListener('mouseenter', function() {
        console.log("Someone is viewing the contact section!");
    });
}
// Change background colour when button is clicked
const changeColorBtn = document.getElementById("changeColorBtn");

changeColorBtn.addEventListener("click", function() {
    document.getElementById("home").style.background =
        "linear-gradient(135deg, #581c87, #2563eb)";
});