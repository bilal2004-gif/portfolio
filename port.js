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

const projects = [
  {
    title: 'Personal Portfolio',
    type: 'Portfolio',
    description: 'A clean portfolio website built to showcase skills, projects, and professional background.',
    tags: ['HTML', 'CSS', 'JS']
  },
  {
    title: 'Shop Landing Page',
    type: 'E-Commerce',
    description: 'A product-focused responsive landing page designed to improve conversions and user engagement.',
    tags: ['UI/UX', 'Responsive', 'Bootstrap']
  },
  {
    title: 'Admin Dashboard',
    type: 'Dashboard',
    description: 'A dashboard interface for managing data, statistics, and system tasks with a modern visual layout.',
    tags: ['React', 'Charts', 'Design']
  }
];

function createProjectCard(project) {
  const card = document.createElement('article');
  card.className = 'project-card';

  const thumbnail = document.createElement('div');
  thumbnail.className = 'project-thumb project-orbit';
  thumbnail.setAttribute('aria-label', `${project.title} project orbit`);

  const orbitRing = document.createElement('div');
  orbitRing.className = 'project-orbit-ring';
  orbitRing.setAttribute('aria-hidden', 'true');

  const orbitName = document.createElement('strong');
  orbitName.className = 'project-orbit-name';
  orbitName.textContent = project.title;
  thumbnail.append(orbitRing, orbitName);

  const title = document.createElement('h3');
  title.textContent = project.title;

  const description = document.createElement('p');
  description.textContent = project.description;

  const tags = document.createElement('div');
  tags.className = 'tags';
  project.tags.forEach((tag) => {
    const tagElement = document.createElement('span');
    tagElement.textContent = tag;
    tags.append(tagElement);
  });

  card.append(thumbnail, title, description, tags);
  return card;
}

const projectsRoot = document.querySelector('#projects-root');
if (projectsRoot) {
  let activeFilter = 'All';
  const filters = ['All', ...new Set(projects.flatMap((project) => project.tags))];
  const filterList = document.createElement('div');
  filterList.className = 'project-filters';
  filterList.setAttribute('aria-label', 'Filter projects');

  const projectsGrid = document.createElement('div');
  projectsGrid.className = 'projects-grid';
  const filterButtons = new Map();

  filters.forEach((filter) => {
    const button = document.createElement('button');
    button.className = 'filter-btn';
    button.type = 'button';
    button.setAttribute('aria-pressed', 'false');
    button.textContent = filter;
    button.addEventListener('click', () => {
      activeFilter = filter;
      renderProjects();
    });
    filterButtons.set(filter, button);
    filterList.append(button);
  });

  projectsRoot.append(filterList, projectsGrid);

  function renderProjects() {
    filterButtons.forEach((button, filter) => {
      const isActive = filter === activeFilter;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    const visibleProjects = activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.tags.includes(activeFilter));
    projectsGrid.replaceChildren(...visibleProjects.map(createProjectCard));
  }

  renderProjects();
}
