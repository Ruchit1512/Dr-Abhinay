const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');

menu.hidden = false;

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') === 'false'));
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08 });

  document.querySelectorAll('[data-reveal]').forEach((section) => {
    section.classList.add('will-reveal');
    observer.observe(section);
  });
}

const marquee = document.querySelector('.marquee');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function syncMarquee() {
  marquee.classList.toggle('is-moving', !reducedMotion.matches);
}

syncMarquee();
reducedMotion.addEventListener('change', syncMarquee);


const bookingForm = document.querySelector('#booking-form');
const preferredDate = document.querySelector('#preferred-date');
bookingForm.querySelector('button[type=submit]').disabled = false;

function clinicToday() {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts();
  const fields = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return [fields.year, fields.month, fields.day].join('-');
}

preferredDate.min = clinicToday();
bookingForm.addEventListener('focusin', () => { preferredDate.min = clinicToday(); });

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const name = data.get('patientName').trim();
  const nameField = bookingForm.elements.patientName;

  if (!name) {
    nameField.setCustomValidity('Enter your name.');
    nameField.reportValidity();
    return;
  }

  const service = data.get('service');
  const date = data.get('preferredDate');
  const contact = service === 'Eye care' ? '919407513532' : '918962918193';
  const message = [
    'Hello Arugn Clinic, I would like to request an appointment.',
    'Name: ' + name,
    'Service: ' + service,
    date && 'Preferred date: ' + date,
    'Please let me know your availability.'
  ].filter(Boolean).join('\n');

  window.location.assign('https://wa.me/' + contact + '?text=' + encodeURIComponent(message));
});

bookingForm.elements.patientName.addEventListener('input', (event) => {
  event.target.setCustomValidity('');
});



const galleryToggle = document.querySelector('.gallery-toggle');
const galleryWindow = document.querySelector('.gallery-window');

function syncGalleryMotion() {
  galleryToggle.hidden = reducedMotion.matches;
  galleryWindow.classList.toggle('has-motion', !reducedMotion.matches);
}

syncGalleryMotion();
reducedMotion.addEventListener('change', syncGalleryMotion);
galleryToggle.addEventListener('click', () => {
  const paused = galleryWindow.classList.toggle('is-paused');
  galleryToggle.textContent = paused ? 'Play gallery' : 'Pause gallery';
});

const galleryDialog = document.querySelector('#gallery-viewer');
const galleryImage = document.querySelector('#gallery-full-image');
const galleryCaption = document.querySelector('#gallery-full-caption');
let galleryOpener;

galleryWindow.addEventListener('click', (event) => {
  const photo = event.target.closest('.gallery-photo');
  if (!photo || typeof galleryDialog.showModal !== 'function' ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  galleryOpener = photo.closest('.gallery-copy') ? galleryToggle : photo;
  galleryCaption.textContent = photo.getAttribute('aria-label').replace('Enlarge photo: ', '');
  galleryImage.alt = galleryCaption.textContent;
  galleryImage.src = photo.href;
  galleryDialog.showModal();
  galleryWindow.classList.add('is-viewing');
});

galleryDialog.addEventListener('close', () => {
  galleryWindow.classList.remove('is-viewing');
  galleryOpener?.focus({ preventScroll: true });
});
