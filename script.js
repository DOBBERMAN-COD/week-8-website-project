const containers = document.querySelectorAll("[class^='portfolio-picture']");

containers.forEach((container) => {
  const img = container.querySelector("img");
  const overlay = container.querySelector(".overlay");

  container.addEventListener("mouseenter", () => {
    img.style.transform = "scale(0.95)";
    overlay.style.opacity = "1";

    // Hide overlay after 500ms
    setTimeout(() => {
      overlay.style.opacity = "0";
    }, 500);
  });

  container.addEventListener("mouseleave", () => {
    img.style.transform = "scale(1)";
    overlay.style.opacity = "0";
  });
});

// Smooth scrolling for navbar links
const navLinks = document.querySelectorAll(".navbar-links a");

navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});
