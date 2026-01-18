function toggleMenu() {
  let menu = document.getElementById("menu");
  menu.classList.toggle("active");
}

// Close menu when a link is clicked
document.querySelectorAll("#menu a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("menu").classList.remove("active");
  });
});

// Smooth scroll behavior for navigation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.animation = "fadeInUp 0.8s ease-out";
    }
  });
}, observerOptions);

document.querySelectorAll("section, .card, .project").forEach((el) => {
  observer.observe(el);
});

// CAROUSEL FUNCTIONALITY
function getCurrentSlideIndex(btn) {
  const carousel = btn.closest(".carousel");
  const slides = carousel.querySelectorAll(".carousel-slide");
  for (let i = 0; i < slides.length; i++) {
    if (slides[i].classList.contains("active")) {
      return i;
    }
  }
  return 0;
}

function showSlide(carousel, index) {
  const slides = carousel.querySelectorAll(".carousel-slide");
  const dots = carousel.querySelectorAll(".dot");

  if (index >= slides.length) {
    index = 0;
  } else if (index < 0) {
    index = slides.length - 1;
  }

  slides.forEach((slide) => slide.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  slides[index].classList.add("active");
  dots[index].classList.add("active");
}

function nextSlide(btn) {
  const carousel = btn.closest(".carousel");
  const currentIndex = getCurrentSlideIndex(btn);
  showSlide(carousel, currentIndex + 1);
}

function prevSlide(btn) {
  const carousel = btn.closest(".carousel");
  const currentIndex = getCurrentSlideIndex(btn);
  showSlide(carousel, currentIndex - 1);
}

function goToSlide(dot, index) {
  const carousel = dot.closest(".carousel");
  showSlide(carousel, index);
}
