// Function to open Lightbox

function openLightbox(image) {

    let lightbox = document.getElementById("lightbox");

    let lightboxImage = document.getElementById("lightbox-img");

    // Get clicked image

    lightboxImage.src = image.src;

    // Display Lightbox

    lightbox.style.display = "flex";

}


// Function to close Lightbox

function closeLightbox() {

    let lightbox = document.getElementById("lightbox");

    lightbox.style.display = "none";

}


// Close Lightbox when clicking outside image

document.getElementById("lightbox").addEventListener("click", function(event) {

    if (event.target === this) {

        closeLightbox();

    }

});