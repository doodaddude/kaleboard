(() => {
  'use strict';

  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');

  if (navToggle && primaryNav) {
    const closeMenu = () => {
      primaryNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  // 2. 1:1 Interactive KALEboard iOS Simulator
  const simEl = document.getElementById('kb-sim');
  const themeToggle = document.getElementById('kb-theme-toggle');
  const themeLabel = document.getElementById('kb-theme-label');
  const tokensEl = document.getElementById('kb-sentence-tokens');
  const startersScroll = document.getElementById('kb-starters-scroll');
  const categoriesScroll = document.getElementById('kb-categories-scroll');
  const gridEl = document.getElementById('kb-tile-grid');
  const gridViewport = document.getElementById('kb-grid-viewport');
  const backspaceBtn = document.getElementById('kb-btn-backspace');
  const clearBtn = document.getElementById('kb-btn-clear');
  const playBtn = document.getElementById('kb-btn-play');
  const statusEl = document.getElementById('speech-status');

  const SVG_NS = 'http://www.w3.org/2000/svg';
  // Closed map of crisp vector icons mirroring Apple SF Symbols
  const ICON_PATHS = {
    'square.grid.2x2': ['<rect x="3" y="3" width="7" height="7" rx="1.5"/>', '<rect x="14" y="3" width="7" height="7" rx="1.5"/>', '<rect x="3" y="14" width="7" height="7" rx="1.5"/>', '<rect x="14" y="14" width="7" height="7" rx="1.5"/>'],
    'clock': ['<circle cx="12" cy="12" r="9"/>', '<path d="M12 7v5l3.5 2"/>'],
    'clock.fill': ['<circle cx="12" cy="12" r="9" fill="currentColor" stroke="none"/>', '<path d="M12 7v5l3.5 2" stroke="#111" stroke-width="2.2"/>'],
    'heart': ['<path d="M12 20.5s-7.5-4.7-9.2-9.1C1.7 8.4 3.7 5 7 5c1.9 0 3.7 1 5 2.7C13.3 6 15.1 5 17 5c3.3 0 5.3 3.4 4.2 6.4-1.7 4.4-9.2 9.1-9.2 9.1z"/>'],
    'heart.fill': ['<path fill="currentColor" stroke="none" d="M12 21s-8-5-9.6-9.5C1.2 8.2 3.4 4.5 7 4.5c2 0 3.8 1 5 2.7 1.2-1.7 3-2.7 5-2.7 3.6 0 5.8 3.7 4.6 7C20 16 12 21 12 21z"/>'],
    'hand.point.up.left': ['<path d="M10 13V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V12m0-1a1.5 1.5 0 0 1 3 0v5.5a5.5 5.5 0 0 1-11 0v-4l-1.5-2a1.4 1.4 0 0 1 2.2-1.7L10 12"/>'],
    'exclamationmark.triangle': ['<path d="M10.3 3.9 2.3 18a1.9 1.9 0 0 0 1.7 2.9h16a1.9 1.9 0 0 0 1.7-2.9l-8-14.1a1.9 1.9 0 0 0-3.4 0z"/>', '<line x1="12" y1="9" x2="12" y2="14"/>', '<circle cx="12" cy="17.2" r="0.9" fill="currentColor" stroke="none"/>'],
    'exclamationmark.circle': ['<circle cx="12" cy="12" r="9"/>', '<line x1="12" y1="7.5" x2="12" y2="13"/>', '<circle cx="12" cy="16.5" r="0.9" fill="currentColor" stroke="none"/>'],
    'brain': ['<path d="M9.5 4.5a3 3 0 0 0-5.2 2A3.2 3.2 0 0 0 3 12.2a3.3 3.3 0 0 0 2 5.4A2.8 2.8 0 0 0 9.5 20V4.5z"/>', '<path d="M14.5 4.5a3 3 0 0 1 5.2 2A3.2 3.2 0 0 1 21 12.2a3.3 3.3 0 0 1-2 5.4A2.8 2.8 0 0 1 14.5 20V4.5z"/>'],
    'bubble.left': ['<path d="M20 14a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/>'],
    'figure.walk': ['<circle cx="13" cy="4.5" r="2" fill="currentColor" stroke="none"/>', '<path d="m8 11 4-2.5 3.5 3 2.5 1"/>', '<path d="m12 8.5-1.5 6L7 20.5"/>', '<path d="m11.5 14 3.5 2.5 1.5 4"/>'],
    'arrow.left.and.right': ['<path d="M4 12h16"/>', '<path d="m8 8-4 4 4 4"/>', '<path d="m16 8 4 4-4 4"/>'],
    'person': ['<circle cx="12" cy="7.5" r="3.5"/>', '<path d="M5 20a7 7 0 0 1 14 0"/>'],
    'person.fill': ['<circle cx="12" cy="7.5" r="3.8" fill="currentColor" stroke="none"/>', '<path fill="currentColor" stroke="none" d="M4.5 20.5a7.5 7.5 0 0 1 15 0z"/>'],
    'person.2': ['<circle cx="9" cy="8" r="3"/>', '<path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"/>', '<circle cx="16.5" cy="9" r="2.3"/>', '<path d="M15.5 14.5a4.5 4.5 0 0 1 5 5"/>'],
    'person.3': ['<circle cx="12" cy="7" r="2.7"/>', '<path d="M7.5 19a4.5 4.5 0 0 1 9 0"/>', '<circle cx="5.5" cy="9.5" r="2"/>', '<path d="M2 19a3.5 3.5 0 0 1 5.5-2.8"/>', '<circle cx="18.5" cy="9.5" r="2"/>', '<path d="M22 19a3.5 3.5 0 0 0-5.5-2.8"/>'],
    'person.text.rectangle': ['<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/>', '<circle cx="8" cy="10" r="2"/>', '<path d="M5 16a3 3 0 0 1 6 0"/>', '<line x1="13" y1="9.5" x2="18.5" y2="9.5"/>', '<line x1="13" y1="13.5" x2="18.5" y2="13.5"/>'],
    'person.fill.questionmark': ['<circle cx="9.5" cy="8" r="3.5"/>', '<path d="M3.5 20a6 6 0 0 1 12 0"/>', '<path d="M17.5 8.5a2 2 0 1 1 2 2c-.7.4-1 .8-1 1.5"/>', '<circle cx="18.5" cy="14.5" r="0.7" fill="currentColor" stroke="none"/>'],
    'person.crop.circle.badge.plus': ['<circle cx="12" cy="9" r="3"/>', '<path d="M6.5 19a5.5 5.5 0 0 1 11 0"/>', '<path d="M19 4v4m-2-2h4"/>'],
    'person.crop.circle.badge.questionmark': ['<circle cx="11" cy="9" r="3"/>', '<path d="M5.5 19a5.5 5.5 0 0 1 11 0"/>', '<path d="M18 5.5a1.6 1.6 0 1 1 1.8 1.6c-.6.3-.8.6-.8 1.2"/>'],
    'person.fill.checkmark': ['<circle cx="9.5" cy="8" r="3.5"/>', '<path d="M3.5 20a6 6 0 0 1 12 0"/>', '<path d="m16 11 2 2 4-4"/>'],
    'questionmark': ['<path d="M9 9a3.2 3.2 0 1 1 4.2 3c-1 .4-1.2 1-1.2 2"/>', '<circle cx="12" cy="17.8" r="1" fill="currentColor" stroke="none"/>'],
    'questionmark.circle': ['<circle cx="12" cy="12" r="9"/>', '<path d="M9.5 9.5a2.6 2.6 0 1 1 3.5 2.4c-.8.4-1 .8-1 1.6"/>', '<circle cx="12" cy="16.5" r="0.9" fill="currentColor" stroke="none"/>'],
    'questionmark.square': ['<rect x="3.5" y="3.5" width="17" height="17" rx="3"/>', '<path d="M9.5 9.5a2.6 2.6 0 1 1 3.5 2.4c-.8.4-1 .8-1 1.6"/>', '<circle cx="12" cy="16.5" r="0.9" fill="currentColor" stroke="none"/>'],
    'figure.2.arms.open': ['<circle cx="8" cy="5.5" r="2"/>', '<circle cx="16" cy="5.5" r="2"/>', '<path d="M5 11.5 8 9l4 2 4-2 3 2.5"/>', '<path d="M8 9v10M16 9v10"/>'],
    'checkmark': ['<path d="M4.5 12.5 9.5 17.5 19.5 6.5" stroke-width="2.6"/>'],
    'checkmark.circle': ['<circle cx="12" cy="12" r="9"/>', '<path d="M8 12.5 10.8 15.3 16 9.5"/>'],
    'checkmark.seal': ['<circle cx="12" cy="12" r="8.5"/>', '<path d="M8.5 12.5 11 15 15.5 9.5"/>'],
    'xmark': ['<path d="M6 6 18 18M18 6 6 18" stroke-width="2.6"/>'],
    'xmark.circle': ['<circle cx="12" cy="12" r="9"/>', '<path d="M9 9 15 15M15 9 9 15"/>'],
    'xmark.square': ['<rect x="3.5" y="3.5" width="17" height="17" rx="3"/>', '<path d="M9 9 15 15M15 9 9 15"/>'],
    'xmark.octagon': ['<polygon points="8 3 16 3 21 8 21 16 16 21 8 21 3 16 3 8"/>', '<path d="M9 9 15 15M15 9 9 15"/>'],
    'face.smiling': ['<circle cx="12" cy="12" r="9"/>', '<circle cx="9" cy="10" r="1" fill="currentColor" stroke="none"/>', '<circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/>', '<path d="M8.5 14.2a4.5 4.5 0 0 0 7 0"/>'],
    'face.dashed': ['<circle cx="12" cy="12" r="9" stroke-dasharray="3 2.5"/>', '<circle cx="9" cy="10" r="1" fill="currentColor" stroke="none"/>', '<circle cx="15" cy="10" r="1" fill="currentColor" stroke="none"/>', '<line x1="9" y1="15" x2="15" y2="15"/>'],
    'face.smiling.inverse': ['<circle cx="12" cy="12" r="9" fill="currentColor" stroke="none"/>', '<circle cx="9" cy="10" r="1.1" fill="#111" stroke="none"/>', '<circle cx="15" cy="10" r="1.1" fill="#111" stroke="none"/>', '<path d="M8.5 14.5a4.5 4.5 0 0 0 7 0" stroke="#111" stroke-width="2"/>'],
    'bandage': ['<rect x="4" y="8" width="16" height="8" rx="3" transform="rotate(-35 12 12)"/>', '<circle cx="10.5" cy="12" r="0.8" fill="currentColor" stroke="none"/>', '<circle cx="13.5" cy="12" r="0.8" fill="currentColor" stroke="none"/>'],
    'gift.fill': ['<rect x="4" y="10" width="16" height="10" rx="1.5"/>', '<rect x="3" y="7" width="18" height="3.5" rx="1"/>', '<line x1="12" y1="7" x2="12" y2="20"/>', '<path d="M12 7c-2.5 0-4-1.5-4-2.8S9.5 2 11 4c.6.8 1 3 1 3zm0 0c2.5 0 4-1.5 4-2.8S14.5 2 13 4c-.6.8-1 3-1 3z"/>'],
    'hand.raised': ['<path d="M7 13V7a1.3 1.3 0 0 1 2.6 0v4m0-5a1.3 1.3 0 0 1 2.6 0v5m0-4.5a1.3 1.3 0 0 1 2.6 0V12m0-3.5a1.3 1.3 0 0 1 2.6 0v6.5a5.5 5.5 0 0 1-11 0v-2a1.3 1.3 0 0 1 2.6 0"/>'],
    'hand.raised.fill': ['<path fill="currentColor" stroke="none" d="M7 12.5V6.8a1.4 1.4 0 0 1 2.8 0v4.2V5.5a1.4 1.4 0 0 1 2.8 0v5.5V6.5a1.4 1.4 0 0 1 2.8 0v4.8V8.5a1.4 1.4 0 0 1 2.8 0V15a6 6 0 0 1-12 0v-2.5z"/>'],
    'hand.wave': ['<path d="M6.5 13.5 5 8.5a1.3 1.3 0 0 1 2.5-.7L9 12m0-6.5a1.3 1.3 0 0 1 2.6-.3L12.5 11m0-4.5a1.3 1.3 0 0 1 2.6-.2L16 12m.2-2.8a1.3 1.3 0 0 1 2.5.4L19 15a6 6 0 0 1-11.5 2l-1-3.5z"/>'],
    'hand.thumbsup': ['<path d="M7 11v9H4v-9h3zm0 0 3.5-7a2 2 0 0 1 3 1.8V9h4.8a2 2 0 0 1 2 2.4l-1.2 6.5a2 2 0 0 1-2 1.6H7"/>'],
    'hand.thumbsdown': ['<path d="M7 13V4H4v9h3zm0 0 3.5 7a2 2 0 0 0 3-1.8V15h4.8a2 2 0 0 0 2-2.4l-1.2-6.5a2 2 0 0 0-2-1.6H7"/>'],
    'hammer': ['<path d="m14.5 6.5-8 8 2.5 2.5 8-8"/>', '<path d="m12.5 4.5 4.5-2 4.5 4.5-2.5 2.5-6.5-5z"/>'],
    'square.and.arrow.up': ['<path d="M12 3v12"/>', '<path d="m8 7 4-4 4 4"/>', '<path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>'],
    'arrow.turn.down.left': ['<path d="M18 5v6a4 4 0 0 1-4 4H5"/>', '<path d="m9 11-4 4 4 4"/>'],
    'arrow.turn.down.right': ['<path d="M6 5v6a4 4 0 0 0 4 4h9"/>', '<path d="m15 11 4 4-4 4"/>'],
    'arrow.right': ['<path d="M5 12h14"/>', '<path d="m13 6 6 6-6 6"/>'],
    'arrow.left': ['<path d="M19 12H5"/>', '<path d="m11 6-6 6 6 6"/>'],
    'arrow.right.circle': ['<circle cx="12" cy="12" r="9"/>', '<path d="M8 12h8m-3-3 3 3-3 3"/>'],
    'arrow.down.circle': ['<circle cx="12" cy="12" r="9"/>', '<path d="M12 8v8m-3-3 3 3 3-3"/>'],
    'arrow.forward.circle': ['<circle cx="12" cy="12" r="9"/>', '<path d="M8 12h8m-3-3 3 3-3 3"/>'],
    'arrow.right.square': ['<rect x="3.5" y="3.5" width="17" height="17" rx="3"/>', '<path d="M8 12h8m-3-3 3 3-3 3"/>'],
    'arrow.clockwise': ['<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/>', '<path d="M19.5 4.5v4h-4"/>'],
    'arrow.uturn.backward': ['<path d="M9 14 4 9l5-5"/>', '<path d="M4 9h10a5 5 0 0 1 0 10h-3"/>'],
    'arrow.triangle.2.circlepath': ['<path d="M19 10a7 7 0 0 0-12-4M5 14a7 7 0 0 0 12 4"/>', '<path d="M19 6v4h-4M5 18v-4h4"/>'],
    'plus.circle': ['<circle cx="12" cy="12" r="9"/>', '<path d="M12 8v8M8 12h8"/>'],
    'minus.circle': ['<circle cx="12" cy="12" r="9"/>', '<path d="M8 12h8"/>'],
    'star': ['<polygon points="12 3 14.8 8.7 21 9.6 16.5 14 17.6 20.2 12 17.2 6.4 20.2 7.5 14 3 9.6 9.2 8.7"/>'],
    'star.fill': ['<polygon fill="currentColor" stroke="none" points="12 3 14.8 8.7 21 9.6 16.5 14 17.6 20.2 12 17.2 6.4 20.2 7.5 14 3 9.6 9.2 8.7"/>'],
    'star.circle': ['<circle cx="12" cy="12" r="9"/>', '<polygon points="12 6.5 13.7 10 17.5 10.5 14.7 13.2 15.4 17 12 15.2 8.6 17 9.3 13.2 6.5 10.5 10.3 10"/>'],
    'lightbulb': ['<path d="M9 18h6M10 21h4M8.5 14.5C7 13 6.5 11.2 6.5 9.5a5.5 5.5 0 0 1 11 0c0 1.7-.5 3.5-2 5-.6.6-1 1.5-1 2.5h-5c0-1-.4-1.9-1-2.5z"/>'],
    'puzzlepiece': ['<path d="M11 4a2 2 0 1 1 3 1.7V8h4a2 2 0 0 1 2 2v3h-1.8a2 2 0 1 0 0 3H20v3a2 2 0 0 1-2 2h-3.5v-1.8a2 2 0 1 0-3 0V21H8a2 2 0 0 1-2-2v-3.5H4.2a2 2 0 1 1 0-3H6V10a2 2 0 0 1 2-2h3V5.7z"/>'],
    'book': ['<path d="M12 6c-2-1.5-5.5-2-8-1v13c2.5-1 6-.5 8 1m0-13c2-1.5 5.5-2 8-1v13c-2.5-1-6-.5-8 1m0-13v13"/>'],
    'lifepreserver': ['<circle cx="12" cy="12" r="9"/>', '<circle cx="12" cy="12" r="4"/>', '<path d="M5.6 5.6 9.2 9.2M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/>'],
    'lock': ['<rect x="5" y="11" width="14" height="9" rx="2"/>', '<path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>'],
    'lock.open': ['<rect x="5" y="11" width="14" height="9" rx="2"/>', '<path d="M8 11V7.5a4 4 0 0 1 7.7-1.5"/>'],
    'magnifyingglass': ['<circle cx="10.5" cy="10.5" r="6.5"/>', '<path d="m15.5 15.5 4.5 4.5"/>'],
    'map': ['<polygon points="3 6 9 4 15 6 21 4 21 18 15 20 9 18 3 20"/>', '<path d="M9 4v14M15 6v14"/>'],
    'wrench': ['<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5 5a1.5 1.5 0 0 0 2.1 2.1l5-5a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.1-2.1z"/>'],
    'drop': ['<path d="M12 3s6 6.7 6 11a6 6 0 0 1-12 0c0-4.3 6-11 6-11z"/>'],
    'fork.knife': ['<path d="M6 3v7a2 2 0 0 0 4 0V3M8 3v18M16 3v18M16 3c2 1.5 3 4 3 7h-3"/>'],
    'cup.and.saucer': ['<path d="M4 8h11v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8z"/>', '<path d="M15 9h2.5a2 2 0 0 1 0 4H15M3 20h14"/>'],
    'bed.double': ['<path d="M3 18v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5M4 11V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4M3 16h18"/>'],
    'sun.max': ['<circle cx="12" cy="12" r="4"/>', '<path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/>'],
    'eye': ['<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z"/>', '<circle cx="12" cy="12" r="2.8"/>'],
    'ear': ['<path d="M6 9a6 6 0 1 1 11.5 2.5c-.8 1.8-2.5 2.5-3 4.2-.4 1.4-1.2 3.3-3.2 3.3-1.4 0-2.3-.9-2.3-2.2"/>'],
    'octagon': ['<polygon points="8 3 16 3 21 8 21 16 16 21 8 21 3 16 3 8"/>'],
    'pause.circle': ['<circle cx="12" cy="12" r="9"/>', '<path d="M10 9v6M14 9v6"/>'],
    'zzz': ['<path d="M5 7h5l-5 5h5M13 11h5l-5 5h5"/>'],
    'bolt': ['<polygon points="13 2 5 13 11 13 10 22 19 10 13 10"/>'],
    'calendar': ['<rect x="3" y="5" width="18" height="16" rx="2.5"/>', '<path d="M8 3v4M16 3v4M3 10h18"/>'],
    'infinity': ['<path d="M18 15c-2.8 0-4.5-3-6-3s-3.2 3-6 3a3 3 0 0 1 0-6c2.8 0 4.5 3 6 3s3.2-3 6-3a3 3 0 0 1 0 6z"/>'],
    'gamecontroller': ['<rect x="2.5" y="7" width="19" height="10" rx="5"/>', '<path d="M7.5 10v4M5.5 12h4"/>', '<circle cx="16.5" cy="11" r="0.8" fill="currentColor" stroke="none"/>', '<circle cx="18.2" cy="13" r="0.8" fill="currentColor" stroke="none"/>'],
    'trash': ['<path d="M4 7h16M9 7V4h6v3M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13"/>']
  };

  function resolveIconKey(iconName) {
    if (ICON_PATHS[iconName]) return iconName;
    if (iconName.startsWith('hand.point.')) return 'hand.point.up.left';
    if (iconName.startsWith('hand.thumbsup')) return 'hand.thumbsup';
    if (iconName.startsWith('hand.thumbsdown')) return 'hand.thumbsdown';
    if (iconName.startsWith('hand.wave')) return 'hand.wave';
    if (iconName.startsWith('lightbulb')) return 'lightbulb';
    if (iconName.startsWith('calendar')) return 'calendar';
    if (iconName.startsWith('arrow.right')) return 'arrow.right.circle';
    if (iconName.startsWith('arrow.left')) return 'arrow.left.and.right';
    if (iconName.startsWith('person')) return 'person';
    if (iconName.startsWith('brain')) return 'brain';
    if (iconName.startsWith('xmark')) return 'xmark.circle';
    if (iconName.startsWith('checkmark')) return 'checkmark.circle';
    return 'bubble.left';
  }

  function createIconElement(iconName, sizePx) {
    // Non-ASCII characters are emojis
    if (iconName && /[^\u0000-\u007F]/.test(iconName)) {
      const span = document.createElement('span');
      span.setAttribute('aria-hidden', 'true');
      span.textContent = iconName;
      return span;
    }

    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('width', String(sizePx));
    svg.setAttribute('height', String(sizePx));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');

    const key = resolveIconKey(iconName || 'bubble.left');
    svg.innerHTML = (ICON_PATHS[key] || ICON_PATHS['bubble.left']).join('');
    return svg;
  }

  const data = window.KALEBOARD_DATA;
  if (simEl && data && tokensEl && startersScroll && categoriesScroll && gridEl) {
    const favourites = new Set(data.initialFavourites || []);
    let activeView = { type: 'favourites' };
    const sentence = [];
    let isPlayingSequence = false;
    let activeSpeakIndex = -1;
    let speakSequenceToken = 0;

    // Build lookup list of all words in display order
    const allWords = [];
    data.categories.forEach((cat) => {
      cat.words.forEach((w) => allWords.push(w));
    });
    data.starters.forEach((st) => {
      st.words.forEach((w) => allWords.push(w));
    });

    function updateStatus(msg) {
      if (statusEl) statusEl.textContent = msg;
    }

    function speakSingle(text) {
      if (!text) return;
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.rate = 0.95;
        window.speechSynthesis.speak(u);
      }
      updateStatus(`Spoken: “${text}”`);
    }

    function stopSequence() {
      speakSequenceToken += 1;
      isPlayingSequence = false;
      activeSpeakIndex = -1;
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      renderSentenceBar();
    }

    function playFullSentence() {
      if (sentence.length === 0) return;
      stopSequence();
      isPlayingSequence = true;
      const myToken = speakSequenceToken;
      const fullText = sentence.map((w) => w.text).join(' ');
      updateStatus(`Playing sentence: “${fullText}”`);

      const step = (idx) => {
        if (myToken !== speakSequenceToken || idx >= sentence.length) {
          isPlayingSequence = false;
          activeSpeakIndex = -1;
          renderSentenceBar();
          return;
        }
        activeSpeakIndex = idx;
        renderSentenceBar();
        const wordText = sentence[idx].text;

        if ('speechSynthesis' in window) {
          const u = new SpeechSynthesisUtterance(wordText);
          u.rate = 0.95;
          let advanced = false;
          const next = () => {
            if (advanced || myToken !== speakSequenceToken) return;
            advanced = true;
            setTimeout(() => step(idx + 1), 90);
          };
          u.onend = next;
          u.onerror = next;
          window.speechSynthesis.speak(u);
          // Safety fallback in case browser blocks/stalls onend
          setTimeout(next, Math.max(900, wordText.length * 140));
        } else {
          setTimeout(() => step(idx + 1), 650);
        }
      };

      step(0);
    }

    function renderSentenceBar() {
      tokensEl.textContent = '';
      const empty = sentence.length === 0;
      if (backspaceBtn) backspaceBtn.disabled = empty;
      if (clearBtn) clearBtn.disabled = empty;
      if (playBtn) playBtn.disabled = empty;

      if (empty) {
        const placeholder = document.createElement('span');
        placeholder.className = 'kb-placeholder';
        placeholder.textContent = 'Tap tiles below to build a sentence…';
        tokensEl.appendChild(placeholder);
        return;
      }

      sentence.forEach((word, index) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'kb-sentence-token' + (activeSpeakIndex === index ? ' is-speaking' : '');
        btn.setAttribute('aria-label', `Remove ${word.text} from sentence`);
        btn.textContent = word.text;
        btn.addEventListener('click', () => {
          stopSequence();
          sentence.splice(index, 1);
          renderSentenceBar();
          updateStatus(sentence.length ? `Removed “${word.text}”` : '');
        });
        tokensEl.appendChild(btn);
      });

      tokensEl.scrollLeft = tokensEl.scrollWidth;
    }

    function makePill({ label, icon, color, selected, onClick }) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `kb-pill kb-c-${color}${selected ? ' is-selected' : ''}`;
      btn.setAttribute('aria-pressed', String(Boolean(selected)));

      const iconWrap = document.createElement('span');
      iconWrap.className = 'kb-pill-icon';
      iconWrap.appendChild(createIconElement(icon, 16));

      const textWrap = document.createElement('span');
      textWrap.textContent = label;

      btn.append(iconWrap, textWrap);
      btn.addEventListener('click', onClick);
      return btn;
    }

    function renderBars() {
      startersScroll.textContent = '';
      data.starters.forEach((st) => {
        const isSel = activeView.type === 'starter' && activeView.id === st.id;
        startersScroll.appendChild(
          makePill({
            label: st.name,
            icon: st.icon,
            color: st.color,
            selected: isSel,
            onClick: () => {
              activeView = isSel ? { type: 'all' } : { type: 'starter', id: st.id };
              renderAll();
              if (gridViewport) gridViewport.scrollTop = 0;
            }
          })
        );
      });

      categoriesScroll.textContent = '';
      categoriesScroll.appendChild(
        makePill({
          label: 'All',
          icon: 'square.grid.2x2',
          color: 'gray',
          selected: activeView.type === 'all',
          onClick: () => {
            activeView = { type: 'all' };
            renderAll();
            if (gridViewport) gridViewport.scrollTop = 0;
          }
        })
      );

      const routinesCat = data.categories.find((c) => c.id === 'routines');
      if (routinesCat) {
        const isSel = activeView.type === 'category' && activeView.id === 'routines';
        categoriesScroll.appendChild(
          makePill({
            label: 'Routines',
            icon: routinesCat.icon,
            color: routinesCat.color,
            selected: isSel,
            onClick: () => {
              activeView = isSel ? { type: 'all' } : { type: 'category', id: 'routines' };
              renderAll();
              if (gridViewport) gridViewport.scrollTop = 0;
            }
          })
        );
      }

      categoriesScroll.appendChild(
        makePill({
          label: 'Favourites',
          icon: 'heart.fill',
          color: 'red',
          selected: activeView.type === 'favourites',
          onClick: () => {
            activeView = { type: 'favourites' };
            renderAll();
            if (gridViewport) gridViewport.scrollTop = 0;
          }
        })
      );

      data.categories.forEach((cat) => {
        if (cat.id === 'routines') return;
        const isSel = activeView.type === 'category' && activeView.id === cat.id;
        categoriesScroll.appendChild(
          makePill({
            label: cat.name,
            icon: cat.icon,
            color: cat.color,
            selected: isSel,
            onClick: () => {
              activeView = { type: 'category', id: cat.id };
              renderAll();
              if (gridViewport) gridViewport.scrollTop = 0;
            }
          })
        );
      });
    }

    function getVisibleWords() {
      if (activeView.type === 'favourites') {
        const orderMap = new Map((data.initialFavourites || []).map((id, i) => [id, i]));
        return allWords
          .filter((w) => favourites.has(w.id))
          .sort((a, b) => {
            const ia = orderMap.has(a.id) ? orderMap.get(a.id) : 9999;
            const ib = orderMap.has(b.id) ? orderMap.get(b.id) : 9999;
            return ia - ib;
          });
      }
      if (activeView.type === 'starter') {
        const st = data.starters.find((s) => s.id === activeView.id);
        return st ? st.words : [];
      }
      if (activeView.type === 'category') {
        const cat = data.categories.find((c) => c.id === activeView.id);
        return cat ? cat.words : [];
      }
      // "All": display standard + routines tiles cleanly
      const merged = [];
      data.categories.forEach((cat) => {
        if (cat.id !== 'routines') {
          cat.words.forEach((w) => merged.push(w));
        }
      });
      return merged;
    }

    function renderGrid() {
      gridEl.textContent = '';
      const words = getVisibleWords();

      if (words.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.style.color = 'var(--kb-text-muted)';
        emptyMsg.style.gridColumn = '1 / -1';
        emptyMsg.style.textAlign = 'center';
        emptyMsg.style.padding = '2rem 1rem';
        emptyMsg.textContent = 'No favourite tiles selected yet. Tap ♥ on any tile to pin it here.';
        gridEl.appendChild(emptyMsg);
        return;
      }

      words.forEach((word) => {
        const tile = document.createElement('div');
        tile.className = `kb-word-tile kb-c-${word.color}`;

        const favBtn = document.createElement('button');
        favBtn.type = 'button';
        const isFav = favourites.has(word.id);
        favBtn.className = `kb-tile-fav${isFav ? ' is-fav' : ''}`;
        favBtn.setAttribute('aria-label', isFav ? `Remove ${word.text} from Favourites` : `Add ${word.text} to Favourites`);
        favBtn.setAttribute('aria-pressed', String(isFav));
        favBtn.appendChild(createIconElement(isFav ? 'heart.fill' : 'heart', 14));
        favBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (favourites.has(word.id)) {
            favourites.delete(word.id);
          } else {
            favourites.add(word.id);
          }
          if (activeView.type === 'favourites') {
            renderGrid();
          } else {
            const nowFav = favourites.has(word.id);
            favBtn.className = `kb-tile-fav${nowFav ? ' is-fav' : ''}`;
            favBtn.setAttribute('aria-pressed', String(nowFav));
            favBtn.textContent = '';
            favBtn.appendChild(createIconElement(nowFav ? 'heart.fill' : 'heart', 14));
          }
        });

        const bodyBtn = document.createElement('button');
        bodyBtn.type = 'button';
        bodyBtn.className = 'kb-tile-body';
        bodyBtn.addEventListener('click', () => {
          stopSequence();
          sentence.push(word);
          renderSentenceBar();
          speakSingle(word.text);
        });

        const iconBox = document.createElement('span');
        iconBox.className = 'kb-tile-icon';
        iconBox.appendChild(createIconElement(word.icon, 36));

        const labelSpan = document.createElement('span');
        labelSpan.className = 'kb-tile-label';
        labelSpan.textContent = word.text;

        bodyBtn.append(iconBox, labelSpan);
        tile.append(favBtn, bodyBtn);
        gridEl.appendChild(tile);
      });
    }

    function renderAll() {
      renderBars();
      renderGrid();
    }

    if (backspaceBtn) {
      backspaceBtn.addEventListener('click', () => {
        stopSequence();
        sentence.pop();
        renderSentenceBar();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        stopSequence();
        sentence.length = 0;
        renderSentenceBar();
        updateStatus('');
      });
    }

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (isPlayingSequence) {
          stopSequence();
        } else {
          playFullSentence();
        }
      });
    }

    if (themeToggle && themeLabel) {
      themeToggle.addEventListener('click', () => {
        const isLight = simEl.classList.toggle('is-light');
        themeToggle.setAttribute('aria-pressed', String(isLight));
        themeLabel.textContent = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';
      });
    }

    renderSentenceBar();
    renderAll();
  }

  // 3. Screenshot Gallery Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const shotCards = document.querySelectorAll('.shot-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      filterBtns.forEach((other) => {
        const active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });

      shotCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // 4. Native Lightbox <dialog> with closedby="any" + Safari fallback
  const dialog = document.getElementById('screenshot-lightbox');
  const dialogImg = document.getElementById('lightbox-img');
  const dialogTitle = document.getElementById('lightbox-title');
  const dialogCaption = document.getElementById('lightbox-caption');
  const dialogClose = document.getElementById('lightbox-close');
  const shotTriggers = document.querySelectorAll('.shot-trigger');

  if (dialog && dialogImg && dialogTitle && dialogCaption) {
    shotTriggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const webpSrc = trigger.dataset.webp || '';
        const jpgSrc = trigger.dataset.jpg || '';
        const w = trigger.dataset.w || '1024';
        const h = trigger.dataset.h || '472';
        const title = trigger.dataset.title || 'KALEboard Screenshot';
        const caption = trigger.dataset.caption || '';

        dialogTitle.textContent = title;
        dialogCaption.textContent = caption;
        dialogImg.setAttribute('width', w);
        dialogImg.setAttribute('height', h);
        dialogImg.setAttribute('alt', `${title} — ${caption}`);
        dialogImg.src = webpSrc || jpgSrc;
        dialogImg.onerror = () => {
          if (jpgSrc && dialogImg.src !== jpgSrc) {
            dialogImg.src = jpgSrc;
          }
        };

        dialog.showModal();
      });
    });

    if (dialogClose) {
      dialogClose.addEventListener('click', () => dialog.close());
    }

    // Mandatory fallback for browsers without <dialog closedby> support (e.g., Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent = (
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width
        );
        if (isDialogContent) return;
        dialog.close();
      });
    }
  }
})();
