(() => {
  "use strict";

  const root = document.documentElement;
  const canvas = document.querySelector(".works-flight");
  const flightLayer = canvas.parentElement;
  const hero = document.querySelector(".stage");
  const artwork = hero.querySelector(".artwork");
  const intro = document.querySelector(".hero-interlude");
  const introPlanet = intro.querySelector(".works-intro-planet");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const tau = 2 * Math.PI;
  const clamp = value => Math.max(0, Math.min(1, value));
  const mix = (from, to, amount) => from + (to - from) * amount;
  const ease = value => {
    const t = clamp(value);
    return t * t * (3 - 2 * t);
  };

  const heroPlanet = {
    radius: 1, flattening: .97, tilt: .30, roll: -.22, terrain: .28,
    bands: .12, storm: 0, rings: 0, ringWidth: .2, phase: .48, blue: .88,
    land: 1, comet: 0, hole: 0,
  };
  // Simplified longitude and latitude outlines for the rotating globe.
  const continents = [
    [[-162, 62], [-146, 68], [-123, 69], [-107, 76], [-85, 72], [-65, 58], [-81, 53], [-55, 45], [-70, 42], [-78, 31], [-82, 24], [-98, 19], [-87, 13], [-79, 8], [-87, 6], [-104, 21], [-114, 30], [-127, 53]],
    [[-80, 9], [-68, 13], [-58, 6], [-48, 1], [-36, -8], [-42, -20], [-54, -31], [-64, -41], [-69, -54], [-75, -47], [-72, -24], [-80, -9]],
    [[-54, 58], [-62, 69], [-52, 79], [-32, 80], [-23, 71], [-41, 60]],
    [[-11, 36], [-8, 47], [8, 56], [19, 68], [33, 69], [45, 55], [70, 67], [103, 74], [144, 68], [169, 63], [151, 51], [143, 40], [123, 32], [120, 20], [109, 9], [101, 16], [91, 23], [79, 8], [72, 21], [61, 25], [53, 32], [41, 39], [28, 37], [14, 45], [5, 43]],
    [[-17, 15], [-7, 31], [10, 37], [27, 32], [34, 21], [50, 11], [42, -1], [38, -19], [25, -34], [17, -35], [12, -24], [8, -6], [-1, 6], [-11, 5]],
    [[112, -22], [115, -34], [130, -34], [143, -40], [153, -28], [145, -13], [137, -17], [125, -15]],
  ];
  let launch;
  let visualDistance;
  let lastScroll;
  let lastTick;
  let side = 0;
  let drawFrame = 0;
  let paintState = "";
  let lastTransform = "";
  let spin = .7;
  let lastTime = 0;
  let lastPaint = -Infinity;
  let paused = false;
  let earthMap;

  function draw(now) {
    drawFrame = 0;
    if (!launch || motion.matches) return;
    const viewport = root.clientHeight;
    const scroll = window.scrollY - launch.start;
    const arrived = scroll >= launch.arrivalAt;
    const destination = Math.min(launch.arrivalAt, Math.max(0, scroll));
    const elapsed = Math.min(now - (lastTick ?? now - 16), 64);
    lastTick = now;
    // Interpolate wheel steps while allowing direct navigation to catch up immediately.
    if (arrived || visualDistance === undefined || Math.abs(scroll - lastScroll) > viewport * .9) {
      visualDistance = destination;
    } else {
      visualDistance = mix(visualDistance, destination, 1 - Math.exp(-elapsed / 68));
      if (Math.abs(destination - visualDistance) < .2) visualDistance = destination;
    }
    lastScroll = scroll;
    const centered = ease((visualDistance / launch.arrivalAt - .32) / .60);
    const x = mix(launch.x, launch.centerX, centered);
    const centerY = introPlanet.getBoundingClientRect().top;
    const y = mix(launch.y - scroll, centerY, centered);
    const radius = mix(launch.radius, launch.centerRadius, centered);
    // Once the globe reaches Works, its position belongs to the section.
    const parent = arrived ? introPlanet : flightLayer;
    if (canvas.parentElement !== parent) parent.append(canvas);
    const visible = intro.getBoundingClientRect().bottom > 0 && y + radius > 0 && y - radius < viewport;
    canvas.style.visibility = visible ? "visible" : "hidden";
    if (!visible) {
      lastTime = 0;
      if (visualDistance !== destination) queueDraw();
      return;
    }

    const bufferRadius = Math.max(launch.radius, launch.centerRadius);
    const nextSide = Math.ceil(bufferRadius * 3.5);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.8, 1520 / nextSide);
    const resolution = Math.ceil(nextSide * dpr);
    if (side !== nextSide || canvas.width !== resolution) {
      side = nextSide;
      canvas.width = canvas.height = resolution;
      canvas.style.setProperty("--flight-size", side + "px");
      ctx.setTransform(resolution / side, 0, 0, resolution / side, 0, 0);
      paintState = "";
    }
    const center = side / 2;
    const drawX = arrived ? 0 : x;
    const drawY = arrived ? 0 : y;
    const transform = "translate3d(" + (drawX - center) + "px, " + (drawY - center) + "px, 0)";
    if (transform !== lastTransform) {
      canvas.style.transform = transform;
      lastTransform = transform;
    }

    const spinning = !paused && !document.hidden;
    if (spinning && lastTime) {
      spin = (spin + Math.min(now - lastTime, 64) * .00017) % tau;
    }
    lastTime = spinning ? now : 0;
    if (centered !== paintState || (spinning && now - lastPaint > 37)) {
      paintState = centered;
      lastPaint = now;
      paintPlanet(center, radius, heroPlanet, mix(.68, .60, centered));
    }
    if (visualDistance !== destination || spinning) queueDraw();
  }

  const planetPalette = ["#5479b9", "#7698d4", "#9ab6e5", "#c4d6f5", "#edf4ff"];

  function createLandMap() {
    const map = document.createElement("canvas");
    map.width = 256;
    map.height = 128;
    const brush = map.getContext("2d", { willReadFrequently: true });
    for (const outline of continents) {
      brush.beginPath();
      outline.forEach(([longitude, latitude], index) => {
        const x = (longitude + 180) / 360 * map.width;
        const y = (90 - latitude) / 180 * map.height;
        if (index === 0) brush.moveTo(x, y);
        else brush.lineTo(x, y);
      });
      brush.closePath();
      brush.fill();
    }
    return brush.getImageData(0, 0, map.width, map.height).data;
  }

  function landAt(map, longitude, latitude) {
    const turns = longitude / tau + .5;
    const column = Math.floor((turns - Math.floor(turns)) * 256);
    const row = Math.min(127, Math.floor((.5 - latitude / Math.PI) * 128));
    return map[(row * 256 + column) * 4 + 3] / 255;
  }

  function paintPlanet(center, radius, planet, opacity) {
    const size = radius * planet.radius;
    const pitch = Math.max(1.55, radius / 58);
    const hasExtendedShape = Math.max(planet.rings, planet.comet, planet.hole) > .001;
    const extent = Math.ceil((hasExtendedShape ? radius * 1.64 : size) / pitch);
    const cosRoll = Math.cos(planet.roll);
    const sinRoll = Math.sin(planet.roll);
    const cosTilt = Math.cos(planet.tilt);
    const sinTilt = Math.sin(planet.tilt);
    const centerX = center - radius * .38 * planet.comet;
    const centerY = center + radius * .22 * planet.comet;
    const rotation = planet.phase + spin;
    const compact = 1 - ease((radius - 35) / 48);
    const landMap = planet.land > .001 ? (earthMap ??= createLandMap()) : null;
    const dots = planetPalette.map(() => new Path2D());

    ctx.clearRect(0, 0, side, side);
    ctx.globalAlpha = opacity;
    const haloRadius = radius * 1.55;
    const halo = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, haloRadius);
    halo.addColorStop(0, "rgba(42, 87, 194, " + mix(.10, .18, planet.blue) + ")");
    halo.addColorStop(.63, "#24498214");
    halo.addColorStop(1, "#24498200");
    ctx.fillStyle = halo;
    ctx.fillRect(centerX - haloRadius, centerY - haloRadius, haloRadius * 2, haloRadius * 2);

    // Sample the rotating surfaces on a regular screen-space grid. Each dot's size
    // follows the underlying light, so the grid remains calm while the textures rotate.
    for (let row = -extent; row <= extent; row++) {
      const dy = row * pitch;
      const y = center + dy;
      const worldY = (centerY - y) / size;
      for (let column = -extent; column <= extent; column++) {
        const dx = (column + (row & 1) * .5) * pitch;
        const x = center + dx;
        const worldX = (x - centerX) / size;
        const u = worldX * cosRoll + worldY * sinRoll;
        const v = worldY * cosRoll - worldX * sinRoll;
        const sphereY = v / planet.flattening;
        const surface = u * u + sphereY * sphereY;
        const seed = Math.imul(row, 374761393) ^ Math.imul(column, 1274126177);
        const grain = ((seed >>> 10) & 63) / 63;
        let tone = 0;

        if (surface <= 1 && planet.hole < 1) {
          const depth = Math.sqrt(1 - surface);
          const light = clamp(.40 - .50 * u + .34 * sphereY + .32 * depth);
          const longitude = Math.atan2(depth * cosTilt - sphereY * sinTilt, u) - rotation;
          const latitude = Math.asin(Math.max(-1, Math.min(1, sphereY * cosTilt + depth * sinTilt)));
          const land = landMap ? landAt(landMap, longitude, latitude) * planet.land : 0;
          const texture = Math.sin(longitude * 17 + latitude * 6) * Math.sin(latitude * 11);
          const rim = (1 - ease(depth / .43)) * (.15 + .29 * light);
          tone = .15 + .39 * light + rim + land * (.15 + .17 * light)
            + grain * .054 + planet.terrain * .11 * texture + compact * .10;
          if (planet.bands > .001) {
            const bands = .5 + .5 * Math.sin(latitude * 25 + .72 * Math.sin(longitude * 3));
            tone += planet.bands * (.33 * bands - .13);
          }
          if (planet.storm > .001) {
            const stormX = Math.sin((longitude - 1.7) / 2) * 2;
            const stormY = (latitude + .25) * 2.1;
            tone += planet.storm * .36 * Math.exp(-18 * (stormX * stormX + stormY * stormY));
          }
          tone *= 1 - planet.hole;
        }

        if (planet.rings > .001 && (surface > 1 || v < 0)) {
          const ringRadius = Math.hypot(u, v / Math.max(.12, sinTilt));
          if (ringRadius > 1.21 && ringRadius < 1.34 + planet.ringWidth) {
            const ring = (ringRadius - 1.21) / (.13 + planet.ringWidth);
            const bands = .5 + .5 * Math.cos(ring * 14);
            const ringTone = .23 + .57 * bands + .12 * clamp(-u) + .08 * compact;
            tone = Math.max(tone, planet.rings * ringTone * (1 - planet.hole));
          }
        }

        if (planet.comet > .001) {
          const along = (worldX + worldY * .69) * size / radius;
          const across = (worldY - worldX * .69) * size / radius;
          const distance = along / 1.73;
          if (distance > 0 && distance < 1) {
            const drift = .095 * distance * Math.sin(spin * 2 + distance * 4);
            const tailWidth = .09 + .29 * distance;
            const filament = across - drift;
            const haze = Math.exp(-2.4 * (filament / tailWidth) ** 2);
            const stream = .55 + .45 * Math.cos(filament * 31 + distance * 6);
            const tail = (1 - distance) ** .82 * haze * (.46 + .40 * stream + .13 * grain + .20 * compact);
            tone = Math.max(tone, tail * planet.comet * (1 - planet.hole));
          }
        }

        if (planet.hole > .001) {
          const holeX = dx / radius;
          const holeY = -dy / radius;
          const tangent = holeX * .93 + holeY * .37;
          const normal = holeY * .93 - holeX * .37;
          const distance = Math.hypot(holeX, holeY);
          const disk = Math.hypot(tangent, normal * 3.1);
          const arc = Math.exp(-((distance - .51) ** 2) / .013);
          const turbulence = .5 + .5 * Math.sin(disk * 53 + tangent * 5 + spin * 3);
          const accretion = disk > .43 && disk < 1.48
            ? (1 - ease((disk - .68) / .80)) * (.30 + .46 * turbulence + .18 * grain)
            : 0;
          const horizon = ease((distance - .36) / .10);
          const lensedLight = arc * (.48 + .28 * clamp(holeY + .45) + .10 * compact);
          tone = mix(tone, clamp(Math.max(accretion, lensedLight) * horizon), planet.hole);
        }

        if (tone < .11) continue;
        const brightness = clamp(tone);
        const dotRadius = mix(.28, Math.min(.97, pitch * .36), brightness);
        const path = dots[Math.min(dots.length - 1, Math.floor(brightness * dots.length))];
        // A fixed subpixel offset softens stripes when the dot lattice is resampled.
        const dotX = x + ((seed & 15) / 15 - .5) * .6;
        const dotY = y + (((seed >>> 5) & 15) / 15 - .5) * .6;
        path.moveTo(dotX + dotRadius, dotY);
        path.arc(dotX, dotY, dotRadius, 0, tau);
      }
    }
    dots.forEach((path, index) => {
      ctx.fillStyle = planetPalette[index];
      ctx.fill(path);
    });
    paintPlanetLines(center, radius, planet, opacity, {
      x: centerX, y: centerY, size, rotation, cosRoll, sinRoll, cosTilt, sinTilt, compact,
    });
    ctx.globalAlpha = 1;
  }

  function paintPlanetLines(center, radius, planet, opacity, geometry) {
    const { x, y, size, rotation, cosRoll, sinRoll, cosTilt, sinTilt, compact } = geometry;
    ctx.strokeStyle = "#a5c5ff";
    ctx.lineWidth = mix(.74, .83, compact);

    const grid = new Path2D();
    // Project the same tilted surface used by the dot shading and stop at its limb.
    function traceSurface(longitude, latitude, longitudeSweep) {
      let connected = false;
      for (let step = 0; step <= 64; step++) {
        const angle = (longitudeSweep ? tau : Math.PI) * step / 64;
        const lng = longitude + (longitudeSweep ? angle : 0);
        const lat = latitude + (longitudeSweep ? 0 : angle);
        const horizontal = Math.cos(lat) * Math.cos(lng);
        const depth = Math.cos(lat) * Math.sin(lng);
        const vertical = Math.sin(lat);
        if (depth * cosTilt + vertical * sinTilt < 0) {
          connected = false;
          continue;
        }
        const height = (vertical * cosTilt - depth * sinTilt) * planet.flattening;
        const px = x + size * (horizontal * cosRoll - height * sinRoll);
        const py = y - size * (horizontal * sinRoll + height * cosRoll);
        if (connected) grid.lineTo(px, py);
        else grid.moveTo(px, py);
        connected = true;
      }
    }

    const globe = (1 - planet.hole) * (1 - planet.comet);
    if (globe > .001) {
      for (let line = -1; line <= 1; line++) traceSurface(0, line * .53, true);
      for (let line = 0; line < 7; line++) traceSurface(rotation + line * tau / 7, -Math.PI / 2, false);
      ctx.globalAlpha = opacity * globe * mix(.42, .45, compact);
      ctx.stroke(grid);
      ctx.beginPath();
      ctx.ellipse(x, y, size, size * planet.flattening, -planet.roll, Math.PI * .74, Math.PI * 1.59);
      ctx.globalAlpha = opacity * globe * mix(.69, .64, compact);
      ctx.stroke();
    }

    if (planet.rings > .001) {
      ctx.globalAlpha = opacity * planet.rings * mix(.34, .61, compact);
      for (const edge of [1.24, 1.30 + planet.ringWidth]) {
        ctx.beginPath();
        ctx.ellipse(x, y, size * edge, size * edge * Math.max(.12, sinTilt), -planet.roll, 0, Math.PI);
        ctx.stroke();
      }
    }

    if (planet.comet > .001) {
      ctx.globalAlpha = opacity * planet.comet * mix(.40, .62, compact);
      for (const offset of [-.075, .079]) {
        ctx.beginPath();
        ctx.moveTo(x + radius * .14, y - radius * (.10 + offset));
        ctx.quadraticCurveTo(x + radius * .54, y - radius * (.31 + offset), x + radius, y - radius * (.79 + offset * 2));
        ctx.stroke();
      }
    }

    if (planet.hole > .001) {
      ctx.globalAlpha = opacity * planet.hole * mix(.48, .63, compact);
      ctx.beginPath();
      ctx.arc(center, center, radius * .48, -.88 * Math.PI, .06 * Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(center, center, radius * 1.15, radius * .36, -.38, Math.PI * .05, Math.PI * .97);
      ctx.stroke();
    }
  }

  function queueDraw() {
    if (!motion.matches && !drawFrame) drawFrame = requestAnimationFrame(draw);
  }

  function measure() {
    if (motion.matches) return;
    const stage = hero.getBoundingClientRect();
    const stacked = matchMedia("(max-aspect-ratio: 1/1)").matches;
    const artworkBounds = artwork.getBoundingClientRect();
    const centerX = stage.left + stage.width / 2;
    const start = stage.top + window.scrollY;
    const introBounds = intro.getBoundingClientRect();
    const scrollInset = parseFloat(getComputedStyle(root).scrollPaddingBlockStart) || 0;
    const arrivalAt = Math.max(1, introBounds.top - stage.top - scrollInset);
    const preferredRadius = Math.min(stage.width * (stacked ? .445 : .34), stage.height * (stacked ? .36 : .40), 398);
    const centerRadius = Math.min(stage.width * (stacked ? .18 : .115), root.clientHeight * .135, 145);
    launch = {
      start,
      arrivalAt,
      x: artworkBounds.left + artworkBounds.width / 2,
      y: artworkBounds.top - stage.top + artworkBounds.height / 2,
      radius: Math.max(artworkBounds.width * .58, preferredRadius),
      centerX,
      centerRadius,
    };
    visualDistance = undefined;
    paintState = "";
    queueDraw();
  }

  function syncPreference() {
    root.classList.toggle("works-flight-ready", !motion.matches);
    canvas.hidden = motion.matches;
    measure();
  }

  const layout = new ResizeObserver(measure);
  [intro, hero, artwork].forEach(element => layout.observe(element));
  motion.addEventListener("change", syncPreference);
  hero.addEventListener("portfolio-motion-pause", ({ detail }) => {
    paused = detail;
    lastTime = 0;
    queueDraw();
  });
  document.addEventListener("visibilitychange", queueDraw);
  window.addEventListener("resize", measure, { passive: true });
  window.addEventListener("scroll", queueDraw, { passive: true });
  syncPreference();
})();
