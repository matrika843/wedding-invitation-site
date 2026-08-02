/* =========================================================
   CONFIG — edit these for your own event
   ========================================================= */
const EVENT_DATE = new Date('2026-11-14T10:42:00+05:30');
const EVENT_TITLE = 'Ananya & Rohan — Wedding';
const EVENT_LOCATION = 'Shree Krishna Kalyana Mantapa, Udupi, Karnataka';

/* =========================================================
   PRELOADER
   ========================================================= */
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  setTimeout(() => {
    pre.classList.add('hide');
    document.body.style.overflow = 'auto';
  }, 1200);
});

/* =========================================================
   GSAP SETUP
   ========================================================= */
gsap.registerPlugin(ScrollTrigger);

/* Hero: scroll-scrubbed video (the signature "cinematic reveal" moment) */
const heroVideo = document.getElementById('hero-video');
let videoReady = false;

heroVideo.addEventListener('loadedmetadata', () => {
  videoReady = true;
  initHeroScrub();
});
// Fallback in case metadata already loaded from cache
if (heroVideo.readyState >= 1) { videoReady = true; initHeroScrub(); }

function initHeroScrub() {
  const duration = heroVideo.duration || 1;
  ScrollTrigger.create({
    trigger: '#hero',
    start: 'top top',
    end: '+=140%',
    pin: true,
    scrub: 0.6,
    onUpdate: (self) => {
      if (heroVideo.readyState >= 1) {
        heroVideo.currentTime = Math.min(duration - 0.05, Math.max(0, self.progress * duration));
      }
    }
  });

  // Title entrance
  gsap.timeline({ delay: 1.3 })
    .to('.eyebrow', { opacity: 1, y: 0, duration: 1 })
    .to('.reveal-name', { opacity: 1, y: 0, duration: 1, stagger: 0.15 }, '-=0.6')
    .to('.hero-amp', { opacity: 1, y: 0, duration: 1 }, '-=0.9')
    .to('.hero-date', { opacity: 1, y: 0, duration: 1 }, '-=0.6')
    .to('.scroll-cue', { opacity: 1, y: 0, duration: 1 }, '-=0.5');
}

// Give hero text an initial hidden state independent of .reveal-up scroll logic
gsap.set(['.eyebrow', '.reveal-name', '.hero-amp', '.hero-date', '.scroll-cue'], { opacity: 0, y: 24 });

/* Generic scroll reveals for every .reveal-up element outside hero */
document.querySelectorAll('.section .reveal-up, .story-content .reveal-up').forEach((el) => {
  ScrollTrigger.create({
    trigger: el,
    start: 'top 88%',
    onEnter: () => el.classList.add('in-view'),
    once: true
  });
});

/* Story parallax background */
gsap.to('.story-bg', {
  scale: 1,
  yPercent: 8,
  ease: 'none',
  scrollTrigger: {
    trigger: '.story-section',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true
  }
});

/* Timeline progress line fill */
gsap.to('.timeline-line-fill', {
  height: '100%',
  ease: 'none',
  scrollTrigger: {
    trigger: '.timeline',
    start: 'top 70%',
    end: 'bottom 80%',
    scrub: true
  }
});

/* =========================================================
   COUNTDOWN
   ========================================================= */
function updateCountdown() {
  const now = new Date();
  let diff = EVENT_DATE - now;
  if (diff < 0) diff = 0;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const set = (unit, val) => {
    const el = document.querySelector(`[data-unit="${unit}"]`);
    if (el) el.textContent = String(val).padStart(2, '0');
  };
  set('days', days);
  set('hours', hours);
  set('minutes', minutes);
  set('seconds', seconds);
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* =========================================================
   GALLERY LIGHTBOX
   ========================================================= */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    lightboxImg.src = item.dataset.full;
    lightbox.classList.add('open');
  });
});
document.getElementById('lightbox-close').addEventListener('click', () => {
  lightbox.classList.remove('open');
});
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.classList.remove('open');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') lightbox.classList.remove('open');
});

/* =========================================================
   RSVP FORM (front-end only — wire to Supabase/Firebase for production)
   ========================================================= */
const rsvpForm = document.getElementById('rsvp-form');
rsvpForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(rsvpForm).entries());
  // TODO: replace with a real API call, e.g.
  // fetch('/api/rsvp', { method: 'POST', body: JSON.stringify(data) })
  console.log('RSVP submitted:', data);
  document.getElementById('rsvp-success').classList.add('show');
  rsvpForm.reset();
});

/* =========================================================
   GUEST BOOK (front-end only, session-local — wire to a DB for persistence)
   ========================================================= */
const guestbookForm = document.getElementById('guestbook-form');
const guestbookWall = document.getElementById('guestbook-wall');

guestbookForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = guestbookForm.gname.value.trim();
  const message = guestbookForm.gmessage.value.trim();
  if (!name || !message) return;

  const card = document.createElement('div');
  card.className = 'wish-card';
  card.innerHTML = `<p>"${escapeHtml(message)}"</p><span>— ${escapeHtml(name)}</span>`;
  guestbookWall.prepend(card);
  guestbookForm.reset();
});

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* =========================================================
   MUSIC TOGGLE
   ========================================================= */
const musicBtn = document.getElementById('music-toggle');
const bgAudio = document.getElementById('bg-audio');
let playing = false;

musicBtn.addEventListener('click', async () => {
  try {
    if (!playing) {
      await bgAudio.play();
      playing = true;
      musicBtn.classList.add('playing');
    } else {
      bgAudio.pause();
      playing = false;
      musicBtn.classList.remove('playing');
    }
  } catch (err) {
    // No audio file present yet — add assets/ambient.mp3 to enable playback
    console.warn('Add an ambient track at assets/ambient.mp3 to enable the music toggle.', err);
  }
});

/* =========================================================
   ADD TO CALENDAR (generates a .ics file client-side)
   ========================================================= */
document.getElementById('add-calendar').addEventListener('click', (e) => {
  e.preventDefault();
  const start = EVENT_DATE.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const endDate = new Date(EVENT_DATE.getTime() + 3 * 60 * 60 * 1000);
  const end = endDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `SUMMARY:${EVENT_TITLE}`,
    `LOCATION:${EVENT_LOCATION}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    'DESCRIPTION:Join us as we begin our forever.',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'wedding-invite.ics';
  a.click();
  URL.revokeObjectURL(url);
});
