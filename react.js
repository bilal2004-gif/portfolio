const projects = [
  {
    title: 'Personal Portfolio',
    type: 'Portfolio',
    description: 'A clean portfolio website built to showcase skills, projects, and professional background.',
    tags: ['HTML', 'CSS', 'JS',]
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

function ProjectCard({ project }) {
  return React.createElement(
    'article',
    { className: 'project-card' },
    React.createElement(
      'div',
      { className: 'project-thumb project-orbit', 'aria-label': `${project.title} project orbit` },
      React.createElement('div', { className: 'project-orbit-ring', 'aria-hidden': 'true' }),
      React.createElement('strong', { className: 'project-orbit-name' }, project.title)
    ),
    React.createElement('h3', null, project.title),
    React.createElement('p', null, project.description),
    React.createElement(
      'div',
      { className: 'tags' },
      project.tags.map((tag) => React.createElement('span', { key: tag }, tag))
    )
  );
}

function ProjectGallery() {
  const [activeFilter, setActiveFilter] = React.useState('All');
  const filters = ['All', ...new Set(projects.flatMap((project) => project.tags))];
  const visibleProjects = activeFilter === 'All'
    ? projects
    : projects.filter((project) => project.tags.includes(activeFilter));

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'div',
      { className: 'project-filters', 'aria-label': 'Filter projects' },
      filters.map((filter) => React.createElement(
        'button',
        {
          className: `filter-btn${activeFilter === filter ? ' active' : ''}`,
          type: 'button',
          'aria-pressed': activeFilter === filter,
          onClick: () => setActiveFilter(filter),
          key: filter
        },
        filter
      ))
    ),
    React.createElement(
      'div',
      { className: 'projects-grid' },
      visibleProjects.map((project) => React.createElement(ProjectCard, { project, key: project.title }))
    )
  );
}

const projectsRoot = document.querySelector('#projects-root');
if (projectsRoot && window.ReactDOM) {
  ReactDOM.createRoot(projectsRoot).render(React.createElement(ProjectGallery));
}