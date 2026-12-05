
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

const propharmImages = [
    "images/propharm.png",
    "images/propharm1.png",
    "images/propharm2.png",
    "images/propharm3.png",
    "images/propharm4.png"
];

let propharmIndex = 0;

function changePropharmSlide(direction) {
    propharmIndex += direction;

    if (propharmIndex >= propharmImages.length) {
        propharmIndex = 0;
    }

    if (propharmIndex < 0) {
        propharmIndex = propharmImages.length - 1;
    }

    document.getElementById("propharm-slide").src =
        propharmImages[propharmIndex];

    document.getElementById("propharm-counter").textContent =
        `${propharmIndex + 1} / ${propharmImages.length}`;
}