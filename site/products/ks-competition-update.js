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
  let index = 0, timer, elapsed = 0, startedAt = 0;
  const duration = 4000;
  let hovering = false, focused = false;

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
  function setProgress(value) {
    buttons.forEach((button, i) => {
      button.querySelector('.ks-hero-progress > span').style.transform =
        `scaleX(${i === index ? value : 0})`;
    });
  }
  function tick(now) {
    const progress = Math.min((elapsed + now - startedAt) / duration, 1);
    setProgress(progress);
    if (progress >= 1) {
      show((index + 1) % slides.length);
      elapsed = 0;
      startedAt = now;
      setProgress(0);
    }
    timer = requestAnimationFrame(tick);
  }
  function pause() {
    if (!timer) return;
    elapsed += performance.now() - startedAt;
    cancelAnimationFrame(timer);
    timer = null;
  }
  function resume() {
    if (reduced.matches || hovering || focused || timer) return;
    startedAt = performance.now();
    timer = requestAnimationFrame(tick);
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => {
    pause();
    show(i);
    elapsed = 0;
    setProgress(0);
    resume();
  }));
  hero.addEventListener('focusin', () => { focused = true; pause(); });
  hero.addEventListener('focusout', event => {
    if (!hero.contains(event.relatedTarget)) { focused = false; resume(); }
  });
  hero.addEventListener('mouseenter', () => { hovering = true; pause(); });
  hero.addEventListener('mouseleave', () => { hovering = false; resume(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause(); else resume();
  });
  show(0);
  setProgress(0);
  resume();
});

document.addEventListener('DOMContentLoaded', () => {
  const showcase = document.querySelector('#competition-showcase');
  const tabs = [...showcase.querySelectorAll('[data-showcase-tab]')];
  const panels = [...showcase.querySelectorAll('.ks-task-row[role="tabpanel"]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const states = panels.map(panel => ({
    panel,
    grid: panel.querySelector('.ks-task-group'),
    cards: [...panel.querySelectorAll('.ks-task-card')],
    controls: panel.querySelector('.ks-row-buttons'),
    previous: panel.querySelector('[data-row-step="-1"]'),
    next: panel.querySelector('[data-row-step="1"]'),
    status: panel.querySelector('.ks-grid-status'),
    page: 0
  }));
  let active = 0, busy = false;

  function render(state) {
    if (state.panel.hidden) return;
    const columns = getComputedStyle(state.grid).gridTemplateColumns.split(' ').length;
    const pageSize = columns * 3;
    const lastPage = Math.max(0, Math.ceil(state.cards.length / pageSize) - 1);
    state.page = Math.min(state.page, lastPage);
    state.cards.forEach((card, index) => {
      card.hidden = index < state.page * pageSize || index >= (state.page + 1) * pageSize;
    });
    state.controls.hidden = lastPage === 0;
    state.previous.disabled = state.page === 0;
    state.next.disabled = state.page === lastPage;
    return lastPage;
  }

  async function transition(update, direction = 1) {
    if (busy) return;
    busy = true;
    const oldGrid = states[active].grid;
    if (!reduced.matches) {
      await oldGrid.animate([{opacity:1,transform:'translateX(0)'},{opacity:0,transform:`translateX(${-direction * 28}px)`}], {duration:220,easing:'ease-in',fill:'forwards'}).finished;
    }
    update();
    const newGrid = states[active].grid;
    if (!reduced.matches) {
      await newGrid.animate([{opacity:0,transform:`translateX(${direction * 28}px)`},{opacity:1,transform:'translateX(0)'}], {duration:260,easing:'ease-out'}).finished;
      oldGrid.getAnimations().forEach(animation => animation.cancel());
    }
    busy = false;
  }

  function select(index, reset = false) {
    active = index;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      states[i].panel.hidden = i !== index;
    });
    if (reset) states[index].page = 0;
    render(states[index]);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      if (index !== active) transition(() => select(index), index > active ? 1 : -1);
    });
    tab.addEventListener('keydown', event => {
      let indexToSelect;
      if (event.key === 'ArrowRight') indexToSelect = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') indexToSelect = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') indexToSelect = 0;
      else if (event.key === 'End') indexToSelect = tabs.length - 1;
      else return;
      event.preventDefault();
      tabs[indexToSelect].focus();
      tabs[indexToSelect].click();
    });
  });

  states.forEach((state, index) => {
    [state.previous, state.next].forEach((button, buttonIndex) => {
      button.addEventListener('click', () => {
          const direction = buttonIndex ? 1 : -1;
        transition(() => {
          state.page += direction;
          render(state);
          state.status.textContent = `第 ${state.page + 1} 组`;
          if (button.disabled) (buttonIndex ? state.previous : state.next).focus();
        }, direction);
      });
    });
    new ResizeObserver(() => { if (index === active && !busy) render(state); }).observe(state.grid);
  });

  select(0);
});
