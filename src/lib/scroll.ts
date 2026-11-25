/**
 * Lock page scrolling (e.g. while the mobile menu is open).
 * `overflow: hidden` alone is ignored by iOS Safari, so the body is pinned with
 * `position: fixed` at the current offset and restored on unlock.
 */
export function lockScroll() {
  const y = window.scrollY;
  const { body, documentElement: html } = document;
  body.dataset.scrollLockY = String(y);
  html.style.overflow = "hidden";
  body.style.position = "fixed";
  body.style.top = `-${y}px`;
  body.style.left = "0";
  body.style.right = "0";
  body.style.width = "100%";
}

export function unlockScroll() {
  const { body, documentElement: html } = document;
  if (body.dataset.scrollLockY === undefined) return;
  const y = Number(body.dataset.scrollLockY) || 0;
  delete body.dataset.scrollLockY;
  html.style.overflow = "";
  body.style.position = "";
  body.style.top = "";
  body.style.left = "";
  body.style.right = "";
  body.style.width = "";
  window.scrollTo({ top: y, behavior: "instant" });
}

/** Smooth-scroll to the top – deferred so it runs after any scroll lock is released. */
export function scrollToTop() {
  window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 60);
}
