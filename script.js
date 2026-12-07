/* ---------- 3D BACKGROUND (Three.js Wireframes & Stars) ---------- */
const canvas = document.getElementById('bg-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.z = 8;

// Primary wireframe TorusKnot
const knot = new THREE.Mesh(
  new THREE.TorusKnotGeometry(1.6, 0.45, 160, 20),
  new THREE.MeshBasicMaterial({ color: 0x00e5ff, wireframe: true, transparent: true, opacity: 0.35 })
);
knot.position.set(3, 0, 0);
scene.add(knot);

// Secondary wireframe Icosahedron
const ico = new THREE.Mesh(
  new THREE.IcosahedronGeometry(0.9, 1),
  new THREE.MeshBasicMaterial({ color: 0x8a5cff, wireframe: true, transparent: true, opacity: 0.5 })
);
ico.position.set(-4, -2, -2);
scene.add(ico);

// Background Star Particles
const count = 900;
const pos = new Float32Array(count * 3);
for (let i = 0; i < count * 3; i++) {
  pos[i] = (Math.random() - 0.5) * 30;
}

const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
const particles = new THREE.Points(
  pGeo,
  new THREE.PointsMaterial({ color: 0xffffff, size: 0.03, transparent: true, opacity: 0.7 })
);
scene.add(particles);

// Mouse parallax effect
let mx = 0, my = 0;
window.addEventListener('mousemove', e => {
  mx = (e.clientX / window.innerWidth - 0.5) * 2;
  my = (e.clientY / window.innerHeight - 0.5) * 2;
});

// Animation Loop
function animate() {
  requestAnimationFrame(animate);
  const t = performance.now() * 0.0004;

  knot.rotation.x = t;
  knot.rotation.y = t * 1.3;

  ico.rotation.x = -t * 1.5;
  ico.rotation.y = t;

  particles.rotation.y = t * 0.15;

  // Smooth camera tracking + scroll displacement
  camera.position.x += (mx * 0.8 - camera.position.x) * 0.04;
  camera.position.y += (-my * 0.8 - camera.position.y) * 0.04;
  
  const scrollY = window.scrollY / 1000;
  knot.position.y = -scrollY * 1.5;

  camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
}
animate();

// Handle Window Resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* ---------- MOBILE NAVIGATION MENU ---------- */
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => nav.classList.remove('open'));
});

/* ---------- ACTIVE NAVBAR LINK ON SCROLL ---------- */
const sections = document.querySelectorAll('section');
const links = document.querySelectorAll('nav a');

const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => {
        l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => spy.observe(s));

/* ---------- PORTFOLIO CATEGORY FILTERING ---------- */
const catButtons = document.querySelectorAll('.cat-btn');
const workCards = document.querySelectorAll('.work-card');

catButtons.forEach(button => {
  button.addEventListener('click', () => {
    catButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.getAttribute('data-filter');

    workCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.classList.remove('hide');
      } else {
        card.classList.add('hide');
      }
    });
  });
});

/* ---------- SCROLL REVEAL OBSERVER ---------- */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
