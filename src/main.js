import "./scss/main.scss";
const $ = (q) => document.querySelector(q),
  all = (q) => Array.from(document.querySelectorAll(q));
const icons = {
  mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  x: '<path d="m6 6 12 12M6 18 18 6"/>',
  map: '<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7Zm-10 10 10 5 10-5M2 17l10 5 10-5"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
  li: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3 1.5h18a1.5 1.5 0 0 1 1.5 1.5v18a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 21V3A1.5 1.5 0 0 1 3 1.5ZM5 9v10.5h3V9Zm1.5-5.3a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 1 0 0-3.7ZM10.2 9v10.5h3.1v-5.3c0-3.5 3.95-3.6 3.95-.1v5.4h3.1v-6.2c0-5.8-5.45-5.4-7.05-3V9Z"/>',
  gh: '<path d="M9 22v-3.3c-4.8 1.3-4.8-2.4-6.8-3m13.6 6.3v-3.6c0-1.2-.35-1.9-1-2.55 3.3-.37 6.7-1.55 6.7-7a5.4 5.4 0 0 0-1.45-3.8A5.1 5.1 0 0 0 19.9 1.5s-1.15-.4-4 1.45a14 14 0 0 0-7.6 0C5.45 1.1 4.3 1.5 4.3 1.5a5.1 5.1 0 0 0-.15 3.55 5.4 5.4 0 0 0-1.45 3.8c0 5.4 3.4 6.63 6.7 7-.55.6-.7 1.4-.7 2.5"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  server:
    '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h1M6 17.5h1"/>',
  code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18"/>',
  cloud: '<path d="M7 19a5 5 0 1 1 0-10 7 7 0 0 1 13.4 2.5A4 4 0 0 1 18 19Z"/>',
  nodes:
    '<circle cx="5" cy="5" r="3"/><circle cx="19" cy="12" r="3"/><circle cx="5" cy="19" r="3"/><path d="M5 8v8m3 2 8-5M8 6l8 5"/>',
};
const icon = (n) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  icons[n] +
  "</svg>";
all("[data-icon]").forEach((e) => (e.outerHTML = icon(e.dataset.icon)));
const git = "https://github.com/Ciscojes/";
const projects = [
  {
    title: "ORQENTIVA",
    repo: "orqentiva-technologies",
    media: "orq.jpg",
    tag: ["Backend · Agentes IA", "Backend · AI agents"],
    alt: ["Portada de ORQENTIVA Technologies", "ORQENTIVA Technologies home page"],
    description: [
      "Asistente de reservas que consulta horarios y responde preguntas con fuentes de cada negocio.",
      "A booking assistant that checks schedules and answers questions using each business’s own documents.",
    ],
    stack: "FastAPI · PostgreSQL · LangGraph · React",
    context: [
      "Para mi proyecto final de máster desarrollé un MVP con dos barberías ficticias. Cada una tiene su propia agenda y sus propias políticas de cancelación.",
      "For my master’s project, I built an MVP using two fictional barbershops. Each has its own schedule and cancellation policies.",
    ],
    facts: [
      [
        "LangGraph pide los datos que faltan. El cliente confirma y la API valida el turno antes de guardar la reserva.",
        "LangGraph asks for missing details. The customer confirms and the API validates the time slot before saving the booking.",
      ],
      [
        "La búsqueda híbrida combina palabras y embeddings. Limitada a cuatro párrafos, recuperó la fuente esperada en 26 de 32 preguntas de prueba.",
        "Hybrid retrieval combines keywords and embeddings. With a four-paragraph limit, it found the expected source for 26 of 32 test questions.",
      ],
      [
        "Al integrar el PR #3 se aprobaron 261 pruebas de Python.",
        "All 261 Python tests passed when PR #3 was merged.",
      ],
    ],
    links: [
      ["Evaluación RAG", "RAG evaluation", "/blob/main/docs/evaluation-019/informe-rag.md"],
      ["Pruebas", "Test run", "/actions/runs/49717164965"],
      ["Vídeo del proyecto", "Project video", "/blob/main/frontend/public/presentacion.mp4"],
    ],
  },
  {
    title: "CloudPulse HA",
    repo: "cloudpulse-ha",
    media: "cloud.png",
    tag: ["Infraestructura · AWS", "Infrastructure · AWS"],
    alt: ["Panel de estado de CloudPulse HA", "CloudPulse HA status dashboard"],
    description: [
      "Panel para comprobar qué instancia EC2 atiende una petición y si NGINX responde.",
      "A dashboard that identifies the EC2 instance serving a request and checks whether NGINX responds.",
    ],
    stack: "AWS EC2 · Amazon Linux · NGINX · Bash",
    context: [
      "Desplegué una demostración en una instancia EC2 en Irlanda. El panel muestra el identificador del servidor, la zona de disponibilidad y el estado HTTP.",
      "I deployed a demo on one EC2 instance in Ireland. The dashboard shows the server ID, availability zone and HTTP status.",
    ],
    facts: [
      [
        "Automaticé la instalación de NGINX con Bash y consulté los metadatos mediante IMDSv2.",
        "I automated NGINX installation with Bash and retrieved metadata through IMDSv2.",
      ],
      [
        "Comprobé la respuesta HTTP 200 y el estado del sistema, la instancia y el almacenamiento EBS.",
        "I verified the HTTP 200 response and the system, instance and EBS checks.",
      ],
      [
        "El entorno de demostración ya se cerró. Las capturas y el script están disponibles en GitHub.",
        "The demo environment has been shut down. Screenshots and the installation script remain available on GitHub.",
      ],
    ],
    links: [
      ["Resultados", "Results", "/blob/main/docs/RESULTADOS.md"],
      ["Script de instalación", "Setup script", "/blob/main/deploy/install-nginx.sh"],
    ],
  },
  {
    title: "JobRadar",
    repo: "jobradar",
    media: "jobradar-nextjs.png",
    tag: ["Full Stack · Colaboración", "Full Stack · Team project"],
    alt: ["Inicio de sesión de JobRadar", "JobRadar sign-in page"],
    description: [
      "Plataforma colaborativa para automatizar búsquedas de empleo y recibir alertas por Telegram.",
      "A team project that automates job searches and sends new matches through Telegram.",
    ],
    stack: "Next.js · FastAPI · PostgreSQL · Docker",
    context: [
      "JobRadar reúne ofertas y candidaturas en un solo lugar. El usuario guarda sus preferencias y puede seguir el estado de cada solicitud.",
      "JobRadar brings job openings and applications together. Users save their preferences and track each application.",
    ],
    facts: [
      [
        "Trabajé en el frontend con Next.js y en la experiencia de usuario.",
        "I worked on the Next.js frontend and user experience.",
      ],
      [
        "Colaboré en las notificaciones, las pruebas y el flujo de trabajo del equipo.",
        "I contributed to notifications, testing and the team’s development workflow.",
      ],
    ],
    links: [
      ["Equipo", "Team", "/blob/main/README.md#equipo"],
      ["Integración continua", "Continuous integration", "/actions"],
    ],
  },
  {
    title: "Atajo",
    repo: "atajo",
    media: "atajo.png",
    mobile: "atajo-movil.png",
    demo: "https://ciscojes.github.io/atajo/?preview",
    tag: ["Aplicación web · Supabase", "Web app · Supabase"],
    alt: ["Panel de Atajo con categorías, favoritos y enlaces", "Atajo dashboard with categories, favorites and links"],
    description: [
      "Organiza enlaces por categoría y encuentra tus favoritos desde el móvil o el escritorio. Prueba la colección de ejemplo sin crear una cuenta.",
      "Organize bookmarks by category and find your favorites on mobile or desktop. Explore the sample collection without creating an account.",
    ],
    stack: "JavaScript · Supabase · PostgreSQL · Playwright · GitHub Actions",
    context: [
      "Desarrollé Atajo para guardar y consultar enlaces en distintos dispositivos. La demo usa una colección temporal que se restablece al recargar la página.",
      "I built Atajo to save and find bookmarks across devices. The demo uses a temporary collection that resets on reload.",
    ],
    facts: [
      [
        "Configuré la autenticación con Supabase y las políticas de acceso por fila en PostgreSQL para que cada persona gestione sus propios enlaces.",
        "I configured Supabase authentication and PostgreSQL row-level security so each person can manage their own bookmarks.",
      ],
      [
        "Si una búsqueda no encuentra coincidencias en la categoría actual, se puede ampliar a toda la colección sin volver a escribirla.",
        "When a search finds no matches in the current category, users can search the entire collection without retyping the query.",
      ],
      [
        "Automaticé pruebas de búsqueda, edición, orden y accesibilidad en Playwright para escritorio y móvil.",
        "I automated desktop and mobile tests for search, editing, reordering and accessibility with Playwright.",
      ],
    ],
    links: [
      ["Políticas de acceso", "Access policies", "/blob/main/supabase/schema.sql"],
      ["Pruebas", "Tests", "/blob/main/tests/atajo.spec.js"],
    ],
  },
];
const others = [
  [
    "AICON Web",
    "aicon-web",
    "Catálogo inmobiliario y CRM con Next.js y Supabase.",
    "Real estate catalog and CRM built with Next.js and Supabase.",
  ],
  [
    "Deciflujo",
    "deciflujo",
    "Gestión de cuentas, presupuestos y cierres para pymes.",
    "Accounts, budgets and monthly closing for small businesses.",
  ],
  [
    "Tutor HTML & CSS",
    "tutor-css-gemini",
    "Consultas a documentos PDF con Gemini, OCR y SQLite FTS5.",
    "PDF question answering with Gemini, OCR and SQLite FTS5.",
  ],
  [
    "Brújula Máster IA",
    "brujula-master-ia",
    "Sesiones de estudio con repaso espaciado y un tutor con IA.",
    "Study sessions with spaced repetition and an AI tutor.",
  ],
  [
    "GathSession",
    "Gathsession",
    "Página adaptable para una comunidad digital.",
    "Responsive landing page for an online community.",
  ],
  [
    "Beauty Spa",
    "spa-beauty",
    "Maquetación responsive a partir de un diseño de Figma.",
    "Responsive frontend based on a Figma design.",
  ],
  [
    "Adam Keyes Portfolio",
    "adam-keyes-portfolio",
    "Práctica de maquetación con HTML semántico y Sass.",
    "A portfolio layout built with semantic HTML and Sass.",
  ],
];
let lang = 0;
const t = (a, b) => (lang ? b : a);
const sections = all("[data-en]");
sections.forEach((e) => (e.dataset.es = e.textContent));
function demoLink(p) {
  return p.demo
    ? `<a class="textbtn demo" href="${p.demo}">${t("Probar sin cuenta", "Try the demo")}</a>`
    : "";
}
function cards() {
  $("#featured").innerHTML = projects
    .map(
      (p, i) => `<article class="project${p.demo ? " with-demo" : ""}"${p.demo ? ` id="${p.repo}"` : ""}>
<div class="cover ${p.media.split(".")[0]}"><img src="/imagenes/${p.media}" alt="${p.alt[lang]}">${p.mobile ? `<img class="mobile-shot" loading="lazy" src="/imagenes/${p.mobile}" alt="${t("Vista móvil de", "Mobile view of")} ${p.title}">` : ""}</div>
<div class="cardside"><div class="meta">${p.tag[lang]}</div><h3>${p.title}</h3><p>${p.description[lang]}</p>
<div class="project-links"><button class="open textbtn" data-index="${i}" aria-label="${t("Ver detalles de", "View details for")} ${p.title}">${t("Ver detalles", "View details")}</button>${demoLink(p)}<a href="${git + p.repo}" aria-label="${p.title} · GitHub">${icon("gh")}</a></div></div></article>`,
    )
    .join("");
  $("#others").innerHTML = others
    .map(
      (o) =>
        `<div class="other"><h3>${o[0]}</h3><p>${o[lang + 2]}</p><a class="textbtn" aria-label="${o[0]} · GitHub" href="${git + o[1]}">GitHub</a></div>`,
    )
    .join("");
  all(".open").forEach((b) => (b.onclick = () => openDetails(projects[b.dataset.index])));
}
const dlg = $("#detail");
function openDetails(p) {
  $("#content").innerHTML =
    `<div class="meta">${p.tag[lang]}</div><h2 id="project-title">${p.title}</h2><p>${p.context[lang]}</p><h3>${t("Mi aportación", "My contribution")}</h3><ul>${p.facts.map((f) => "<li>" + f[lang] + "</li>").join("")}</ul><h3>${t("Tecnologías del proyecto", "Project stack")}</h3><p>${p.stack}</p><div class="links">${demoLink(p)}${p.links.map((l) => '<a href="' + git + p.repo + l[2] + '">' + l[lang] + "</a>").join("")}</div><a class="btn primary" href="${git + p.repo}">${icon("gh")}${t("Ver repositorio", "View repository")}</a>`;
  dlg.showModal();
  dlg.scrollTop = 0;
}
$(".close").onclick = () => dlg.close();
dlg.addEventListener("click", (e) => {
  if (e.target === dlg) dlg.close();
});
function more() {
  let on = !$("#others").hidden;
  $("#show").setAttribute("aria-expanded", String(on));
  $("#show span").textContent = on
    ? t("Mostrar menos", "Show fewer")
    : t("Ver todos los proyectos", "View all projects");
}
$("#show").onclick = () => {
  const o = $("#others");
  o.hidden = !o.hidden;
  more();
  if (!o.hidden) o.scrollIntoView({ block: "nearest" });
  else $("#proyectos").scrollIntoView();
};
const toggle = $("#toggle"),
  nav = $("#nav");
function menu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("visible", open);
  toggle.innerHTML = icon(open ? "x" : "menu");
}
toggle.onclick = () => menu(!nav.classList.contains("visible"));
document.addEventListener("click", (e) => {
  if (!e.composedPath().includes(toggle)) {
    if (!nav.contains(e.target) || e.target.closest("a")) menu(false);
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("visible")) {
    menu(false);
    toggle.focus();
  }
});
function language(n) {
  lang = n;
  document.documentElement.lang = t("es", "en");
  document.title = t(
    "Jesús Granados | Backend Python e IA aplicada",
    "Jesús Granados | Python Backend & Applied AI",
  );
  sections.forEach((e) => (e.textContent = e.dataset[document.documentElement.lang]));
  all("[data-lang]").forEach((e) =>
    e.setAttribute("aria-pressed", String(e.dataset.lang === document.documentElement.lang)),
  );
  $(".close").setAttribute("aria-label", t("Cerrar", "Close"));
  nav.setAttribute("aria-label", t("Secciones", "Sections"));
  toggle.setAttribute("aria-label", t("Menú", "Menu"));
  cards();
  more();
}
all("[data-lang]").forEach((b, i) => (b.onclick = () => language(i)));
language(0);
const navlinks = all("#nav a");
function active() {
  let id = all("main section[id]")
    .filter((s) => s.getBoundingClientRect().top <= 130)
    .pop()?.id;
  navlinks.forEach((a) => a.classList.toggle("active", a.hash === "#" + id));
}
window.addEventListener("scroll", active, { passive: true });
active();
