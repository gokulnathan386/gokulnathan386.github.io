// =========================================================
// Gokulnathan Elumalai — Portfolio Script
// =========================================================

/* ---------- Theme toggle ---------- */
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

function applyTheme(theme) {
  if (theme === 'light') {
    root.setAttribute('data-theme', 'light');
  } else {
    root.removeAttribute('data-theme');
  }
  localStorage.setItem('portfolio-theme', theme);
}

(function initTheme() {
  const saved = localStorage.getItem('portfolio-theme');
  if (saved) {
    applyTheme(saved);
  } else {
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(prefersLight ? 'light' : 'dark');
  }
})();

themeToggle.addEventListener('click', () => {
  const isLight = root.getAttribute('data-theme') === 'light';
  applyTheme(isLight ? 'dark' : 'light');
});

/* ---------- Mobile nav toggle ---------- */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- Active nav link on scroll ---------- */
const sections = document.querySelectorAll('main section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinkEls.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach(section => sectionObserver.observe(section));

/* ---------- Footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Toast helper ---------- */
const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

/* ---------- Copy to clipboard (shared by all copy buttons) ---------- */
async function copyToClipboard(value) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const temp = document.createElement('textarea');
    temp.value = value;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
  }
}

document.querySelectorAll('[data-copy]').forEach(el => {
  el.addEventListener('click', async () => {
    const value = el.getAttribute('data-copy');
    await copyToClipboard(value);

    if (el.classList.contains('copy-btn')) {
      const original = el.textContent;
      el.textContent = 'Copied!';
      el.classList.add('copied');
      setTimeout(() => {
        el.textContent = original;
        el.classList.remove('copied');
      }, 1800);
    }
    showToast(`Copied "${value}" to clipboard`);
  });
});

/* ---------- Contact form: Web3Forms with graceful mailto fallback ---------- */
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
const contactSubmitBtn = document.getElementById('contactSubmitBtn');
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const CONTACT_EMAIL = 'gokulnathanelumalai@gmail.com';

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (!contactForm.checkValidity()) {
    formNote.textContent = 'Please fill in all fields with a valid email.';
    formNote.style.color = 'var(--warn)';
    return;
  }

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const accessKey = contactForm.querySelector('[name="access_key"]').value;

  // No real access key configured yet — fall back to a mailto: link so the
  // message is never lost, instead of silently failing.
  if (!accessKey || accessKey === 'WEB3FORMS_ACCESS_KEY_PLACEHOLDER') {
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    formNote.textContent = `Opening your email client to reach ${CONTACT_EMAIL}...`;
    formNote.style.color = 'var(--emerald)';
    showToast('Opening your email client...');
    return;
  }

  contactSubmitBtn.disabled = true;
  contactSubmitBtn.textContent = 'Sending...';
  formNote.textContent = '';

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(contactForm))),
    });
    const result = await response.json();

    if (result.success) {
      formNote.textContent = "Message sent — I'll get back to you soon!";
      formNote.style.color = 'var(--emerald)';
      showToast('Message sent successfully!');
      contactForm.reset();
    } else {
      throw new Error(result.message || 'Submission failed');
    }
  } catch (err) {
    formNote.textContent = `Something went wrong. Please email ${CONTACT_EMAIL} directly.`;
    formNote.style.color = 'var(--warn)';
    showToast('Could not send — please email me directly.');
  } finally {
    contactSubmitBtn.disabled = false;
    contactSubmitBtn.textContent = 'Send Message';
  }
});

/* =========================================================
   Data
   ========================================================= */

const SKILLS = [
  { title: 'Core Languages', emoji: '💻', items: ['Java', 'Kotlin', 'Dart', 'JavaScript', 'PHP'] },
  { title: 'Android & UI', emoji: '📱', items: ['Android SDK', 'Android NDK', 'Jetpack Compose', 'Compose Multiplatform', 'Flutter', 'MVVM', 'Android Services', 'Foreground Services', 'Runtime Permissions'] },
  { title: 'Kotlin Multiplatform (KMP)', emoji: '🧩', items: ['commonMain', 'expect/actual Abstractions', 'Android / Desktop / iOS Targets', 'StateFlow'] },
  { title: 'Protocols & Networking', emoji: '📡', items: ['MAVLink', 'USB Serial', 'Bluetooth', 'TCP/Networking', 'REST API', 'Retrofit', 'Volley', 'HTTP/HTTPS'] },
  { title: 'Databases & Storage', emoji: '🗄️', items: ['Room', 'SQLite', 'MySQL', 'SQL', 'Encrypted Session Storage'] },
  { title: 'Payments & Cloud', emoji: '💳', items: ['Razorpay', 'Cashfree', 'Stripe', 'Firebase Cloud Messaging (FCM)'] },
  { title: 'Tools & Web', emoji: '🛠️', items: ['Android Studio', 'IntelliJ IDEA', 'Git', 'GitHub', 'Gradle', 'Postman', 'HTML5', 'CSS3', 'XML', 'Claude AI', 'ChatGPT'] },
];

const EXPERIENCE = [
  {
    role: 'Android Developer',
    company: 'UCAL Ltd.',
    location: 'Chennai, India',
    duration: 'Sep 2026 – Present',
    current: true,
    highlights: [
      'Continuing native Android and Kotlin Multiplatform development, carrying forward architecture and protocol experience from drone telemetry and KMP migration work.',
      'Onboarding onto UCAL\'s existing Android codebase and engineering practices.',
    ],
  },
  {
    role: 'Android Developer (Kotlin / Kotlin Multiplatform)',
    company: 'Avironix Private Limited',
    location: 'Chennai, India',
    duration: 'Apr 2025 – Aug 2026',
    highlights: [
      'Developed background-service Android applications for drone telemetry communication, integrating USB Serial, Bluetooth, and TCP/network channels using the MAVLink protocol.',
      'Migrated a 10,000+ line native Android application to Kotlin Multiplatform (KMP) with Compose Multiplatform UI, sharing ~90% of code across Android, Desktop, and iOS.',
      'Implemented expect/actual platform abstractions for maps, MAVLink transport, video decoding, Room database, and encrypted session storage.',
      'Diagnosed and fixed cross-platform parity bugs, memory leaks, and Android runtime permission issues (USB host, Bluetooth, foreground services) across multiple Android versions.',
    ],
  },
  {
    role: 'Android Application Developer',
    company: 'Koka Software Technology Private Limited',
    location: 'Chennai, India',
    duration: 'Jan 2024 – Feb 2025',
    highlights: [
      'Designed, developed, and maintained multiple Android applications end-to-end, including billing/POS, marketplace, and fintech apps.',
      'Integrated Bluetooth/Wi-Fi printer support, payment gateways (Razorpay, Cashfree), and Firebase push notifications.',
      'Integrated third-party vendor APIs for mobile recharge and utility payment features.',
    ],
  },
  {
    role: 'Android Application Developer',
    company: 'Fusion Innovation',
    location: 'Chennai, India',
    duration: 'May 2022 – Nov 2023',
    highlights: [
      'Developed and maintained Android applications including a food delivery platform, a WebView-based application, and a business management tool.',
      'Performed feasibility analysis, prototyping, and impact analysis for application rewrites; fixed defects identified during integration testing.',
      'Integrated REST APIs for core mobile application functionality.',
    ],
  },
  {
    role: 'Android Application Developer',
    company: 'Vanavil Infotech',
    location: 'Tiruvannamalai, India',
    duration: 'Nov 2020 – May 2022',
    highlights: [
      'Designed and developed an Android sports-club management application covering registration, attendance, and fee tracking.',
      'Designed and managed application databases for creation, modification, and deletion of records.',
      'Participated in all phases of the SDLC using Agile methodology, including requirement analysis, coding, and defect fixing.',
    ],
  },
];

const CATEGORY_LABELS = {
  kmp: 'Kotlin Multiplatform',
  drone: 'Drone & Telemetry',
  fintech: 'Fintech & POS',
  consumer: 'Consumer & Business',
};

const PROJECTS = [
  {
    id: 'vrs-clinical',
    category: ['consumer'],
    org: 'Freelance',
    title: 'VRS (Visual Recognition System) — Clinical Image Analysis App',
    tags: ['Flutter', 'Dart', 'REST API', 'PDF Generation'],
    description: 'Flutter mobile app that lets clinicians capture or select patient images, send them for AI-assisted analysis, and review the findings on the phone.',
    achievements: [
      'Built patient workflows: registering and editing patients, and uploading images to a secure REST backend with token login and per-image retry.',
      'Sent photos to an image-analysis service and showed findings per image, with detected areas drawn on the photo and compared against the clinician\'s examination note.',
      'Added a second patient source from a hospital information system, letting clinicians pick a patient, browse their images, select up to 10, and run analysis from inside the app.',
      'Diagnosed a hospital API that couldn\'t page by count and took close to a minute for a full list; built date-based pagination so the first rows now appear in about two seconds.',
      'Built an on-device cached list with instant reopen, quiet background refresh, skeleton loading states, and a timeout-with-retry notice.',
      'Added branded A4 PDF report generation per image, with an in-app viewer and download.',
      'Kept secrets out of source and strictly separated patient IDs between the two systems; shipped with ~585 automated tests as release APKs.',
    ],
  },
  {
    id: 'sdpl-field-sales',
    category: ['consumer'],
    org: 'Freelance',
    title: 'SDPL Field Sales — Mobile App for Sales Teams',
    tags: ['Flutter', 'Dart', 'REST API', 'Codemagic CI'],
    description: 'Flutter mobile app for field sales representatives at a distillery company, replacing manual visit tracking with a live, API-driven workflow.',
    achievements: [
      'Built secure login with persistent sessions and a dashboard showing today\'s visits plus current-month visit and order metrics.',
      'Implemented outlet check-in/check-out with live GPS location, a timestamp, and a camera-only photo.',
      'Built visit activities covering poster upload, stock checks, order collection, and competitor notes.',
      'Wired order submission to a REST API using salesman and depot details taken from the session.',
      'Made camera handling reliable on low-memory Android devices, so an interrupted check-in resumes instead of being lost.',
      'Owned the full cycle: UI development, REST API integration, session management, on-device debugging with ADB and logcat, release APK builds, and CI setup for iOS builds with Codemagic.',
    ],
  },
  {
    id: 'fusion-my-business',
    category: ['consumer'],
    org: 'Fusion Innovative',
    title: 'Fusion My Business — POS Management Tool',
    tags: ['Android SDK', 'Android NDK', 'REST API'],
    description: 'Business management companion app (FusionPos Management Tool) for monitoring key aspects of a business from a phone.',
    achievements: [
      'Built dashboards to open/close the online storefront, view total orders, and track revenue for a given period.',
      'Built settings flows so owners could change and configure business settings in a few taps.',
    ],
  },
  {
    id: 'avigcs',
    category: ['kmp', 'drone'],
    org: 'Avironix Private Limited',
    title: 'AviGCS-Green — Kotlin Multiplatform Ground Control Station',
    tags: ['Kotlin Multiplatform', 'Compose Multiplatform', 'MAVLink', 'USB Serial', 'Bluetooth', 'TCP', 'Room', 'Google Maps'],
    description: 'Ground Control Station app for autonomous spray drones, migrated from a single-module native Android app to Kotlin Multiplatform across Android, Desktop, and iOS.',
    achievements: [
      'Migrated business logic and UI from a single-module native Android Activity architecture to KMP (commonMain) with ~90% shared code across Android, Desktop, and iOS.',
      'Built expect/actual abstractions for Google Maps, MAVLink transport, video decoding, Room DB, and encrypted session storage.',
      'Ported MAVLink request/response handling, mission upload/clear/resume logic, obstacle/fence validation, and grid-based spray-route generation to pure Kotlin.',
      'Rebuilt ~70 native dialogs and screens as Compose composables driven by a single reactive StateFlow<UiState>.',
    ],
  },
  {
    id: 'avicommunicator',
    category: ['drone'],
    org: 'Avironix Private Limited',
    title: 'AviCommunicator — Drone Telemetry Communication Bridge',
    tags: ['Kotlin', 'Android SDK', 'MAVLink', 'USB Serial', 'Bluetooth', 'TCP/Networking', 'Foreground Services'],
    description: "Background-service Android app bridging a drone's flight controller to ground systems, relaying MAVLink telemetry over USB Serial, Bluetooth, and TCP simultaneously.",
    achievements: [
      "Built USB Serial, Bluetooth, and TCP communication managers to relay MAVLink telemetry simultaneously between a drone's flight controller and ground clients.",
      'Implemented a foreground LoggerService with boot-triggered auto-start (BootReceiver) for continuous, unattended telemetry logging.',
      'Built flight-log file management, diagnosed and fixed file I/O memory leaks, and integrated camera capture/transmission alongside telemetry.',
    ],
  },
  {
    id: 'koka-suite',
    category: ['fintech'],
    org: 'Koka Software Technology Private Limited',
    title: 'Koka POS, Cash Bae & John Mobiles',
    tags: ['Kotlin', 'Java', 'REST API', 'Razorpay', 'Cashfree', 'Firebase Cloud Messaging', 'Bluetooth'],
    description: 'Suite of commercial Android apps covering POS billing/inventory, mobile recharge & bill payments, and a pre-owned phone marketplace.',
    achievements: [
      'Built Koka POS billing, inventory, accounting, WhatsApp payment-link sharing, and Bluetooth/Wi-Fi receipt printer support.',
      "Built Cash Bae's mobile recharge and utility bill payment flows with Razorpay/Cashfree gateways and FCM push notifications.",
      "Developed John Mobiles' buy/sell pre-owned phone marketplace flows with integrated Razorpay payments.",
    ],
  },
  {
    id: 'fusion-kitchen',
    category: ['consumer'],
    org: 'Fusion Innovation',
    title: 'Fusion Kitchen — Online Food Delivery App',
    tags: ['Java', 'Android SDK', 'REST API'],
    description: 'Android application for ordering food for delivery or takeaway from nearby restaurants.',
    achievements: [
      'Developed core food ordering flows for delivery and takeaway from nearby restaurants.',
      'Integrated REST APIs for order management and performed feasibility/impact analysis for application updates.',
    ],
  },
  {
    id: 'sports-club',
    category: ['consumer'],
    org: 'Vanavil Infotech',
    title: 'Sports Club Management (Payirchithidal)',
    tags: ['Java', 'Android SDK', 'MySQL'],
    description: 'Android application for managing sports club member registration, batches, attendance, and membership fees.',
    achievements: [
      'Designed and developed core application modules and MySQL database schema for member registration, batches, attendance, and fees.',
      'Automated fee-due email alerts to members.',
    ],
  },
];

const EDUCATION = [
  {
    degree: 'B.E., Computer Science and Engineering',
    years: '2016 – 2020',
    school: 'University College of Engineering, Tindivanam (Anna University)',
    score: 'CGPA: 6.1',
  },
  {
    degree: 'Higher & Secondary Education (12th & 10th Standard)',
    years: '2013 – 2016',
    school: 'Kongu Matriculation Higher Secondary School, Morappur, Dharmapuri',
    score: 'Score: 77%',
  },
];

/* =========================================================
   Render: Skills
   ========================================================= */
const skillsGrid = document.getElementById('skillsGrid');
skillsGrid.innerHTML = SKILLS.map(group => `
  <div class="skill-card">
    <h3 class="skill-card-title"><span class="emoji">${group.emoji}</span> ${group.title}</h3>
    <div class="badge-row">
      ${group.items.map(item => `<span class="badge">${item}</span>`).join('')}
    </div>
  </div>
`).join('');

/* =========================================================
   Render: Experience Timeline
   ========================================================= */
const timeline = document.getElementById('timeline');
timeline.innerHTML = EXPERIENCE.map(job => `
  <div class="timeline-item ${job.current ? 'current' : ''}">
    <span class="timeline-dot"></span>
    <div class="timeline-card">
      <div class="timeline-head">
        <span class="timeline-role">${job.role}</span>
        <span class="timeline-date">${job.duration}</span>
      </div>
      <div class="company-badge"><span class="company-badge-dot"></span>${job.company} · ${job.location}</div>
      <ul class="timeline-list">
        ${job.highlights.map(h => `<li>${h}</li>`).join('')}
      </ul>
    </div>
  </div>
`).join('');

/* =========================================================
   Render: Projects + Filtering + Modal
   ========================================================= */
const projectsGrid = document.getElementById('projectsGrid');
const filterTabs = document.getElementById('filterTabs');

function projectCardHTML(project) {
  const primaryCategory = CATEGORY_LABELS[project.category[0]];
  return `
    <article class="project-card" data-categories="${project.category.join(' ')}" data-id="${project.id}" tabindex="0">
      <span class="project-domain">${primaryCategory}</span>
      <div>
        <h3 class="project-title">${project.title}</h3>
        <span class="project-org">${project.org}</span>
      </div>
      <p class="project-desc">${project.description}</p>
      <div class="project-tags">
        ${project.tags.slice(0, 4).map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
      <span class="project-link">Architecture &amp; Details →</span>
    </article>
  `;
}

projectsGrid.innerHTML = PROJECTS.map(projectCardHTML).join('');

filterTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-tab');
  if (!btn) return;
  filterTabs.querySelectorAll('.filter-tab').forEach(t => {
    t.classList.remove('active');
    t.setAttribute('aria-selected', 'false');
  });
  btn.classList.add('active');
  btn.setAttribute('aria-selected', 'true');
  const filter = btn.getAttribute('data-filter');
  projectsGrid.querySelectorAll('.project-card').forEach(card => {
    const cats = card.getAttribute('data-categories').split(' ');
    const show = filter === 'all' || cats.includes(filter);
    card.classList.toggle('hidden', !show);
  });
});

/* ---------- Modal ---------- */
const modalOverlay = document.getElementById('modalOverlay');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

function openProjectModal(project) {
  const primaryCategory = CATEGORY_LABELS[project.category[0]];
  modalBody.innerHTML = `
    <span class="project-domain modal-domain">${primaryCategory}</span>
    <div class="modal-org">${project.org}</div>
    <h3 class="modal-title" id="modalTitle">${project.title}</h3>
    <p class="project-desc">${project.description}</p>
    <div class="project-tags">
      ${project.tags.map(t => `<span class="tag">${t}</span>`).join('')}
    </div>
    <p class="modal-section-label">Key Achievements</p>
    <ul class="modal-achievements">
      ${project.achievements.map(a => `<li>${a}</li>`).join('')}
    </ul>
  `;
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

projectsGrid.addEventListener('click', (e) => {
  const card = e.target.closest('.project-card');
  if (!card) return;
  const project = PROJECTS.find(p => p.id === card.getAttribute('data-id'));
  if (project) openProjectModal(project);
});

projectsGrid.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    const card = e.target.closest('.project-card');
    if (!card) return;
    e.preventDefault();
    const project = PROJECTS.find(p => p.id === card.getAttribute('data-id'));
    if (project) openProjectModal(project);
  }
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay.classList.contains('open')) closeModal();
});

/* =========================================================
   Render: Education
   ========================================================= */
const educationGrid = document.getElementById('educationGrid');
educationGrid.innerHTML = EDUCATION.map(edu => `
  <div class="edu-card">
    <div class="edu-degree">${edu.degree}</div>
    <span class="edu-years">${edu.years}</span>
    <div class="edu-school">${edu.school}</div>
    <div class="edu-score">${edu.score}</div>
  </div>
`).join('');
