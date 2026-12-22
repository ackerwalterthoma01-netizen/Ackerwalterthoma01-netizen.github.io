// Find all gallery images
const galleryImages = document.querySelectorAll(".gallery-image");

// Find the image enlargement window
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");

// Find the close button
const closeButton = document.getElementById("close-lightbox");

// Open the enlarged image
function openLightbox(image) {
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    // Get the project title
    const projectCard = image.closest(".project-card");
    const projectTitle = projectCard.querySelector("h3");

    lightboxCaption.textContent = projectTitle.textContent;

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    closeButton.focus();
}

// Close the enlarged image
function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    lightboxImage.src = "";
}

// Make every gallery image clickable
galleryImages.forEach(function(image) {
    image.addEventListener("click", function() {
        openLightbox(image);
    });

    // Allow keyboard users to enlarge images
    image.addEventListener("keydown", function(event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openLightbox(image);
        }
    });
});

// Close using the X button
closeButton.addEventListener("click", closeLightbox);

// Close when clicking the dark background
lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Close using the Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && lightbox.classList.contains("active")) {
        closeLightbox();
    }
});