
// Select menu elements
const menu = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

// Toggle mobile navigation
menu.addEventListener('click', () => {

    // Open or close the navigation
    navbar.classList.toggle('active');

    // Check whether the menu is open
    const isOpen = navbar.classList.contains('active');

    // Update accessibility attribute
    menu.setAttribute('aria-expanded', isOpen);

    // Change hamburger icon to X and vice versa
    menu.querySelector('i').classList.toggle('bx-menu');
    menu.querySelector('i').classList.toggle('bx-x');

});

// Close navigation when clicking a link
document.querySelectorAll('.navbar a').forEach(link => {

    link.addEventListener('click', () => {

        navbar.classList.remove('active');

        menu.setAttribute('aria-expanded', 'false');

        menu.querySelector('i').classList.remove('bx-x');
        menu.querySelector('i').classList.add('bx-menu');

    });

});

// Background image sizing
const backgroundImage = document.querySelector('.image-frame img');
const imageFrame = document.querySelector('.image-frame');

function resizeBackground() {

    if (!backgroundImage.complete ||
        !backgroundImage.naturalWidth) {
        return;
    }

    const imageRatio =
        backgroundImage.naturalWidth /
        backgroundImage.naturalHeight;

    const screenRatio =
        window.innerWidth /
        window.innerHeight;

    let width;
    let height;

    // Calculate dimensions using object-fit: contain
    if (imageRatio > screenRatio) {
        width = window.innerWidth;
        height = width / imageRatio;
    } else {
        height = window.innerHeight;
        width = height * imageRatio;
    }

    // Apply calculated dimensions
    imageFrame.style.width = `${width}px`;
    imageFrame.style.height = `${height}px`;
}

// Update when image loads
backgroundImage.addEventListener('load', resizeBackground);

// Update when window dimensions change
window.addEventListener('resize', resizeBackground);

// Initial calculation
resizeBackground();
