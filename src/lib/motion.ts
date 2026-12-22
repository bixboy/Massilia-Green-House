/**
 * Mouvement au défilement, sans dépendance :
 * - [data-reveal]   : reçoit .is-in la première fois qu'il entre à l'écran
 * - [data-progress] : reçoit --p de 0 à 1. Valeur "through" = de l'entrée à la sortie de l'écran ;
 *                     "pin" = tant que son contenu collant reste affiché ; "leave" = pendant sa sortie par le haut.
 * - [data-live]     : ses animations en boucle ne tournent que lorsqu'il est à l'écran (.is-live)
 * - [data-track]    : rangée horizontale entraînée par le défilement vertical (grands écrans)
 */
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const wide = matchMedia('(min-width: 60rem) and (min-height: 34rem)');
const clamp = (value: number) => Math.min(1, Math.max(0, value));

export type ProgressMode = 'through' | 'pin' | 'leave';

export function progress(mode: ProgressMode, top: number, height: number, viewport: number): number {
  if (mode === 'pin') return clamp(-top / Math.max(1, height - viewport));
  if (mode === 'leave') return clamp(-top / Math.max(1, height));
  return clamp((viewport - top) / (viewport + height));
}

function revealOnEnter(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
}

function playWhenVisible(): void {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) target.classList.toggle('is-live', isIntersecting);
  });
  document.querySelectorAll('[data-live]').forEach((element) => observer.observe(element));
}

function pinTracks(): void {
  for (const section of document.querySelectorAll<HTMLElement>('[data-track]')) {
    const track = section.querySelector<HTMLElement>('[data-track-row]');
    if (!track) continue;
    const on = wide.matches && !reduced.matches;
    section.classList.toggle('is-pinned', on);
    section.style.height = '';
    if (!on) continue;
    const travel = Math.max(0, track.scrollWidth - innerWidth);
    section.style.setProperty('--travel', `${travel}px`);
    section.style.height = `${innerHeight + travel}px`;
  }
}

export function startMotion(): void {
  const header = document.querySelector('[data-header]');
  const targets = [...document.querySelectorAll<HTMLElement>('[data-progress]')];
  let queued = false;

  const update = () => {
    queued = false;
    header?.classList.toggle('is-scrolled', scrollY > 40);
    if (reduced.matches) return;
    for (const element of targets) {
      const { top, height, bottom } = element.getBoundingClientRect();
      if (bottom < -200 || top > innerHeight + 200) continue;
      const value = progress(element.dataset.progress as ProgressMode, top, height, innerHeight);
      element.style.setProperty('--p', value.toFixed(4));
      element.dispatchEvent(new CustomEvent('scroll-progress', { detail: value }));
    }
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  revealOnEnter();
  playWhenVisible();
  pinTracks();
  update();
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', () => {
    pinTracks();
    queue();
  });
}
