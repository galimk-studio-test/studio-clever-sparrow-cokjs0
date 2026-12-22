import './styles.css';

const panels = Object.fromEntries(
    [...document.querySelectorAll('[data-state]')].map((panel) => [panel.dataset.state, panel]),
);

/** @param {'loading'|'empty'|'error'|'data'} state */
function showState(state) {
    for (const [name, panel] of Object.entries(panels)) {
        panel.classList.toggle('is-visible', name === state);
    }
}

// Static content is ready immediately; no connector or external data is required.
showState('data');

// The heading uses a CSS theme token. Refresh its computed color when either
// the OS preference or the platform's data-theme attribute changes.
const heading = document.querySelector('#title');
function refreshThemeColor() {
    heading.style.color = getComputedStyle(document.documentElement)
        .getPropertyValue('--brand-blue')
        .trim();
}
refreshThemeColor();

const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
if (typeof colorScheme.addEventListener === 'function') {
    colorScheme.addEventListener('change', refreshThemeColor);
} else {
    colorScheme.addListener(refreshThemeColor);
}

const themeObserver = new MutationObserver(refreshThemeColor);
themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
});

// There is no instrument/date context relevant to this static title widget.
// Keep FDC3 optional so standalone previews remain fully functional.
function initFdc3() {
    if (typeof window.fdc3 === 'undefined') return;
}
initFdc3();
