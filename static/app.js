document.addEventListener('DOMContentLoaded', () => {
  const openButtons = document.querySelectorAll('[data-modal-target]');
  const closeButtons = document.querySelectorAll('[data-close-modal]');
  const overlays = document.querySelectorAll('.modal-overlay');
  const playButton = document.getElementById('play-presentation');
  const stopButton = document.getElementById('stop-presentation');
  const slideTitle = document.getElementById('slide-title');
  const slideDescription = document.getElementById('slide-description');
  const slideNarration = document.getElementById('slide-narration');
  const slideImage = document.getElementById('slide-image');
  const exerciseCards = Array.from(document.querySelectorAll('.exercise-card[data-slide-title]'));

  let activeIndex = 0;
  let slideTimer = null;
  let isPlaying = false;
  let speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const closeAll = () => {
    overlays.forEach((overlay) => {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
    });
  };

  const cancelVoice = () => {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
  };

  const applySlide = (index) => {
    if (!exerciseCards.length) return;
    const card = exerciseCards[index % exerciseCards.length];
    exerciseCards.forEach((item) => item.classList.remove('is-active'));
    card.classList.add('is-active');
    slideTitle.textContent = card.getAttribute('data-slide-title') || 'Exercise';
    slideDescription.textContent = card.getAttribute('data-slide-description') || '';
    slideNarration.textContent = card.getAttribute('data-slide-narration') || '';
    slideImage.src = card.getAttribute('data-slide-image') || slideImage.src;
    slideImage.alt = card.querySelector('img')?.alt || slideTitle.textContent;
  };

  const speakCurrent = () => {
    if (!speechSupported || !slideNarration) return;
    cancelVoice();
    const speech = new SpeechSynthesisUtterance(slideNarration.textContent);
    speech.rate = 0.92;
    speech.pitch = 1.02;
    speech.volume = 1;
    window.speechSynthesis.speak(speech);
  };

  const stopPresentation = () => {
    isPlaying = false;
    clearInterval(slideTimer);
    slideTimer = null;
    cancelVoice();
  };

  const startPresentation = () => {
    if (!exerciseCards.length) return;
    stopPresentation();
    isPlaying = true;
    activeIndex = 0;
    applySlide(activeIndex);
    speakCurrent();
    slideTimer = window.setInterval(() => {
      activeIndex = (activeIndex + 1) % exerciseCards.length;
      applySlide(activeIndex);
      speakCurrent();
    }, 5200);
  };

  openButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-modal-target');
      const target = document.getElementById(targetId);
      if (!target) return;
      closeAll();
      target.classList.add('is-open');
      target.setAttribute('aria-hidden', 'false');
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener('click', closeAll);
  });

  overlays.forEach((overlay) => {
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) {
        closeAll();
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeAll();
      stopPresentation();
    }
  });

  if (exerciseCards.length) {
    applySlide(0);
  }

  if (playButton) {
    playButton.addEventListener('click', startPresentation);
  }

  if (stopButton) {
    stopButton.addEventListener('click', stopPresentation);
  }

  exerciseCards.forEach((card, index) => {
    card.addEventListener('click', () => {
      activeIndex = index;
      applySlide(activeIndex);
      if (isPlaying) {
        speakCurrent();
      }
    });
  });
});