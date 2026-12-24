export function animatePreview(
  element: HTMLElement | null,
  duration: number,
  slide = false,
  from = 0,
) {
  if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  return element.animate(
    slide
      ? [
          { opacity: 0, transform: "translateY(4px)" },
          { opacity: 1, transform: "translateY(0)" },
        ]
      : [{ opacity: from }, { opacity: 1 }],
    { duration, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
  );
}
