/**
 * Smoothly scrolls the window so `element` starts cleanly below the sticky navbar.
 * Double `requestAnimationFrame` waits until React commits & lays out the new step/tab DOM.
 */
export function scrollToElementTop(
  element: HTMLElement | null | undefined,
  headerOffsetPx = 88,
): void {
  if (typeof window === "undefined") return;

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      if (!element) {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
        return;
      }
      const rect = element.getBoundingClientRect();
      const top = Math.max(rect.top + window.scrollY - headerOffsetPx, 0);
      window.scrollTo({ top, left: 0, behavior: "smooth" });
    });
  });
}
