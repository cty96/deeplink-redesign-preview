/* Animate only rows whose full-size logos exceed the content width. */
document.querySelectorAll('.kernelswift .ks-ecosystem-group').forEach(row => {
    const track = row.querySelector('.ks-ecosystem-track');
    const logos = track.querySelector('.ks-ecosystem-logos');
    const duplicate = logos.cloneNode(true);
    duplicate.setAttribute('aria-hidden', 'true');
    duplicate.removeAttribute('role');
    duplicate.querySelectorAll('[role]').forEach(item => item.removeAttribute('role'));
    duplicate.querySelectorAll('img').forEach(image => { image.alt = ''; });
    track.appendChild(duplicate);
    const layout = () => {
        const mobile = window.innerWidth <= 767;
        const gap = mobile ? 8 : 16;
        const columns = mobile ? 3 : 7;
        const cardWidth = (row.clientWidth - gap * (columns - 1)) / columns;
        row.style.setProperty('--ks-card-width', cardWidth + 'px');
        const distance = logos.children.length * (cardWidth + gap);
        row.classList.toggle('is-overflowing', distance - gap > row.clientWidth + 1);
        row.style.setProperty('--ks-scroll-distance', distance + 'px');
        row.style.setProperty('--ks-scroll-duration', distance / 32 + 's');
    };
    if ('ResizeObserver' in window) {
        new ResizeObserver(layout).observe(row);
    } else {
        window.addEventListener('resize', layout);
    }
    layout();
});
