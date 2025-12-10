// Button Alert

const ctaButton = document.getElementById('ctaButton');
ctaButton.addEventListener('click', function () {
    alert('Welcome to my website!');
});



// Mobile Navbar Toggle

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', function () {
    navLinks.classList.toggle('active');
});



// Card Sliding

const cardsContainer = document.getElementById('cardsContainer');
const scrollLeft = document.getElementById('scrollLeft');
const scrollRight = document.getElementById('scrollRight');

scrollLeft.addEventListener('click', function () {
    cardsContainer.scrollBy({
        left: -300,
        behavior: 'smooth'
    });
});

scrollRight.addEventListener('click', function () {
    cardsContainer.scrollBy({
        left: 300,
        behavior: 'smooth'
    });
});



// Carousel Functionality


let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const totalSlides = slides.length;

// Correct button IDs
const prevButton = document.getElementById('carouselLeft');
const nextButton = document.getElementById('carouselRight');

// Dots container
const dotsContainer = document.getElementById('carouselDots');
let dots = [];

// Create Dots Dynamically
for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.classList.add('dots');

    if (i === 0) dot.classList.add('active');

    dot.addEventListener('click', () => showSlide(i));

    dotsContainer.appendChild(dot);
    dots.push(dot);
}

// Update Slides + Dots
function updateSlides() {
    slides.forEach((slide, index) => {
        slide.style.opacity = '0';
        slide.style.transform = 'scale(0.9)';
        slide.classList.remove('active');
    });

    slides[currentSlide].style.opacity = '1';
    slides[currentSlide].style.transform = 'scale(1)';
    slides[currentSlide].classList.add('active');

    dots.forEach(dot => dot.classList.remove('active'));
    dots[currentSlide].classList.add('active');
}

// Show Slide by Index
function showSlide(index) {
    currentSlide = index;
    updateSlides();
}

// Next / Previous Controls
nextButton.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlides();
});

prevButton.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlides();
});

// Initialize First Slide Properly
updateSlides();
