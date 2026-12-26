
// ==========================================
// Background image sizing
// ==========================================

const backgroundImage = document.querySelector('.image-frame img');
const imageFrame = document.querySelector('.image-frame');


function resizeBackground() {

    // Make sure the image has loaded
    if (!backgroundImage.naturalWidth) {
        return;
    }

    // Original image aspect ratio
    const imageRatio =
        backgroundImage.naturalWidth /
        backgroundImage.naturalHeight;

    // Available viewport dimensions
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    const screenRatio = screenWidth / screenHeight;

    let width;
    let height;

    // Scale image without cropping
    if (imageRatio > screenRatio) {

        width = screenWidth;
        height = width / imageRatio;

    } else {

        height = screenHeight;
        width = height * imageRatio;

    }

    // Apply dimensions to image frame
    imageFrame.style.width = `${width}px`;
    imageFrame.style.height = `${height}px`;
}


// ==========================================
// Image loading
// ==========================================

if (backgroundImage.complete && backgroundImage.naturalWidth) {

    resizeBackground();

} else {

    backgroundImage.addEventListener('load', resizeBackground, {
        once: true
    });

}


// ==========================================
// Window resizing
// ==========================================

window.addEventListener('resize', resizeBackground);
