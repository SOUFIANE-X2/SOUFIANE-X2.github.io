/* ===== PROJECTS =====================================================
   Add an object here and it shows up in the Work section.
   The whole card links to `repo` (GitHub), so clicking a project always
   takes a visitor straight to the code. `live` adds a Live demo button.

   {
     title:  "Project name",
     cat:    "Web · Multi-page",
     year:   "2026",
     desc:   "What it does, in one or two sentences.",
     tags:   ["HTML", "CSS", "JavaScript"],
     repo:   "https://github.com/USER/REPO",
     live:   "https://example.com",            // optional
     visual: "bakery" | "browser" | "portfolio" | "blank"  // which card artwork to use
   }
==================================================================== */
const projects = [
  {
    title: "Bakery Website",
    cat: "Web · Multi-page",
    year: "2026",
    desc: "A full bakery website with a home page, gallery, services and a contact page. Built from scratch to practise layout, navigation and making a small business feel real online.",
    tags: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/SOUFIANE-X2/project-bakery",
    live: "https://soufiane-x2.github.io/project-bakery/",
    img: "assets/images/bakery.jpg",
    visual: "bakery"
  },
  {
    title: "This Portfolio",
    cat: "Web · Personal",
    year: "2026",
    desc: "The site you are on right now. Hand-coded with HTML, CSS and JavaScript, with a light and dark theme, animated details and a layout tested from small phones to wide monitors.",
    tags: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/SOUFIANE-X2/SOUFIANE-X2.github.io",
    live: "https://soufiane-x2.github.io/",
    visual: "portfolio"
  },
  {
    title: "GestCom",
    cat: "Web · Dashboard",
    year: "2026",
    desc: "A local-first workspace for small stores to manage clients, products and orders, with a live dashboard, low-stock alerts, CSV exports and JSON backups. No backend, no dependencies.",
    tags: ["HTML", "CSS", "JavaScript", "localStorage"],
    repo: "https://github.com/SOUFIANE-X2/gestion-entreprise",
    live: "https://soufiane-x2.github.io/gestion-entreprise/",
    img: "assets/images/gestcom.png",
    visual: "browser"
  },
  {
    title: "INARAIN — Gestion des stagiaires",
    cat: "Web · PHP / MySQL",
    year: "2026",
    desc: "A French administration app for a training centre: trainees, tracks, groups, absences, grades and printable reports, built with PHP 8 and MySQL in an MVC architecture with CSRF protection.",
    tags: ["PHP 8", "MySQL", "MVC", "PDO"],
    repo: "https://github.com/SOUFIANE-X2/gestion-stagiaire",
    img: "assets/images/gestion-stagiaire.png",
    visual: "browser"
  }
];
