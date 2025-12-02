// Preloader
// preloader

document.addEventListener("DOMContentLoaded", function () {
  const preloader = document.getElementById("preloader");
  const content = document.querySelector(".content");
  const progress = document.getElementById("progress");
  const loadingText = document.querySelector(".loading-text");

  // Simulate loading progress
  let width = 0;
  const interval = setInterval(() => {
    if (width >= 100) {
      clearInterval(interval);
      loadingText.textContent = "READY";

      setTimeout(() => {
        // Hide preloader with transform
        preloader.classList.add("preloader-done");

        // Show content
        content.style.display = "block";

        // Trigger reflow
        void content.offsetWidth;

        // Fade in content
        content.style.opacity = "1";

        // Remove preloader after animation
        setTimeout(() => {
          preloader.style.display = "none";
        }, 800);
      }, 600);
    } else {
      width += Math.floor(Math.random() * 5) + 1;
      width = Math.min(width, 100);
      progress.style.width = width + "%";

      if (width > 80) {
        loadingText.textContent = "ALMOST THERE";
      } else if (width > 50) {
        loadingText.innerHTML = "KONIG GUARD BUREAU";
      }
    }
  }, 100);
});

// Mobile Menu Toggle

const hamburger = document.getElementById("hamburger-menu");
const cross = document.getElementById("hamburger-cross");
const mobileMenu = document.getElementById("mobile-menu");

hamburger.addEventListener("click", () => {
  mobileMenu.style.display = "flex";
  setTimeout(() => {
    mobileMenu.style.transform = "translateX(0%)";
  }, 50);
});

cross.addEventListener("click", () => {
  mobileMenu.style.transform = "translateX(-100%)";
  setTimeout(() => {
    mobileMenu.style.display = "none";
  }, 300);
});

// Submenu toggle (mobile)
const submenuParents = document.querySelectorAll(".has-submenu");

submenuParents.forEach((parent) => {
  parent.addEventListener("click", () => {
    if (window.innerWidth <= 770) {
      parent.classList.toggle("open");
      const submenu = parent.querySelector(".submenu");
      submenu.classList.toggle("mobile-open");
    }
  });
});

const nestedMenus = document.querySelectorAll(".submenu.nested");

nestedMenus.forEach((menu) => {
  let parent = menu.closest(".has-submenu");

  parent.addEventListener("mouseenter", () => {
    const bounds = menu.getBoundingClientRect();

    // If menu overflows screen width → flip direction
    if (bounds.right > window.innerWidth) {
      parent.classList.add("right-align");
    } else {
      parent.classList.remove("right-align");
    }
  });
});
