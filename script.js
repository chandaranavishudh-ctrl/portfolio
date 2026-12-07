// 1. Navigation & Page Switching Logic
const navButtons = document.querySelectorAll('.nav-btn');
const pageSections = document.querySelectorAll('.page-section');
const navLinksContainer = document.getElementById('navLinks');

function switchPage(targetId) {
  // Hide all sections
  pageSections.forEach(section => {
    section.classList.remove('active');
  });

  // Show target section
  const targetSection = document.getElementById(targetId);
  if (targetSection) {
    targetSection.classList.add('active');
  }

  // Update navbar active state
  navButtons.forEach(btn => {
    if (btn.getAttribute('data-target') === targetId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Close mobile menu if open
  if (window.innerWidth <= 768) {
    navLinksContainer.style.display = 'none';
  }

  // Scroll to top of view
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add click listeners to navigation links
navButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = button.getAttribute('data-target');
    if (targetId) {
      switchPage(targetId);
    }
  });
});

// Mobile Hamburger Toggle
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
  if (navLinksContainer.style.display === 'flex') {
    navLinksContainer.style.display = 'none';
  } else {
    navLinksContainer.style.display = 'flex';
    navLinksContainer.style.flexDirection = 'column';
    navLinksContainer.style.position = 'absolute';
    navLinksContainer.style.top = '70px';
    navLinksContainer.style.left = '0';
    navLinksContainer.style.width = '100%';
    navLinksContainer.style.background = '#0b0d14';
    navLinksContainer.style.padding = '1.5rem';
  }
});

// 2. Portfolio Category Filtering
const filterButtons = document.querySelectorAll('.cat-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Active class toggle
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filterValue = button.getAttribute('data-filter');

    portfolioCards.forEach(card => {
      if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// 3. Interactive 3D Canvas Background (Three.js)
const canvas = document.getElementById('hero-canvas');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75, 
  window.innerWidth / window.innerHeight, 
  0.1, 
  1000
);
camera.position.z = 4;

const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// 3D Geometry
const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
const material = new THREE.MeshBasicMaterial({
  color: 0x8a2be2,
  wireframe: true,
  transparent: true,
  opacity: 0.4
});
const torusKnot = new THREE.Mesh(geometry, material);
scene.add(torusKnot);

// Mouse interaction
let mouseX = 0;
let mouseY = 0;

window.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth) - 0.5;
  mouseY = (e.clientY / window.innerHeight) - 0.5;
});

function animate() {
  requestAnimationFrame(animate);

  torusKnot.rotation.x += 0.003;
  torusKnot.rotation.y += 0.005;

  torusKnot.rotation.y += mouseX * 0.05;
  torusKnot.rotation.x += mouseY * 0.05;

  renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
