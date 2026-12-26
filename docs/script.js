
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
