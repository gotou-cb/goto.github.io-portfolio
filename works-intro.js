(() => {
  "use strict";

  const intro = document.querySelector(".hero-interlude");
  if (!intro || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(([entry]) => {
    intro.classList.toggle("rings-in-view", entry.isIntersecting);
    if (entry.intersectionRatio >= .3) intro.classList.add("is-revealed");
    if (entry.intersectionRatio >= .42) intro.classList.add("rings-spread");
    else if (!entry.isIntersecting) intro.classList.remove("rings-spread");
  }, { threshold: [0, .3, .42] });

  intro.classList.add("works-intro-ready");
  observer.observe(intro);
  document.querySelector(".stage").addEventListener("portfolio-motion-pause", ({ detail }) => {
    intro.classList.toggle("rings-paused", detail);
  });
})();
