// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}
// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();


// Photo gallery: give wider photos a bit more room.
// STRENGTH: 0 = all photos the same width, 1 = width follows the photo's shape exactly.
const STRENGTH = 0.5;
document.querySelectorAll('.gallery img').forEach(img => {
  const fit = () => {
    if (!img.naturalWidth) return;
    const ratio = img.naturalWidth / img.naturalHeight;
    const shown = 1 + (ratio - 1) * STRENGTH;
    img.style.aspectRatio = shown;
    img.closest('figure').style.setProperty('--r', shown);
  };
  if (img.complete) fit(); else img.addEventListener('load', fit);
});

// Photo viewer: clicking a gallery photo opens it enlarged on the page.
// Close with the X button, the Esc key, or by clicking the dark area around the photo.
const galleryLinks = document.querySelectorAll('.gallery a');
if (galleryLinks.length) {
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Enlarged photo');
  box.hidden = true;
  box.innerHTML =
    '<button class="lightbox-close" type="button" aria-label="Close photo">&times;</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(box);
  const boxImg = box.querySelector('img');
  const boxCap = box.querySelector('figcaption');
  const closeBtn = box.querySelector('.lightbox-close');
  let lastLink = null;

  const open = (link) => {
    const img = link.querySelector('img');
    const cap = link.closest('figure').querySelector('figcaption');
    boxImg.src = link.href;
    boxImg.alt = img ? img.alt : '';
    boxCap.textContent = cap ? cap.textContent : '';
    lastLink = link;
    box.hidden = false;
    document.body.classList.add('lightbox-open');
    closeBtn.focus();
  };
  const close = () => {
    box.hidden = true;
    boxImg.removeAttribute('src');
    document.body.classList.remove('lightbox-open');
    if (lastLink) lastLink.focus();
  };

  galleryLinks.forEach(link => link.addEventListener('click', e => {
    e.preventDefault();
    open(link);
  }));
  closeBtn.addEventListener('click', close);
  box.addEventListener('click', e => { if (e.target === box || e.target.tagName === 'FIGURE') close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) close(); });
}
