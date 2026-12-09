// Site-wide motion, loaded once from Base.astro. Each effect is opt-in through a class or
// data attribute, so pages that don't use one pay nothing for it:
//
//   .reveal            section fades and rises once on entering the viewport
//   [data-stagger]     its children arrive one after another when the section reveals
//   [data-split]       heading reveals line by line (immediately for the hero, else on reveal)
//   [data-count]       a figure counts up to its value; the final text is exactly the source
//   .spotlight         a lavender glow follows the cursor across the element (CSS in global.css)
//   [data-steps]       a row of steps lights up in order as it scrolls through; an optional
//                      [data-steps-rail] child fills alongside (data-steps-rail="y": top down,
//                      data-steps-rail="draw": wiped via --p, for a rail that isn't a bar)
//   [data-scrub-words] a statement whose words brighten as it scrolls through the viewport
//
// With prefers-reduced-motion everything is shown at once and nothing moves.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;
const EASE = "expo.out";

// Smooth wheel scrolling on mouse and trackpad. Touch keeps the native feel.
function initSmoothScroll() {
  if (reduced || !finePointer) return;
  const lenis = new Lenis({ anchors: true, allowNestedScroll: true, lerp: 0.12 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Line-by-line heading reveal. The split is undone once the lines have landed, so the
// heading reflows normally on resize and reads as one string to assistive tech.
function splitIn(el: HTMLElement, delay = 0) {
  if (reduced) return el.setAttribute("data-split-done", "");
  const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line" });
  gsap.from(split.lines, {
    yPercent: 105,
    duration: 1.05,
    ease: EASE,
    stagger: 0.09,
    delay,
    onComplete: () => split.revert(),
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
  for (const el of section.querySelectorAll<HTMLElement>("[data-split]:not([data-split-done])")) splitIn(el, 0.05);
  for (const el of section.querySelectorAll("[data-stagger]")) staggerIn(el, 0.15);
  for (const el of section.querySelectorAll<HTMLElement>("[data-count]")) countUp(el);
  section.setAttribute("data-shown", "");
}

function initReveals() {
  const sections = document.querySelectorAll(".reveal");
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
}

// Headings outside a .reveal section (the hero) play straight away; so do their staggers.
function initIntro() {
  for (const el of document.querySelectorAll<HTMLElement>("[data-split]")) {
    if (!el.closest(".reveal")) splitIn(el, 0.1);
  }
  for (const el of document.querySelectorAll("[data-stagger]")) {
    if (!el.closest(".reveal")) staggerIn(el, 0.55);
  }
}

// The cursor position, relative to the hovered .spotlight element, for the CSS glow.
function initSpotlight() {
  if (!finePointer) return;
  document.addEventListener(
    "pointermove",
    (e) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>(".spotlight");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    },
    { passive: true },
  );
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
    });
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
    gsap.fromTo(
      split.words,
      { "--p": 0 },
      { "--p": 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 40%", scrub: true } },
    );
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
    ScrollTrigger.create({ trigger: el, start: "top 65%", onEnter: () => el.setAttribute("data-lit", "") });
  }
}

function init() {
  initSmoothScroll();
  initReveals();
  initSpotlight();
  // Split and scrub after fonts settle, so line breaks and trigger positions are final.
  // The fonts are preloaded, so this is normally immediate.
  document.fonts.ready.then(() => {
    initIntro();
    initSteps();
    initScrubWords();
    initLightOnView();
    ScrollTrigger.refresh();
  });
}

init();
