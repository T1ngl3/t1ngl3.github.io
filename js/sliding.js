// ==========================================
// BACKGROUND IMAGE SIZING
// ==========================================

const backgroundImage = document.querySelector('.main-image');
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
// IMAGE LOADING
// ==========================================

if (backgroundImage.complete && backgroundImage.naturalWidth) {

    resizeBackground();

} else {

    backgroundImage.addEventListener('load', resizeBackground, {
        once: true
    });

}


// ==========================================
// WINDOW RESIZING
// ==========================================

window.addEventListener('resize', resizeBackground);


// ==========================================
// DRAGGABLE IMAGES
// ==========================================

const draggableImages = document.querySelectorAll('.draggable');

draggableImages.forEach(image => {

    let startX = 0;
    let startY = 0;

    let initialLeft = 0;
    let initialTop = 0;

    let isDragging = false;


    // ======================================
    // POINTER DOWN
    // ======================================

    image.addEventListener('pointerdown', function(event) {

        event.preventDefault();

        isDragging = true;

        // Remember pointer position
        startX = event.clientX;
        startY = event.clientY;

        // Remember image position
        initialLeft = image.offsetLeft;
        initialTop = image.offsetTop;

        // Bring selected image to front
        image.style.zIndex = 100;

        // Capture pointer for reliable dragging
        image.setPointerCapture(event.pointerId);

    });


    // ======================================
    // POINTER MOVE
    // ======================================

    image.addEventListener('pointermove', function(event) {

        if (!isDragging) {
            return;
        }

        // Calculate movement
        const deltaX = event.clientX - startX;
        const deltaY = event.clientY - startY;

        // Apply new position
        image.style.left = `${initialLeft + deltaX}px`;
        image.style.top = `${initialTop + deltaY}px`;

    });


    // ======================================
    // POINTER UP
    // ======================================

    function stopDragging() {

        if (!isDragging) {
            return;
        }

        isDragging = false;

        image.style.zIndex = 0;

    }

    image.addEventListener('pointerup', stopDragging);

    image.addEventListener('pointercancel', stopDragging);

});