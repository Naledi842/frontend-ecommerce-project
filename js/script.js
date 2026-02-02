/* ---------- AUTH NAVIGATION ---------- */
function goToLogin(event) {
    event.preventDefault();
    window.location.href = "login.html";
}

function goToHome(event) {
    event.preventDefault();
    window.location.href = "home.html";
}

/* ---------- SLIDE MENU ---------- */
let menuOpen = false;

function toggleMenu() {
    const menu = document.getElementById("sideMenu");
    const overlay = document.getElementById("overlay");
    if (!menu || !overlay) return;

    if (!menuOpen) {
        menu.style.left = "0";
        overlay.style.display = "block";
        menuOpen = true;
    } else {
        menu.style.left = "-220px";
        overlay.style.display = "none";
        menuOpen = false;
    }
}

/* ---------- IMAGE SLIDER ---------- */
const slider = document.getElementById("sliderImage");

if (slider) {
    let images = [
        "images/wig1.jpg",
        "images/wig2.jpg",
        "images/wig3.jpg"
    ];

    let currentIndex = 0;

    setInterval(() => {
        currentIndex = (currentIndex + 1) % images.length;
        slider.src = images[currentIndex];
    }, 3000);
}
