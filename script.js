const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-button');
const siteNav = document.querySelector('.site-nav');
const navLinks = [...document.querySelectorAll('.site-nav a')];
const internalLinks = [...document.querySelectorAll('a[href^="#"]:not(.skip-link)')];
const introScreen = document.querySelector('.intro-screen');
const introSkipButton = document.querySelector('.intro-skip');
const portraitImage = document.querySelector('.portrait-image');

if (portraitImage) {
  const portraitOptions = [
    'assets/yesubabu-portrait-white-shirt.jpeg',
    'assets/yesubabu-portrait-black-shirt.jpeg',
  ];
  portraitImage.src = portraitOptions[Math.floor(Math.random() * portraitOptions.length)];
}

if (introScreen && introSkipButton) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let introTimer;

  const dismissIntro = () => {
    window.clearTimeout(introTimer);
    document.body.classList.remove('intro-active');
    introScreen.classList.add('is-hidden');
    window.setTimeout(() => introScreen.setAttribute('aria-hidden', 'true'), 650);
  };

  document.body.classList.add('intro-active');
  introSkipButton.addEventListener('click', dismissIntro, { once: true });
  introTimer = window.setTimeout(dismissIntro, reducedMotion ? 0 : 3800);
}

const closeMenu = () => {
  menuButton.setAttribute('aria-expanded', 'false');
  siteNav.classList.remove('open');
};

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  siteNav.classList.toggle('open', !isOpen);
});

const scrollToSection = (targetId) => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = reducedMotion ? 'auto' : 'smooth';

  if (targetId === '#home') {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const target = document.querySelector(targetId);
  if (!target) return;

  const headerOffset = header?.offsetHeight ?? 0;
  const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset - 8;
  window.scrollTo({ top: Math.max(0, targetTop), behavior });
};

internalLinks.forEach((link) => link.addEventListener('click', (event) => {
  const targetId = link.getAttribute('href');
  if (!targetId || targetId === '#') return;

  event.preventDefault();
  scrollToSection(targetId);
  if (link.closest('.site-nav')) closeMenu();
}));

const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 8);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }),
    { threshold: 0.12 }
  );
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}

const sections = [...document.querySelectorAll('main section[id], .site-header[id]')];
const setActiveLink = () => {
  let current = 'home';
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 130) current = section.id;
  });
  navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
};
setActiveLink();
window.addEventListener('scroll', setActiveLink, { passive: true });
