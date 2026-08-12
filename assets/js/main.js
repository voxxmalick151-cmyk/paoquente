/**
 * PÃO QUENTE — MAIN APPLICATION JAVASCRIPT
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initCurrentYear();
  initSmoothScroll();
});

/**
 * Handle sticky header elevation on scroll
 */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.8)';
      header.style.backgroundColor = 'rgba(5, 5, 5, 0.96)';
    } else {
      header.style.boxShadow = 'none';
      header.style.backgroundColor = 'var(--bg-header)';
    }
  }, { passive: true });
}

/**
 * Dynamically set current year in footer copyright
 */
function initCurrentYear() {
  const yearElement = document.getElementById('copyright-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

/**
 * Enhanced smooth scrolling for internal anchor links
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 90;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}
