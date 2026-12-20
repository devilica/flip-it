const LOCK_MS = 700;

let locked = false;
let timer: ReturnType<typeof setTimeout> | null = null;

/** Runs the first navigation and ignores more taps until the screen transition finishes. */
export function openOnce(go: () => void) {
  if (locked) return;
  locked = true;
  go();
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    locked = false;
    timer = null;
  }, LOCK_MS);
}

export function resetOpenOnce() {
  locked = false;
  if (timer) clearTimeout(timer);
  timer = null;
}
