(() => {
  "use strict";

  const wordmarkWidth = 974;
  const letterEdges = [0, 133, 253, 356, 456, 554, 673, 769, 820, 974];

  // Cubic Bézier control points exported from the supplied Illustrator artwork.
  const orbitCurves = [
  [
    [1323.708, 662.7049],
    [1108.125, 960.737, 823.129, 1122.604, 687.152, 1024.244],
    [551.174, 925.884, 615.708, 604.545, 831.291, 306.513],
    [1046.873, 8.48, 1331.869, -153.386, 1467.847, -55.026],
    [1603.824, 43.334, 1539.291, 364.673, 1323.708, 662.705],
  ],
  [
    [759.2473, 963.1969],
    [638.776, 876.054, 696.109, 591.139, 887.304, 326.822],
    [1078.498, 62.505, 1331.154, -81.123, 1451.625, 6.021],
    [1572.096, 93.164, 1514.763, 378.079, 1323.569, 642.396],
    [1132.374, 906.713, 879.718, 1050.34, 759.247, 963.197],
  ],
  [
    [831.3429, 902.1501],
    [726.378, 826.223, 776.51, 577.732, 943.317, 347.13],
    [1110.124, 116.529, 1330.439, -8.86, 1435.404, 67.067],
    [1540.369, 142.994, 1490.237, 391.485, 1323.43, 622.087],
    [1156.623, 852.688, 936.308, 978.077, 831.343, 902.15],
  ],
  [
    [903.4385, 841.1034],
    [813.979, 776.392, 856.911, 564.326, 999.331, 367.439],
    [1141.749, 170.553, 1329.724, 63.403, 1419.182, 128.114],
    [1508.641, 192.824, 1465.709, 404.891, 1323.291, 601.777],
    [1180.871, 798.664, 992.898, 905.814, 903.438, 841.103],
  ],
  [
    [975.5341, 780.0566],
    [901.581, 726.563, 937.313, 550.921, 1055.344, 387.749],
    [1173.375, 224.578, 1329.008, 135.667, 1402.961, 189.161],
    [1476.914, 242.655, 1441.182, 418.298, 1323.151, 581.469],
    [1205.121, 744.64, 1049.487, 833.551, 975.534, 780.057],
  ],
  ];

  const stage = document.querySelector(".stage");
  const artwork = document.querySelector(".artwork");
  const wordmark = document.querySelector(".wordmark");
  const slidePicker = document.querySelector(".slide-picker");
  const slides = Array.from(artwork.querySelectorAll(".slide"));
  const slideButtons = Array.from(slidePicker.querySelectorAll("button"));
  const slideName = document.querySelector(".slide-name");
  const workPosition = document.querySelector(".work-position");
  const announcement = document.querySelector(".slide-announcement");
  const names = [
    "中央大学様｜オープンキャンパス 2026",
    "SBCメディカルグループ様｜MEDiSTAGE",
    "にじげん様｜メインビジュアルイラスト",
  ];
  const slideInterval = 7;
  const motionControl = document.querySelector(".motion-control");
  const motionLabel = motionControl.lastElementChild;
  const canvas = document.querySelector(".orbits");
  const ctx = canvas.getContext("2d");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = value => Math.max(0, Math.min(1, value));
  const ease = value => 1 - (1 - clamp(value)) ** 3;

  const letters = letterEdges.slice(0, -1).map((left, index) => {
    const width = letterEdges[index + 1] - left;
    const letter = document.createElement("span");
    letter.className = "letter";
    letter.setAttribute("aria-hidden", "true");
    letter.style.setProperty("--left", `${100 * left / wordmarkWidth}%`);
    letter.style.setProperty("--width", `${100 * width / wordmarkWidth}%`);
    letter.style.setProperty("--scale", `${100 * wordmarkWidth / width}%`);
    letter.style.setProperty("--offset", `${100 * left / (wordmarkWidth - width)}%`);
    return letter;
  });
  wordmark.append(...letters);

  function sampleOrbit([start, ...segments]) {
    const points = [{ x: start[0], y: start[1], distance: 0 }];
    let [x0, y0] = start;
    for (const [x1, y1, x2, y2, x3, y3] of segments) {
      for (let step = 1; step <= 100; step++) {
        const t = step / 100;
        const u = 1 - t;
        const x = u ** 3 * x0 + 3 * u ** 2 * t * x1 + 3 * u * t ** 2 * x2 + t ** 3 * x3;
        const y = u ** 3 * y0 + 3 * u ** 2 * t * y1 + 3 * u * t ** 2 * y2 + t ** 3 * y3;
        const prev = points.at(-1);
        points.push({ x, y, distance: prev.distance + Math.hypot(x - prev.x, y - prev.y) });
      }
      [x0, y0] = [x3, y3];
    }
    return points;
  }

  const paths = orbitCurves.map(sampleOrbit);
  // Start close to the original five points on the Illustrator artboard.
  const phases = [0.551, 0.764, 0.903, 0.132, 0.646];
  const sizes = [4, 8, 5, 10, 13];
  let sceneWidth = 0;
  let sceneHeight = 0;
  let scale = 1;
  let centerX = 0;
  let centerY = 0;
  let orbitStrokes = [];
  let frame = 0;
  let lastTime;
  let orbitTime = 0;
  let titleTime = 0;
  let activeSlide = 0;
  let lastSlideTime = 0;
  let paused = false;
  let stageVisible = true;
  let wheelTarget = 0;
  let wheelProgress = 0;
  let lastTouchY = null;

  function project(x, y) {
    return [centerX + (x - 1080) * scale, centerY + (y - 435) * scale];
  }

  function resize() {
    const scene = stage.getBoundingClientRect();
    const art = artwork.getBoundingClientRect();
    sceneWidth = scene.width;
    sceneHeight = scene.height;
    centerX = art.left - scene.left + art.width / 2;
    centerY = art.top - scene.top + art.height / 2;
    scale = art.width / 500;
    stage.style.setProperty("--orb-x", `${centerX}px`);
    stage.style.setProperty("--orb-y", `${centerY}px`);
    stage.style.setProperty("--orb-diameter", `${art.width}px`);
    if (ctx) {
      const ratio = Math.min(devicePixelRatio || 1, 2, Math.sqrt(4500000 / (sceneWidth * sceneHeight)));
      canvas.width = Math.round(sceneWidth * ratio);
      canvas.height = Math.round(sceneHeight * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      orbitStrokes = orbitCurves.map(([start, ...segments]) => {
        const stroke = new Path2D();
        stroke.moveTo(...project(...start));
        for (const [x1, y1, x2, y2, x3, y3] of segments) {
          stroke.bezierCurveTo(...project(x1, y1), ...project(x2, y2), ...project(x3, y3));
        }
        stroke.closePath();
        return stroke;
      });
    }
    drawOrbits(orbitTime, paused || reducedMotion.matches ? 1 : clamp(titleTime / 1.5));
  }

  function positionAt(track, progress) {
    const start = track[0].distance;
    const target = start + (track.at(-1).distance - start) * progress;
    let low = 0;
    let high = track.length - 1;
    while (high - low > 1) {
      const middle = (low + high) >> 1;
      if (track[middle].distance < target) low = middle;
      else high = middle;
    }
    const a = track[low];
    const b = track[high];
    const fraction = (target - a.distance) / (b.distance - a.distance);
    return project(a.x + (b.x - a.x) * fraction, a.y + (b.y - a.y) * fraction);
  }

  function drawOrbits(time, opening = 1) {
    if (!ctx) return;
    ctx.clearRect(0, 0, sceneWidth, sceneHeight);
    const field = ctx.createLinearGradient(0, 0, sceneWidth, sceneHeight * .72);
    field.addColorStop(0, "rgba(210,210,210,.03)");
    field.addColorStop(.48, "rgba(210,210,210,.16)");
    field.addColorStop(1, "rgba(210,210,210,.39)");
    ctx.lineWidth = 1;
    ctx.strokeStyle = field;
    orbitStrokes.forEach((stroke, index) => {
      const reveal = ease((opening - index * .08) / .68);
      if (reveal <= 0) return;
      const length = paths[index].at(-1).distance * scale;
      ctx.setLineDash(reveal < 1 ? [length * reveal, length] : []);
      ctx.stroke(stroke);
    });
    ctx.setLineDash([]);
    if (opening < 1) ctx.globalAlpha = ease((opening - .34) / .66);
    paths.forEach((track, i) => {
      const phase = (phases[i] + time * (0.044 + i * 0.004)) % 1;
      // Illustrator's path order is clockwise in canvas coordinates.
      const [x, y] = positionAt(track, 1 - phase);
      const radius = Math.max(2, sizes[i] * Math.min(.48, scale * .68));
      const lead = i === 4;
      if (lead && !reducedMotion.matches) {
        const tail = .036 + wheelProgress * .045;
        for (let step = 1; step <= 12; step++) {
          const a = positionAt(track, 1 - ((phase + 1 - tail * step / 12) % 1));
          const b = positionAt(track, 1 - ((phase + 1 - tail * (step - 1) / 12) % 1));
          ctx.beginPath();
          ctx.moveTo(...a);
          ctx.lineTo(...b);
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = `rgba(91,159,255,${.78 * (1 - step / 13) ** 2})`;
          ctx.stroke();
        }
      }
      const aura = ctx.createRadialGradient(x, y, 0, x, y, radius * 5);
      aura.addColorStop(0, lead ? "rgba(69,137,255,.67)" : "rgba(220,220,220,.28)");
      aura.addColorStop(1, "rgba(220,220,220,0)");
      ctx.fillStyle = aura;
      ctx.fillRect(x - radius * 5, y - radius * 5, radius * 10, radius * 10);
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = lead ? "#9cc6ff" : "#f0f0f0";
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function drawStageMotion(elapsed) {
    wheelProgress += (wheelTarget - wheelProgress) * (1 - Math.exp(-elapsed * 8));
    const opening = clamp(titleTime / 1.5);
    stage.style.setProperty("--wheel-progress", wheelProgress.toFixed(4));
    stage.style.setProperty("--line-progress", ease(opening / .65).toFixed(3));
    stage.style.setProperty("--label-first", ease((opening - .19) / .46).toFixed(3));
    stage.style.setProperty("--label-second", ease((opening - .33) / .48).toFixed(3));
    return opening;
  }

  function completeEntrance() {
    titleTime = Math.max(1.5, titleTime);
    drawStageMotion(0);
    drawOrbits(orbitTime);
  }

  function driveStage(delta) {
    if (paused || reducedMotion.matches) return;
    wheelTarget = clamp(wheelTarget + delta / 550);
  }

  function drawTitle() {
    const reveal = clamp(titleTime / 1.4);
    if (reveal >= 1) {
      document.documentElement.classList.remove("title-animating");
      return;
    }
    letters.forEach((letter, i) => {
      const progress = ease((reveal + .08 - i * .077) / .33);
      letter.style.opacity = progress.toFixed(3);
      letter.style.transform = `translateY(${(1 - progress) * 32}%)`;
      letter.style.clipPath = `inset(0 0 ${(1 - progress) * 100}% 0)`;
    });
  }

  function selectSlide(index, announce = false) {
    lastSlideTime = orbitTime;
    slidePicker.style.setProperty("--work-progress", "0");
    if (index === activeSlide) return;
    slides[activeSlide].classList.remove("is-active");
    slides[activeSlide].setAttribute("aria-hidden", "true");
    slideButtons[activeSlide].removeAttribute("aria-current");
    activeSlide = index;
    slides[activeSlide].classList.add("is-active");
    slides[activeSlide].removeAttribute("aria-hidden");
    slideButtons[activeSlide].setAttribute("aria-current", "true");
    slideName.textContent = names[activeSlide];
    workPosition.textContent = `${String(activeSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    if (announce) {
      announcement.textContent = names[activeSlide];
    }
  }

  function render(now) {
    const elapsed = Math.min((now - (lastTime ?? now)) / 1000, .06);
    lastTime = now;
    titleTime += elapsed;
    orbitTime += elapsed;
    if (slidePicker.querySelector(":focus-visible")) {
      lastSlideTime += elapsed;
    } else if (orbitTime - lastSlideTime >= slideInterval) {
      selectSlide((activeSlide + 1) % slides.length);
    }
    slidePicker.style.setProperty("--work-progress", clamp((orbitTime - lastSlideTime) / slideInterval).toFixed(3));
    if (document.documentElement.classList.contains("title-animating")) drawTitle();
    drawOrbits(orbitTime, drawStageMotion(elapsed));
    frame = requestAnimationFrame(render);
  }

  function beginTitle() {
    titleTime = 0;
    drawTitle();
    drawStageMotion(0);
    document.documentElement.classList.add("title-animating");
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    frame = 0;
    resize();
    if (reducedMotion.matches || paused) {
      document.documentElement.classList.remove("title-animating");
      if (reducedMotion.matches) wheelTarget = wheelProgress = 0;
      completeEntrance();
      return;
    }
    lastTime = undefined;
    beginTitle();
    if (stageVisible) frame = requestAnimationFrame(render);
  }

  slideButtons.forEach((button, index) => {
    button.addEventListener("click", () => selectSlide(index, true));
  });
  document.querySelectorAll(".masthead-jump, .works-intro-links a[href^='#']").forEach(link => {
    link.addEventListener("click", event => {
      if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;

      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(history.state, "", link.hash);
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth" });
    });
  });
  stage.addEventListener("wheel", event => {
    if (event.ctrlKey || event.metaKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? sceneHeight : 1;
    driveStage(event.deltaY * unit);
  }, { passive: true });
  stage.addEventListener("touchstart", event => {
    lastTouchY = event.touches.length === 1 && !event.target.closest("button")
      ? event.touches[0].clientY : null;
  }, { passive: true });
  stage.addEventListener("touchmove", event => {
    if (lastTouchY === null || event.touches.length !== 1) return;
    const y = event.touches[0].clientY;
    driveStage((lastTouchY - y) * 2.1);
    lastTouchY = y;
  }, { passive: true });
  slidePicker.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const focused = slideButtons.indexOf(event.target);
    if (focused === -1) return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = (focused + step + slides.length) % slides.length;
    selectSlide(next, true);
    slideButtons[next].focus();
  });
  motionControl.addEventListener("click", () => {
    paused = !paused;
    motionControl.classList.toggle("is-paused", paused);
    stage.dispatchEvent(new CustomEvent("portfolio-motion-pause", { detail: paused }));
    motionLabel.textContent = paused ? "Resume motion" : "Pause motion";
    if (paused) {
      cancelAnimationFrame(frame);
      frame = 0;
      document.documentElement.classList.remove("title-animating");
      wheelTarget = wheelProgress;
      completeEntrance();
    } else {
      lastTime = undefined;
      lastSlideTime = orbitTime;
      if (stageVisible) frame = requestAnimationFrame(render);
    }
  });
  document.documentElement.classList.add("carousel-ready");
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([entry]) => {
    stageVisible = entry.isIntersecting;
    if (!stageVisible) {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = undefined;
    } else if (!frame && !paused && !reducedMotion.matches) {
      frame = requestAnimationFrame(render);
    }
  }).observe(stage);
  reducedMotion.addEventListener("change", syncMotion);
  syncMotion();
})();
