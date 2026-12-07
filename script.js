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

  // 2. Interactive Mini AAC Sentence Strip
  const tokensEl = document.getElementById('sentence-tokens');
  const statusEl = document.getElementById('speech-status');
  const speakBtn = document.getElementById('btn-speak');
  const backspaceBtn = document.getElementById('btn-backspace');
  const clearBtn = document.getElementById('btn-clear');
  const tiles = document.querySelectorAll('.aac-tile');

  const sentence = [];

  function speakPhrase(text) {
    if (!text) return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
      if (statusEl) {
        statusEl.textContent = `Speaking: “${text}”`;
      }
    } else if (statusEl) {
      statusEl.textContent = `Sentence ready: “${text}”`;
    }
  }

  function renderSentence() {
    if (!tokensEl) return;
    tokensEl.textContent = '';
    if (sentence.length === 0) {
      const placeholder = document.createElement('span');
      placeholder.className = 'sentence-placeholder';
      placeholder.textContent = 'Tap tiles below to build a phrase…';
      tokensEl.appendChild(placeholder);
      if (statusEl) statusEl.textContent = '';
      return;
    }

    for (const item of sentence) {
      const chip = document.createElement('span');
      chip.className = 'sentence-chip';

      const emojiSpan = document.createElement('span');
      emojiSpan.setAttribute('aria-hidden', 'true');
      emojiSpan.textContent = item.emoji;

      const textSpan = document.createElement('span');
      textSpan.textContent = item.word;

      chip.append(emojiSpan, textSpan);
      tokensEl.appendChild(chip);
    }
  }

  tiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      const word = tile.dataset.word || '';
      const emoji = tile.dataset.emoji || '';
      if (!word) return;
      if (sentence.length >= 10) sentence.shift();
      sentence.push({ word, emoji });
      renderSentence();
      speakPhrase(word);
    });
  });

  if (speakBtn) {
    speakBtn.addEventListener('click', () => {
      if (sentence.length === 0) {
        if (statusEl) statusEl.textContent = 'Tap a word tile first to build a sentence.';
        return;
      }
      const phrase = sentence.map((item) => item.word).join(' ');
      speakPhrase(phrase);
    });
  }

  if (backspaceBtn) {
    backspaceBtn.addEventListener('click', () => {
      sentence.pop();
      renderSentence();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      sentence.length = 0;
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      renderSentence();
    });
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
