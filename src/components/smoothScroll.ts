/**
 * Eased scroll to an in-page section.
 *
 * Duration grows with distance but stays short (420–750 ms) and uses an
 * ease-in-out curve: it leaves gently, travels fast, and settles softly.
 * The target is re-measured every frame, so layout shifts mid-scroll (the
 * mobile menu closing, images loading) don't make it land in the wrong place.
 * Any wheel, touch or key input from the user cancels it.
 */

// Height of the sticky top bar when it is shown (phones and tablets only).
function navOffset() {
  const bar = document.querySelector<HTMLElement>("[data-topbar]");
  return bar && getComputedStyle(bar).display !== "none" ? bar.offsetHeight : 0;
}

// Strong ease-in-out (cubic-bezier(0.77, 0, 0.175, 1) approximated as quart)
const easeInOutQuart = (t: number) =>
  t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

let cancelCurrent: (() => void) | null = null;

function targetY(el: HTMLElement) {
  return Math.max(0, el.getBoundingClientRect().top + window.scrollY - navOffset());
}

export function scrollToId(id: string) {
  const el = id ? document.getElementById(id) : null;
  const getTarget = () => (el ? targetY(el) : 0);

  cancelCurrent?.();

  const finish = () => {
    if (id) history.replaceState(null, "", `#${id}`);
    else history.replaceState(null, "", window.location.pathname);
    if (el) {
      const heading = el.querySelector<HTMLElement>("h1, h2") ?? el;
      if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: getTarget(), behavior: "instant" });
    finish();
    return;
  }

  const startY = window.scrollY;
  const distance = Math.abs(getTarget() - startY);
  if (distance < 2) {
    finish();
    return;
  }
  const duration = Math.min(750, Math.max(420, 300 + distance / 8));
  const startTime = performance.now();
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("keydown", stop);
    cancelCurrent = null;
  };

  const step = (now: number) => {
    const p = Math.min(1, (now - startTime) / duration);
    const y = startY + (getTarget() - startY) * easeInOutQuart(p);
    window.scrollTo({ top: y, behavior: "instant" });
    if (p < 1) {
      frame = requestAnimationFrame(step);
    } else {
      stop();
      finish();
    }
  };

  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("keydown", stop);
  cancelCurrent = stop;
  frame = requestAnimationFrame(step);
}
