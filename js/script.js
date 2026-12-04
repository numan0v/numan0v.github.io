
const images = [
    "images/aljabr.png",
    "images/aljabr1.png",
    "images/aljabr2.png",
    "images/aljabr3.png",
    "images/aljabr4.png"
];

let currentSlide = 0;

function changeSlide(direction) {

    currentSlide =
        (currentSlide + direction + images.length)
        % images.length;

    document.getElementById("aljabr-slide").src =
        images[currentSlide];

    document.getElementById("slide-counter").textContent =
        `${currentSlide + 1} / ${images.length}`;
}
