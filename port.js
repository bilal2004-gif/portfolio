const body = document.querySelector("body");
const themeToggle = document.querySelector('#theme-toggle');
const savedTheme = localStorage.getItem('theme');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const availabilityToggle = document.querySelector('#availability-toggle');
const currentYear = document.querySelector('#current-year');

function setTheme(theme) {
  const isLight = theme === 'light';
  body.dataset.theme = isLight ? 'light' : 'dark';
  themeToggle?.setAttribute('aria-pressed', String(isLight));
  themeToggle?.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  const icon = themeToggle?.querySelector('i');
  if (icon) icon.className = isLight ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
}

setTheme(savedTheme === 'light' ? 'light' : 'dark');

themeToggle?.addEventListener('click', () => {
  const nextTheme = body.dataset.theme === 'light' ? 'dark' : 'light';
  setTheme(nextTheme);
  localStorage.setItem('theme', nextTheme);
});

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuToggle.querySelector('i').className = isOpen
    ? 'fa-solid fa-xmark'
    : 'fa-solid fa-bars';
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
    const icon = menuToggle?.querySelector('i');
    if (icon) icon.className = 'fa-solid fa-bars';
  });
});

availabilityToggle?.addEventListener('click', () => {
  const isAvailable = availabilityToggle.getAttribute('aria-pressed') === 'true';
  availabilityToggle.setAttribute('aria-pressed', String(!isAvailable));
  availabilityToggle.textContent = isAvailable
    ? 'Currently unavailable'
    : 'Available for work';
  availabilityToggle.classList.toggle('is-unavailable', isAvailable);
});

if (currentYear) currentYear.textContent = new Date().getFullYear();

function displayWordsWithTimeout(element, delay = 80) {
  element.style.setProperty('--reveal-delay', `${delay}ms`);
  element.classList.add('word-reveal');
}

const animatedParagraphs = [
  document.querySelector('#hero-content'),
  ...document.querySelectorAll('.about-card p')
].filter(Boolean);

animatedParagraphs.forEach((paragraph) => displayWordsWithTimeout(paragraph));

const projectsRoot = document.querySelector('#projects-root');
if (projectsRoot) {
  const filterButtons = [...projectsRoot.querySelectorAll('.filter-btn')];
  const projectCards = [...projectsRoot.querySelectorAll('.project-card')];

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const activeFilter = button.dataset.filter;

      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle('active', isActive);
        filterButton.setAttribute('aria-pressed', String(isActive));
      });

      projectCards.forEach((card) => {
        const tags = card.dataset.tags?.split(',') ?? [];
        card.hidden = activeFilter !== 'All' && !tags.includes(activeFilter);
      });
    });
  });
}
