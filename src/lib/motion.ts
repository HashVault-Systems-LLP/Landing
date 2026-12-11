// Site-wide motion. Each effect is opt-in through a class or data attribute, so pages that
// don't use one pay nothing for it:
//
//   .reveal            section fades and rises once on entering the viewport
//   [data-stagger]     its children arrive one after another when the section reveals
//   [data-split]       heading reveals line by line (immediately for the hero, else on reveal)
//   [data-count]       a figure counts up to its value; the final text is exactly the source
//   .spotlight         a cobalt glow follows the cursor across the element (CSS in global.css)
//   [data-steps]       a row of steps lights up in order as it scrolls through; an optional
//                      [data-steps-rail] child fills alongside (data-steps-rail="y": top down,
//                      data-steps-rail="draw": wiped via --p, for a rail that isn't a bar)
//   [data-scrub-words] a statement whose words brighten as it scrolls through the viewport
//   [data-magnetic]    a button that leans towards the cursor
//   [data-parallax]    drifts against the scroll by its value in px (default 60)
//   [data-pin-sequence] a horizontal step sequence that scrubs while the section is pinned
//
// With prefers-reduced-motion everything is shown at once and nothing moves.
//
// ── ClientRouter ──────────────────────────────────────────────────────────────────────
// Base.astro calls initMotion() on astro:page-load and teardownMotion() on
// astro:before-swap. Anything bound to an element in the swapped document must be created
// per page and torn down, or ScrollTrigger accumulates one dead copy per navigation and
// scroll positions drift. Things bound to window/document (Lenis, the gsap ticker, the
// pointer listeners) outlive the swap and are created exactly once.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;
const EASE = "expo.out";

// Per-page resources, released by teardownMotion().
let triggers: ScrollTrigger[] = [];
let splits: { revert(): void }[] = [];
let observers: IntersectionObserver[] = [];

// Created once for the session, not once per page.
let globalsReady = false;
let lenis: Lenis | null = null;

function track(t: ScrollTrigger | undefined | null) {
  if (t) triggers.push(t);
  return t;
}

// ── one-time, window-level ────────────────────────────────────────────────────────────

// Smooth wheel scrolling on mouse and trackpad. Touch keeps the native feel.
function initSmoothScroll() {
  if (reduced || !finePointer) return;
  lenis = new Lenis({ anchors: true, allowNestedScroll: true, lerp: 0.12 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// The cursor position, relative to the hovered element, for the CSS glow and the magnet.
// One delegated listener covers every card and button on every page.
function initPointerEffects() {
  if (!finePointer) return;
  document.addEventListener(
    "pointermove",
    (e) => {
      const target = e.target as Element | null;

      const spot = target?.closest?.<HTMLElement>(".spotlight");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      }

      if (reduced) return;
      const magnet = target?.closest?.<HTMLElement>("[data-magnetic]");
      if (!magnet) return;
      const r = magnet.getBoundingClientRect();
      // Pull is a fraction of the distance from centre, capped so it never detaches
      // from its own hit area.
      const strength = Number(magnet.dataset.magnetic) || 0.22;
      magnet.style.setProperty("--mgx", `${(e.clientX - (r.left + r.width / 2)) * strength}px`);
      magnet.style.setProperty("--mgy", `${(e.clientY - (r.top + r.height / 2)) * strength}px`);
      magnet.setAttribute("data-magnet-on", "");
    },
    { passive: true },
  );

  document.addEventListener(
    "pointerout",
    (e) => {
      const magnet = (e.target as Element | null)?.closest?.<HTMLElement>("[data-magnetic]");
      if (!magnet || magnet.contains(e.relatedTarget as Node | null)) return;
      magnet.removeAttribute("data-magnet-on");
      magnet.style.removeProperty("--mgx");
      magnet.style.removeProperty("--mgy");
    },
    { passive: true },
  );
}

// ── per-page effects ──────────────────────────────────────────────────────────────────

// Split a heading into masked lines exactly where the browser already breaks it. GSAP's
// SplitText measures with every word as an inline-block, which defeats text-wrap: balance,
// so its lines could differ from the real ones and the heading re-wrapped the moment the
// split was undone. Here each line is a slice of the original DOM (inline markup such as a
// coloured span is kept), cut at the word whose top edge moves down.
function splitLines(el: HTMLElement) {
  const starts: { node: Text; offset: number }[] = [];
  let lastTop: number | null = null;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
    for (const m of node.data.matchAll(/\S+/g)) {
      const r = document.createRange();
      r.setStart(node, m.index);
      r.setEnd(node, m.index + m[0].length);
      const top = r.getBoundingClientRect().top;
      if (lastTop !== null && top - lastTop > 2) starts.push({ node, offset: m.index });
      lastTop = top;
    }
  }
  const frags = [...starts, null].map((end, i) => {
    const r = document.createRange();
    const start = starts[i - 1];
    if (start) r.setStart(start.node, start.offset);
    else r.setStart(el, 0);
    if (end) r.setEnd(end.node, end.offset);
    else r.setEnd(el, el.childNodes.length);
    return r.cloneContents();
  });
  const original = [...el.childNodes];
  const lines = frags.map((frag) => {
    const line = document.createElement("span");
    line.className = "split-line";
    // Each slice was one line already; nowrap stops a line that only just fits (a
    // hyphenated word at the edge) from breaking again inside its own box.
    line.style.cssText = "display:block;white-space:nowrap";
    line.append(frag);
    const mask = document.createElement("span");
    mask.className = "split-line-mask";
    // Clip only vertically: the line slides up from below, and a glyph that sits a hair
    // past the edge keeps its pixels.
    mask.style.cssText = "display:block;overflow-x:visible;overflow-y:clip";
    mask.append(line);
    return mask;
  });
  el.replaceChildren(...lines);
  return { lines: lines.map((m) => m.firstElementChild as HTMLElement), revert: () => el.replaceChildren(...original) };
}

// Line-by-line heading reveal. The split is undone once the lines have landed, so the
// heading reflows normally on resize and reads as one string to assistive tech.
function splitIn(el: HTMLElement, delay = 0) {
  if (reduced) return el.setAttribute("data-split-done", "");
  const split = splitLines(el);
  splits.push(split);
  gsap.from(split.lines, {
    yPercent: 105,
    duration: 1.05,
    ease: EASE,
    stagger: 0.09,
    delay,
    onComplete: () => {
      split.revert();
      splits = splits.filter((s) => s !== split);
    },
  });
  el.setAttribute("data-split-done", "");
}

function staggerIn(container: Element, delay = 0.1) {
  const items = [...container.children];
  if (reduced || !items.length) return container.setAttribute("data-stagger-done", "");
  gsap.fromTo(
    items,
    { autoAlpha: 0, y: 24 },
    { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE, stagger: 0.07, delay, clearProps: "opacity,visibility,transform" },
  );
  // Only now that GSAP holds the hidden state does the CSS pre-hide let go.
  container.setAttribute("data-stagger-done", "");
}

// Count up the first number in a figure such as "₹25.5 crore", "Over 20%" or "12,520".
function countUp(el: HTMLElement) {
  const text = el.textContent ?? "";
  const match = text.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/s);
  if (reduced || !match) return;
  const [, before = "", digits = "", after = ""] = match;
  const target = Number(digits.replaceAll(",", ""));
  const decimals = digits.split(".")[1]?.length ?? 0;
  const grouped = digits.includes(",");
  const format = (n: number) =>
    grouped ? n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : n.toFixed(decimals);
  const state = { n: 0 };
  el.textContent = before + format(0) + after;
  gsap.to(state, {
    n: target,
    duration: 1.6,
    ease: "power3.out",
    onUpdate: () => (el.textContent = before + format(state.n) + after),
    onComplete: () => (el.textContent = text),
  });
}

function revealSection(section: Element) {
  // Lines are measured, so wait for the display font (normally already loaded).
  const headings = section.querySelectorAll<HTMLElement>("[data-split]:not([data-split-done])");
  if (headings.length)
    document.fonts.ready.then(() => {
      for (const el of headings) if (!el.hasAttribute("data-split-done")) splitIn(el, 0.05);
    });
  for (const el of section.querySelectorAll("[data-stagger]:not([data-stagger-done])")) staggerIn(el, 0.15);
  for (const el of section.querySelectorAll<HTMLElement>("[data-count]")) countUp(el);
  section.setAttribute("data-shown", "");
}

function initReveals() {
  const sections = document.querySelectorAll(".reveal:not([data-shown])");
  if (!("IntersectionObserver" in window)) {
    for (const s of sections) s.setAttribute("data-shown", "");
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        revealSection(entry.target);
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  for (const s of sections) observer.observe(s);
  observers.push(observer);
}

// Headings outside a .reveal section (the hero) play straight away; so do their staggers.
function initIntro() {
  for (const el of document.querySelectorAll<HTMLElement>("[data-split]:not([data-split-done])")) {
    if (!el.closest(".reveal")) splitIn(el, 0.1);
  }
  for (const el of document.querySelectorAll("[data-stagger]:not([data-stagger-done])")) {
    if (!el.closest(".reveal")) staggerIn(el, 0.55);
  }
}

// Steps light up in order as the row scrolls from the lower third to the upper middle.
function initSteps() {
  for (const row of document.querySelectorAll<HTMLElement>("[data-steps]")) {
    const steps = [...row.querySelectorAll<HTMLElement>("[data-step]")];
    const rail = row.querySelector<HTMLElement>("[data-steps-rail]");
    const vertical = rail?.dataset.stepsRail === "y";
    if (reduced) {
      for (const s of steps) s.setAttribute("data-on", "");
      continue;
    }
    row.setAttribute("data-steps-live", "");
    track(
      ScrollTrigger.create({
        trigger: row,
        // A vertical timeline tracks the middle of the screen, so a phase lights as it gets there.
        start: vertical ? "top 62%" : "top 78%",
        end: vertical ? "bottom 62%" : "bottom 45%",
        scrub: true,
        onUpdate: ({ progress }) => {
          // A straight bar is scaled. A shaped rail (rounded corners, a frame) is instead
          // wiped left to right through --p, so its geometry survives: see global.css.
          if (rail?.dataset.stepsRail === "draw") rail.style.setProperty("--p", String(progress));
          else if (rail) rail.style.scale = vertical ? `1 ${progress}` : `${progress} 1`;
          steps.forEach((s, i) => s.toggleAttribute("data-on", progress >= (i / steps.length) * 0.98 + 0.01));
        },
      }),
    );
  }
}

// A statement whose words brighten from the muted text colour to full as it scrolls through
// the viewport. It tweens --p (0..1) per word and CSS mixes the colour (global.css), so even
// the starting colour keeps readable contrast. aria: "none" leaves the text as one plain
// string for assistive tech (no aria-label on the <p>).
function initScrubWords() {
  for (const el of document.querySelectorAll<HTMLElement>("[data-scrub-words]")) {
    if (reduced) continue;
    const split = SplitText.create(el, { type: "words", wordsClass: "scrub-word", aria: "none" });
    splits.push(split);
    const tween = gsap.fromTo(
      split.words,
      { "--p": 0 },
      { "--p": 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 40%", scrub: true } },
    );
    track(tween.scrollTrigger);
  }
}

// One-off attribute toggles, e.g. the approach compare: [data-light-on-view] gains
// data-lit when it reaches the middle of the screen.
function initLightOnView() {
  for (const el of document.querySelectorAll("[data-light-on-view]")) {
    if (reduced) {
      el.setAttribute("data-lit", "");
      continue;
    }
    track(ScrollTrigger.create({ trigger: el, start: "top 65%", onEnter: () => el.setAttribute("data-lit", "") }));
  }
}

// Depth: an element drifts against the scroll. CSS owns the transform via --py so the
// reduced-motion rule can neutralise it without the JS knowing.
function initParallax() {
  if (reduced) return;
  for (const el of document.querySelectorAll<HTMLElement>("[data-parallax]")) {
    const distance = Number(el.dataset.parallax) || 60;
    track(
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        // -1..1 across the pass, so the element is at its neutral position mid-screen.
        onUpdate: ({ progress }) => el.style.setProperty("--py", `${(progress - 0.5) * -2 * distance}px`),
      }),
    );
  }
}

// Horizontal step sequence: the section pins and the track scrubs sideways, lighting each
// card as it reaches the middle. Below the breakpoint, or with reduced motion, .pin-static
// turns the same markup into an ordinary responsive grid (see global.css).
function initPinSequence() {
  for (const stage of document.querySelectorAll<HTMLElement>("[data-pin-sequence]")) {
    const track_ = stage.querySelector<HTMLElement>(".pin-track");
    const cards = [...stage.querySelectorAll<HTMLElement>(".pin-card")];
    if (!track_ || cards.length < 2) continue;

    if (reduced || !matchMedia("(min-width: 900px)").matches) {
      stage.classList.add("pin-static");
      for (const c of cards) c.setAttribute("data-on", "");
      continue;
    }
    stage.classList.remove("pin-static");

    // The track overflows its shell to the right edge of the viewport; the travel is how
    // far it sticks out. The stage pins just under the sticky header.
    const distance = () => Math.max(0, track_.scrollWidth - track_.clientWidth);
    const header = () => (document.querySelector<HTMLElement>("[data-nav]")?.offsetHeight ?? 0) + 24;
    track(
      ScrollTrigger.create({
        trigger: stage,
        start: () => `top ${header()}px`,
        end: () => `+=${distance() + window.innerHeight * 0.35}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: ({ progress }) => {
          gsap.set(track_, { x: -distance() * progress });
          stage.style.setProperty("--pin-p", String(progress));
          const active = Math.round(progress * (cards.length - 1));
          cards.forEach((c, i) => c.toggleAttribute("data-on", i <= active));
        },
      }),
    );
  }
}

// ── lifecycle ─────────────────────────────────────────────────────────────────────────

// Bring a #fragment target into view (honouring its scroll-margin). Native scroll, so Lenis
// picks the new position up from the scroll event.
function scrollToHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = id && document.getElementById(id);
  if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
}

// jumpToHash: the page was reached by a link to /other-page#section. The router's own jump
// to the fragment is lost when ScrollTrigger.refresh() restores the top, so it is redone
// here once the triggers are measured. Back/forward navigations leave it false.
export function initMotion({ jumpToHash = false } = {}) {
  if (!globalsReady) {
    globalsReady = true;
    initSmoothScroll();
    initPointerEffects();
  }

  initReveals();
  // Split and scrub after fonts settle, so line breaks and trigger positions are final.
  // The fonts are preloaded, so this is normally immediate.
  document.fonts.ready.then(() => {
    initIntro();
    initSteps();
    initScrubWords();
    initLightOnView();
    initParallax();
    initPinSequence();
    ScrollTrigger.refresh();
    if (jumpToHash) scrollToHash();
  });
}

export function teardownMotion() {
  for (const t of triggers) t.kill();
  triggers = [];
  for (const s of splits) s.revert();
  splits = [];
  for (const o of observers) o.disconnect();
  observers = [];
  // Any pinning ScrollTrigger leaves wrapper elements behind; killing above removes them,
  // but the recorded scroll start must be dropped too or the next page inherits it.
  ScrollTrigger.clearScrollMemory();
}

// Re-measure on resize: pinned and scrubbed triggers depend on element widths.
let resizeTimer: ReturnType<typeof setTimeout>;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 200);
});

// No self-start here: Base.astro owns the lifecycle. astro:page-load fires on the first
// load as well as after every navigation, so starting here too would double every trigger.
