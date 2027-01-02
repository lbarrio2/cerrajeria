document.querySelectorAll(".hero-slideshow").forEach((carousel) => {
  const slides = [...carousel.querySelectorAll(".hero-slide")];
  if (slides.length < 2) return;

  const interval = Number(carousel.dataset.interval) || 1500;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0;
  let timer = null;
  let pointerInside = false;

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
    const shouldPause = reducedMotion || pointerInside || document.hidden;
    if (shouldPause && timer !== null) {
      window.clearInterval(timer);
      timer = null;
    } else if (!shouldPause && timer === null) {
      timer = window.setInterval(showNext, interval);
    }
  }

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
  document.addEventListener("visibilitychange", syncPlayback);
  syncPlayback();
});
