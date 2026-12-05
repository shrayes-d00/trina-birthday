// Smooth reveal as each section enters the viewport.
const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach(item => revealObserver.observe(item));

// Reading progress line.
const progress = document.getElementById('progress');
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Photo lightbox.
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const closeLightbox = () => lightbox.classList.remove('open');
document.querySelectorAll('.gallery-card').forEach(card => {
  card.addEventListener('click', () => {
    lightboxImage.src = card.dataset.image;
    lightbox.classList.add('open');
  });
});
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

// Birthday wish reveal.
const wishButton = document.getElementById('wishButton');
const wishMessage = document.getElementById('wishMessage');
wishButton.addEventListener('click', () => {
  wishMessage.classList.add('show');
  wishButton.innerHTML = '<span class="button-icon">♥</span> Wish sent <span class="button-arrow">♡</span>';
  wishButton.setAttribute('aria-expanded', 'true');
  burstHearts();
});

// Tiny heart confetti; no audio and no external libraries.
function burstHearts() {
  const symbols = ['♥', '♡', '✦', '✧'];
  for (let i = 0; i < 22; i++) {
    const particle = document.createElement('span');
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.cssText = `
      position:fixed;left:${40 + Math.random() * 20}%;top:65%;
      z-index:120;pointer-events:none;color:${Math.random() > .5 ? '#e7aeb5' : '#f5d8ce'};
      font-size:${12 + Math.random() * 17}px;opacity:1;
      transition:transform 1.5s ease-out,opacity 1.5s ease-out;
    `;
    document.body.appendChild(particle);
    requestAnimationFrame(() => {
      particle.style.transform = `translate(${(Math.random() - .5) * 420}px,${-130 - Math.random() * 300}px) rotate(${Math.random() * 180}deg)`;
      particle.style.opacity = '0';
    });
    setTimeout(() => particle.remove(), 1600);
  }
}
