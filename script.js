/* =========================================================
   SHREEJI BOUTIQUE — site settings
   Replace the sample details below before publishing.
   WhatsApp number must include country code, digits only.
   Example for India: 919876543210
   ========================================================= */
const SITE_CONFIG = {
  whatsappNumber: "919XXXXXXXXX",
  phoneDisplay: "+91 XXXXX XXXXX",
  address: "Your boutique address, Anand, Gujarat",
  hours: "Mon – Sat · 10:00 AM – 8:00 PM",
  instagramUrl: "https://www.instagram.com/your-instagram/"
};

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  // Mobile navigation
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });

  // Apply business details in one place
  document.querySelectorAll("[data-phone-display]").forEach(el => el.textContent = SITE_CONFIG.phoneDisplay);
  document.querySelectorAll("[data-address-display]").forEach(el => el.textContent = SITE_CONFIG.address);
  document.querySelectorAll("[data-hours-display]").forEach(el => el.textContent = SITE_CONFIG.hours);
  document.querySelectorAll("[data-instagram]").forEach(el => el.href = SITE_CONFIG.instagramUrl);

  const whatsappUrl = () => {
    const number = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
    return `https://wa.me/${number}`;
  };
  document.querySelectorAll("[data-whatsapp]").forEach(link => {
    link.href = whatsappUrl();
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  // Enquiry form: opens WhatsApp with the visitor's message.
  const form = document.querySelector("#contact-form");
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      "Hello Shreeji Boutique!",
      "",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Email: ${data.get("email") || "Not provided"}`,
      `Enquiry: ${data.get("message")}`
    ].join("\n");

    const number = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
    if (!number || number.includes("X")) {
      form.querySelector(".form-status").textContent =
        "Please configure the WhatsApp number in script.js before using the enquiry form.";
      return;
    }
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    form.querySelector(".form-status").textContent = "Your enquiry is ready to send in WhatsApp.";
  });

  // Scroll reveal, with graceful fallback for reduced motion / older browsers.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Back-to-top visibility
  const backToTop = document.querySelector(".back-to-top");
  const updateBackToTop = () => backToTop.classList.toggle("visible", window.scrollY > 500);
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();

  // Accessible image lightbox
  const galleryButtons = [...document.querySelectorAll("[data-gallery]")];
  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = lightbox.querySelector("img");
  const count = lightbox.querySelector(".lightbox-count");
  let activeImage = 0;
  let previousFocus = null;

  const showImage = index => {
    activeImage = (index + galleryButtons.length) % galleryButtons.length;
    const image = galleryButtons[activeImage].querySelector("img");
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    count.textContent = `${String(activeImage + 1).padStart(2, "0")} / ${String(galleryButtons.length).padStart(2, "0")}`;
  };
  const openLightbox = index => {
    previousFocus = document.activeElement;
    showImage(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightbox.querySelector(".lightbox-close").focus();
  };
  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (previousFocus) previousFocus.focus();
  };
  galleryButtons.forEach((button, index) => button.addEventListener("click", () => openLightbox(index)));
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showImage(activeImage - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => showImage(activeImage + 1));
  lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showImage(activeImage - 1);
    if (event.key === "ArrowRight") showImage(activeImage + 1);
  });

  document.querySelector("#year").textContent = new Date().getFullYear();
});
