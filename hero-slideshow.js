document.querySelectorAll(".hero-slideshow").forEach((carousel) => {
  const slides = [...carousel.querySelectorAll(".hero-slide")];
  const button = carousel.querySelector(".slideshow-toggle");
  if (slides.length < 2 || !button) return;

  const interval = Number(carousel.dataset.interval) || 1500;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0;
  let timer = null;
  let manuallyPaused = reducedMotion;
  let pointerInside = false;
  let focusInside = false;

  function showNext() {
    slides[current].classList.remove("is-active");
    slides[current].setAttribute("aria-hidden", "true");
    current = (current + 1) % slides.length;
    slides[current].classList.add("is-active");
    slides[current].setAttribute("aria-hidden", "false");
  }

  slides.forEach((slide) => {
    const image = slide.querySelector("img");
    if (image) image.setAttribute("draggable", "false");
  });

  function syncPlayback() {
    const shouldPause = manuallyPaused || pointerInside || focusInside || document.hidden;
    if (shouldPause && timer !== null) {
      window.clearInterval(timer);
      timer = null;
    } else if (!shouldPause && timer === null) {
      timer = window.setInterval(showNext, interval);
    }
    button.setAttribute("aria-pressed", String(manuallyPaused));
    button.setAttribute("aria-label", manuallyPaused ? "Reanudar cambio automático" : "Pausar cambio automático");
    button.firstElementChild.textContent = manuallyPaused ? "▶" : "Ⅱ";
  }

  button.addEventListener("click", () => {
    manuallyPaused = !manuallyPaused;
    if (!manuallyPaused) {
      pointerInside = false;
      focusInside = false;
    }
    syncPlayback();
  });
  carousel.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "touch") {
      pointerInside = true;
      syncPlayback();
    }
  });
  carousel.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "touch") {
      pointerInside = false;
      syncPlayback();
    }
  });
  carousel.addEventListener("focusin", () => {
    focusInside = true;
    syncPlayback();
  });
  carousel.addEventListener("focusout", (event) => {
    if (!carousel.contains(event.relatedTarget)) {
      focusInside = false;
      syncPlayback();
    }
  });
  document.addEventListener("visibilitychange", syncPlayback);
  syncPlayback();
});
