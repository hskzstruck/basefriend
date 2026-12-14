const siteHeader = document.querySelector('.site-header');
const menuToggle = siteHeader?.querySelector('.site-menu-toggle');
const siteNav = siteHeader?.querySelector('.site-nav');

if (menuToggle && siteNav) {
  const mobileMenu = window.matchMedia('(max-width: 600px)');

  const setMenuOpen = (open) => {
    const isOpen = open && mobileMenu.matches;
    siteHeader.classList.toggle('is-menu-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  };

  menuToggle.addEventListener('click', () => {
    setMenuOpen(!siteHeader.classList.contains('is-menu-open'));
  });

  siteNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  document.addEventListener('pointerdown', (event) => {
    if (!siteHeader.contains(event.target)) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !siteHeader.classList.contains('is-menu-open')) return;
    setMenuOpen(false);
    menuToggle.focus();
  });

  window.addEventListener('scroll', () => {
    if (siteHeader.classList.contains('is-menu-open')) setMenuOpen(false);
  }, { passive: true });
  mobileMenu.addEventListener('change', () => setMenuOpen(false));
}
