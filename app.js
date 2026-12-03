const EVENTS = [
  {
    id: "christmas-carol-princess-street",
    title: "Christmas Eve Stars & Carols on Princess Street",
    category: "Culture & Carnival",
    area: "Fort Kochi",
    date: "Thu, Dec 24, 2026",
    time: "6:30 PM – 9:30 PM",
    isoStart: "20261224T183000",
    isoEnd: "20261224T213000",
    venue: "Princess Street & Santa Cruz Basilica Precinct",
    address: "Princess St, Fort Kochi, Kochi 682001",
    description: "Stroll beneath glowing traditional Kochi Christmas stars, colonial-era facades, and open-air community carol singing on Christmas Eve.",
    note: "Free public street celebration. Pedestrian-friendly evening atmosphere.",
    image: "images/christmas-carol-princess-street.jpg",
    mapQuery: "Princess+Street+Fort+Kochi"
  },

];

const ADS = [
  {
    id: "ad-fort-kochi-roasters",
    sponsor: "Fort Kochi Roasters",
    tag: "Sponsored · Café",
    title: "Christmas Plum Cake & Artisanal Filter Coffee",
    description: "Warm festive bakes and single-origin Malabar coffee steps away from the Princess Street carols.",
    schedule: "Open Daily · 8:00 AM – 10:30 PM",
    location: "Princess Street, Fort Kochi",
    address: "Opposite Loafers Corner, Fort Kochi 682001",
    image: "images/christmas-carol-princess-street.jpg",
    ctaText: "Get Directions",
    ctaHref: "https://www.google.com/maps/search/?api=1&query=Princess+Street+Fort+Kochi"
  },
  {
    id: "ad-vembanad-sunset-cruise",
    sponsor: "Kochi Backwater Cruises",
    tag: "Sponsored · Experience",
    title: "Vembanad Lake Sunset & New Year Boat Ride",
    description: "90-minute evening cruise past Bolgatty, Willingdon Island, and Marine Drive with live acoustic music.",
    schedule: "Dec 15 – Jan 5 · 5:00 PM & 6:45 PM",
    location: "Marine Drive Boat Jetty",
    address: "Shanmugham Rd, Marine Drive, Ernakulam 682031",
    image: "images/marine-drive-sunset-music.jpg",
    ctaText: "View Jetty Map",
    ctaHref: "https://www.google.com/maps/search/?api=1&query=Marine+Drive+Boat+Jetty+Kochi"
  }
];

const state = {
  activeEvent: null
};

const gridEl = document.getElementById("eventsGrid");
const countEl = document.getElementById("resultsCount");

const modalEl = document.getElementById("eventModal");
const closeModalBtn = document.getElementById("closeModalBtn");

function renderEventCard(ev) {
  return `
    <article class="event-card">
      <div class="card-media">
        <img src="${ev.image}" alt="${ev.title} at ${ev.venue}" loading="lazy" />
      </div>
      <div class="card-body">
        <div class="card-eyebrow">
          <span>${ev.category}</span>
          <span class="card-free-tag">Free</span>
        </div>
        <h2 class="card-title">${ev.title}</h2>
        <p class="card-desc">${ev.description}</p>
        <ul class="meta-list">
          <li class="meta-item">
            <svg class="meta-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2"/>
              <path d="M16 2v4M8 2v4M3 10h18"/>
            </svg>
            <div>
              <time>${ev.date}</time>
              <span class="meta-sub">${ev.time}</span>
            </div>
          </li>
          <li class="meta-item">
            <svg class="meta-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z"/>
              <circle cx="12" cy="11" r="2.2"/>
            </svg>
            <div>
              <strong>${ev.venue}</strong>
              <span class="meta-sub">${ev.address}</span>
            </div>
          </li>
        </ul>
        <div class="card-actions">
          <button class="btn btn-primary" type="button" data-open-id="${ev.id}">View Details</button>
          <a class="btn btn-outline" href="https://www.google.com/maps/search/?api=1&query=${ev.mapQuery}" target="_blank" rel="noopener noreferrer" aria-label="Open ${ev.venue} in Google Maps">Map</a>
        </div>
      </div>
    </article>
  `;
}

function renderAdCard(ad) {
  return `
    <article class="event-card ad-card" aria-label="Sponsored promotion from ${ad.sponsor}">
      <div class="card-media">
        <img src="${ad.image}" alt="${ad.title}" loading="lazy" />
      </div>
      <div class="card-body">
        <div class="card-eyebrow">
          <span>${ad.sponsor}</span>
          <span class="card-sponsored-tag">Ad</span>
        </div>
        <h2 class="card-title">${ad.title}</h2>
        <p class="card-desc">${ad.description}</p>
        <ul class="meta-list">
          <li class="meta-item">
            <svg class="meta-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="12" cy="12" r="9"/>
              <path d="M12 7v5l3 2"/>
            </svg>
            <div>
              <strong>${ad.tag}</strong>
              <span class="meta-sub">${ad.schedule}</span>
            </div>
          </li>
          <li class="meta-item">
            <svg class="meta-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z"/>
              <circle cx="12" cy="11" r="2.2"/>
            </svg>
            <div>
              <strong>${ad.location}</strong>
              <span class="meta-sub">${ad.address}</span>
            </div>
          </li>
        </ul>
        <div class="card-actions">
          <a class="btn btn-outline" style="flex:1;" href="${ad.ctaHref}" target="_blank" rel="noopener noreferrer">${ad.ctaText}</a>
        </div>
      </div>
    </article>
  `;
}

function render() {
  countEl.textContent = `${EVENTS.length} free ${EVENTS.length === 1 ? "event" : "events"} in Kochi`;

  const cards = [];
  let adIndex = 0;

  EVENTS.forEach((ev, idx) => {
    cards.push(renderEventCard(ev));
    const shouldInsertAd = (idx + 1) % 3 === 0 || (EVENTS.length < 3 && idx === EVENTS.length - 1);
    if (shouldInsertAd && adIndex < ADS.length) {
      cards.push(renderAdCard(ADS[adIndex]));
      adIndex++;
    }
  });

  gridEl.innerHTML = cards.join("");

  animateCards();
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function animateCards() {
  if (prefersReducedMotion || typeof gsap === "undefined") return;
  const cards = gridEl.querySelectorAll(".event-card");
  if (!cards.length) return;
  gsap.fromTo(
    cards,
    { y: 14, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.4,
      stagger: 0.04,
      ease: "power2.out",
      clearProps: "transform"
    }
  );
}

function openModal(eventId) {
  const ev = EVENTS.find((item) => item.id === eventId);
  if (!ev) return;
  state.activeEvent = ev;

  document.getElementById("modalImg").src = ev.image;
  document.getElementById("modalImg").alt = ev.title;
  document.getElementById("modalCategory").textContent = ev.category;
  document.getElementById("modalTitle").textContent = ev.title;
  document.getElementById("modalDesc").textContent = ev.description;
  document.getElementById("modalDate").textContent = ev.date;
  document.getElementById("modalTime").textContent = ev.time;
  document.getElementById("modalLocation").textContent = `${ev.venue} — ${ev.address}`;
  document.getElementById("modalNote").textContent = ev.note;
  document.getElementById("modalMapLink").href = `https://www.google.com/maps/search/?api=1&query=${ev.mapQuery}`;

  modalEl.setAttribute("open", "");
  if (!prefersReducedMotion && typeof gsap !== "undefined") {
    const dialog = modalEl.querySelector(".modal-dialog");
    gsap.fromTo(modalEl, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "power2.out" });
    gsap.fromTo(
      dialog,
      { y: 24, scale: 0.95, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 0.32, ease: "back.out(1.4)" }
    );
  }
  closeModalBtn.focus();
}

function closeModal() {
  if (!prefersReducedMotion && typeof gsap !== "undefined" && modalEl.hasAttribute("open")) {
    const dialog = modalEl.querySelector(".modal-dialog");
    gsap.to(dialog, { y: 16, scale: 0.96, opacity: 0, duration: 0.18, ease: "power2.in" });
    gsap.to(modalEl, {
      opacity: 0,
      duration: 0.2,
      onComplete: () => {
        modalEl.removeAttribute("open");
        modalEl.style.opacity = "";
        dialog.style.opacity = "";
        dialog.style.transform = "";
        state.activeEvent = null;
      }
    });
    return;
  }
  modalEl.removeAttribute("open");
  state.activeEvent = null;
}

function downloadIcs(ev) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//KochiFreeEvents//EN",
    "BEGIN:VEVENT",
    `UID:${ev.id}@kochievents.local`,
    `DTSTART;TZID=Asia/Kolkata:${ev.isoStart}`,
    `DTEND;TZID=Asia/Kolkata:${ev.isoEnd}`,
    `SUMMARY:${ev.title} (Free)`,
    `LOCATION:${ev.venue}, ${ev.address}`,
    `DESCRIPTION:${ev.description} ${ev.note}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${ev.id}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

gridEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-open-id]");
  if (btn) openModal(btn.dataset.openId);
});

closeModalBtn.addEventListener("click", closeModal);
modalEl.addEventListener("click", (e) => {
  if (e.target === modalEl) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalEl.hasAttribute("open")) closeModal();
});

document.getElementById("modalIcsBtn").addEventListener("click", () => {
  if (state.activeEvent) downloadIcs(state.activeEvent);
});

function initGsapHero() {
  if (prefersReducedMotion || typeof gsap === "undefined") return;
  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.from(".brand-row > *", { y: -12, opacity: 0, duration: 0.45, stagger: 0.08 })
    .from(".site-header h1", { y: 16, opacity: 0, duration: 0.5 }, "-=0.2")
    .from(".hero-subtitle", { y: 12, opacity: 0, duration: 0.45 }, "-=0.25");

  gsap.from(".site-footer", {
    opacity: 0,
    y: 16,
    duration: 0.6,
    scrollTrigger: typeof ScrollTrigger !== "undefined" ? {
      trigger: ".site-footer",
      start: "top 95%",
      once: true
    } : undefined
  });
}

function initHeroThree() {
  const canvas = document.getElementById("heroThreeCanvas");
  if (!canvas || prefersReducedMotion || typeof THREE === "undefined") return;

  const header = canvas.parentElement;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch (e) {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, header.clientWidth / header.clientHeight, 0.1, 100);
  camera.position.z = 14;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(header.clientWidth, header.clientHeight, false);

  // Minimal drifting particles
  const particleCount = 55;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const speeds = new Float32Array(particleCount);

  const palette = [
    new THREE.Color("#dc2626"),
    new THREE.Color("#fca5a5"),
    new THREE.Color("#d4d4d8")
  ];

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 28;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    speeds[i] = 0.008 + Math.random() * 0.015;

    const c = palette[i % palette.length];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const particleMat = new THREE.PointsMaterial({
    size: 0.14,
    vertexColors: true,
    transparent: true,
    opacity: 0.65
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  const starMeshes = [];

  let targetX = 0;
  let targetY = 0;
  header.addEventListener("pointermove", (e) => {
    const rect = header.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 1.2;
    targetY = ((e.clientY - rect.top) / rect.height - 0.5) * -0.8;
  });

  function onResize() {
    const w = header.clientWidth;
    const h = header.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", onResize);

  let clock = 0;
  function animate() {
    requestAnimationFrame(animate);
    clock += 0.01;

    const posAttr = particleGeo.getAttribute("position");
    for (let i = 0; i < particleCount; i++) {
      let y = posAttr.getY(i) - speeds[i];
      let x = posAttr.getX(i) + Math.sin(clock + i) * 0.004;
      if (y < -7) y = 7;
      posAttr.setY(i, y);
      posAttr.setX(i, x);
    }
    posAttr.needsUpdate = true;

    starMeshes.forEach((mesh, idx) => {
      mesh.rotation.y += 0.006 + idx * 0.002;
      mesh.rotation.x += 0.004;
      mesh.position.y += Math.sin(clock * 1.5 + idx) * 0.004;
    });

    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
  animate();
}

window.addEventListener("DOMContentLoaded", () => {
  render();
  initGsapHero();
  initHeroThree();
});
