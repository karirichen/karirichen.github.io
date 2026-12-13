// Add new photo paths here. This also works when opening index.html directly.
(async function () {
const photoFiles = ['images/karina.jpg', 'images/k2.jpg'];

const album = document.querySelector('.avatar');
const current = album.querySelector('.avatar-current');
const next = album.querySelector('.avatar-next');
const page = album.querySelector('.avatar-page');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Skip files the browser cannot load, so one broken photo cannot stop the album.
const photos = (await Promise.all(
    photoFiles.map((url) => new Promise((resolve) => {
            const image = new Image();
            image.onload = () => resolve(url);
            image.onerror = () => resolve(null);
            image.src = url;
        }))
)).filter(Boolean);

let index = 0;
let nextIndex = 0;
const displayTime = 3000;

function showPhoto() {
    current.src = photos[index];
    // Pick any other photo: never repeat the current one immediately.
    nextIndex = photos.length > 1
        ? (index + 1 + Math.floor(Math.random() * (photos.length - 1))) % photos.length
        : index;
    next.src = photos[nextIndex];
}

function finishTurn() {
    index = nextIndex;
    showPhoto();
    album.classList.remove('is-turning');
    window.setTimeout(turn, displayTime);
}

function turn() {
    if (reduceMotion.matches) {
        finishTurn();
    } else {
        album.classList.add('is-turning');
        // Timers also finish a turn when a hidden tab pauses CSS animations.
        window.setTimeout(finishTurn, 1200);
    }
}

if (photos.length) {
    showPhoto();
    if (photos.length > 1) window.setTimeout(turn, displayTime);
}
})();
