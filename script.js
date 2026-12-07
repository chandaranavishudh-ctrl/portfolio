// 1. Interactive 3D Canvas Background (Three.js Wireframe Sphere/Knot)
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

// Create 3D TorusKnot
const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
const material = new THREE.MeshBasicMaterial({
  color: 0x8a2be2,
  wireframe: true,
  transparent: true,
  opacity: 0.45
});
const torusKnot = new THREE.Mesh(geometry, material);
scene.add(torusKnot);

// Mouse Movement Interaction
let mouseX = 0;
let mouseY = 0;

window.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth) - 0.5;
  mouseY = (e.clientY / window.innerHeight) - 0.5;
});

// Render Loop
function animate() {
  requestAnimationFrame(animate);

  torusKnot.rotation.x += 0.003;
  torusKnot.rotation.y += 0.005;

  torusKnot.rotation.y += mouseX * 0.04;
  torusKnot.rotation.x += mouseY * 0.04;

  renderer.render(scene, camera);
}

animate();

// Window Resize Handler
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// 2. Portfolio Showcase Category Filtering
const filterButtons = document.querySelectorAll('.cat-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filterValue = button.getAttribute('data-filter');

    portfolioCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filterValue === 'all' || category === filterValue) {
        card.classList.remove('hide');
      } else {
        card.classList.add('hide');
      }
    });
  });
});

// 3. Mobile Navigation Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  if (navLinks.style.display === 'flex') {
    navLinks.style.display = 'none';
  } else {
    navLinks.style.display = 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '70px';
    navLinks.style.left = '0';
    navLinks.style.width = '100%';
    navLinks.style.background = '#0b0d14';
    navLinks.style.padding = '1.5rem';
  }
});

// 4. Scroll Reveal & Linear Wipe Observer Animations
const revealElements = document.querySelectorAll('.reveal-scroll, .reveal-wipe');

const observerOptions = {
  root: null,
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active-reveal');
      observer.unobserve(entry.target); // Trigger animation once
    }
  });
}, observerOptions);

revealElements.forEach(element => {
  revealObserver.observe(element);
});
