document.addEventListener('DOMContentLoaded', () => {
  // Smooth scrolling for nav links
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      window.scrollTo({
        top: targetSection.offsetTop - 80, // Adjust for fixed header
        behavior: 'smooth'
      });
    });
  });

  // Sticky header functionalit
  // Slider functionality
  const slides = document.querySelector('.slides');
  const slideElements = document.querySelectorAll('.slide');
  const prevButton = document.querySelector('.prev');
  const nextButton = document.querySelector('.next');
  let currentSlide = 0;

  const showSlide = (index) => {
    if (index >= slideElements.length) {
      currentSlide = 0;
    } else if (index < 0) {
      currentSlide = slideElements.length - 1;
    } else {
      currentSlide = index;
    }
    slides.style.transform = `translateX(-${currentSlide * 100}%)`;
  };

  prevButton.addEventListener('click', () => {
    showSlide(currentSlide - 1);
  });

  nextButton.addEventListener('click', () => {
    showSlide(currentSlide + 1);
  });
});
///////
const navlinks = document.querySelectorAll('.nav-link');
navlinks.forEach(link => {
  e.preventDefault();
})

const targerId = link.getAttribute('href').substring(1);
const targetSection = document.getElementById(targetId);

window.scrollTo({
  top: targetSection.offsettop - 80,
  behaviour: 'smooth'
});

const slide = documents.querySelector('.slides');
const slideelements = document.querySelectorAll('.slide');
const prevButton = document.querySelector('.prev');
const nextbuttons = document.querySelector('.prev');
let currentSlide = 0;

const showSlide = (index) => {
  if (index >= slideElements.length) {
    currentslide = 0;
  } else if (index < 0) {
    currentslide = slideelements.length - 1;
  } else {
    currentslide = index;
  }
  
  slides.style.transform = 'translatex(-${currentslide * 100}'
}

prevButton.addEventListener('click', () => {
  showSlide(currentslide - 1);
});

nextbuttons.addEventListener('click', () => {
  showSlide(currentslide + 1);
});

<div class="slider-container">
  <button class="prev"><</button>
  <div class="slides">
    <div class="Slide 1">
      <div class="slid"
    </div>
  </div>
</div>