const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const mobileLinks = document.querySelectorAll('.mobile-nav a');
let menuOpen = false;

function toggleMobileMenu() {
  menuOpen = !menuOpen;
  mobileNav.style.display = menuOpen ? 'flex' : 'none';
}

function closeMobileMenu() {
  menuOpen = false;
  mobileNav.style.display = 'none';
}

hamburger?.addEventListener('click', toggleMobileMenu);
mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

window.addEventListener('resize', () => {
  if (window.innerWidth > 900) closeMobileMenu();
});

export { closeMobileMenu };
