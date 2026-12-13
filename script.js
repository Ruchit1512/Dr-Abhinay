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


const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if (document.querySelector('.marquee')) {
  const marquee = document.querySelector('.marquee');

  function syncMarquee() {
    marquee.classList.toggle('is-moving', !reducedMotion.matches);
  }

  syncMarquee();
  reducedMotion.addEventListener('change', syncMarquee);
}

if (document.querySelector('#booking-form')) {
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
      nameField.setCustomValidity(clinicText('Enter your name.'));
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
      service === bookingForm.dataset.selectedCareGroup && bookingForm.dataset.selectedCare && 'Care requested: ' + bookingForm.dataset.selectedCare,
      date && 'Preferred date: ' + date,
      'Please let me know your availability.'
    ].filter(Boolean).join('\n');

    window.location.assign('https://wa.me/' + contact + '?text=' + encodeURIComponent(message));
  });

  bookingForm.elements.patientName.addEventListener('input', (event) => {
    event.target.setCustomValidity('');
  });
}

if (document.querySelector('.gallery-window')) {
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
    galleryToggle.textContent = clinicText(paused ? 'Play gallery' : 'Pause gallery');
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
    galleryCaption.textContent = clinicText(photo.getAttribute('aria-label').replace('Enlarge photo: ', ''));
    galleryImage.alt = galleryCaption.textContent;
    galleryImage.src = photo.href;
    galleryDialog.showModal();
    galleryWindow.classList.add('is-viewing');
  });

  galleryDialog.addEventListener('close', () => {
    galleryWindow.classList.remove('is-viewing');
    galleryOpener?.focus({ preventScroll: true });
  });
}

if (document.querySelector('#hero-title')) {
  const heroScenes = [...document.querySelectorAll('.hero-scene')];
  const heroIndicators = [...document.querySelectorAll('.hero-scene-indicators i')];
  const heroControls = document.querySelector('.hero-motion');
  const heroTitle = document.querySelector('#hero-title');
  const heroTitleLine = heroTitle.querySelector('span');
  const heroAccent = heroTitle.querySelector('em');
  const heroDescription = document.querySelector('.hero-description');
  const initialHeroCopy = {
    title: heroTitleLine.textContent,
    accent: heroAccent.textContent,
    description: heroDescription.textContent.replace(/\s+/g, ' ').trim()
  };
  let sceneIndex = 0;
  let heroTimer;

  function showHeroScene(index) {
    heroScenes[sceneIndex].classList.remove('is-current');
    heroIndicators[sceneIndex].classList.remove('is-current');
    sceneIndex = index;
    heroScenes[index].classList.add('is-current');
    heroIndicators[index].classList.add('is-current');

    const copy = index === 0 ? initialHeroCopy : heroScenes[index].dataset;
    heroTitleLine.textContent = clinicText(copy.title);
    heroAccent.textContent = clinicText(copy.accent);
    heroDescription.textContent = clinicText(copy.description);

    if (reducedMotion.matches) return;
    const bannerText = [heroTitle, heroDescription].filter(element =>
      element.classList.contains('aos-animate') && element.getBoundingClientRect().bottom > 0
    );
    if (!bannerText.length) return;
    bannerText.forEach(element => {
      element.classList.add('hero-aos-reset');
      element.classList.remove('aos-animate');
    });
    void heroTitle.offsetHeight;
    bannerText.forEach(element => {
      element.classList.remove('hero-aos-reset');
      element.classList.add('aos-animate');
    });
  }

  function syncHeroMotion() {
    clearInterval(heroTimer);
    heroControls.hidden = reducedMotion.matches;
    if (reducedMotion.matches) showHeroScene(0);
    if (!reducedMotion.matches && !document.hidden) {
      heroTimer = setInterval(() => showHeroScene((sceneIndex + 1) % heroScenes.length), 6500);
    }
  }

  document.addEventListener('clinic-language-change', () => showHeroScene(sceneIndex));
  document.addEventListener('visibilitychange', syncHeroMotion);
  reducedMotion.addEventListener('change', syncHeroMotion);
  syncHeroMotion();
}

if (document.querySelector('.medicine-showcase')) {
  const medicineShowcase = document.querySelector('.medicine-showcase');
  const medicineCards = [...medicineShowcase.querySelectorAll('.medicine-entry')];
  const medicineStage = medicineShowcase.querySelector('.medicine-scroll-stage');

  {
    const stageImages = medicineCards.map(card => card.querySelector('img').cloneNode());
    medicineStage.append(...stageImages);
    medicineStage.hidden = false;
    medicineShowcase.classList.add('is-enhanced');
    let activeMedicineCard = -1;

    function highlightMedicineCard(index) {
      if (activeMedicineCard === index) return;
      if (activeMedicineCard >= 0) {
        medicineCards[activeMedicineCard].classList.remove('is-active');
        stageImages[activeMedicineCard].classList.remove('is-active');
      }
      activeMedicineCard = index;
      medicineCards[index].classList.add('is-active');
      stageImages[index].classList.add('is-active');
    }

    highlightMedicineCard(0);
    let medicineFrame;
    function syncScrollStage() {
      if (medicineFrame) return;
      medicineFrame = requestAnimationFrame(() => {
        medicineFrame = null;
        if (medicineStage.getClientRects().length === 0) return;
        const readingLine = window.innerHeight * .45;
        const next = medicineCards.findIndex(card => card.getBoundingClientRect().bottom >= readingLine);
        highlightMedicineCard(next < 0 ? medicineCards.length - 1 : next);
      });
    }
    window.addEventListener('scroll', syncScrollStage, { passive: true });
    window.addEventListener('resize', syncScrollStage);
    syncScrollStage();
  }
}


const doctors = document.querySelector('.doctor-switcher');
if (doctors) {
  const tabList = doctors.querySelector('.doctor-tabs');
  const tabs = [...tabList.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

  function selectDoctor(index, focus = false) {
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[position].hidden = !selected;
    });
    if (focus) tabs[index].focus();
  }

  tabs.forEach((tab, index) => {
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', () => selectDoctor(index));
    tab.addEventListener('keydown', (event) => {
      const next = {
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectDoctor(next, true);
    });
  });
  selectDoctor(location.hash === '#divya-profile' ? 1 : 0);
  tabList.hidden = false;
}

if (window.AOS && document.querySelector('#aos-styles')?.sheet) {
  document.querySelectorAll('[data-aos-effect]').forEach(element => {
    element.dataset.aos = element.dataset.aosEffect;
  });
  window.AOS.init({
    duration: 650,
    easing: 'ease-out-cubic',
    offset: 32,
    once: true
  });

  document.querySelector('.doctor-tabs')?.addEventListener('click', () => window.AOS.refresh());
  window.addEventListener('load', () => window.AOS.refresh(), { once: true });
}

const requestedService = new URLSearchParams(window.location.search).get('service');
if (requestedService === 'medicine' && document.querySelector('#booking-form')) {
  const serviceField = document.querySelector('#booking-form select[name="service"]');
  if (!serviceField.value) serviceField.value = 'Internal medicine';
}


const reelsWindow = document.querySelector('.reels-window');
if (reelsWindow) {
  const reelsTrack = reelsWindow.querySelector('.reels-track');
  const firstSet = reelsTrack.querySelector('.reel-set');
  const arrowControls = reelsWindow.closest('.reels-section').querySelector('.reels-heading-actions');
  const canAnimate = typeof reelsTrack.getAnimations === 'function';
  let slideFrame;

  function syncReelsMotion() {
    cancelAnimationFrame(slideFrame);
    reelsWindow.classList.remove('is-stepping');
    reelsWindow.classList.toggle('is-moving', canAnimate && !reducedMotion.matches);
  }

  function slideReels(ticker, duration, delta) {
    cancelAnimationFrame(slideFrame);
    const startTime = ticker.currentTime;
    const startedAt = performance.now();
    reelsWindow.classList.add('is-stepping');

    function draw(now) {
      const progress = Math.min((now - startedAt) / 420, 1);
      const eased = 1 - (1 - progress) ** 3;
      const position = startTime + delta * eased;
      ticker.currentTime = ((position % duration) + duration) % duration;
      if (progress < 1) {
        slideFrame = requestAnimationFrame(draw);
      } else {
        reelsWindow.classList.remove('is-stepping');
      }
    }

    slideFrame = requestAnimationFrame(draw);
  }

  arrowControls.addEventListener('click', (event) => {
    const button = event.target.closest('[data-reel-direction]');
    if (!button) return;
    const [first, second] = firstSet.children;
    const step = second.offsetLeft - first.offsetLeft;
    const direction = Number(button.dataset.reelDirection);
    const ticker = reelsTrack.getAnimations?.().find(animation => animation.animationName === 'ticker');
    const duration = ticker?.effect?.getTiming().duration;

    if (typeof duration === 'number' && duration > 0 && typeof ticker.currentTime === 'number') {
      const delta = direction * step / firstSet.offsetWidth * duration;
      slideReels(ticker, duration, delta);
    } else {
      reelsWindow.scrollBy({ left: direction * step, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    }
  });
  arrowControls.querySelectorAll('.reel-arrow').forEach(button => { button.hidden = false; });
  reducedMotion.addEventListener('change', syncReelsMotion);
  syncReelsMotion();
}
