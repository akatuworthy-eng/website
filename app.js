const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('#primary-navigation');

if (menu && menuLinks) {
    menu.addEventListener('click', () => {
        const isOpen = menuLinks.classList.toggle('active');

        menu.classList.toggle('is-active', isOpen);
        menu.setAttribute('aria-expanded', String(isOpen));
        menu.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation menu' : 'Open navigation menu'
        );
    });
}