/* =========================================================
   Portafolio — Carlos David Cerda Díaz
   Todo el contenido editable está en los objetos de abajo:
   TEXTOS (interfaz), PROYECTOS, STACK y TIMELINE.
   ========================================================= */

const GITHUB = "https://github.com/DAVIS10201995";

/* ---------- Textos de la interfaz (ES / EN) ---------- */
const TEXTOS = {
  es: {
    skip: "Saltar a proyectos",
    "nav.about": "Sobre mí", "nav.projects": "Proyectos", "nav.stack": "Stack",
    "nav.experience": "Experiencia", "nav.contact": "Contacto",
    "hero.eyebrow": "Ingeniería en Sistemas Computacionales · Morelia, México",
    "hero.lead": "Construyo APIs, diseño bases de datos y llevo aplicaciones hasta producción con Docker, Kubernetes y AWS. Busco residencia profesional a partir de enero de 2027.",
    "hero.cta1": "Ver proyectos", "hero.cta2": "Descargar CV",
    "about.title": "Sobre mí",
    "about.p1": "Soy estudiante de 9.º semestre de Ingeniería en Sistemas Computacionales en el Instituto Tecnológico de Morelia, con promedio de 91.27. Me enfoco en el lado del servidor: APIs, modelado de datos e infraestructura.",
    "about.p2": "Mi trabajo casi nunca se ve en una captura de pantalla: vive en el código, en la terminal y en los clústeres. Por eso aquí cada proyecto enlaza a su repositorio y explica qué construí y cómo lo validé.",
    "about.p3": "Antes de la ingeniería concluí la carrera de Música con especialidad en guitarra. De ahí traigo la disciplina de practicar a diario y la paciencia para resolver problemas difíciles paso a paso.",
    "facts.gpa": "promedio general", "facts.semnum": "9.º", "facts.sem": "semestre · 90.8 % de créditos",
    "facts.k8s": "calificación en Kubernetes con pruebas de fallo en vivo", "facts.en": "nivel de inglés",
    "projects.title": "Proyectos",
    "projects.lead": "Proyectos de backend, datos e infraestructura. Haz clic en cualquiera para ver cómo lo construí.",
    "projects.details": "Detalle técnico", "projects.more": "Ver detalle →", "projects.others": "Más proyectos", "projects.prev": "Proyecto anterior", "projects.next": "Siguiente proyecto", "projects.close": "Cerrar", "projects.slide": "Proyecto", "projects.repo": "Repositorio ↗", "projects.profile": "Ver en GitHub ↗",
    "filter.all": "Todos",
    "stack.title": "Stack técnico",
    "exp.title": "Experiencia y formación",
    "contact.title": "Contacto",
    "contact.lead": "Estoy buscando residencia profesional (enero – junio 2027), en remoto, Guadalajara o San Luis Potosí. Escríbeme.",
    "contact.copy": "Copiar correo", "contact.copied": "¡Correo copiado!"
  },
  en: {
    skip: "Skip to projects",
    "nav.about": "About", "nav.projects": "Projects", "nav.stack": "Stack",
    "nav.experience": "Experience", "nav.contact": "Contact",
    "hero.eyebrow": "Computer Systems Engineering · Morelia, Mexico",
    "hero.lead": "I build APIs, design databases and take applications all the way to production with Docker, Kubernetes and AWS. Looking for an internship starting January 2027.",
    "hero.cta1": "View projects", "hero.cta2": "Download resume",
    "about.title": "About me",
    "about.p1": "I'm a final-semester Computer Systems Engineering student at Instituto Tecnológico de Morelia (GPA 91.27/100). I focus on the server side: APIs, data modeling and infrastructure.",
    "about.p2": "My work rarely shows up in a screenshot: it lives in code, in the terminal and in clusters. That's why every project here links to its repository and explains what I built and how I validated it.",
    "about.p3": "Before engineering I completed a degree in Music with a guitar major. It taught me the discipline of daily practice and the patience to solve hard problems step by step.",
    "facts.gpa": "GPA (out of 100)", "facts.semnum": "9th", "facts.sem": "semester · 90.8% of credits",
    "facts.k8s": "Kubernetes course grade, with live failure tests", "facts.en": "English level",
    "projects.title": "Projects",
    "projects.lead": "Backend, data and infrastructure projects. Click any of them to see how I built it.",
    "projects.details": "Technical details", "projects.more": "View details →", "projects.others": "More projects", "projects.prev": "Previous project", "projects.next": "Next project", "projects.close": "Close", "projects.slide": "Project", "projects.repo": "Repository ↗", "projects.profile": "View on GitHub ↗",
    "filter.all": "All",
    "stack.title": "Tech stack",
    "exp.title": "Experience & education",
    "contact.title": "Contact",
    "contact.lead": "I'm looking for an internship (January – June 2027), remote, in Guadalajara or San Luis Potosí. Get in touch.",
    "contact.copy": "Copy email", "contact.copied": "Email copied!"
  }
};

/* ---------- Proyectos ----------
   repo: pon aquí la URL del repositorio de cada proyecto.
   Si queda vacío, el botón lleva a tu perfil de GitHub. */
const PROYECTOS = [
  {
    id: "consultorio",
    logos: ["kubernetes", "laravel", "react", "postgresql", "mongodb", "traefikproxy", "helm", "prometheus", "grafana"],
    featured: true,
    category: "devops",
    badge: { es: "Calificación: 100", en: "Grade: 100/100" },
    kind: { es: "Kubernetes · Plataforma completa", en: "Kubernetes · Full platform" },
    title: { es: "Sistema de consultorio dental en Kubernetes", en: "Dental clinic system on Kubernetes" },
    summary: {
      es: "Aplicación completa (API, frontend y worker) desplegada en dos clústeres, desarrollo y producción, con seguridad de red, HTTPS, autoescalado y observabilidad. Validada en vivo apagando bases de datos y nodos.",
      en: "Full application (API, frontend and worker) deployed to two clusters, development and production, with network security, HTTPS, autoscaling and observability. Validated live by shutting down databases and nodes."
    },
    arch: ["Traefik (HTTPS)", "React + Nginx", "Laravel API", "PostgreSQL", "Outbox worker", "MongoDB"],
    tags: ["Laravel", "React", "PostgreSQL", "MongoDB", "Kubernetes", "Kustomize", "Helm", "Traefik", "Calico", "Prometheus", "Grafana", "Loki"],
    details: {
      es: [
        "Clúster de producción de 3 nodos (minikube) con control plane aislado, API y frontend con 2 réplicas en nodos distintos, HPA de 2 a 6 réplicas y PodDisruptionBudgets.",
        "NetworkPolicies con denegación por defecto y una matriz de flujos explícita (web → API → bases de datos).",
        "Entrada HTTPS con Traefik y Gateway API, redirección de HTTP a HTTPS y logs de acceso en JSON.",
        "Cuentas de PostgreSQL con mínimo privilegio (migrador y app separados) y migraciones ejecutadas como Jobs.",
        "Patrón outbox hacia MongoDB: probado apagando Mongo y verificando la recuperación sin eventos duplicados (idempotencia).",
        "Observabilidad con Prometheus, Grafana, Loki y Alloy, más exportadores de PostgreSQL y MongoDB; charts de Helm revisados para quitar permisos de más.",
        "Manifiestos organizados con Kustomize: base común y capas de desarrollo y producción."
      ],
      en: [
        "3-node production cluster (minikube) with an isolated control plane, API and frontend running 2 replicas on separate nodes, HPA from 2 to 6 replicas and PodDisruptionBudgets.",
        "Default-deny NetworkPolicies with an explicit traffic matrix (web → API → databases).",
        "HTTPS ingress with Traefik and the Gateway API, HTTP-to-HTTPS redirect and JSON access logs.",
        "Least-privilege PostgreSQL accounts (separate migrator and app roles) with migrations run as Jobs.",
        "Outbox pattern to MongoDB: tested by shutting Mongo down and verifying recovery with no duplicate events (idempotency).",
        "Observability with Prometheus, Grafana, Loki and Alloy, plus PostgreSQL and MongoDB exporters; Helm charts reviewed to strip excess permissions.",
        "Manifests organized with Kustomize: a shared base plus development and production overlays."
      ]
    },
    repo: ""
  },
  {
    id: "esco",
    featured: true,
    logos: ["python", "fastapi", "postgresql", "supabase", "huggingface"],
    category: "datos",
    kind: { es: "Datos · IA aplicada", en: "Data · Applied AI" },
    title: { es: "API de búsqueda semántica de ocupaciones (ESCO)", en: "Semantic search API for occupations (ESCO)" },
    summary: {
      es: "API que encuentra ocupaciones y habilidades del catálogo europeo ESCO por significado, no solo por palabras exactas, usando embeddings y búsqueda vectorial en PostgreSQL.",
      en: "API that finds occupations and skills from the European ESCO catalog by meaning, not just exact words, using embeddings and vector search in PostgreSQL."
    },
    tags: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Supabase", "sentence-transformers"],
    details: {
      es: [
        "Pipeline de ingesta desde la API de ESCO con manejo de paginación y límites de peticiones.",
        "Embeddings de 384 dimensiones con all-MiniLM-L6-v2 e índices HNSW (distancia coseno).",
        "Filtrado por umbral de distancia para devolver solo resultados relevantes.",
        "Migración de PostgreSQL local a Supabase y configuración de CORS para consumir la API desde el frontend."
      ],
      en: [
        "Ingestion pipeline from the ESCO API handling pagination and rate limits.",
        "384-dimension embeddings with all-MiniLM-L6-v2 and HNSW indexes (cosine distance).",
        "Distance-threshold filtering so only relevant results are returned.",
        "Migrated from local PostgreSQL to Supabase and configured CORS for frontend access."
      ]
    },
    repo: ""
  },
  {
    id: "saas-aws",
    featured: true,
    logos: ["aws", "docker", "dynamodb", "github"],
    category: "cloud",
    kind: { es: "Nube · Equipo de 2", en: "Cloud · Team of 2" },
    title: { es: "SaaS multi-organización en AWS", en: "Multi-tenant SaaS on AWS" },
    summary: {
      es: "Plataforma SaaS segura para varios consultorios, cada uno con sus propios usuarios y roles. Fui responsable de la aplicación y su seguridad.",
      en: "Secure SaaS platform for multiple clinics, each with its own users and roles. I owned the application and its security."
    },
    arch: ["CloudFront", "EC2 (Docker)", "RDS", "DynamoDB"],
    tags: ["AWS", "EC2", "RDS", "S3", "CloudFront", "DynamoDB", "Elastic Beanstalk", "Docker"],
    details: {
      es: [
        "Roles por organización (admin, capturista y lector) con aislamiento de datos entre consultorios.",
        "CloudFront como única entrada, enviando /api a la EC2; VPC sin NAT con endpoint privado hacia DynamoDB.",
        "Acceso a servidores con AWS Systems Manager (SSM) en lugar de SSH.",
        "Trabajo organizado por fases e issues en GitHub con responsabilidades claras por persona."
      ],
      en: [
        "Per-organization roles (admin, data-entry and read-only) with data isolation between clinics.",
        "CloudFront as the single entry point, routing /api to EC2; a VPC without NAT and a private DynamoDB endpoint.",
        "Server access through AWS Systems Manager (SSM) instead of SSH.",
        "Work organized in phases and GitHub issues with clear ownership per person."
      ]
    },
    repo: "https://github.com/DAVIS10201995/consultorio-saas-aws"
  },
  {
    id: "proxmox",
    logos: ["proxmox", "ceph", "debian"],
    category: "devops",
    kind: { es: "Infraestructura", en: "Infrastructure" },
    title: { es: "Clúster de virtualización con Proxmox", en: "Proxmox virtualization cluster" },
    summary: {
      es: "Administración de un clúster Proxmox de 6 nodos con contenedores Linux para entornos de desarrollo y QA.",
      en: "Administration of a 6-node Proxmox cluster with Linux containers for development and QA environments."
    },
    tags: ["Proxmox VE", "Ceph", "Linux", "LXC", "Networking", "DNS"],
    details: {
      es: [
        "Contenedores Debian para aplicaciones de desarrollo dentro de la red interna.",
        "Bridge de red dedicado para el tráfico de almacenamiento Ceph.",
        "Configuración de DNS interno y de un entorno de QA con su propio dominio."
      ],
      en: [
        "Debian containers for development apps inside the internal network.",
        "Dedicated network bridge for Ceph storage traffic.",
        "Internal DNS setup and a QA environment with its own domain."
      ]
    },
    repo: ""
  },
  {
    id: "raspberry-acceso",
    logos: ["raspberrypi", "python"],
    category: "iot",
    kind: { es: "IoT · Hardware", en: "IoT · Hardware" },
    title: { es: "Filtro de seguridad con Raspberry Pi", en: "Raspberry Pi security gate" },
    summary: {
      es: "Sistema de control de acceso con lector NFC, cámara y micrófono, que responde con LEDs, bocina y un servomotor. Corre en una Raspberry Pi de 1 GB de RAM.",
      en: "Access-control system with an NFC reader, camera and microphone that responds with LEDs, a speaker and a servo. Runs on a 1 GB Raspberry Pi."
    },
    tags: ["Python", "Raspberry Pi", "GPIO", "NFC"],
    details: {
      es: [
        "Integración de varios sensores y actuadores desde Python sobre GPIO.",
        "Optimizado para el poco hardware disponible (1 GB de RAM)."
      ],
      en: [
        "Integrates several sensors and actuators from Python over GPIO.",
        "Tuned for very limited hardware (1 GB of RAM)."
      ]
    },
    repo: ""
  },
  {
    id: "asistente-voz",
    logos: ["raspberrypi", "ollama", "python"],
    category: "iot",
    kind: { es: "IA en el borde", en: "Edge AI" },
    title: { es: "Asistente de voz local con Ollama", en: "Local voice assistant with Ollama" },
    summary: {
      es: "Asistente que agenda citas por voz para una agencia automotriz, con reconocimiento de voz y un modelo de lenguaje corriendo localmente en una Raspberry Pi.",
      en: "Voice assistant that books appointments for a car dealership, with speech recognition and a language model running locally on a Raspberry Pi."
    },
    tags: ["Python", "Ollama", "SpeechRecognition", "PyAudio", "Raspberry Pi"],
    details: {
      es: [
        "Modelo smollm2:360m servido con Ollama, elegido para caber en 1 GB de RAM.",
        "Flujo de voz a texto con SpeechRecognition y PyAudio."
      ],
      en: [
        "smollm2:360m model served with Ollama, chosen to fit in 1 GB of RAM.",
        "Speech-to-text flow with SpeechRecognition and PyAudio."
      ]
    },
    repo: ""
  }
];

/* ---------- Logos ----------
   Clave = archivo en assets/icons/<clave>.svg, valor = nombre que se muestra.
   Logos de Devicon (licencia MIT). */
const ICONOS = {
  kubernetes: "Kubernetes", laravel: "Laravel", react: "React", postgresql: "PostgreSQL",
  mongodb: "MongoDB", traefikproxy: "Traefik", helm: "Helm", prometheus: "Prometheus",
  grafana: "Grafana", python: "Python", fastapi: "FastAPI", supabase: "Supabase",
  huggingface: "sentence-transformers", aws: "AWS", docker: "Docker", dynamodb: "DynamoDB",
  github: "GitHub", proxmox: "Proxmox", ceph: "Ceph", debian: "Debian",
  raspberrypi: "Raspberry Pi", ollama: "Ollama", java: "Java", spring: "Spring Boot",
  php: "PHP", javascript: "JavaScript", express: "Express.js", git: "Git", gitlab: "GitLab",
  vscode: "VS Code", nginx: "Nginx"
};
const ICONO_DE = Object.fromEntries(Object.entries(ICONOS).map(([k, v]) => [v, k]));

/* ---------- Stack ---------- */
const STACK = [
  { title: { es: "Lenguajes", en: "Languages" }, items: ["Python", "Java", "PHP", "JavaScript", "SQL"] },
  { title: { es: "Backend", en: "Backend" }, items: ["Spring Boot", "FastAPI", "Laravel", "Express.js", "REST APIs"] },
  { title: { es: "Bases de datos", en: "Databases" }, items: ["PostgreSQL", "pgvector", "MongoDB", "Supabase", "DynamoDB"] },
  { title: { es: "DevOps y nube", en: "DevOps & cloud" }, items: ["Docker", "Kubernetes", "Helm", "Traefik", "AWS", "Proxmox"] },
  { title: { es: "Observabilidad", en: "Observability" }, items: ["Prometheus", "Grafana", "Loki", "Alloy"] },
  { title: { es: "Herramientas", en: "Tools" }, items: ["Git", "GitHub", "GitLab", "VS Code", "Hoppscotch", "React"] }
];

/* ---------- Experiencia y formación ---------- */
const TIMELINE = [
  {
    date: { es: "2022 – actual", en: "2022 – present" },
    title: { es: "Ingeniería en Sistemas Computacionales", en: "B.Eng. in Computer Systems Engineering" },
    org: "Instituto Tecnológico de Morelia",
    text: { es: "9.º semestre · promedio 91.27 · 90.8 % de créditos.", en: "9th semester · GPA 91.27/100 · 90.8% of credits." }
  },
  {
    date: { es: "2025", en: "2025" },
    title: { es: "Desarrollador backend (servicio social)", en: "Backend Developer (social service)" },
    org: "MOTA",
    text: {
      es: "Desarrollé software para la empresa con Express.js y Supabase con arquitectura en tres capas; probé y documenté la API REST con Hoppscotch.",
      en: "Built software for the company with Express.js and Supabase using a three-layer architecture; tested and documented the REST API with Hoppscotch."
    }
  },
  {
    date: { es: "2021", en: "2021" },
    title: { es: "Profesor de música", en: "Music Teacher" },
    org: "Instituto Gestalt",
    text: { es: "Impartí clases y adapté los contenidos al nivel de cada alumno.", en: "Taught classes and adapted content to each student's level." }
  },
  {
    date: { es: "2016 – 2020", en: "2016 – 2020" },
    title: { es: "Licenciatura en Música, especialidad en Guitarra", en: "Bachelor's in Music, Guitar major" },
    org: "Facultad Popular de Bellas Artes, UMSNH",
    text: { es: "Estudios concluidos.", en: "Coursework completed." }
  }
];

/* ---------- Terminal del encabezado ---------- */
const TERMINAL = [
  { type: "cmd", text: "kubectl get nodes" },
  { type: "out", html: '<span class="t-dim">NAME       STATUS   ROLES           VERSION</span>\nprod       <span class="t-ok">Ready</span>    control-plane   v1.36.1\nprod-m02   <span class="t-ok">Ready</span>    worker          v1.36.1\nprod-m03   <span class="t-ok">Ready</span>    worker          v1.36.1' },
  { type: "cmd", text: "kubectl get pods -n consultorio" },
  { type: "out", html: '<span class="t-dim">NAME                   READY   STATUS</span>\nconsultorio-api-7c9f   1/1     <span class="t-ok">Running</span>\nconsultorio-api-x2lq   1/1     <span class="t-ok">Running</span>\nconsultorio-web-4kd8   1/1     <span class="t-ok">Running</span>\noutbox-worker-9pzt     1/1     <span class="t-ok">Running</span>\npostgres-0             1/1     <span class="t-ok">Running</span>\nmongo-0                1/1     <span class="t-ok">Running</span>' },
  { type: "cmd", text: "curl -sI https://localhost | head -1" },
  { type: "out", html: 'HTTP/2 <span class="t-hl">200</span>' }
];

/* =========================================================
   Lógica (normalmente no necesitas tocar lo de abajo)
   ========================================================= */
let lang = "es";
let slide = 0;
let autoplay = null;
let ultimoFoco = null;

function guardar(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } }
function leer(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
const sinMovimiento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function el(tag, attrs = {}, children = []) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k === "text") n.textContent = v;
    else n.setAttribute(k, v);
  }
  for (const c of [].concat(children)) if (c) n.append(c);
  return n;
}

function t(key) { return TEXTOS[lang][key] ?? key; }

function logo(id, size) {
  return el("span", { class: "logo logo--" + size, title: ICONOS[id] || id }, [
    el("img", { src: "assets/icons/" + id + ".svg", alt: ICONOS[id] || id, loading: "lazy", width: "64", height: "64" })
  ]);
}

function aplicarTextos() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((n) => { n.textContent = t(n.dataset.i18n); });
  document.querySelectorAll(".lang [data-lang]").forEach((s) => s.classList.toggle("is-active", s.dataset.lang === lang));
  document.getElementById("car-prev").setAttribute("aria-label", t("projects.prev"));
  document.getElementById("car-next").setAttribute("aria-label", t("projects.next"));
  document.getElementById("modal-close").setAttribute("aria-label", t("projects.close"));
  const cv = document.getElementById("cv-link");
  if (cv) cv.href = lang === "en" ? "assets/Resume_Carlos_David_Cerda_Diaz.pdf" : "assets/CV_Carlos_David_Cerda_Diaz.pdf";
}

/* ---------- Carrusel de proyectos destacados ---------- */
function destacados() { return PROYECTOS.filter((p) => p.featured); }

function pintarCarrusel() {
  const track = document.getElementById("carousel-track");
  const lista = destacados();
  track.replaceChildren(...lista.map((p, i) => {
    const cover = el("div", { class: "slide__cover", "aria-hidden": "true" },
      p.logos.slice(0, 6).map((id) => logo(id, "lg")));
    const btn = el("button", { class: "btn btn--primary", type: "button", text: t("projects.more") });
    btn.addEventListener("click", () => abrirModal(p.id));
    const info = el("div", { class: "slide__info" }, [
      el("span", { class: "project__kind", text: p.kind[lang] }),
      el("h3", { text: p.title[lang] }),
      el("p", { class: "project__summary", text: p.summary[lang] }),
      p.badge ? el("span", { class: "project__badge", text: p.badge[lang] }) : null,
      el("div", { class: "slide__actions" }, [btn])
    ]);
    const s = el("article", {
      class: "slide", role: "group", "aria-roledescription": "slide",
      "aria-label": `${t("projects.slide")} ${i + 1} / ${lista.length}: ${p.title[lang]}`
    }, [cover, info]);
    cover.addEventListener("click", () => abrirModal(p.id));
    return s;
  }));
  const dots = document.getElementById("carousel-dots");
  dots.replaceChildren(...lista.map((p, i) => {
    const d = el("button", { class: "dot", type: "button", "aria-label": `${t("projects.slide")} ${i + 1}: ${p.title[lang]}` });
    d.addEventListener("click", () => { irA(i); reiniciarAutoplay(); });
    return d;
  }));
  irA(slide, false);
}

function irA(i, animar = true) {
  const total = destacados().length;
  slide = (i + total) % total;
  const track = document.getElementById("carousel-track");
  track.style.transition = animar && !sinMovimiento() ? "" : "none";
  track.style.transform = `translateX(-${slide * 100}%)`;
  track.querySelectorAll(".slide").forEach((s, k) => {
    s.toggleAttribute("inert", k !== slide);
    s.setAttribute("aria-hidden", String(k !== slide));
  });
  document.querySelectorAll("#carousel-dots .dot").forEach((d, k) => d.setAttribute("aria-current", String(k === slide)));
}

function reiniciarAutoplay() {
  clearInterval(autoplay);
  if (sinMovimiento()) return;
  autoplay = setInterval(() => irA(slide + 1), 7000);
}

function iniciarCarrusel() {
  const car = document.getElementById("carousel");
  document.getElementById("car-prev").addEventListener("click", () => { irA(slide - 1); reiniciarAutoplay(); });
  document.getElementById("car-next").addEventListener("click", () => { irA(slide + 1); reiniciarAutoplay(); });
  car.addEventListener("mouseenter", () => clearInterval(autoplay));
  car.addEventListener("mouseleave", reiniciarAutoplay);
  car.addEventListener("focusin", () => clearInterval(autoplay));
  car.addEventListener("focusout", reiniciarAutoplay);
  car.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { irA(slide - 1); }
    if (e.key === "ArrowRight") { irA(slide + 1); }
  });
  // Deslizar con el dedo en el celular
  let x0 = null;
  car.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; clearInterval(autoplay); }, { passive: true });
  car.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) irA(slide + (dx < 0 ? 1 : -1));
    x0 = null; reiniciarAutoplay();
  });
  reiniciarAutoplay();
}

/* ---------- Cuadrícula con el resto de proyectos ---------- */
function pintarGrid() {
  const cont = document.getElementById("projects");
  cont.replaceChildren(...PROYECTOS.filter((p) => !p.featured).map((p) => {
    const card = el("button", { class: "card", type: "button", "aria-haspopup": "dialog" }, [
      el("span", { class: "card__logos", "aria-hidden": "true" }, p.logos.map((id) => logo(id, "md"))),
      el("span", { class: "project__kind", text: p.kind[lang] }),
      el("span", { class: "card__title", text: p.title[lang] }),
      el("span", { class: "card__more", text: t("projects.more") })
    ]);
    card.addEventListener("click", () => abrirModal(p.id));
    return card;
  }));
}

/* ---------- Ventana con el detalle ---------- */
function abrirModal(id) {
  const p = PROYECTOS.find((x) => x.id === id);
  if (!p) return;
  ultimoFoco = document.activeElement;
  const arch = p.arch ? el("div", { class: "arch" },
    p.arch.flatMap((nodo, i) => [
      i ? el("span", { class: "arch__arrow", "aria-hidden": "true", text: "→" }) : null,
      el("span", { class: "arch__node", text: nodo })
    ])) : null;
  const link = p.repo
    ? el("a", { class: "btn", href: p.repo, target: "_blank", rel: "noopener", text: t("projects.repo") })
    : el("a", { class: "btn", href: GITHUB, target: "_blank", rel: "noopener", text: t("projects.profile") });
  document.getElementById("modal-body").replaceChildren(...[
    el("div", { class: "modal__logos", "aria-hidden": "true" }, p.logos.map((id) => logo(id, "md"))),
    el("span", { class: "project__kind", text: p.kind[lang] }),
    el("h3", { id: "modal-title", text: p.title[lang] }),
    p.badge ? el("span", { class: "project__badge", text: p.badge[lang] }) : null,
    el("p", { class: "project__summary", text: p.summary[lang] }),
    arch,
    el("ul", { class: "tags" }, p.tags.map((tg) => el("li", { text: tg }))),
    el("h4", { text: t("projects.details") }),
    el("ul", { class: "modal__details" }, p.details[lang].map((d) => el("li", { text: d }))),
    el("div", { class: "project__links" }, [link])
  ].filter(Boolean));
  const dlg = document.getElementById("modal");
  clearInterval(autoplay);
  if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  document.body.classList.add("no-scroll");
  document.getElementById("modal-close").focus();
}

function cerrarModal() {
  const dlg = document.getElementById("modal");
  if (dlg.open) dlg.close();
}

function iniciarModal() {
  const dlg = document.getElementById("modal");
  document.getElementById("modal-close").addEventListener("click", cerrarModal);
  dlg.addEventListener("click", (e) => { if (e.target === dlg) cerrarModal(); });
  dlg.addEventListener("close", () => {
    document.body.classList.remove("no-scroll");
    reiniciarAutoplay();
    if (ultimoFoco) ultimoFoco.focus();
  });
}

/* ---------- Stack ---------- */
function pintarStack() {
  document.getElementById("stack-grid").replaceChildren(...STACK.map((g) =>
    el("div", { class: "stack__group" }, [
      el("h3", { text: g.title[lang] }),
      el("ul", { class: "stack__items" }, g.items.map((i) => {
        const id = ICONO_DE[i];
        return el("li", {}, [id ? logo(id, "sm") : el("span", { class: "logo logo--sm logo--empty", "aria-hidden": "true" }), i]);
      }))
    ])));
}

function pintarTimeline() {
  document.getElementById("timeline").replaceChildren(...TIMELINE.map((e) =>
    el("li", {}, [
      el("span", { class: "timeline__date", text: e.date[lang] }),
      el("h3", { text: e.title[lang] }),
      el("p", {}, [el("span", { class: "timeline__org", text: e.org + " · " }), e.text[lang]])
    ])));
}

function pintarTodo() {
  aplicarTextos(); pintarCarrusel(); pintarGrid(); pintarStack(); pintarTimeline();
}

/* Terminal animada (se muestra completa si el usuario prefiere menos movimiento) */
function terminal() {
  const box = document.getElementById("terminal");
  const prompt = '<span class="t-prompt">$</span> ';
  if (sinMovimiento()) {
    box.innerHTML = TERMINAL.map((l) => (l.type === "cmd" ? prompt + l.text : l.html)).join("\n") + "\n" + prompt;
    return;
  }
  let html = "";
  let i = 0;
  const cursor = '<span class="cursor"></span>';
  function paso() {
    if (i >= TERMINAL.length) { box.innerHTML = html + prompt + cursor; return; }
    const l = TERMINAL[i++];
    if (l.type === "out") { html += l.html + "\n"; box.innerHTML = html + cursor; setTimeout(paso, 500); return; }
    let j = 0;
    const base = html + prompt;
    (function teclear() {
      box.innerHTML = base + l.text.slice(0, j) + cursor;
      if (j++ < l.text.length) setTimeout(teclear, 35);
      else { html = base + l.text + "\n"; setTimeout(paso, 350); }
    })();
  }
  paso();
}

document.addEventListener("DOMContentLoaded", () => {
  const guardado = leer("lang");
  lang = guardado === "en" || guardado === "es" ? guardado : (navigator.language || "es").startsWith("es") ? "es" : "en";
  pintarTodo();
  iniciarCarrusel();
  iniciarModal();
  terminal();

  document.getElementById("lang-toggle").addEventListener("click", () => {
    lang = lang === "es" ? "en" : "es";
    guardar("lang", lang);
    pintarTodo();
  });

  const copy = document.getElementById("copy-mail");
  copy.addEventListener("click", async () => {
    const label = copy.querySelector("[data-i18n]");
    try {
      await navigator.clipboard.writeText("draghs79@gmail.com");
      label.textContent = t("contact.copied");
    } catch (e) {
      window.location.href = "mailto:draghs79@gmail.com";
    }
    setTimeout(() => { label.textContent = t("contact.copy"); }, 2000);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});
