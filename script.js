// ==========================================
// Typing Effect for Hero Subtitle
// ==========================================
const words = [
  "Cyber Security Enthusiast",
  "Python & Web Developer",
  "Web Defense & Security",
  "IT Club Member"
];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingDelay = 90;
const erasingDelay = 50;
const newWordDelay = 1600;
const typingElement = document.getElementById("typing-text");

function type() {
  if (!typingElement) return;

  const currentWord = words[wordIndex];
  
  if (isDeleting) {
    typingElement.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingElement.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;
    setTimeout(type, newWordDelay);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(type, 400);
  } else {
    setTimeout(type, isDeleting ? erasingDelay : typingDelay);
  }
}

// ==========================================
// Custom Butter-Smooth Sliding Scroll Animation
// ==========================================
function customSmoothScroll(targetY, duration = 800) {
  const startY = window.pageYOffset || document.documentElement.scrollTop;
  const distance = targetY - startY;
  let startTime = null;

  // Easing function: Ease-in-out cubic (mulus dan berakselerasi halus)
  function easeInOutCubic(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return (c / 2) * t * t * t + b;
    t -= 2;
    return (c / 2) * (t * t * t + 2) + b;
  }

  function step(currentTime) {
    if (!startTime) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);
    const scrollPos = easeInOutCubic(timeElapsed, startY, distance, duration);

    window.scrollTo(0, scrollPos);

    if (timeElapsed < duration) {
      window.requestAnimationFrame(step);
    } else {
      window.scrollTo(0, targetY);
    }
  }

  window.requestAnimationFrame(step);
}

function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();

        // Hitung posisi dengan offset navbar tetap
        const navbar = document.getElementById("navbar");
        const navHeight = navbar ? navbar.offsetHeight : 70;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navHeight - 15;

        // Jalankan animasi slide halus
        customSmoothScroll(Math.max(0, offsetPosition), 750);

        // Tutup menu mobile jika sedang terbuka
        const navMenu = document.getElementById("nav-menu");
        const navToggle = document.getElementById("nav-toggle");
        if (navMenu && navMenu.classList.contains("active")) {
          navMenu.classList.remove("active");
          if (navToggle) {
            const icon = navToggle.querySelector("i");
            if (icon) {
              icon.classList.remove("fa-xmark");
              icon.classList.add("fa-bars");
            }
          }
        }
      }
    });
  });
}

// ==========================================
// Mobile Menu Toggle & Backdrop
// ==========================================
function initMobileMenu() {
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      navMenu.classList.toggle("active");
      
      const icon = navToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
      }
    });

    // Tutup saat klik di luar menu
    document.addEventListener("click", (e) => {
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target) && navMenu.classList.contains("active")) {
        navMenu.classList.remove("active");
        const icon = navToggle.querySelector("i");
        if (icon) {
          icon.classList.remove("fa-xmark");
          icon.classList.add("fa-bars");
        }
      }
    });
  }
}

// ==========================================
// Navbar Scroll Shadow Effect
// ==========================================
function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      navbar.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.5)";
      navbar.style.background = "rgba(11, 15, 25, 0.95)";
    } else {
      navbar.style.boxShadow = "none";
      navbar.style.background = "rgba(11, 15, 25, 0.85)";
    }
  });
}

// ==========================================
// Contact Form Submission Handler
// ==========================================
function initContactForm() {
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("name")?.value || "";
      const email = document.getElementById("email")?.value || "";
      const message = document.getElementById("message")?.value || "";

      alert(`Terima kasih, ${name}!\n\nPesan Anda berhasil dikirim.\n(Anda dapat menghubungkan form ini ke Formspree atau WhatsApp secara langsung)`);
      
      contactForm.reset();
    });
  }
}

// ==========================================
// Initialize Everything on DOM Ready
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  if (words.length) setTimeout(type, 400);
  initSmoothScroll();
  initMobileMenu();
  initNavbarScroll();
  initContactForm();
});
