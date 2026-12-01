import { initWorkDetails } from "./work-details.js";

(() => {
  "use strict";

  const section = document.querySelector(".works");
  const panel = section.querySelector(".works-inner");
  const track = section.querySelector(".works-scroll-distance");
  const gallery = section.querySelector(".works-gallery");
  const project = gallery.querySelector(".works-project");
  const list = gallery.querySelector(".works-list");
  const title = gallery.querySelector("#work-title");
  const description = gallery.querySelector("[data-work-description]");
  const siteLink = gallery.querySelector("[data-work-site]");
  const siteUrl = siteLink.querySelector("[data-work-url]");
  const number = gallery.querySelector("[data-work-number]");
  const total = gallery.querySelector("[data-work-total]");
  const status = gallery.querySelector("[data-works-status]");
  const images = Array.from(gallery.querySelectorAll("[data-work-image]"));
  const desktopPreview = images[0].parentElement;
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
      key: "yu-dental",
      short: "ゆう歯科",
      title: "ゆう歯科口腔外科クリニック 登戸院",
      titleParts: ["ゆう歯科口腔外科", "クリニック 登戸院"],
      description: "歯科クリニックのWebサイト。院内の写真や診療別のアイコンで、医院の雰囲気と診療内容を伝える構成です。",
      url: "https://yu-shika.jp/",
    },
    {
      key: "toku",
      short: "TOKUジャパン",
      title: "TOKUジャパン株式会社",
      description: "経営コンサルティング会社のコーポレートサイト。支援内容をイラストで可視化し、サービスや実績をたどりやすく整理しました。",
    },
    {
      key: "najico",
      short: "ナジコ",
      title: "株式会社ナジコ",
      description: "鉄道関連機器や産業機械を扱う株式会社ナジコのコーポレートサイト。写真やイラストを使い、2つの事業と製品を紹介しています。",
    },
    {
      key: "minaminaruse",
      short: "南成瀬歯科医院",
      title: "南成瀬歯科医院",
      description: "町田市の南成瀬歯科医院のWebサイト。院内の写真とともに診療内容や医院の特徴を紹介し、初診の案内や予約への導線を設けています。",
    },
    {
      key: "soranoie",
      short: "空の家",
      title: "空の家",
      description: "家財整理と不動産の相談を一括で受け付けるサービスのWebサイト。空と家のイラストを使い、サービス内容や相談の窓口を紹介しています。",
      staticDesktop: true,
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

  function render(announce = true) {
    const work = works[selected];
    const devices = ["PC版", "スマートフォン版"];
    images.forEach((image, index) => {
      image.alt = `${work.title}｜${devices[index]}`;
    });
    desktopPreview.classList.toggle("is-static", Boolean(work.staticDesktop));
    if (work.staticDesktop) {
      if (desktopPreview === document.activeElement) buttons[selected].focus({ preventScroll: true });
      desktopPreview.removeAttribute("tabindex");
      desktopPreview.setAttribute("aria-label", "PC版プレビュー（静止画）");
    } else {
      desktopPreview.tabIndex = 0;
      desktopPreview.setAttribute("aria-label", "PC版プレビュー");
    }
    const titleParts = (work.titleParts ?? [work.title]).map(part => {
      const phrase = document.createElement("span");
      phrase.textContent = part;
      return phrase;
    });
    title.replaceChildren(...titleParts.flatMap((phrase, index) => index ? [" ", phrase] : [phrase]));
    description.textContent = work.description;
    if (work.url) {
      siteUrl.textContent = work.url;
      siteLink.href = work.url;
    } else {
      if (siteLink === document.activeElement) buttons[selected].focus({ preventScroll: true });
      siteLink.removeAttribute("href");
    }
    siteLink.hidden = !work.url;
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

  async function select(index, announce = true) {
    selected = index;
    const revision = ++transition;
    // Decode the new image elements before fading out the currently visible work.
    const replacements = images.map((image, position) => {
      const replacement = image.cloneNode(false);
      replacement.loading = "eager";
      replacement.src = source(works[index], position === 0 ? "pc" : "sp");
      return replacement;
    });
    await Promise.allSettled(replacements.map(image => image.decode()));
    if (revision !== transition) return;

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
      const preview = images[position].parentElement;
      images[position].replaceWith(replacement);
      images[position] = replacement;
      preview.scrollTop = 0;
    });
    render(announce);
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
    const freeSpace = document.documentElement.clientHeight - panel.offsetHeight - 12;
    const pin = Math.min(120, freeSpace);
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

  section.classList.add("works-scroll-enabled");
  section.style.setProperty("--works-count", works.length);
  measure();
  const layoutObserver = new ResizeObserver(measure);
  layoutObserver.observe(panel);
  layoutObserver.observe(section);
  layoutObserver.observe(document.querySelector(".hero-sequence"));
  window.addEventListener("resize", measure, { passive: true });
  window.addEventListener("scroll", queueScroll, { passive: true });
})();
