document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('#introduction .modern-hero');
  if (!hero) return;
  const slides = [...hero.querySelectorAll('[data-hero-slide]')];
  const buttons = [...hero.querySelectorAll('[data-hero-go]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const counters = [...hero.querySelectorAll('[data-count]')].map(element => ({
    element,
    value: Number(element.textContent),
  }));
  let countFrame;
  let index = 0, stopped = reduced.matches, timer;

  function updateCounters(animate) {
    cancelAnimationFrame(countFrame);
    counters.forEach(({ element, value }) => {
      element.textContent = animate ? 0 : value;
    });
    if (!animate) return;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, Math.max(0, (now - start) / 750));
      const eased = 1 - (1 - progress) ** 3;
      counters.forEach(({ element, value }) => {
        element.textContent = Math.round(value * eased);
      });
      if (progress < 1) countFrame = requestAnimationFrame(tick);
    }
    countFrame = requestAnimationFrame(tick);
  }

  function show(next) {
    const changed = next !== index;
    index = next;
    slides.forEach((slide, i) => { slide.classList.toggle('is-active', i === index); if (i === index) slide.style.removeProperty('display'); else slide.style.setProperty('display', 'none', 'important'); slide.setAttribute('aria-hidden', String(i !== index)); });
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    if (changed) updateCounters(index === 1 && !reduced.matches);
  }
  function schedule() {
    clearInterval(timer);
    if (!stopped) timer = setInterval(() => show((index + 1) % slides.length), 8000);
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => { show(i); schedule(); }));
  hero.addEventListener('focusin', () => clearInterval(timer));
  hero.addEventListener('focusout', event => { if (!hero.contains(event.relatedTarget)) schedule(); });
  hero.addEventListener('mouseenter', () => clearInterval(timer));
  hero.addEventListener('mouseleave', schedule);
  show(0);
  schedule();
});

document.addEventListener('DOMContentLoaded', () => {
  const tabs = [...document.querySelectorAll('[data-competition-tab]')];
  const panel = document.querySelector('#ks-competition-results');
  if (!tabs.length || !panel) return;
  const cards = [...panel.querySelectorAll('[data-track]')];
  function select(tab, focus = false) {
    tabs.forEach(item => { const active = item === tab; item.setAttribute('aria-selected', String(active)); item.tabIndex = active ? 0 : -1; });
    panel.setAttribute('aria-labelledby', tab.id);
    cards.forEach(card => { const active = card.dataset.track === tab.dataset.competitionTab; card.style.setProperty('display', active ? 'flex' : 'none', 'important'); });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault(); select(tabs[next], true);
    });
  });
  select(tabs[0]);
});
