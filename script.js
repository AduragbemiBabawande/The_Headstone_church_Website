const navBar = document.getElementById("navbar"); // For scroll behavior
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section");
const hamburger = document.getElementById("hamburger");
const navContainer = document.querySelector(".nav-container");
const closeNav = document.getElementById("closeNav");
window.addEventListener("scroll", () => {
  const fromTop = window.scrollY + 150;

  if (window.scrollY > 50) {
    navBar.classList.add("sticky");
  } else {
    navBar.classList.remove("sticky");
  }

  let current = "home";
  sections.forEach(section => {
    if (
      fromTop >= section.offsetTop &&
      fromTop < section.offsetTop + section.offsetHeight
    ) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    preloader.classList.add("loaded");
  }, 1200);
});

document.getElementById("year").textContent = new Date().getFullYear();

// ✅ Hamburger Toggle Logic
hamburger.addEventListener("click", () => {
  navContainer.classList.add("open");
});

closeNav.addEventListener("click", () => {
  navContainer.classList.remove("open");
});

// Sticky logic only for desktop
window.addEventListener("scroll", () => {
  const fromTop = window.scrollY + 150;

  if (window.innerWidth > 768) {
    if (window.scrollY > 50) {
      navBar.classList.add("sticky");
    } else {
      navBar.classList.remove("sticky");
    }
  } else {
    navBar.classList.remove("sticky");
  }

  let current = "home";
  sections.forEach(section => {
    if (
      fromTop >= section.offsetTop &&
      fromTop < section.offsetTop + section.offsetHeight
    ) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});
