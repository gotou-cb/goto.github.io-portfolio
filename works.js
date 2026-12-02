import { initWorkDetails } from "./work-details.js";

function initWorkCursor() {
  const pointerCanHover = matchMedia("(any-hover: hover) and (any-pointer: fine)");
  const cursor = document.createElement("span");
  cursor.className = "work-cursor";
  cursor.lang = "en";
  cursor.setAttribute("aria-hidden", "true");
  document.body.append(cursor);

  let point;

  function update() {
    const target = point && document.elementFromPoint(point.x, point.y)?.closest("a[href], [data-work-cursor]");
    if (!pointerCanHover.matches || !target) {
      cursor.classList.remove("is-visible");
      return;
    }

    const label = target.dataset.workCursor ?? (target.getAttribute("href")?.startsWith("#") ? "View" : "Open");
    if (cursor.textContent !== label) cursor.textContent = label;
    const dialog = target.closest(".work-detail");
    const parent = dialog ?? document.body;
    if (cursor.parentElement !== parent) parent.append(cursor);
    cursor.classList.toggle("is-in-dialog", Boolean(dialog));

    const bounds = dialog?.getBoundingClientRect();
    const x = dialog ? point.x - bounds.left - dialog.clientLeft + dialog.scrollLeft : point.x;
    const y = dialog ? point.y - bounds.top - dialog.clientTop + dialog.scrollTop : point.y;
    cursor.style.setProperty("--work-cursor-x", x + "px");
    cursor.style.setProperty("--work-cursor-y", y + "px");
    cursor.classList.add("is-visible");
  }

  function reset() {
    point = null;
    cursor.classList.remove("is-visible");
  }

  document.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") {
      reset();
      return;
    }

    point = { x: event.clientX, y: event.clientY };
    update();
  });

  document.addEventListener("pointerleave", reset);
  document.addEventListener("pointerdown", reset);
  window.addEventListener("blur", reset);
  window.addEventListener("scroll", update, { capture: true, passive: true });
}

(() => {
  "use strict";

  const section = document.querySelector(".works");
  const panel = section.querySelector(".works-inner");
  const track = section.querySelector(".works-scroll-distance");
  const gallery = section.querySelector(".works-gallery");
  const masthead = document.querySelector(".masthead");
  const mobileLayout = matchMedia("(max-width: 570px)");
  const project = gallery.querySelector(".works-project");
  const list = gallery.querySelector(".works-list");
  const title = gallery.querySelector("#work-title");
  const description = gallery.querySelector("[data-work-description]");
  const codingCategory = gallery.querySelector("[data-work-coding]");
  const notesBody = description.parentElement;
  const number = gallery.querySelector("[data-work-number]");
  const total = gallery.querySelector("[data-work-total]");
  const status = gallery.querySelector("[data-works-status]");
  const previews = Array.from(gallery.querySelectorAll("[data-work-image]"), (image, index) => ({
    container: image.parentElement,
    template: image.cloneNode(false),
    device: index === 0 ? "pc" : "sp",
    label: index === 0 ? "PC版" : "スマートフォン版",
    viewWidth: index === 0 ? 1280 : 390,
  }));
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  const works = [
    {
      key: "chuo",
      short: "中央大学",
      title: "中央大学 オープンキャンパス 2026",
      titleParts: ["中央大学", "オープンキャンパス 2026"],
      description: "中央大学のオープンキャンパス特設サイト。帆船や雲のモチーフでイベントの高揚感を伝えながら、キャンパス別の開催日程を見つけやすく整理しました。",
    },
    {
      key: "medistage",
      short: "MEDiSTAGE",
      title: "MEDiSTAGE",
      description: "医師のキャリア支援サービスのWebサイト。落ち着いた色調と余白を使い、サービスの案内から求人検索や相談予約へ自然に進めるように構成しました。",
      url: "https://www.medistage.jp/",
    },
    {
      key: "hataraku",
      short: "はたらくおうち",
      title: "はたらくおうち",
      description: "賃貸併用住宅のブランドサイト。暮らしの写真を入口に、住まい方と資産運用のそれぞれの関心から、仕組みや事例をたどれる構成です。",
      url: "https://www.shiten.co.jp/",
    },
    {
      key: "najico",
      short: "ナジコ",
      title: "株式会社ナジコ",
      description: "鉄道関連機器や産業機械を扱う株式会社ナジコのコーポレートサイト。写真やイラストを使い、2つの事業と製品を紹介しています。",
      url: "https://www.najico.co.jp/",
    },
    {
      key: "toku",
      short: "TOKUジャパン",
      title: "TOKUジャパン株式会社",
      description: "経営コンサルティング会社のコーポレートサイト。支援内容をイラストで可視化し、サービスや実績をたどりやすく整理しました。",
    },
    {
      key: "yu-dental",
      coding: true,
      short: "ゆう歯科",
      title: "ゆう歯科口腔外科クリニック 登戸院",
      titleParts: ["ゆう歯科口腔外科", "クリニック 登戸院"],
      description: "歯科クリニックのWebサイト。院内の写真や診療別のアイコンで、医院の雰囲気と診療内容を伝える構成です。",
      url: "https://yu-shika.jp/",
    },
    {
      key: "minaminaruse",
      short: "南成瀬歯科医院",
      title: "南成瀬歯科医院",
      description: "町田市の南成瀬歯科医院のWebサイト。院内の写真とともに診療内容や医院の特徴を紹介し、初診の案内や予約への導線を設けています。",
      url: "https://minaminaruse-dc.com/",
    },
    {
      key: "soranoie",
      short: "空の家",
      title: "空の家",
      description: "家財整理と不動産の相談を一括で受け付けるサービスのWebサイト。空と家のイラストを使い、サービス内容や相談の窓口を紹介しています。",
      url: "https://soranoie-akiya.com/",
    },
  ];

  const numberText = index => String(index + 1).padStart(2, "0");
  const source = (work, device) => `assets/works/${work.key}-${device}-full.webp`;

  let selected = 0;
  let transition = 0;
  let animation;
  let displayed = 0;
  let scrollStart = 0;
  let scrollStep = 0;
  let scrollFrame = 0;
  let scrollProgress = -1;
  let hasWarmedSelectedPreview = false;
  const preconnectedOrigins = new Set();

  function preconnect(url) {
    if (!url) return;
    const origin = new URL(url).origin;
    if (preconnectedOrigins.has(origin)) return;
    preconnectedOrigins.add(origin);
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = origin;
    link.crossOrigin = "anonymous";
    document.head.append(link);
  }

  function primeWork(index) {
    [index - 1, index, index + 1].forEach(candidate => {
      const work = works[candidate];
      if (work) preconnect(work.url);
    });
  }

  function render(announce = true) {
    const work = works[selected];
    previews.forEach(({ container, device, label }) => {
      const isStatic = device === "pc" && Boolean(work.staticDesktop);
      container.classList.toggle("is-static", isStatic);
      container.classList.toggle("has-live-preview", Boolean(work.url));
      container.setAttribute("aria-label", label + "プレビュー");
      if (work.url || isStatic) {
        if (container === document.activeElement) buttons[selected].focus({ preventScroll: true });
        container.removeAttribute("tabindex");
      } else {
        container.tabIndex = 0;
      }
    });
    const titleParts = (work.titleParts ?? [work.title]).map(part => {
      const phrase = document.createElement("span");
      phrase.textContent = part;
      return phrase;
    });
    title.replaceChildren(...titleParts.flatMap((phrase, index) => index ? [" ", phrase] : [phrase]));
    description.textContent = work.description;
    codingCategory.hidden = !work.coding;
    notesBody.scrollTop = 0;
    number.textContent = numberText(selected);
    buttons.forEach((button, index) => {
      button.toggleAttribute("data-active", index === selected);
      if (index === selected) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
    if (announce) {
      status.textContent = `${selected + 1} / ${works.length}　${work.title}`;
    }
  }

  function createPreview(work, { template, device, label, viewWidth }) {
    const name = work.title + "｜" + label;
    if (!work.url) {
      const image = template.cloneNode(false);
      image.loading = "eager";
      image.src = source(work, device);
      image.alt = name;
      return image;
    }

    const frame = document.createElement("iframe");
    frame.className = "works-live-frame";
    frame.title = name + "のサイトプレビュー";
    frame.width = viewWidth;
    // The section preconnects before it comes into view. Once a project is selected,
    // loading immediately keeps the preview from waiting on browser lazy-load heuristics.
    frame.loading = "eager";
    frame.setAttribute("sandbox", "allow-scripts allow-same-origin");
    if (device === "pc" && work.staticDesktop) frame.tabIndex = -1;
    frame.src = work.url;
    return frame;
  }

  function sizePreviews() {
    previews.forEach(({ container, viewWidth }) => {
      if (!container.classList.contains("has-live-preview") || !container.clientWidth) return;
      const scale = container.clientWidth / viewWidth;
      container.style.setProperty("--works-frame-scale", scale);
      container.style.setProperty("--works-frame-height", `${container.clientHeight / scale}px`);
    });
  }

  async function select(index, announce = true) {
    selected = index;
    primeWork(index);
    const revision = ++transition;
    const work = works[index];
    const replacements = previews.map(preview => {
      if (mobileLayout.matches && preview.device === "sp") return null;
      return createPreview(work, preview);
    });
    if (!work.url) {
      await Promise.allSettled(replacements.filter(Boolean).map(image => image.decode()));
      if (revision !== transition) return;
    }

    const direction = Math.sign(index - displayed);
    const animate = !reducedMotion.matches;
    const opacity = animation ? Number(getComputedStyle(project).opacity) : 1;
    animation?.cancel();
    if (animate) {
      animation = project.animate([{ opacity }, { opacity: 0 }], {
        duration: 150 * opacity,
        easing: "ease-in",
        fill: "forwards",
      });
      await animation.finished.catch(() => {});
      if (revision !== transition) return;
    }

    displayed = index;
    replacements.forEach((replacement, position) => {
      const { container } = previews[position];
      if (container.contains(document.activeElement) && document.activeElement !== container) {
        buttons[index].focus({ preventScroll: true });
      }
      container.replaceChildren(...(replacement ? [replacement] : []));
      container.scrollTop = 0;
    });
    render(announce);
    sizePreviews();
    if (animate) {
      animation.cancel();
      animation = project.animate(
        [{ opacity: 0, transform: `translate3d(${direction * 8}px, 0, 0)` }, { opacity: 1, transform: "none" }],
        { duration: 330, easing: "cubic-bezier(.22,.61,.36,1)" },
      );
    }
  }

  function syncScroll() {
    scrollFrame = 0;
    if (!scrollStep) return;
    section.classList.toggle("is-gallery-pinned", window.scrollY >= Math.floor(scrollStart));
    const position = Math.max(0, Math.min(works.length - 1, (window.scrollY - scrollStart) / scrollStep));
    if (position !== scrollProgress) {
      scrollProgress = position;
      gallery.style.setProperty("--works-progress", (position / (works.length - 1)).toFixed(4));
    }
    const index = Math.floor(position);
    if (index !== selected) select(index, false);
  }

  function queueScroll() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(syncScroll);
  }

  function measure() {
    // Keep the controls in reach when a short viewport cannot fit the whole panel.
    const mobile = mobileLayout.matches;
    const bottomGutter = mobile ? 8 : 12;
    const freeSpace = document.documentElement.clientHeight - panel.offsetHeight - bottomGutter;
    // Let the heading scroll behind the fixed header before pinning the mobile gallery.
    const pinLimit = mobile ? masthead.offsetHeight + 10 - gallery.offsetTop : 120;
    const pin = Math.min(pinLimit, freeSpace);
    section.style.setProperty("--works-pin", `${pin}px`);
    section.style.setProperty("--works-slack", `${Math.max(0, freeSpace)}px`);
    scrollStep = track.offsetHeight / works.length;
    scrollStart = window.scrollY + section.getBoundingClientRect().top
      + section.clientTop + track.offsetTop - panel.offsetHeight - pin;
    queueScroll();
  }

  function jumpTo(index) {
    const next = (index + works.length) % works.length;
    if (next === selected) return;
    if (scrollStep) {
      const destination = next === 0 ? scrollStart : scrollStart + (next + .18) * scrollStep;
      window.scrollTo({ top: destination, behavior: "instant" });
    }
    select(next);
  }

  const buttons = works.map((work, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "works-list-button";
    button.setAttribute("aria-label", work.title);
    const label = document.createElement("span");
    label.className = "works-list-label";
    const order = document.createElement("span");
    order.className = "works-list-number";
    order.textContent = numberText(index);
    const name = document.createElement("span");
    name.textContent = work.short;
    label.append(order, name);
    button.append(label);
    button.addEventListener("click", () => jumpTo(index));
    return button;
  });
  list.append(...buttons);
  list.addEventListener("keydown", event => {
    const index = buttons.indexOf(event.target);
    if (index < 0 || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index + (event.key === "ArrowLeft" ? -1 : 1);
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = works.length - 1;
    next = (next + works.length) % works.length;
    buttons[next].focus({ preventScroll: true });
    jumpTo(next);
  });
  list.hidden = false;
  total.textContent = `/ ${numberText(works.length - 1)}`;
  render(false);
  initWorkDetails(works, () => displayed);
  initWorkCursor();

  const previewWarmup = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting) || hasWarmedSelectedPreview) return;
    hasWarmedSelectedPreview = true;
    primeWork(selected);
    select(selected, false);
    previewWarmup.disconnect();
  }, { rootMargin: "650px 0px" });
  previewWarmup.observe(gallery);

  section.classList.add("works-scroll-enabled");
  section.style.setProperty("--works-count", works.length);
  measure();
  const layoutObserver = new ResizeObserver(measure);
  layoutObserver.observe(panel);
  layoutObserver.observe(masthead);
  layoutObserver.observe(section);
  layoutObserver.observe(document.querySelector(".hero-sequence"));
  const previewObserver = new ResizeObserver(sizePreviews);
  previews.forEach(({ container }) => previewObserver.observe(container));
  window.addEventListener("resize", measure, { passive: true });
  window.addEventListener("scroll", queueScroll, { passive: true });
  mobileLayout.addEventListener("change", () => select(selected, false));
})();
