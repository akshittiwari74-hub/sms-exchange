// Momentum ("butter") scrolling for mouse and touchpad users, via Lenis.
//
// - Desktop only: phones and tablets keep their native touch scrolling.
// - Off when the visitor's system asks for reduced motion.
// - Loaded after the page is idle, so it never delays the first paint.
//
// Code that scrolls the page should use scrollToTop / scrollToElement below,
// so programmatic jumps go through Lenis when it is active.

let lenis = null;

export function initSmoothScroll() {
  if (typeof window === "undefined") return;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reducedMotion) return;

  const start = () =>
    import("lenis")
      .then(({ default: Lenis }) => {
        lenis = new Lenis({
          lerp: 0.09, // lower = longer, softer glide
          smoothWheel: true,
          wheelMultiplier: 1,
          autoRaf: true,
          anchors: { offset: -72 }, // in-page #links glide too, clearing the fixed header
          allowNestedScroll: true, // scrollable boxes (tables, menus, textareas) still scroll themselves
          stopInertiaOnNavigate: true,
        });
      })
      .catch(() => {}); // native scrolling stays as a fallback

  if ("requestIdleCallback" in window) window.requestIdleCallback(start, { timeout: 2500 });
  else setTimeout(start, 1200);
}

/** Jump to the top instantly (used on route changes). */
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo({ top: 0, behavior: "auto" });
}

/** Glide to an element, leaving room for the fixed header. */
export function scrollToElement(el, offset = -72) {
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
}
