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
const typingDelay = 80;
const erasingDelay = 40;
const newWordDelay = 1800;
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
    setTimeout(type, 300);
  } else {
    setTimeout(type, isDeleting ? erasingDelay : typingDelay);
  }
}

// ==========================================
// Smooth Sliding Scroll (Hardware Accelerated)
// ==========================================
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();

        const navbar = document.getElementById("navbar");
        const navHeight = navbar ? navbar.offsetHeight : 70;
        const targetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight - 10;

        window.scrollTo({
          top: targetTop,
          behavior: "smooth"
        });

        // Close mobile menu if open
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
// High Performance Navbar Scroll (Passive)
// ==========================================
function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  let ticking = false;

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        if (window.pageYOffset > 30) {
          navbar.classList.add("scrolled");
        } else {
          navbar.classList.remove("scrolled");
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ==========================================
// Contact Form Submission Handler (Direct to Email)
// ==========================================
function initContactForm() {
  const contactForm = document.getElementById("contact-form");
  const submitBtn = document.getElementById("submit-btn");
  const btnText = document.getElementById("btn-text");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const emailEndpoint = contactForm.getAttribute("action");
      if (emailEndpoint.includes("EMAIL_KAMU@gmail.com")) {
        alert("Silakan ganti 'EMAIL_KAMU@gmail.com' pada file index.html baris 203 dengan email Anda!");
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (btnText) btnText.textContent = "Mengirim...";
      if (formStatus) formStatus.style.display = "none";

      try {
        const formData = new FormData(contactForm);
        const response = await fetch(emailEndpoint, {
          method: "POST",
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          if (formStatus) {
            formStatus.style.display = "block";
            formStatus.style.color = "#10B981";
            formStatus.textContent = "✓ Pesan berhasil dikirim langsung ke email!";
          }
          contactForm.reset();
        } else {
          throw new Error("Gagal mengirim pesan");
        }
      } catch (err) {
        if (formStatus) {
          formStatus.style.display = "block";
          formStatus.style.color = "#EF4444";
          formStatus.textContent = "Gagal mengirim pesan. Silakan coba lagi nanti.";
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (btnText) btnText.textContent = "Kirim Pesan";
      }
    });
  }
}

// ==========================================
// Initialize Everything on DOM Ready
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  if (words.length) setTimeout(type, 300);
  initSmoothScroll();
  initMobileMenu();
  initNavbarScroll();
  initContactForm();
});
