const PROC = {
  "pad": ["User research", "User persona", "Information architecture", "User flows", "Wireframes", "Role-based dashboards", "Interactive prototype"],
  "resto-kita": ["User research", "User persona", "Problem identification", "Customer flow", "Menu, cart & checkout UI", "Admin interface"],
  "nomnom": ["Problem selection", "Ideation (HMW, SCAMPER)", "Persona", "Interviews & observation", "Validation", "Concept refinement", "Interface design"],
  "gears-up": ["Content structure", "Navigation", "Page layouts", "Visual components"],
  "urban-drive": ["Concept & environment blocking", "Low-poly asset modeling", "Vehicle rigging & path animation", "3-camera marker choreography", "Lighting & EEVEE rendering"],
  "obstacle-adventure": [
    "Project scoping & 4-member timeline planning",
    "Environment & forest terrain level design",
    "Start & Finish UI screen design",
    "Game state & UI flow logic implementation",
    "Cross-role integration & playtesting"
  ]
};

const ICONS = {
  "gmail": "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z",
  "linkedin": "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  "github": "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
};

const CONTACT = {
  email: "nadhiraafas@gmail.com",
  linkedin: "https://www.linkedin.com/in/nadhira-farra-aisya-46a2b8326/",
  github: "https://github.com/nadhirafas"
};

const LINKS = {
  gears: "https://www.figma.com/design/VhwgdgU66b9TlfJYz1B0yK/UI-Gears-Up-?node-id=0-1&p=f",
  pad_fig: "https://www.figma.com/design/pIazhUk6yra9hiGJ60nhrV/MonPAD?node-id=1439-21790",
  resto_fig: "https://www.figma.com/design/GFsIlkN8KTYSy0nNtQePsH/Restoran-Kita?node-id=151-1621&t=hvixESoRQsc4A6gQ-1"
};

const SKILLS = [
  ["UI/UX Design", ["User Research & Validation", "User Flows", "Information Architecture", "Wireframing", "Prototyping", "Design Systems", "Usability Evaluation"]],
  ["Development", ["HTML", "CSS", "JavaScript", "Python", "Vue.js", "Vite", "React.js", "PHP", "Laravel", "Blade", "SQL"]],
  ["Tools", ["Figma", "Visual Studio Code", "Canva", "CapCut", "Git & GitHub", "Docker", "Blender", "Unreal Engine"]]
];

const P = [
  {
    id: "nomnom", origin: "Self-initiated", ctx: "Course project, team of 4", n: "01", t: "NomNom", sub: "AI Food Recommendation App", cat: "UX/UI Design · Mobile Application", type: "ui", role: "UX/UI Designer", status: "Design Prototype",
    blurb: "A food recommendation app concept for university students. Our team chose the problem, then reshaped the idea after research with 31 respondents.",
    over: ["NomNom is an AI-powered food recommendation app concept designed to help university students find suitable meals based on budget, distance, available time, and food preferences.", "Following the validation process, the concept was refined to provide more relevant recommendations and useful information, including prices, menus, locations, ratings, user reviews, food photos, and restaurant operating status.", "The app also features a “Surprise Me” option for users who prefer instant recommendations without having to make their own selections."],
    challenge: "Choosing what to eat can be challenging for students, especially when they need to consider several factors such as budget, distance, time, and personal preferences. The goal was to create a more helpful food discovery experience that provides not only recommendations but also sufficient information to support users in making decisions.",
    contrib: ["Explored the food discovery problem among university students.", "Developed the AI Food Recommender concept.", "Participated in the validation process.", "Refined the concept based on user feedback.", "Designed the application interface and user experience."],
    features: ["Personalized food recommendations", "Budget-based recommendations", "Distance and time considerations", "Food preferences", "Detailed restaurant and food information", "Surprise Me instant recommendation feature"],
    shots: ["Recommendation experience", "Budget & distance filters", "Food details", "Surprise Me feature"],
    links: [["Figma", "https://www.figma.com/design/cgih6Jlx4LFAHwysXQUQyP/UI-NomNom?node-id=2-464&t=sLzUmVbHErEa3Fc7-1"]], note: "NomNom is a design concept and prototype."
  },
  {
    id: "pad", origin: "Stakeholder requirements", n: "02", t: "MonPAD", sub: "Course Monitoring System", cat: "UX/UI Design · Dashboard Design", type: "ui", role: "UX/UI Designer",
    blurb: "A web-based platform designed to help students, teaching assistants, and lecturers monitor academic activities in one centralized system.",
    over: ["MonPAD is a web-based course monitoring platform designed to centralize academic activity management. The system provides different interfaces for students, teaching assistants, and lecturers, allowing each role to access relevant academic information and monitor course activities."],
    challenge: "Academic activities involve multiple users with different responsibilities. A centralized platform is needed to make course monitoring and information access more organized and accessible.",
    contrib: ["Explored the system requirements and user needs.", "Designed the information architecture and user flows.", "Created wireframes and interface designs.", "Designed dashboards based on different user roles.", "Developed an interactive prototype."],
    shots: ["Student dashboard", "Teaching assistant dashboard", "Lecturer dashboard", "Other interface screens"],
    links: [["Figma", LINKS.pad_fig]]
  },
  {
    id: "resto-kita", origin: "Stakeholder requirements", n: "03", t: "Resto-Kita", sub: "Restaurant Ordering System", cat: "UX/UI Design · Web Application", type: "ui", role: "UX/UI Designer",
    blurb: "A digital restaurant ordering platform that simplifies the ordering process through QR-based access, online menus, and order management.",
    over: ["Resto-Kita is a web-based restaurant ordering system designed to improve the dining experience by simplifying the ordering process.", "Customers can access the digital menu through a QR code, select their preferred items, and complete their orders without relying entirely on manual cashier interactions."],
    challenge: "Traditional restaurant ordering processes can be time-consuming, especially when customers need to wait for assistance from the cashier. A more convenient ordering experience is needed for both customers and restaurant staff.",
    contrib: ["Identified the main problems in the restaurant ordering process.", "Designed customer ordering flows.", "Created menu browsing, cart, and checkout interfaces.", "Designed payment selection interfaces.", "Designed the admin interface for managing incoming orders."],
    features: ["QR-based menu access", "Digital menu browsing", "Shopping cart and checkout", "Digital payment and cash payment options", "Admin order management"],
    shots: ["Customer ordering experience", "Menu, cart & checkout", "Payment selection", "Administrative interface"],
    links: [["Figma", LINKS.resto_fig]]
  },
  {
    id: "gears-up", origin: "Stakeholder requirements", n: "04", t: "Gears Up", sub: "Company Profile Website", cat: "UX/UI Design · Web Design", type: "ui", role: "UX/UI Designer",
    blurb: "A company profile website designed to create a professional digital presence through a cohesive visual identity and intuitive user experience.",
    over: ["A company profile website designed to establish a professional and engaging digital presence. The project focuses on creating a cohesive visual identity, clear information structure, and intuitive navigation to help visitors understand the company and its services."],
    contrib: ["Designed the website interface and page layouts.", "Developed the visual direction and design elements.", "Organized content structure and navigation.", "Created consistent visual components across website pages.", "Refined the overall browsing experience."],
    shots: ["Homepage", "Company information", "Services", "Team section"], showTitle: "Design Showcase (Figma)",
    links: [["Figma", LINKS.gears]], note: ""
  },
  {
    id: "siyudis", origin: "Stakeholder requirements", n: "05", t: "SiYudis", sub: "Graduation Information System", cat: "Frontend Development · Web Application", type: "dev", role: "Frontend Developer", status: "In Progress",
    blurb: "A centralized graduation management system developed to streamline academic administration through an integrated digital platform.",
    over: ["SiYudis is a web-based graduation information system developed for the Department of Electrical Engineering and Informatics, UGM Vocational College.", "The platform aims to centralize the graduation administration process, replacing fragmented workflows previously handled through Google Forms and WhatsApp with a more organized digital system."],
    contrib: ["Implemented user interfaces based on provided Figma designs.", "Developed frontend components and application pages.", "Built interactive frontend functionality.", "Integrated frontend components with backend services.", "Implemented interfaces for different user roles."],
    stack: ["JavaScript", "Vue.js", "Vite"], shots: ["Login page", "Student dashboard", "Document submission interface", "Administrative pages (where available)"], showTitle: "Design & Implementation Showcase",
    links: [["Figma", "https://www.figma.com/design/SCc6mAacZrtq3bLyaNLY2t/SiYudis?node-id=0-1&t=M3h0yEUApk9d6DuZ-1"], ["GitHub", "https://github.com/nadhirafas/siyudis-fe"]],
    note: "This project is still in progress."
  },
  {
    id: "pustaka", origin: "Course assignment", ctx: "Midterm project", n: "06", t: "Pustaka", sub: "Personal Book Collection Website", cat: "Full-Stack Web Development · Web Application", type: "dev", role: "Full-Stack Web Developer", status: "Completed (Local Development)",
    blurb: "A personal book management website that allows users to organize and manage their book collections through an integrated CRUD system.",
    over: ["Pustaka is a personal book collection management website that allows users to organize and keep track of books they have added to their collection.", "The platform provides an integrated frontend and backend, enabling users to manage their book records through a complete CRUD system."],
    contrib: ["Developed the frontend and backend components.", "Implemented user authentication.", "Built book collection management functionality.", "Implemented create, read, update, and delete operations.", "Integrated frontend and backend functionality."],
    features: ["User login and authentication", "Book collection listing", "Add new books", "View saved book information", "Edit book details", "Delete book records"],
    stack: ["PHP", "Laravel", "Blade", "Vue.js", "CSS", "JavaScript", "Docker"], shots: ["Login page", "Book collection list", "Add / edit form", "Book management interface"], showTitle: "Design & Implementation Showcase",
    links: [["GitHub", "https://github.com/nadhirafas/uts-pl-24535556SV24264/tree/main"]], note: "Runs locally with an integrated frontend and backend."
  },
  {
    id: "urban-drive", origin: "Course project", ctx: "3D Computer Graphics", n: "07", t: "Urban Drive", sub: "Stylized 3D Motion Animation", cat: "3D & Motion · Blender Animation", type: "3d", role: "3D & Motion Designer", status: "Completed (10s · 240 Frames)",
    blurb: "A 10-second (240-frame) stylized low-poly 3D motion animation created in Blender, featuring custom urban street assets, multi-camera marker transitions, and real-time EEVEE lighting.",
    over: [
      "Urban Drive is a 10-second (240-frame, 24 fps) stylized low-poly 3D motion animation built in Blender. The project explores environmental storytelling, vehicle motion, and multi-camera cinematography inside a vibrant urban street scene.",
      "Every element in the environment—from the purple hatchback car, streetlights, and traffic signals to the low-poly trees, park benches, and city skyline silhouettes—was modeled and arranged to create visual depth and cohesive atmospheric lighting."
    ],
    challenge: "Creating a dynamic sense of speed and spatial storytelling within a compact 10-second loop required careful pacing, smooth vehicle animation, and seamless camera transitions across multiple viewpoints without jarring cuts.",
    contrib: [
      "Modeled modular low-poly urban props, trees, road markings, and the signature purple vehicle in Blender.",
      "Animated vehicle movement along the city street across a 240-frame timeline.",
      "Choreographed dynamic camera cuts using 3 camera markers (street-level tracking, elevated front chase, and isometric rear-quarter view).",
      "Configured real-time shadows, emissive headlights/traffic lights, and atmospheric sky lighting using Blender's EEVEE render engine."
    ],
    features: [
      "Custom stylized low-poly urban environment & vehicle assets",
      "240-frame (10-second) smooth motion sequence at 24 fps",
      "Multi-camera marker switching across 3 cinematic angles",
      "Real-time lighting, shadows & emissive shaders in Blender EEVEE"
    ],
    stack: ["Blender", "EEVEE Render Engine", "3D Modeling", "Keyframe Animation", "Multi-Camera Rigging"],
    shots: ["Final rendered animation (10s)", "Camera 1 · Street-level tracking", "Camera 2 · High-angle front chase", "Camera 3 · Isometric rear-quarter"],
    showTitle: "Animation & Camera Angles Showcase",
    links: [],
    note: "Rendered in Blender using the EEVEE engine (240 frames · 10 seconds)."
  },
  {
    id: "obstacle-adventure",
    origin: "Course project",
    ctx: "Team of 4 · Unreal Engine 5.8",
    n: "08",
    t: "Obstacle Adventure",
    sub: "3D Third-Person Platformer Game",
    cat: "3D Game Dev · Unreal Engine 5.8",
    type: "3d",
    role: "Project Manager · Environment & UI/Logic",
    status: "Completed",
    blurb: "A 3D third-person obstacle platformer built in Unreal Engine 5.8. Led a 4-member team as Project Manager while co-designing the forest-and-cliff environment and building the Start/Finish UI and game flow logic.",
    over: [
      "Obstacle Adventure is a 3D third-person platformer set across rugged mountain ridges, dense forest trails, narrow cliff bridges, checkpoints, and moving platforms built in Unreal Engine 5.8.",
      "Developed collaboratively by a 4-member team combining environment art, UI design, and gameplay programming to deliver an engaging traversal challenge from the Start screen to the Finish state."
    ],
    challenge: "Coordinating a multidisciplinary 4-person game development workflow within course deadlines while ensuring environment scale, platforming difficulty, and UI state transitions worked seamlessly together in Unreal Engine.",
    contrib: [
      "Led a 4-member team as Project Manager—defining project timelines, delegating tasks across artists and programmers, and coordinating cross-role integration.",
      "Co-built the in-game 3D environment alongside the environment artist, shaping forest foliage, rocky cliffs, mountain terrain, and obstacle traversal paths.",
      "Designed and implemented the Start Game and Finish UI screens along with their underlying Blueprint/game-state flow logic.",
      "Supported both artist and programmer workflows during asset integration, debugging, and end-to-end playtesting."
    ],
    features: [
      "Stylized Start Game and Finish / Back wooden-themed UI screens with state logic",
      "Expansive 3D forest, mountain cliff, and narrow-ridge traversal environment",
      "Interactive checkpoints, moving platforms, and multi-stage obstacle courses",
      "Real-time HUD featuring health bar and top-right overhead minimap"
    ],
    stack: ["Unreal Engine 5.8", "Blueprints Visual Scripting", "3D Environment Design", "Game UI & Logic", "Git LFS"],
    shots: ["Gameplay & Environment Showcase (Unreal Engine 5.8)"],
    showTitle: "Gameplay & Environment Showcase",
    links: [],
    note: "Built in Unreal Engine 5.8 by a 4-member team (Project Management, Environment Art, UI/Logic, and Gameplay Programming)."
  }
];

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ul = (a, c = "list") => `<ul class="${c}">${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;

const SHOTS = {
  "gears-up": { "layout": "wins", "items": [{ "src": "assets/img/gears-up/01-homepage.webp", "w": 1280, "h": 4590, "label": "Homepage", "url": "Figma · Homepage", "k": "win", "bg": "#ffffff" }, { "src": "assets/img/gears-up/02-about-company-information.webp", "w": 1280, "h": 2817, "label": "About / company information", "url": "Figma · About", "k": "win", "bg": "#ffffff" }, { "src": "assets/img/gears-up/03-programs.webp", "w": 1280, "h": 2604, "label": "Programs", "url": "Figma · Programs", "k": "win", "bg": "#dce3fe" }, { "src": "assets/img/gears-up/04-gallery.webp", "w": 1280, "h": 2763, "label": "Gallery", "url": "Figma · Gallery", "k": "win", "bg": "#fff2f0" }] },
  "pad": { "layout": "wins3", "items": [{ "src": "assets/img/pad/01-student-dashboard.webp", "w": 745, "h": 752, "label": "Student dashboard", "url": "Role: Student", "k": "win", "bg": "#281c3b" }, { "src": "assets/img/pad/02-teaching-assistant-dashboard.webp", "w": 947, "h": 720, "label": "Teaching assistant dashboard", "url": "Role: Teaching Assistant", "k": "win", "bg": "#291b3d" }, { "src": "assets/img/pad/03-lecturer-dashboard.webp", "w": 848, "h": 737, "label": "Lecturer dashboard", "url": "Role: Lecturer", "k": "win", "bg": "#291b3d" }] },
  "resto-kita": { "layout": "wins", "items": [{ "src": "assets/img/resto-kita/01-customer-menu-browsing.webp", "w": 1280, "h": 2480, "label": "Customer · Menu browsing", "url": "Customer view", "k": "win", "bg": "#3f2623" }, { "src": "assets/img/resto-kita/06-customer-cart.webp", "w": 1280, "h": 2480, "label": "Customer · Cart", "url": "Customer view", "k": "win", "bg": "#3f2623" }, { "src": "assets/img/resto-kita/02-customer-order-list.webp", "w": 1280, "h": 1287, "label": "Customer · Order list (add more)", "url": "Customer view", "k": "win", "bg": "#3f2623" }, { "src": "assets/img/resto-kita/03-customer-checkout-payment.webp", "w": 1280, "h": 1239, "label": "Customer · Checkout & payment", "url": "Customer view", "k": "win", "bg": "#3f2623" }, { "src": "assets/img/resto-kita/04-customer-order-details.webp", "w": 1280, "h": 1464, "label": "Customer · Order details", "url": "Customer view", "k": "win", "bg": "#3f2623" }, { "src": "assets/img/resto-kita/05-admin-order-management.webp", "w": 1280, "h": 932, "label": "Admin · Order management", "url": "Admin view", "k": "win", "bg": "#533379" }] },
  "siyudis": { "layout": "wins", "items": [{ "src": "assets/img/siyudis/01-student-dashboard.webp", "w": 1280, "h": 607, "label": "Student dashboard", "url": "localhost:5173/dashboard", "k": "win", "bg": "#053e74" }, { "src": "assets/img/siyudis/02-staff-administration-dashboard.webp", "w": 1280, "h": 607, "label": "Staff administration dashboard", "url": "localhost:5173/super-admin/dashboard", "k": "win", "bg": "#053e74" }, { "src": "assets/img/siyudis/03-role-management-super-admin.webp", "w": 1280, "h": 607, "label": "Role management (Super Admin)", "url": "localhost:5173/super-admin/management-role", "k": "win", "bg": "#053e74" }, { "src": "assets/img/siyudis/04-kaprodi-dashboard.webp", "w": 1280, "h": 1416, "label": "Head of Study Program dashboard · empty state (design)", "url": "Figma · Kaprodi dashboard", "k": "win", "bg": "#003366" }, { "src": "assets/img/siyudis/05-kadep-dashboard.webp", "w": 1280, "h": 1416, "label": "Head of Department dashboard · empty state (design)", "url": "Figma · Kadep dashboard", "k": "win", "bg": "#003366" }, { "src": "assets/img/siyudis/06-manit-dashboard.webp", "w": 1280, "h": 1416, "label": "Manit dashboard · empty state (design)", "url": "Figma · Manit dashboard", "k": "win", "bg": "#003366" }] },
  "pustaka": { "layout": "wins", "items": [{ "src": "assets/img/pustaka/01-login-page.webp", "w": 1280, "h": 607, "label": "Login page", "url": "localhost:8080", "k": "win", "bg": "#f8f5fb" }, { "src": "assets/img/pustaka/02-add-a-new-book.webp", "w": 1280, "h": 607, "label": "Add a new book", "url": "localhost:8080", "k": "win", "bg": "#f8f5fb" }, { "src": "assets/img/pustaka/03-book-collection-list.webp", "w": 1280, "h": 607, "label": "Book collection list", "url": "localhost:8080", "k": "win", "bg": "#f8f5fb" }, { "src": "assets/img/pustaka/04-collection-after-editing-a-book.webp", "w": 1280, "h": 607, "label": "Collection after editing a book", "url": "localhost:8080", "k": "win", "bg": "#f8f5fb" }] },
  "nomnom": { "layout": "phones", "items": [{ "src": "assets/img/nomnom/01-ai-picker-start-screen.webp", "w": 414, "h": 1696, "label": "AI Picker · start screen", "url": "", "k": "phone", "bg": "#000000" }, { "src": "assets/img/nomnom/02-ai-recommendation-results.webp", "w": 390, "h": 1272, "label": "AI recommendation results", "url": "", "k": "phone", "bg": "#020000" }, { "src": "assets/img/nomnom/03-canteen-directory.webp", "w": 414, "h": 1650, "label": "Canteen directory", "url": "", "k": "phone", "bg": "#000000" }, { "src": "assets/img/nomnom/04-surprise-me.webp", "w": 390, "h": 1278, "label": "Surprise Me", "url": "", "k": "phone", "bg": "#030000" }] },
  "urban-drive": {
    "layout": "wins",
    "items": [
      { "src": "assets/img/urban-drive/urban-drive.mkv", "poster": "assets/img/urban-drive/kamera-1.png", "w": 1920, "h": 1080, "label": "Final Render · 10s (240 Frames · EEVEE)", "url": "Blender · Render Output (MP4)", "k": "video", "bg": "#1a1428" },
      { "src": "assets/img/urban-drive/kamera-1.png", "w": 1920, "h": 1080, "label": "Camera 1 · Street-Level Tracking Shot", "url": "Camera Marker 01", "k": "win", "bg": "#1a1428" },
      { "src": "assets/img/urban-drive/kamera-2.png", "w": 1920, "h": 1080, "label": "Camera 2 · High-Angle Front Chase Shot", "url": "Camera Marker 02", "k": "win", "bg": "#1a1428" },
      { "src": "assets/img/urban-drive/kamera-3.png", "w": 1920, "h": 1080, "label": "Camera 3 · Isometric Rear-Quarter Shot", "url": "Camera Marker 03", "k": "win", "bg": "#1a1428" }
    ]
  },
  "obstacle-adventure": {
    "layout": "wins",
    "items": [
      {
        "src": "assets/img/obstacle-adventure/gameplay.mp4",
        "w": 1920,
        "h": 1080,
        "label": "Full Gameplay Walkthrough · Environment, Obstacles & End UI",
        "url": "Unreal Engine 5.8 · Gameplay Capture",
        "k": "video",
        "bg": "#1a1428"
      }
    ]
  }
};

function frame(s, mini) {
  const isVid = s.k === "video";
  const media = isVid
    ? `<video src="${s.src}"${s.poster ? ` poster="${s.poster}"` : ""} autoplay loop muted playsinline preload="metadata"></video>`
    : `<img src="${s.src}" alt="${esc(s.label)}" width="${s.w}" height="${s.h}" loading="lazy">`;
  const hh = s.k === "phone" ? (s.w > 600 ? Math.min(Math.max(s.h, s.w * 1.7), s.w * 2.1) : s.w * 19 / 9) : Math.min(s.h, s.w * .7);
  const lb = isVid ? "video" : (s.k === "phone" && s.w <= 600 ? "phone" : "win");
  const scr = `<div class="screen${mini ? "" : " scroll"}"${mini ? "" : ` data-full="${s.src}" data-k="${lb}"`} style="--ar:${s.w}/${Math.round(hh)};--sbg:${s.bg || "#fff"}">${media}</div>`;
  const dev = s.k === "phone" ? `<div class="pbody"><i class="notch"></i>${scr}</div>` : `<div class="win"><div class="bar"><i></i><i></i><i></i><span>${esc(s.url)}</span></div>${scr}</div>`;
  return `<figure class="dev ${s.k}">${dev}${mini ? "" : `<figcaption>${esc(s.label)}</figcaption>`}</figure>`;
}

function gallery(p) {
  const g = SHOTS[p.id], f = a => a.map(s => frame(s)).join(""); let h;
  if (g.layout === "mixed") { h = `<h3 class="gh">Customer experience · mobile</h3><div class="gal phones p3">${f(g.items.filter(s => s.k === "phone"))}</div><h3 class="gh">Admin interface · desktop</h3><div class="gal wins">${f(g.items.filter(s => s.k !== "phone"))}</div>`; }
  else h = `<div class="gal ${g.layout}">${f(g.items)}</div>`;
  return h + `<p class="muted hint">Hover or tap a screen to preview the full page · click to enlarge</p>`;
}

function autoscroll(el, to) {
  cancelAnimationFrame(el._r); if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const from = el.scrollTop, d = to - from, dur = Math.abs(d) * 2.5 + 300, t0 = performance.now();
  (function f(t) { const k = Math.min(1, (t - t0) / dur); el.scrollTop = from + d * (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2); if (k < 1) el._r = requestAnimationFrame(f); })(t0);
}
document.addEventListener("mouseover", e => { const s = e.target.closest && e.target.closest(".scroll"); if (s && !s.contains(e.relatedTarget)) autoscroll(s, s.scrollHeight); });
document.addEventListener("mouseout", e => { const s = e.target.closest && e.target.closest(".scroll"); if (s && !s.contains(e.relatedTarget)) autoscroll(s, 0); });
document.addEventListener("wheel", e => { const s = e.target.closest && e.target.closest(".scroll"); if (s) cancelAnimationFrame(s._r); }, { passive: true });
document.addEventListener("click", e => {
  const s = e.target.closest && e.target.closest(".scroll");
  if (s) { const b = document.createElement("div"); b.className = "lb " + (s.dataset.k === "phone" ? "ph" : ""); b.innerHTML = `<img src="${s.dataset.full}" alt="">`; b.onclick = () => b.remove(); document.body.appendChild(b); }
});
addEventListener("keydown", e => { if (e.key === "Escape") document.querySelectorAll(".lb").forEach(b => b.remove()); });

function cardHTML(p, idx) {
  const floats = [
    { fx: "-28px", fy: "-52px", fr: "-5deg" },
    { fx: "30px", fy: "-64px", fr: "4.5deg" },
    { fx: "-24px", fy: "-44px", fr: "3.5deg" },
    { fx: "34px", fy: "-58px", fr: "-4deg" },
    { fx: "-32px", fy: "-50px", fr: "-3deg" },
    { fx: "26px", fy: "-46px", fr: "5deg" },
    { fx: "-26px", fy: "-54px", fr: "-3.5deg" },
    { fx: "28px", fy: "-48px", fr: "4deg" }
  ];
  const fl = floats[idx % floats.length];
  return `<article class="card work tilt relic-float" data-type="${p.type}" data-tag="${esc(p.cat.split(" · ")[0])}" data-cursor="View ↗" style="--fx:${fl.fx};--fy:${fl.fy};--fr:${fl.fr};--idx:${idx}">
<a class="thumb t${+p.n % 3}" href="#p-${p.id}" aria-label="${esc(p.t)} case study">${frame(SHOTS[p.id].items[0], true)}</a>
<div class="num">${p.n}</div><h3>${esc(p.t)}</h3>
<div><strong>${esc(p.sub)}</strong><br><span class="muted">${esc(p.cat)}</span></div>
<p class="muted" style="margin:0">${esc(p.blurb)}</p>
<a class="more" href="#p-${p.id}">View Case Study →</a></article>`;
}

function home() {
  const c = CONTACT, sp = t => [...t].map((ch, i) => `<span class="lt" style="--i:${i}">${ch}</span>`).join("");
  const soc = [["linkedin", "LinkedIn", c.linkedin], ["gmail", "Email", c.email ? "mailto:" + c.email : ""], ["github", "GitHub", c.github]].filter(x => x[2]);
  const socHTML = ([k, l, u]) => `<li><a href="${esc(u)}"${k === "gmail" ? "" : ' target="_blank" rel="noopener"'} aria-label="${l}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[k]}"/></svg></a></li>`;
  let activeSkillTab = 0;

  $("#app").innerHTML = `
<div class="wrap" id="top"><div class="hx">
<div class="stage">
<div class="cells" aria-hidden="true"></div>
<i class="orbit" aria-hidden="true"></i>
<div class="hero-impact-ring" aria-hidden="true"></div>
<h1 class="bigname" aria-label="Nadhira Farra">
  <span class="nr" aria-hidden="true">${sp("Nadhira")}</span>
  <span class="nl" aria-hidden="true">${sp("Farra.")}</span>
</h1>
<div class="cut"><img src="assets/img/profile-cut.webp" alt="Portrait of Nadhira Farra" width="237" height="677" fetchpriority="high"><span class="sticker" data-cursor="Drag me">Design × Code</span></div>
<ul class="soc l">${soc.slice(0, 2).map(socHTML).join("")}</ul>
<ul class="soc r">${soc.slice(2).map(socHTML).join("")}</ul>
<div class="roll" aria-hidden="true"><div class="marq"><div>${"UI/UX Designer ✱ User Research ✱ Wireframing ✱ Prototyping ✱ Usability Evaluation ✱ Web Development ✱ ".repeat(6)}</div></div></div>
</div></div></div>

<section id="about" class="xi-sec"><div class="wrap"><div class="band about">
  <figure class="polaroid about-photo-set"><img src="assets/img/profile-formal.webp" alt="Nadhira Farra speaking at a campus event" width="520" height="650" loading="lazy"><figcaption>Nadhira Farra</figcaption></figure>
  <div class="about-copy-set">
    <span class="eyebrow">About</span><h2>A Little About Me</h2>
    <p>I love turning complex ideas into simple, meaningful experiences. Curious about how people think, feel, and interact with technology, my main passion is UI/UX design, where I get to craft intuitive and human-centered interfaces. At the same time, my background in software development helps me understand how things work behind the scenes, so every design I create is not only thoughtful, but also practical to build.</p>
    <p><strong>Interested in:</strong></p><ul class="chips"><li>User Research</li><li>UI/UX Design</li><li>Web/App Development</li></ul>
  </div>
</div></div></section>

<section id="education" class="xi-sec"><div class="wrap"><span class="eyebrow">Studies</span><h2>Education</h2>
<div class="edgrid">
  <div class="edtxt edu-copy-set">
    <h3>Applied Bachelor’s Degree in Software Engineering Technology (D-IV)</h3>
    <p class="edinst"><strong>Universitas Gadjah Mada</strong>, Vocational College</p>
    <p><span class="pill">Jul 2024 – Present</span></p>
  </div>
  <div class="ids id-drop-stage" data-cursor="Click me"><div class="swing id-drop-card">
    <svg class="strap" viewBox="0 0 120 96" aria-hidden="true"><path d="M16 0 L34 0 L66 70 L52 76Z" fill="var(--primary)" stroke="var(--text)" stroke-width="2" stroke-linejoin="round"/><path d="M104 0 L86 0 L54 70 L68 76Z" fill="var(--primary)" stroke="var(--text)" stroke-width="2" stroke-linejoin="round"/><rect x="48" y="66" width="24" height="26" rx="7" fill="var(--lilac)" stroke="var(--text)" stroke-width="2"/></svg>
    <article class="idc" aria-label="Student card"><i class="slot" aria-hidden="true"></i>
    <header class="idh"><img class="ulogo" src="assets/img/ugm-logo.png" alt="Universitas Gadjah Mada logo" width="256" height="256"><div><b>Universitas Gadjah Mada</b><span>Vocational College</span></div></header>
    <div class="idb"><div class="idpic"><img src="assets/img/profile-id.webp" alt="Nadhira Farra" width="240" height="300" loading="lazy"></div>
    <h3>Nadhira Farra Aisya Suistiyono</h3><p>Software Engineering Technology</p></div>
    </article>
  </div></div>
</div></div></section>

<section id="skills" class="xi-sec"><div class="wrap"><span class="eyebrow">Skills &amp; Arsenal</span><h2>What I Do</h2>
<div id="skill-constellation" class="skills-set"></div></div></section>

<section id="work" class="xi-sec"><div class="wrap">
  <div class="work-shockwave" aria-hidden="true"></div>
  <span class="eyebrow">Selected Works</span><h2>Projects</h2>
  <p class="muted">Design projects come first, followed by development projects that show I can build what I design. Hover or tap any artifact to scan &amp; inspect.</p>
  <div class="filters" id="filters"><button class="on" data-f="all">All</button><button class="on" data-f="ui">UX/UI Design</button><button data-f="dev">Development</button><button data-f="3d">3D &amp; Game</button></div>
  <div class="grid2" id="cards">${P.map((p, idx) => cardHTML(p, idx)).join("")}</div>
</div></section>

${typeof creative === "function" ? creative() : ""}

<section id="contact" class="xi-sec">
  <div class="wrap">
    <div class="band contact rift-arena" id="rift-arena">
      <div class="rift-rings" aria-hidden="true">
        <span class="r-ring r1"></span>
        <span class="r-ring r2"></span>
        <span class="r-ring r3"></span>
      </div>
      <div class="rift-core">
        <span class="eyebrow">Get in Touch</span>
        <h2>Let's Connect</h2>
        <p class="muted" style="max-width:520px;margin:0.8rem auto 0">Currently open to UI/UX Design, Product Design, and Software Engineering opportunities. Feel free to reach out through any channel below.</p>

        <div class="floating-orbs-stage" id="floating-orbs">
          ${[
            ["gmail", "Email", c.email ? "mailto:" + c.email : "", "--od:0s"],
            ["linkedin", "LinkedIn", c.linkedin, "--od:0.8s"],
            ["github", "GitHub", c.github, "--od:1.5s"]
          ].filter(x => x[2]).map(([k, l, u, st]) => `
            <a class="float-orb ${k}" href="${esc(u)}"${k === "gmail" ? "" : ' target="_blank" rel="noopener"'} style="${st}" data-cursor="Open ↗" aria-label="${l}">
              <span class="orb-halo"></span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[k]}"/></svg>
              <span class="orb-label">${l}</span>
            </a>
          `).join("")}
        </div>
      </div>
    </div>
  </div>
</section>`;

  const renderSkillTabs = () => {
    const box = $("#skill-constellation");
    if (!box) return;
    const [, items] = SKILLS[activeSkillTab];
    let toolbar = box.querySelector(".xi-skills-toolbar");
    let orbit = box.querySelector(".xi-skill-orbit");

    if (!toolbar) {
      box.innerHTML = `
        <div class="xi-skills-toolbar">
          <div class="xi-skill-tabs"></div>
          <button type="button" class="xi-shuffle-btn">✦ Gravity Shuffle</button>
        </div>
        <div class="xi-skill-orbit"></div>
      `;
      toolbar = box.querySelector(".xi-skills-toolbar");
      orbit = box.querySelector(".xi-skill-orbit");

      toolbar.querySelector(".xi-shuffle-btn").addEventListener("click", () => {
        const nodes = Array.from(orbit.querySelectorAll(".xi-node"));
        for (let i = nodes.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [nodes[i], nodes[j]] = [nodes[j], nodes[i]];
        }
        nodes.forEach((node, idx) => {
          node.classList.remove("gravity-drop");
          void node.offsetWidth;
          node.style.setProperty("--ni", idx);
          node.style.setProperty("--gr", `${(idx % 2 === 0 ? -1 : 1) * (4 + (idx % 5))}deg`);
          node.classList.add("gravity-drop");
          orbit.appendChild(node);
        });
      });
    }

    const tabsEl = toolbar.querySelector(".xi-skill-tabs");
    tabsEl.innerHTML = SKILLS.map(([title], i) => `
      <button type="button" class="xi-stab ${i === activeSkillTab ? "active" : ""}" data-idx="${i}">
        ◈ ${esc(title)}
      </button>
    `).join("");

    orbit.innerHTML = items.map((item, idx) => `<span class="xi-node" style="--ni:${idx}">${esc(item)}</span>`).join("");

    tabsEl.querySelectorAll(".xi-stab").forEach(btn => {
      btn.addEventListener("click", () => {
        activeSkillTab = Number(btn.dataset.idx);
        renderSkillTabs();
      });
    });
  };
  renderSkillTabs();

  $("#filters").onclick = e => {
    const f = e.target.dataset.f;
    if (!f) return;
    document.querySelectorAll("#filters button").forEach(b => b.classList.toggle("on", b === e.target));
    document.querySelectorAll("#cards .card").forEach(c => c.style.display = (f === "all" || c.dataset.type === f) ? "" : "none");
  };

  if ("IntersectionObserver" in window) {
    const secIO = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const sec = entry.target;
        if (entry.isIntersecting) {
          sec.classList.add("sec-in", "is-docked");
        } else if (entry.boundingClientRect.top > window.innerHeight * 0.85) {
          sec.classList.remove("sec-in", "is-docked");
        }
      });
    }, { threshold: 0.16 });
    document.querySelectorAll(".xi-sec").forEach(s => secIO.observe(s));
  } else {
    document.querySelectorAll(".xi-sec").forEach(s => s.classList.add("sec-in", "is-docked"));
  }

  const arena = $("#rift-arena");
  const orbs = document.querySelectorAll(".float-orb");
  const rings = document.querySelectorAll(".r-ring");

  orbs.forEach((orb, idx) => {
    orb.style.setProperty("--od", `${idx * -0.9}s`);

    orb.addEventListener("pointermove", (e) => {
      const rect = orb.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.35;
      const dy = (e.clientY - cy) * 0.35;
      orb.style.setProperty("--mag-x", `${dx.toFixed(1)}px`);
      orb.style.setProperty("--mag-y", `${dy.toFixed(1)}px`);
    });

    orb.addEventListener("pointerleave", () => {
      orb.style.removeProperty("--mag-x");
      orb.style.removeProperty("--mag-y");
    });
  });

  if (arena && rings.length) {
    arena.addEventListener("pointermove", (e) => {
      const r = arena.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      rings.forEach((ring, i) => {
        const depth = (i + 1) * 14;
        ring.style.translate = `${(nx * depth).toFixed(1)}px ${(ny * depth).toFixed(1)}px`;
      });
    });

    arena.addEventListener("pointerleave", () => {
      rings.forEach((ring) => {
        ring.style.translate = "0px 0px";
      });
    });
  }

  initProjectsSmoothGlide();
  initProjectCard3DTilt();
  initDesignCodePlayground();
}

function project(id) {
  const i = P.findIndex(p => p.id === id); if (i < 0) return home();
  const p = P[i], prev = P[i - 1], next = P[i + 1];
  const lk = p.links.map(([l, u]) => u ? `<a class="btn p" href="${esc(u)}" target="_blank" rel="noopener" style="margin:4px 8px 4px 0">${l} ↗</a>` : `<span class="pill" style="margin-right:8px">${l}: link coming soon</span>`).join("");
  $("#app").innerHTML = `<div class="wrap proj"><a class="back" href="#work">← Back to all work</a>
<span class="eyebrow">${p.n} · ${esc(p.cat)}</span><h1 style="font-size:clamp(2.2rem,6vw,3.4rem)">${esc(p.t)}</h1>
<p class="tag">${esc(p.sub)}</p><p class="muted">${esc(p.blurb)}</p>
<div class="meta"><span class="pill">Role: ${esc(p.role)}</span>${p.origin ? `<span class="pill">Brief: ${esc(p.origin)}</span>` : ""}${p.ctx ? `<span class="pill">${esc(p.ctx)}</span>` : ""}${p.status ? `<span class="pill">Status: ${esc(p.status)}</span>` : ""}</div>
<h2>Project Overview</h2>${p.over.map(t => `<p>${esc(t)}</p>`).join("")}
${p.challenge ? `<h2>The Challenge</h2><p>${esc(p.challenge)}</p>` : ""}
${PROC[p.id] ? `<h2>Design Process</h2><ol class="proc">${PROC[p.id].map(x => `<li>${esc(x)}</li>`).join("")}</ol>` : ""}<h2>My Contributions</h2>${ul(p.contrib)}
${p.features ? `<h2>Key Features</h2>${ul(p.features)}` : ""}
${p.stack ? `<h2>Technology Stack</h2><ul class="chips">${p.stack.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
<h2>${p.showTitle || "Design Showcase"}</h2>
${gallery(p)}
${p.links.length ? `<h2>Project ${p.links.length > 1 ? "Links" : "Link"}</h2><p>${lk}</p>` : ""}
${p.note ? `<div class="note">${esc(p.note)}</div>` : ""}
<div class="pnav"><span>${prev ? `<a class="btn s" href="#p-${prev.id}">← ${prev.t}</a>` : ""}</span><span>${next ? `<a class="btn s" href="#p-${next.id}">${next.t} →</a>` : ""}</span></div></div>`;
  window.scrollTo(0, 0);
}

function route() {
  const h = location.hash.slice(1);
  if (h.startsWith("p-")) return project(h.slice(2));
  if (!$("#cards")) home();
  const el = h && document.getElementById(h);
  if (el) el.scrollIntoView(); else if (!h) window.scrollTo(0, 0);
}

function reveal() {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches || !("IntersectionObserver" in window)) return;
  const io = reveal.io || (reveal.io = new IntersectionObserver(es => es.forEach(e => {
    const c = e.target.classList;
    if (!e.isIntersecting) { if (c.contains("in")) c.remove("in"); return; }
    if (!c.contains("in") && (e.intersectionRatio >= .1 || e.intersectionRect.height >= 120)) c.add("in");
  }), { threshold: Array.from({ length: 21 }, (_, i) => i / 20), rootMargin: "0px 0px -30px 0px" }));
  document.querySelectorAll("section .wrap > *:not(.rv)").forEach(el => { el.classList.add("rv"); io.observe(el); });
}
addEventListener("hashchange", () => { route(); reveal(); hud(); }); route(); reveal(); hud();

if (matchMedia("(hover:hover) and (pointer:fine)").matches && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
  document.addEventListener("mousemove", e => {
    const w = e.target.closest && e.target.closest(".tilt");
    if (w) {
      const r = w.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, S = (k, v) => w.style.setProperty(k, v);
      S("--ry", ((x - .5) * 10).toFixed(2) + "deg"); S("--rx", ((.5 - y) * 8).toFixed(2) + "deg"); S("--gx", x * 100 + "%"); S("--gy", y * 100 + "%"); S("--px", ((x - .5) * 2).toFixed(2)); S("--py", ((y - .5) * 2).toFixed(2));
    }
    const b = e.target.closest && e.target.closest(".btn, .xi-node, .xi-top-btn");
    if (b) {
      const r = b.getBoundingClientRect();
      b.style.translate = (e.clientX - r.left - r.width / 2) * .18 + "px " + (e.clientY - r.top - r.height / 2) * .28 + "px";
    }
    const h = document.querySelector(".hx");
    if (h) { h.style.setProperty("--mx", ((e.clientX / innerWidth - .5) * 2).toFixed(2)); h.style.setProperty("--my", ((e.clientY / innerHeight - .5) * 2).toFixed(2)); }
  });
  document.addEventListener("mouseout", e => {
    const t = e.target.closest && e.target.closest(".tilt,.btn,.xi-node,.xi-top-btn");
    if (t && !t.contains(e.relatedTarget)) { ["--rx", "--ry", "--px", "--py"].forEach(k => t.style.removeProperty(k)); t.style.translate = ""; }
  });
}

document.addEventListener("pointerdown", e => {
  const s = e.target.closest && e.target.closest(".sticker"); if (!s) return;
  e.preventDefault(); s.setPointerCapture(e.pointerId); const o = s._o || { x: 0, y: 0 }, sx = e.clientX - o.x, sy = e.clientY - o.y;
  s.onpointermove = v => { s._o = { x: v.clientX - sx, y: v.clientY - sy }; s.style.translate = s._o.x + "px " + s._o.y + "px"; };
  s.onpointerup = () => { s.onpointermove = null; };
});

function scramble(el) {
  if (!el || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const t = el.dataset.t || (el.dataset.t = el.textContent), g = "<>/[]{}=+*#%&"; let i = 0; clearInterval(el._s);
  el._s = setInterval(() => { el.textContent = t.split("").map((c, j) => j < i || c === " " ? c : g[Math.random() * g.length | 0]).join(""); if (i++ >= t.length) { clearInterval(el._s); el.textContent = t; } }, 28);
}
function hud() { const e = document.querySelector(".hx .eyebrow"); if (e && !e._d) { e._d = 1; scramble(e); } }
document.addEventListener("mouseover", e => { const w = e.target.closest && e.target.closest(".work"); if (w && !w.contains(e.relatedTarget)) scramble(w.querySelector("h3")); });

(function () {
  const p = document.createElement("div"); p.className = "prog"; document.body.appendChild(p);
  addEventListener("scroll", () => { const h = document.documentElement; p.style.transform = "scaleX(" + (h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1)) + ")"; }, { passive: true });
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) addEventListener("mousemove", e => { const s = document.documentElement.style; s.setProperty("--sx", e.clientX + "px"); s.setProperty("--sy", e.clientY + "px"); }, { passive: true });
})();

(function () {
  const L = document.querySelector(".links"); if (!L) return;
  const pill = document.createElement("i"); pill.className = "npill"; L.prepend(pill);
  const as = [...L.querySelectorAll("a")]; let active = as[0], ready = false;
  const place = a => { if (!a) return; pill.style.width = a.offsetWidth + "px"; pill.style.transform = "translateX(" + a.offsetLeft + "px)"; pill.style.opacity = 1; };
  const setActive = a => {
    if (!a || (a === active && ready)) return; active = a; ready = true; as.forEach(x => x.classList.toggle("on", x === a)); place(a);
    if (L.scrollWidth > L.clientWidth) L.scrollTo({ left: a.offsetLeft - L.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
  };
  as.forEach(a => { a.addEventListener("mouseenter", () => place(a)); a.addEventListener("focus", () => place(a)); });
  L.addEventListener("mouseleave", () => place(active));
  const ids = ["top", "about", "education", "skills", "work", "creative", "contact"];
  function spy() {
    if (location.hash.startsWith("#p-")) { setActive(as[4]); return; }
    const y = innerHeight * .35; let cur = 0;
    ids.forEach((id, i) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= y) cur = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = ids.length - 1;
    setActive(as[cur]);
  }
  addEventListener("scroll", spy, { passive: true }); addEventListener("hashchange", () => setTimeout(spy, 80)); addEventListener("resize", () => place(active));
  setTimeout(spy, 60); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { ready = false; spy(); });
})();

(function () {
  let dio;
  function decode() {
    if (!("IntersectionObserver" in window)) return;
    dio = dio || new IntersectionObserver(es => es.forEach(e => {
      const t = e.target;
      if (e.isIntersecting && !t._on) { t._on = 1; scramble(t); } else if (!e.isIntersecting) t._on = 0;
    }), { threshold: .6 });
    document.querySelectorAll("section h2:not([data-d]),section .eyebrow:not([data-d])").forEach(el => { el.dataset.d = 1; dio.observe(el); });
  }
  decode(); addEventListener("hashchange", () => setTimeout(decode, 60));
})();

(function () {
  let b = false;
  function chk() {
    b = false; const vh = innerHeight;
    document.querySelectorAll(".rv:not(.in)").forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom > 80 && r.top < vh - 60) el.classList.add("in"); });
  }
  addEventListener("scroll", () => { if (!b) { b = true; requestAnimationFrame(chk); } }, { passive: true });
  addEventListener("hashchange", () => setTimeout(chk, 120)); setTimeout(chk, 300); setTimeout(chk, 1200);
})();

function stagger() {
  document.querySelectorAll(".chips").forEach(ul => [...ul.children].forEach((li, i) => li.style.setProperty("--i", i)));
  document.querySelectorAll("#cards .work").forEach((w, i) => w.style.setProperty("--i", i % 6));
}
stagger(); addEventListener("hashchange", () => setTimeout(stagger, 40));

(function () {
  const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches; if (reduced) return;
  let last = scrollY, v = 0, run = false, stage = null;
  function loop() {
    const y = scrollY, dy = Math.abs(y - last); last = y; v = v * .88 + dy * .12;
    if (!stage || !stage.isConnected) stage = document.querySelector(".stage");
    if (stage) stage.style.setProperty("--hs", Math.min(1, y / (innerHeight * .8)).toFixed(3));
    const rate = 1 + Math.min(v, 50) * .2;
    if (document.getAnimations) document.getAnimations().forEach(a => { if (a.animationName === "mq") a.updatePlaybackRate(v > .05 ? rate : 1); });
    if (v > .05 || dy > 0) requestAnimationFrame(loop); else run = false;
  }
  addEventListener("scroll", () => { if (!run) { run = true; last = scrollY; requestAnimationFrame(loop); } }, { passive: true });

  if (document.startViewTransition) {
    const orig = route; let key = location.hash.startsWith("#p-") ? location.hash : "home";
    route = function () {
      const k = location.hash.startsWith("#p-") ? location.hash : "home";
      if (k === key) { orig(); return; }
      key = k;
      try {
        const vt = document.startViewTransition(() => { orig(); });
        vt.updateCallbackDone.then(() => { try { reveal(); hud(); stagger(); } catch (e) { } }).catch(() => { });
      } catch (e) { orig(); }
    };
  }
})();

function cells() {
  const st = document.querySelector(".stage"); if (!st) return;
  let box = st.querySelector(".cells");
  if (!box) { box = document.createElement("div"); box.className = "cells"; box.setAttribute("aria-hidden", "true"); st.prepend(box); }
  Object.assign(box.style, { position: "absolute", inset: "0", display: "grid", pointerEvents: "none", zIndex: "0" });
  const S = 64, w = st.clientWidth, h = st.clientHeight, c = Math.max(1, Math.ceil(w / S)), r = Math.max(1, Math.ceil(h / S));
  box.style.gridTemplateColumns = "repeat(" + c + "," + S + "px)"; box.style.gridAutoRows = S + "px";
  box.innerHTML = "<i></i>".repeat(c * r); box._c = c; box._r = r; box._S = S;
}
if (!window._cellsOn) {
  window._cellsOn = 1;
  const css = document.createElement("style"); css.id = "cells-css";
  css.textContent = ".cells i{border:1px solid transparent;transition:background 1.3s,border-color 1.3s,box-shadow 1.3s}.cells i.lit{background:color-mix(in srgb,var(--primary) 32%,transparent);border-color:color-mix(in srgb,var(--primary) 70%,transparent);box-shadow:inset 0 0 20px color-mix(in srgb,var(--primary) 45%,transparent),0 0 16px color-mix(in srgb,var(--primary) 30%,transparent);transition:none}";
  document.head.appendChild(css);
  addEventListener("mousemove", e => {
    const st = document.querySelector(".stage"), b = st && st.querySelector(".cells"); if (!b || !b._S) return;
    const rc = st.getBoundingClientRect(), x = Math.floor((e.clientX - rc.left) / b._S), y = Math.floor((e.clientY - rc.top) / b._S);
    if (x < 0 || y < 0 || x >= b._c || y >= b._r) return; const el = b.children[y * b._c + x]; if (!el) return;
    el.classList.add("lit"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("lit"), 800);
  }, { passive: true });
  addEventListener("resize", cells); addEventListener("hashchange", () => setTimeout(cells, 90)); addEventListener("load", cells);
}
cells(); setTimeout(cells, 300);

(function initFloatingPillNavbar() {
  const header = document.querySelector(".topbar, header");
  if (!header) return;

  header.classList.add("xi-pill-header");

  const links = header.querySelector(".links");
  if (!links) return;

  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.dataset.theme = saved;
    } else if (!document.documentElement.dataset.theme) {
      document.documentElement.dataset.theme = "dark";
    }
  } catch (e) { }

  let themeBtn = document.getElementById("theme");
  if (!themeBtn) {
    themeBtn = document.createElement("button");
    themeBtn.id = "theme";
    themeBtn.type = "button";
  }
  themeBtn.className = "xi-nav-theme";
  themeBtn.setAttribute("aria-label", "Toggle Light / Dark Theme");
  themeBtn.title = "Switch Light / Dark Theme";
  themeBtn.innerHTML = `
    <svg class="ic-sun" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
    <svg class="ic-moon" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
  `;

  let capsule = header.querySelector(".xi-nav-capsule");
  if (!capsule) {
    capsule = document.createElement("div");
    capsule.className = "xi-nav-capsule";
    links.parentNode.insertBefore(capsule, links);
    capsule.appendChild(links);
  }

  if (!capsule.querySelector(".xi-nav-divider")) {
    const divider = document.createElement("span");
    divider.className = "xi-nav-divider";
    divider.setAttribute("aria-hidden", "true");
    capsule.appendChild(divider);
  }
  capsule.appendChild(themeBtn);

  themeBtn.onclick = () => {
    const root = document.documentElement;
    const isDark = root.dataset.theme !== "light";
    const next = isDark ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { }
  };
})();

(function initInteractiveFooter() {
  const footer = document.querySelector("footer, .site-footer");
  if (!footer) return;

  footer.classList.add("xi-footer");
  footer.innerHTML = `
    <div class="xi-footer-beam" aria-hidden="true"></div>
    <div class="wrap xi-footer-inner">
      <div class="xi-footer-left">
        <span class="xi-footer-rune">✦</span>
        <span class="xi-footer-text">Nadhira Farra Aisya · Crafted Between Design &amp; Code</span>
      </div>
      <a href="#top" class="xi-top-btn" data-cursor="Ascend ↑">
        Ascend to Top <span class="arrow">↑</span>
      </a>
    </div>
  `;

  const txt = footer.querySelector(".xi-footer-text");
  if (txt) {
    footer.addEventListener("mouseenter", () => scramble(txt));
  }

  if ("IntersectionObserver" in window) {
    const fio = new IntersectionObserver(entries => {
      entries.forEach(e => {
        footer.classList.toggle("footer-in", e.isIntersecting);
        if (e.isIntersecting && txt && !txt._f) {
          txt._f = 1;
          scramble(txt);
        } else if (!e.isIntersecting && txt) {
          txt._f = 0;
        }
      });
    }, { threshold: 0.2 });
    fio.observe(footer);
  } else {
    footer.classList.add("footer-in");
  }
})();

function initProjectsSmoothGlide() {
  const cardsContainer = document.getElementById("cards");
  if (!cardsContainer) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("card-in");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  function bindCards() {
    const cards = Array.from(cardsContainer.querySelectorAll(".card.work"));
    let visibleIdx = 0;

    cards.forEach((card) => {
      if (card.hidden || card.style.display === "none") return;

      const delay = (visibleIdx % 2) * 140;
      card.style.setProperty("--stagger", `${delay}ms`);
      visibleIdx++;

      if (!card.classList.contains("card-in")) {
        observer.observe(card);
      }
    });
  }

  bindCards();

  const filterBtns = document.querySelectorAll("#work .filters button");
  filterBtns.forEach((btn) => {
    if (btn.dataset.glideBound) return;
    btn.dataset.glideBound = "1";
    btn.addEventListener("click", () => {
      requestAnimationFrame(() => {
        const cards = cardsContainer.querySelectorAll(".card.work");
        cards.forEach((c) => c.classList.remove("card-in"));
        bindCards();
      });
    });
  });
}

(function initXianxiaSkyBackground() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.id = "xi-sky-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  let w = 0, h = 0;
  const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
  resize(); window.addEventListener("resize", resize);

  const stars = Array.from({ length: 65 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 0.6 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2,
    speed: 0.015 + Math.random() * 0.025
  }));

  const qiMotes = Array.from({ length: 28 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.35,
    vy: -0.25 - Math.random() * 0.45,
    size: 1.5 + Math.random() * 2.5,
    alpha: 0.28 + Math.random() * 0.5,
    gold: Math.random() >= 0.7,
    wobble: Math.random() * Math.PI * 2
  }));

  const meteors = [];
  function spawnMeteor() {
    const startX = Math.random() * (w * 1.15);
    const speed = 7 + Math.random() * 6;
    const angle = Math.PI * 0.72 + (Math.random() - 0.5) * 0.14;
    meteors.push({
      x: startX, y: -40,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 110 + Math.random() * 120,
      gold: Math.random() < 0.35
    });
  }

  setTimeout(spawnMeteor, 1600);
  setInterval(() => { if (meteors.length < 3) spawnMeteor(); }, 2500);

  function render() {
    ctx.clearRect(0, 0, w, h);
    const isLight = document.documentElement.dataset.theme === "light";

    for (const s of stars) {
      s.phase += s.speed;
      const a = (isLight ? 0.14 : 0.22) + ((Math.sin(s.phase) + 1) / 2) * (isLight ? 0.3 : 0.55);
      ctx.fillStyle = isLight ? `rgba(126, 34, 206, ${a.toFixed(2)})` : `rgba(233, 213, 255, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x % w, s.y % h, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const m of qiMotes) {
      m.wobble += 0.02;
      m.x += m.vx + Math.sin(m.wobble) * 0.22;
      m.y += m.vy;
      if (m.y < -15) { m.y = h + 15; m.x = Math.random() * w; }
      if (m.x < -15) m.x = w + 15;
      if (m.x > w + 15) m.x = -15;

      const color = m.gold ? (isLight ? "#d97706" : "#f3c669") : (isLight ? "#7e22ce" : "#c084fc");
      ctx.save();
      ctx.globalAlpha = isLight ? m.alpha * 0.75 : m.alpha;
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (let i = meteors.length - 1; i >= 0; i--) {
      const mt = meteors[i];
      mt.x += mt.vx;
      mt.y += mt.vy;
      const tailX = mt.x - (mt.vx / Math.hypot(mt.vx, mt.vy)) * mt.len;
      const tailY = mt.y - (mt.vy / Math.hypot(mt.vx, mt.vy)) * mt.len;

      const grad = ctx.createLinearGradient(mt.x, mt.y, tailX, tailY);
      if (isLight) {
        grad.addColorStop(0, "rgba(107, 33, 168, 0.85)");
        grad.addColorStop(0.4, "rgba(168, 85, 247, 0.35)");
        grad.addColorStop(1, "rgba(168, 85, 247, 0)");
      } else if (mt.gold) {
        grad.addColorStop(0, "rgba(255, 250, 230, 0.95)");
        grad.addColorStop(0.35, "rgba(243, 198, 105, 0.55)");
        grad.addColorStop(1, "rgba(168, 85, 247, 0)");
      } else {
        grad.addColorStop(0, "rgba(250, 245, 255, 0.95)");
        grad.addColorStop(0.35, "rgba(192, 132, 252, 0.55)");
        grad.addColorStop(1, "rgba(126, 34, 206, 0)");
      }

      ctx.save();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.shadowColor = mt.gold ? "#f3c669" : "#c084fc";
      ctx.shadowBlur = isLight ? 6 : 14;
      ctx.beginPath();
      ctx.moveTo(mt.x, mt.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      ctx.fillStyle = isLight ? "#7e22ce" : "#ffffff";
      ctx.beginPath();
      ctx.arc(mt.x, mt.y, 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (mt.y > h + 160 || mt.x < -160) meteors.splice(i, 1);
    }

    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
})();

(function initPurpleThunderGate() {
  const intro = document.createElement("div");
  intro.id = "xianxia-intro";
  intro.innerHTML = `
    <div class="xi-gate left"><div class="xi-seal"></div></div>
    <div class="xi-gate right"><div class="xi-seal"></div></div>
    <div class="xi-flash"></div>
    <canvas id="xi-lightning-canvas"></canvas>
    <button class="xi-skip" type="button">Skip Intro ⚡</button>
  `;
  document.body.appendChild(intro);

  const canvas = intro.querySelector("#xi-lightning-canvas");
  const flash = intro.querySelector(".xi-flash");
  const ctx = canvas.getContext("2d");

  const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  resize(); window.addEventListener("resize", resize);

  function drawBolt(x1, y1, x2, y2, displace, branchChance) {
    if (displace < 4) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); return; }
    const midX = (x1 + x2) / 2 + (Math.random() - 0.5) * displace;
    const midY = (y1 + y2) / 2 + (Math.random() - 0.5) * displace;
    drawBolt(x1, y1, midX, midY, displace / 2, branchChance);
    drawBolt(midX, midY, x2, y2, displace / 2, branchChance);
    if (Math.random() < branchChance) {
      const a = (Math.random() - 0.5) * 1.4, len = displace * 1.6;
      ctx.save(); ctx.lineWidth = Math.max(0.8, ctx.lineWidth * 0.55);
      drawBolt(midX, midY, midX + Math.sin(a) * len, midY + Math.cos(a) * len, displace / 2.4, 0.1);
      ctx.restore();
    }
  }

  function strike(sx, tx, ty, main) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#a855f7"; ctx.shadowColor = "#c084fc"; ctx.shadowBlur = main ? 38 : 20; ctx.lineWidth = main ? 5 : 2.5;
    drawBolt(sx, 0, tx, ty, main ? 150 : 90, main ? 0.42 : 0.25);
    ctx.strokeStyle = "#faf5ff"; ctx.shadowColor = "#ffffff"; ctx.shadowBlur = 14; ctx.lineWidth = main ? 2 : 1;
    drawBolt(sx, 0, tx, ty, main ? 130 : 80, 0.15);
    flash.classList.add("boom"); requestAnimationFrame(() => flash.classList.remove("boom"));
    if (main) { intro.classList.add("struck", "shake"); setTimeout(() => intro.classList.remove("shake"), 320); }
    let op = 1;
    const fade = setInterval(() => {
      op -= 0.12; canvas.style.opacity = Math.max(0, op);
      if (op <= 0) { clearInterval(fade); ctx.clearRect(0, 0, canvas.width, canvas.height); canvas.style.opacity = 1; }
    }, 35);
  }

  const closeIntro = () => {
    intro.classList.add("open");
    setTimeout(() => intro.classList.add("done"), 1150);
    setTimeout(() => { window.removeEventListener("resize", resize); intro.remove(); }, 2000);
  };

  const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  const timers = [
    setTimeout(() => strike(cx - 170, cx - 50, cy + 35, false), 220),
    setTimeout(() => strike(cx + 190, cx + 65, cy - 25, false), 580),
    setTimeout(() => strike(cx + 15, cx, cy, true), 960),
    setTimeout(closeIntro, 1420)
  ];

  intro.querySelector(".xi-skip").addEventListener("click", () => { timers.forEach(clearTimeout); closeIntro(); });
})();

(function initSpiritSword() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const canvas = document.createElement("canvas"); canvas.id = "sword-trail-canvas"; document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  resize(); window.addEventListener("resize", resize);

  const sword = document.createElement("div"); sword.id = "spirit-sword";
  sword.innerHTML = `<img src="assets/img/xianxia-sword.png" alt="">`;
  document.body.appendChild(sword);

  let tx = window.innerWidth / 2, ty = window.innerHeight / 2, cx = tx, cy = ty, angle = -45;
  const particles = [], ribbon = [], colors = ["#e9d5ff", "#c084fc", "#a855f7", "#7e22ce", "#f3c669"];

  window.addEventListener("mousemove", e => {
    tx = e.clientX; ty = e.clientY;
    const hit = e.target.closest("a, button, .card, .sticker, .xi-node, .float-orb");
    sword.classList.toggle("active", Boolean(hit));
  }, { passive: true });

  function spawn(x, y, speed) {
    const count = Math.min(5, Math.max(1, Math.floor(speed / 6)));
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, v = 0.4 + Math.random() * 1.7;
      particles.push({
        x: x + (Math.random() - 0.5) * 16, y: y + (Math.random() - 0.5) * 16,
        vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.35, size: 1.5 + Math.random() * 2.6,
        alpha: 1, decay: 0.025 + Math.random() * 0.02, color: colors[Math.floor(Math.random() * colors.length)],
        star: Math.random() < 0.28
      });
    }
  }

  function loop() {
    const dx = tx - cx, dy = ty - cy, dist = Math.hypot(dx, dy);
    cx += dx * 0.15; cy += dy * 0.15;
    if (dist > 1.0) {
      const targetAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 45;
      let diff = ((targetAngle - angle + 540) % 360) - 180;
      angle += diff * 0.2;
      spawn(cx + 34, cy + 34, dist);
    }
    sword.style.transform = `translate3d(${cx + 12}px, ${cy + 12}px, 0) rotate(${angle.toFixed(1)}deg)`;
    ribbon.push({ x: cx + 34, y: cy + 34 });
    if (ribbon.length > 15) ribbon.shift();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (ribbon.length > 2) {
      for (let i = 1; i < ribbon.length; i++) {
        const p0 = ribbon[i - 1], p1 = ribbon[i], ratio = i / ribbon.length;
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = `rgba(192, 132, 252, ${ratio * 0.35})`; ctx.lineWidth = ratio * 4.2;
        ctx.lineCap = "round"; ctx.shadowColor = "#a855f7"; ctx.shadowBlur = 12; ctx.stroke();
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]; p.x += p.vx; p.y += p.vy; p.alpha -= p.decay;
      if (p.alpha <= 0) { particles.splice(i, 1); continue; }
      ctx.save(); ctx.globalAlpha = p.alpha; ctx.fillStyle = p.color; ctx.shadowColor = p.color; ctx.shadowBlur = 10;
      if (p.star) {
        const s = p.size * 1.9;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - s); ctx.lineTo(p.x + s * 0.32, p.y - s * 0.32);
        ctx.lineTo(p.x + s, p.y); ctx.lineTo(p.x + s * 0.32, p.y + s * 0.32);
        ctx.lineTo(p.x, p.y + s); ctx.lineTo(p.x - s * 0.32, p.y + s * 0.32);
        ctx.lineTo(p.x - s, p.y); ctx.lineTo(p.x - s * 0.32, p.y - s * 0.32);
        ctx.closePath(); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();

function initDesignCodePlayground() {
  const idc = document.querySelector("#education .idc");
  if (idc && !idc.dataset.enhanced) {
    idc.dataset.enhanced = "1";
    const swing = idc.closest(".swing");

    idc.addEventListener("pointermove", (e) => {
      const r = idc.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      idc.style.setProperty("--hx-foil", `${x.toFixed(1)}%`);
      idc.style.setProperty("--hy-foil", `${y.toFixed(1)}%`);
    });

    idc.addEventListener("click", () => {
      if (swing) {
        swing.classList.remove("is-swinging");
        void swing.offsetWidth;
        swing.classList.add("is-swinging");
      }
      idc.classList.remove("is-tapped");
      void idc.offsetWidth;
      idc.classList.add("is-tapped");
    });
  }

  const workCards = document.querySelectorAll("#cards .card.work");
  workCards.forEach((card) => {
    const thumb = card.querySelector(".thumb");
    const img = thumb?.querySelector(".screen img");
    if (!thumb || thumb.querySelector(".xi-wf-toggle")) return;

    if (img) {
      const calcPan = () => {
        const screenH = img.parentElement?.clientHeight || 160;
        const imgH = img.clientHeight || screenH;
        if (imgH > screenH + 12) {
          const diff = Math.min(imgH - screenH, imgH * 0.45);
          img.style.setProperty("--img-pan", `-${Math.round(diff)}px`);
        } else {
          img.style.setProperty("--img-pan", `-12%`);
        }
      };
      if (img.complete) calcPan();
      else img.addEventListener("load", calcPan, { once: true });
    }

    const wfBtn = document.createElement("button");
    wfBtn.type = "button";
    wfBtn.className = "xi-wf-toggle";
    wfBtn.textContent = "Wireframe";
    wfBtn.title = "Intip mode wireframe / blueprint";
    wfBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isWf = card.classList.toggle("wireframe-mode");
      wfBtn.textContent = isWf ? "Final UI" : "Wireframe";
    });
    thumb.appendChild(wfBtn);
  });
}

function initMobileGlassNavbar() {
  const origHeader = document.querySelector(".xi-pill-header");
  const origCapsule = origHeader?.querySelector(".xi-nav-capsule");
  const linksContainer = origCapsule?.querySelector(".links");
  const origThemeBtn = origCapsule?.querySelector(".xi-nav-theme");
  if (!origCapsule || !linksContainer) return;

  document.getElementById("xi-mob-nav-root")?.remove();
  document.querySelectorAll(".xi-mob-sheet").forEach((el) => el.remove());

  const root = document.createElement("div");
  root.id = "xi-mob-nav-root";
  root.className = "xi-mob-nav-root";

  const capsule = document.createElement("div");
  capsule.className = "xi-mob-capsule";

  const brand = document.createElement("a");
  brand.href = "#top";
  brand.className = "xi-mob-brand";
  brand.textContent = "Nadhira";

  const actions = document.createElement("div");
  actions.className = "xi-mob-actions";

  const divider = document.createElement("span");
  divider.className = "xi-mob-divider";
  actions.appendChild(divider);

  if (origThemeBtn) {
    const themeClone = origThemeBtn.cloneNode(true);
    themeClone.classList.add("xi-mob-theme-btn");
    themeClone.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      origThemeBtn.click();
      setTimeout(() => {
        themeClone.innerHTML = origThemeBtn.innerHTML;
      }, 20);
    });
    actions.appendChild(themeClone);
  }

  const burgerBtn = document.createElement("button");
  burgerBtn.type = "button";
  burgerBtn.className = "xi-mob-burger-btn";
  burgerBtn.setAttribute("aria-label", "Toggle Navigation Menu");
  burgerBtn.setAttribute("aria-expanded", "false");
  burgerBtn.innerHTML = `
    <svg class="xi-ico-hamburger" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
      <line x1="4" y1="7" x2="20" y2="7"></line>
      <line x1="4" y1="12" x2="20" y2="12"></line>
      <line x1="4" y1="17" x2="20" y2="17"></line>
    </svg>
    <svg class="xi-ico-close" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
      <line x1="6" y1="6" x2="18" y2="18"></line>
      <line x1="18" y1="6" x2="6" y2="18"></line>
    </svg>
  `;
  actions.appendChild(burgerBtn);

  capsule.appendChild(brand);
  capsule.appendChild(actions);
  root.appendChild(capsule);

  const sheet = document.createElement("div");
  sheet.className = "xi-mob-sheet";
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-label", "Navigation Menu");

  const navList = document.createElement("div");
  navList.className = "xi-mob-sheet-list";

  const rawLinks = Array.from(linksContainer.querySelectorAll("a"));
  const nonContactLinks = rawLinks.filter((a) => (a.getAttribute("href") || "") !== "#contact");
  const contactLink = rawLinks.find((a) => (a.getAttribute("href") || "") === "#contact");

  const safeText = (str) =>
    typeof esc === "function"
      ? esc(str)
      : String(str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");

  const sheetItems = [];
  nonContactLinks.forEach((origLink, idx) => {
    const href = origLink.getAttribute("href") || "#top";
    const label = origLink.textContent.trim();
    const item = document.createElement("a");
    item.href = href;
    item.className = "xi-mob-sheet-item" + (idx === 0 ? " is-active" : "");
    item.innerHTML = `<span>${safeText(label)}</span><i class="xi-mob-dot" aria-hidden="true"></i>`;
    item.addEventListener("click", () => {
      sheetItems.forEach((it) => it.el.classList.remove("is-active"));
      item.classList.add("is-active");
      closeSheet();
    });
    navList.appendChild(item);
    sheetItems.push({ el: item, id: href.replace(/^#/, "") });
  });

  sheet.appendChild(navList);

  const cta = document.createElement("a");
  cta.href = contactLink ? contactLink.getAttribute("href") || "#contact" : "#contact";
  cta.className = "xi-mob-sheet-cta";
  cta.innerHTML = `<span>Get in Touch</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>`;
  cta.addEventListener("click", () => closeSheet());
  sheet.appendChild(cta);

  root.appendChild(sheet);
  document.body.appendChild(root);

  function syncActiveSheetItem() {
    const y = window.innerHeight * 0.35;
    let activeIdx = 0;
    sheetItems.forEach((it, i) => {
      const target = it.id ? document.getElementById(it.id) : null;
      if (target && target.getBoundingClientRect().top <= y) activeIdx = i;
    });
    sheetItems.forEach((it, i) => it.el.classList.toggle("is-active", i === activeIdx));
  }

  function openSheet() {
    syncActiveSheetItem();
    sheet.classList.add("open");
    burgerBtn.classList.add("open");
    burgerBtn.setAttribute("aria-expanded", "true");
  }

  function closeSheet() {
    sheet.classList.remove("open");
    burgerBtn.classList.remove("open");
    burgerBtn.setAttribute("aria-expanded", "false");
  }

  burgerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (sheet.classList.contains("open")) closeSheet();
    else openSheet();
  });

  if (!window.__xiMobNavListenersBound) {
    window.__xiMobNavListenersBound = true;

document.addEventListener("click", e => {
  const s = e.target.closest && e.target.closest(".scroll");
  if (s) {
    const b = document.createElement("div");
    b.className = "lb " + (s.dataset.k === "phone" ? "ph" : "");
    b.innerHTML = s.dataset.k === "video"
      ? `<video src="${s.dataset.full}" controls autoplay loop playsinline></video>`
      : `<img src="${s.dataset.full}" alt="">`;
    b.onclick = ev => { if (ev.target === b) b.remove(); };
    document.body.appendChild(b);
  }
});

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const activeRoot = document.getElementById("xi-mob-nav-root");
        activeRoot?.querySelector(".xi-mob-sheet")?.classList.remove("open");
        const activeBurger = activeRoot?.querySelector(".xi-mob-burger-btn");
        activeBurger?.classList.remove("open");
        activeBurger?.setAttribute("aria-expanded", "false");
      }
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (sheet.classList.contains("open")) syncActiveSheetItem();
    },
    { passive: true }
  );
}

function initProjectCard3DTilt() {
  const cards = document.querySelectorAll("#cards .card.work");
  const isTouchDevice = matchMedia("(hover: none) and (pointer: coarse)").matches;

  cards.forEach((card) => {
    if (card.dataset.tiltReady) return;
    card.dataset.tiltReady = "1";

    const glow = document.createElement("div");
    glow.className = "card-cursor-glow";
    card.appendChild(glow);

    const updateTilt = (clientX, clientY) => {
      const rect = card.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const nx = Math.max(-0.5, Math.min(0.5, x / rect.width - 0.5));
      const ny = Math.max(-0.5, Math.min(0.5, y / rect.height - 0.5));

      const rotateX = (ny * -14).toFixed(2);
      const rotateY = (nx * 14).toFixed(2);

      card.classList.add("is-tilting");
      card.style.setProperty("--rx", `${rotateX}deg`);
      card.style.setProperty("--ry", `${rotateY}deg`);
      card.style.setProperty("--gx", `${((nx + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty("--gy", `${((ny + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty("--mx-card", `${x.toFixed(1)}px`);
      card.style.setProperty("--my-card", `${y.toFixed(1)}px`);
    };

    const resetTilt = () => {
      card.classList.remove("is-tilting");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    };

    // Desktop mouse & stylus
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse") updateTilt(e.clientX, e.clientY);
    });
    card.addEventListener("pointerleave", resetTilt);

    // Mobile touch: langsung miring, menyala & pan gambar saat disentuh jari
    card.addEventListener("touchstart", (e) => {
      const t = e.touches[0];
      if (!t) return;
      cards.forEach((other) => { if (other !== card) other.classList.remove("is-mobile-active"); });
      card.classList.add("is-mobile-active");
      updateTilt(t.clientX, t.clientY);
    }, { passive: true });

    card.addEventListener("touchmove", (e) => {
      const t = e.touches[0];
      if (t) updateTilt(t.clientX, t.clientY);
    }, { passive: true });

    card.addEventListener("touchend", () => {
      resetTilt();
      setTimeout(() => card.classList.remove("is-mobile-active"), 1400);
    }, { passive: true });
  });

  // Auto-spotlight & auto-pan preview saat kartu project masuk tengah layar di mobile
  if (isTouchDevice && "IntersectionObserver" in window && !window.__mobCardFocusObserver) {
    window.__mobCardFocusObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        if (entry.isIntersecting) {
          el.classList.add("is-mobile-focus");
          el.style.setProperty("--mx-card", "50%");
          el.style.setProperty("--my-card", "35%");
          scramble(el.querySelector("h3"));
        } else {
          el.classList.remove("is-mobile-focus");
        }
      });
    }, { threshold: 0.55, rootMargin: "-10% 0px -15% 0px" });

    cards.forEach((c) => window.__mobCardFocusObserver.observe(c));
  }
}

(function bindAbout3DInteraction() {
  if (window.__aboutTiltBound) return;
  window.__aboutTiltBound = true;

  const applyAboutTilt = (aboutBand, clientX, clientY) => {
    if (!aboutBand.querySelector(".card-cursor-glow")) {
      const glow = document.createElement("div");
      glow.className = "card-cursor-glow";
      aboutBand.prepend(glow);
    }

    const rect = aboutBand.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const nx = Math.max(-0.5, Math.min(0.5, x / rect.width - 0.5));
    const ny = Math.max(-0.5, Math.min(0.5, y / rect.height - 0.5));

    const rotateX = (ny * -9).toFixed(2);
    const rotateY = (nx * 9).toFixed(2);

    aboutBand.classList.add("is-tilting");
    aboutBand.style.setProperty("--rx", `${rotateX}deg`);
    aboutBand.style.setProperty("--ry", `${rotateY}deg`);
    aboutBand.style.setProperty("--mx-card", `${x.toFixed(1)}px`);
    aboutBand.style.setProperty("--my-card", `${y.toFixed(1)}px`);
  };

  const resetAboutTilt = (aboutBand) => {
    if (!aboutBand) return;
    aboutBand.classList.remove("is-tilting");
    aboutBand.style.setProperty("--rx", "0deg");
    aboutBand.style.setProperty("--ry", "0deg");
  };

  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const aboutBand = e.target.closest("#about .band.about");
    if (aboutBand) applyAboutTilt(aboutBand, e.clientX, e.clientY);
  }, { passive: true });

  document.addEventListener("pointerout", (e) => {
    const aboutBand = e.target.closest("#about .band.about");
    if (aboutBand && !aboutBand.contains(e.relatedTarget)) resetAboutTilt(aboutBand);
  });

  // Dukungan sentuhan (Touch) di Mobile untuk About Card
  document.addEventListener("touchstart", (e) => {
    const aboutBand = e.target.closest("#about .band.about");
    const t = e.touches[0];
    if (aboutBand && t) applyAboutTilt(aboutBand, t.clientX, t.clientY);
  }, { passive: true });

  document.addEventListener("touchmove", (e) => {
    const aboutBand = e.target.closest("#about .band.about");
    const t = e.touches[0];
    if (aboutBand && t) applyAboutTilt(aboutBand, t.clientX, t.clientY);
  }, { passive: true });

  document.addEventListener("touchend", (e) => {
    const aboutBand = e.target.closest("#about .band.about");
    if (aboutBand) resetAboutTilt(aboutBand);
  }, { passive: true });

  // Klik / tap foto polaroid untuk efek miring/memantul
  document.addEventListener("click", (e) => {
    const polaroid = e.target.closest("#about .polaroid");
    if (polaroid) {
      polaroid.classList.toggle("is-flipped-tilt");
    }
  });
})();

initProjectsSmoothGlide();
initProjectCard3DTilt();
initDesignCodePlayground();
initMobileGlassNavbar();

/* =========================================================================
   CELESTIAL DEPTH PARALLAX SCROLLING ENGINE
   ========================================================================= */
(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let currentScroll = window.scrollY;
  let smoothScroll = currentScroll;

  window.addEventListener("scroll", () => {
    currentScroll = window.scrollY;
  }, { passive: true });

  function updateScrollParallax() {
    // Lerp (interpolasi halus) agar gerakan scroll terasa seperti mentega (butter-smooth)
    smoothScroll += (currentScroll - smoothScroll) * 0.12;
    const vh = window.innerHeight || 800;

    // 1. Background Nebula bergerak sangat pelan
    const nebula = document.querySelector(".xi-nebula");
    if (nebula) {
      nebula.style.transform = `translate3d(0, ${(-smoothScroll * 0.08).toFixed(2)}px, 0)`;
    }

    // 2. Parallax pada Hero Section (aktif saat area atas masih terlihat)
    if (smoothScroll < vh * 1.4) {
      const hero = document.querySelector(".hero, #top");
      if (hero) {
        const orbit = hero.querySelector(".orbit, .rings, svg");
        const title = hero.querySelector("h1, .hero-title");
        const portrait = hero.querySelector(".portrait, .hero-img, img");
        const badge = hero.querySelector(".pill, .tag, .badge");

        const fadeProgress = Math.max(0, 1 - smoothScroll / (vh * 0.95));

        if (orbit) {
          orbit.style.transform = `translate3d(0, ${(smoothScroll * 0.22).toFixed(2)}px, 0) rotate(${(smoothScroll * 0.035).toFixed(2)}deg)`;
        }
        if (title) {
          title.style.transform = `translate3d(0, ${(-smoothScroll * 0.16).toFixed(2)}px, 0)`;
          title.style.opacity = fadeProgress.toFixed(3);
        }
        if (portrait) {
          portrait.style.transform = `translate3d(0, ${(smoothScroll * 0.11).toFixed(2)}px, 0)`;
        }
        if (badge) {
          badge.style.transform = `translate3d(0, ${(-smoothScroll * 0.08).toFixed(2)}px, 0) rotate(-6deg)`;
        }
      }
    }

    requestAnimationFrame(updateScrollParallax);
  }

  requestAnimationFrame(updateScrollParallax);
})();

/* =========================================================================
   XIANXIA IMMORTAL REALM — MULTI-LAYER CLOUD & HERO PARALLAX ENGINE
   ========================================================================= */
(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const cloudLayers = document.querySelectorAll(".xi-xianxia-clouds .xi-cloud-layer");
  let targetScroll = window.scrollY;
  let smoothScroll = targetScroll;
  let targetMouseX = 0;
  let targetMouseY = 0;
  let currentMouseX = 0;
  let currentMouseY = 0;
  let clock = 0;

  window.addEventListener("scroll", () => {
    targetScroll = window.scrollY;
  }, { passive: true });

  window.addEventListener("mousemove", e => {
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function animateCelestialRealm() {
    clock += 0.012;
    smoothScroll += (targetScroll - smoothScroll) * 0.1;
    currentMouseX += (targetMouseX - currentMouseX) * 0.06;
    currentMouseY += (targetMouseY - currentMouseY) * 0.06;

    // 1. Gerakkan 3 lapis awan Xianxia (Scroll + Ambient Drift + Mouse)
    cloudLayers.forEach((layer, idx) => {
      const speed = parseFloat(layer.dataset.speed || "0.2");
      const driftAmp = parseFloat(layer.dataset.drift || "20");

      const ambientX = Math.sin(clock + idx * 1.4) * driftAmp;
      const ambientY = Math.cos(clock * 0.8 + idx) * (driftAmp * 0.25);

      const scrollShiftY = -(smoothScroll * speed * 0.22);
      const mouseShiftX = currentMouseX * (speed * 42);
      const mouseShiftY = currentMouseY * (speed * 26);

      const x = ambientX + mouseShiftX;
      const y = ambientY + scrollShiftY + mouseShiftY;

      layer.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    });

    // 2. Parallax kedalaman ringan pada elemen Hero saat scroll ke bawah
    const vh = window.innerHeight || 800;
    if (smoothScroll < vh * 1.3) {
      const hero = document.querySelector(".hero, #top");
      if (hero) {
        const orbit = hero.querySelector(".orbit, .rings, svg");
        const title = hero.querySelector("h1, .hero-title");
        const portrait = hero.querySelector(".portrait, .hero-img, img");

        if (orbit) {
          orbit.style.transform = `translate3d(0, ${(smoothScroll * 0.18).toFixed(2)}px, 0) rotate(${(smoothScroll * 0.03).toFixed(2)}deg)`;
        }
        if (title) {
          title.style.transform = `translate3d(0, ${(-smoothScroll * 0.14).toFixed(2)}px, 0)`;
        }
        if (portrait) {
          portrait.style.transform = `translate3d(0, ${(smoothScroll * 0.09).toFixed(2)}px, 0)`;
        }
      }
    }

    requestAnimationFrame(animateCelestialRealm);
  }

  requestAnimationFrame(animateCelestialRealm);
})();
