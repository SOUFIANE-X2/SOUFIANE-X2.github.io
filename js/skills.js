/* ===== SKILLS ======================================================
   Each group becomes a tab in the Skills section. Icons are local SVGs
   from the Devicon project, stored in `assets/icons/devicon/`.
   Add a skill by adding `{ name, icon }` to a group's items; items
   without an icon get a two-letter badge automatically.
==================================================================== */
const skillGroups = [
  {
    id: "frontend",
    label: "Frontend",
    blurb: "Interfaces, layout and accessible interaction.",
    items: [
      { name: "React",                                                                      icon: "assets/icons/devicon/react.svg" },
      { name: "Redux",                                                                      icon: "assets/icons/devicon/redux.svg" },
      { name: "Vite",                                                                       icon: "assets/icons/devicon/vite.svg" },
      { name: "Bootstrap",                                                                  icon: "assets/icons/devicon/bootstrap.svg" },
      { name: "jQuery",                                                                     icon: "assets/icons/devicon/jquery.svg" },
      { name: "Responsive Design (320px–2560px)" },
      { name: "Keyboard Accessibility" },
      { name: "UI/UX details (light/dark theme persistence, toggleable animations, SEO/Lighthouse optimization)" }
    ]
  },
  {
    id: "backend",
    label: "Backend & Architecture",
    blurb: "Server-side logic, architecture and data handling.",
    items: [
      { name: "Laravel",             icon: "assets/icons/devicon/laravel.svg" },
      { name: "Node.js",             icon: "assets/icons/devicon/nodejs.svg" },
      { name: "MVC architecture" },
      { name: "CSRF protection" },
      { name: "local-first web apps" },
      { name: "JSON/CSV backups" }
    ]
  },
  {
    id: "languages",
    label: "Languages",
    blurb: "The programming languages I work with.",
    items: [
      { name: "HTML",                icon: "assets/icons/devicon/html5.svg" },
      { name: "CSS (HTML5, CSS3)",   icon: "assets/icons/devicon/css3.svg" },
      { name: "JavaScript",          icon: "assets/icons/devicon/javascript.svg" },
      { name: "PHP (PHP 8, PDO)",    icon: "assets/icons/devicon/php.svg" },
      { name: "Python",              icon: "assets/icons/devicon/python.svg" },
      { name: "C",                   icon: "assets/icons/devicon/c.svg" },
      { name: "SQL" }
    ]
  },
  {
    id: "databases",
    label: "Databases",
    blurb: "Storage, queries and data modelling.",
    items: [
      { name: "MySQL",               icon: "assets/icons/devicon/mysql.svg" },
      { name: "MongoDB",             icon: "assets/icons/devicon/mongodb.svg" },
      { name: "relational schema design" }
    ]
  },
  {
    id: "versioning",
    label: "Versioning",
    blurb: "Tracking changes and collaborating on code.",
    items: [
      { name: "Git",                 icon: "assets/icons/devicon/git.svg" },
      { name: "GitHub",              icon: "assets/icons/devicon/github.svg" },
      { name: "GitLab",              icon: "assets/icons/devicon/gitlab.svg" }
    ]
  },
  {
    id: "containers",
    label: "Containers & Orchestration",
    blurb: "Packaging apps and running them consistently.",
    items: [
      { name: "Docker",              icon: "assets/icons/devicon/docker.svg" },
      { name: "Docker Hub",          icon: "assets/icons/devicon/docker.svg" },
      { name: "Kubernetes",          icon: "assets/icons/devicon/kubernetes.svg" }
    ]
  },
  {
    id: "cicd",
    label: "CI/CD & Cloud",
    blurb: "Automating builds, tests and deployments.",
    items: [
      { name: "GitHub Actions",      icon: "assets/icons/devicon/githubactions.svg" },
      { name: "GitLab CI/CD",        icon: "assets/icons/devicon/gitlab.svg" },
      { name: "Jenkins",             icon: "assets/icons/devicon/jenkins.svg" },
      { name: "AWS",                 icon: "assets/icons/devicon/amazonwebservices.svg" },
      { name: "Azure",               icon: "assets/icons/devicon/azure.svg" }
    ]
  },
  {
    id: "quality",
    label: "Code Quality & Monitoring",
    blurb: "Static analysis, metrics and observability.",
    items: [
      { name: "SonarQube",           icon: "assets/icons/devicon/sonarqube.svg" },
      { name: "Grafana",             icon: "assets/icons/devicon/grafana.svg" }
    ]
  },
  {
    id: "management",
    label: "Project Management",
    blurb: "Planning and tracking work.",
    items: [
      { name: "Jira",                icon: "assets/icons/devicon/jira.svg" }
    ]
  },
  {
    id: "environments",
    label: "Environments",
    blurb: "Editors, shells and operating systems.",
    items: [
      { name: "VS Code",             icon: "assets/icons/devicon/vscode.svg" },
      { name: "Terminal",            icon: "assets/icons/devicon/powershell.svg" },
      { name: "Linux",               icon: "assets/icons/devicon/linux.svg" },
      { name: "Windows",             icon: "assets/icons/devicon/windows11.svg" }
    ]
  }
];
