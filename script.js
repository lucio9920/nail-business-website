const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Open and close the mobile menu
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close the menu when a navigation link is clicked
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach((item) => {
    item.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Expandable Portfolio Gallery

const portfolioToggle = document.querySelector("#portfolio-toggle");
const portfolioMore = document.querySelector("#portfolio-more");

if (portfolioToggle && portfolioMore) {
    portfolioToggle.addEventListener("click", () => {
        const isExpanded =
            portfolioToggle.getAttribute("aria-expanded") === "true";

        portfolioMore.hidden = isExpanded;

        portfolioToggle.setAttribute("aria-expanded", String(!isExpanded));

        portfolioToggle.innerHTML = isExpanded
            ? 'Explore More Work <span aria-hidden="true">+</span>'
            : 'Show Less <span aria-hidden="true">−</span>';

        if (isExpanded) {
            portfolioToggle.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    });
}

// =========================
// PORTFOLIO LIGHTBOX
// =========================

const lightbox = document.querySelector("#portfolio-lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxCounter = document.querySelector("#lightbox-counter");

const lightboxClose = document.querySelector(".lightbox-close");
const lightboxPrev = document.querySelector(".lightbox-prev");
const lightboxNext = document.querySelector(".lightbox-next");

const portfolioImages = document.querySelectorAll(".portfolio-item img");

let activeImages = [];
let currentImageIndex = 0;
let lastFocusedImage = null;

// Display the selected photograph
function showLightboxImage(index) {
    currentImageIndex =
        (index + activeImages.length) % activeImages.length;

    const selectedImage = activeImages[currentImageIndex];

    lightboxImage.src = selectedImage.src;
    lightboxImage.alt = selectedImage.alt;

    lightboxCaption.textContent = selectedImage.alt;

    lightboxCounter.textContent =
        `${currentImageIndex + 1} / ${activeImages.length}`;
}

// Open the lightbox
function openLightbox(image) {
    activeImages = Array.from(portfolioImages).filter(
        img => !img.closest("[hidden]")
    );

    lastFocusedImage = image;

    showLightboxImage(activeImages.indexOf(image));

    lightbox.showModal();
    document.body.style.overflow = "hidden";
}

// Make every portfolio photograph interactive
portfolioImages.forEach(image => {
    image.setAttribute("tabindex", "0");
    image.setAttribute("role", "button");
    image.setAttribute("aria-haspopup", "dialog");

    image.addEventListener("click", () => {
        openLightbox(image);
    });

    image.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openLightbox(image);
        }
    });
});

// Previous photograph
lightboxPrev.addEventListener("click", () => {
    showLightboxImage(currentImageIndex - 1);
});

// Next photograph
lightboxNext.addEventListener("click", () => {
    showLightboxImage(currentImageIndex + 1);
});

// Close button
lightboxClose.addEventListener("click", () => {
    lightbox.close();
});

// Close when clicking outside the photograph
lightbox.addEventListener("click", event => {
    if (
        event.target === lightbox ||
        event.target === document.querySelector(".lightbox-content")
    ) {
        lightbox.close();
    }
});

// Keyboard navigation
lightbox.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
        event.preventDefault();
        showLightboxImage(currentImageIndex - 1);
    }

    if (event.key === "ArrowRight") {
        event.preventDefault();
        showLightboxImage(currentImageIndex + 1);
    }
});

// Restore normal scrolling when closed
lightbox.addEventListener("close", () => {
    document.body.style.overflow = "";

    if (lastFocusedImage) {
        lastFocusedImage.focus({ preventScroll: true });
    }
});