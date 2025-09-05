const slider = document.getElementById('slideshow-container');
const slides = document.querySelectorAll('#slideshow-container > div');
const prev = document.getElementById('prev');
const next = document.getElementById('next');

let index = 0;
const slidesToShow = 4;
const totalSlides = slides.length;

function updateSlider() {
    const offset = -(index * (100 / slidesToShow));
    slider.style.transform = `translateX(${offset}%)`;
}

next.addEventListener('click', () => {
    if (index < totalSlides - slidesToShow) {
        index++;
        updateSlider();
    }
});

prev.addEventListener('click', () => {
    if (index > 0) {
        index--;
        updateSlider();
    }
});
const emailInput = document.querySelector('.email-input');

emailInput.addEventListener('input', () => {
    // Remove emojis
    emailInput.value = emailInput.value.replace(
        /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF])/g,
        ''
    );
});
window.onload = function () {
    if (localStorage.getItem('.email-input') === "true") {
        document.getElementById('main').style.display = "none";
        document.getElementById("main-content").style.display = "block";
    }
};
const startBtn = document.querySelector('.start-btn');

startBtn.addEventListener('click', (e) => {
    e.preventDefault(); // Prevent default form submission
    const email = emailInput.value.trim();

    // Basic validation using regex
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (emailPattern.test(email)) {
        alert("Email confirmed: " + email);
        window.open('main site.html', '_blank'); // Replace with your target URL
    } else {
        alert("Please enter a valid email address without emojis.");
    }
});

