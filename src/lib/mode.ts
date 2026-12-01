/**
 * Reading mode: Normal or Legal.
 *
 * Legal is the base render, the policy's exact wording with nothing softened.
 * Normal reveals glosses that already exist in the DOM. A first-time reader is
 * asked which they want rather than being guessed at, because the right answer
 * depends entirely on whether they have read a federal security policy before.
 */

export type Mode = 'normal' | 'legal';

export const MODE_KEY = 'cjis-mode';

export function getMode(): Mode {
  try {
    return localStorage.getItem(MODE_KEY) === 'legal' ? 'legal' : 'normal';
  } catch {
    return 'normal';
  }
}

/** True when the reader has never chosen, so the chooser should appear. */
export function modeUnset(): boolean {
  try {
    const v = localStorage.getItem(MODE_KEY);
    return v !== 'normal' && v !== 'legal';
  } catch {
    // No storage means no way to remember a choice, so never nag.
    return false;
  }
}

export function applyMode(mode: Mode): void {
  document.documentElement.classList.toggle('normal', mode === 'normal');
}

export function setMode(mode: Mode): void {
  applyMode(mode);
  try {
    localStorage.setItem(MODE_KEY, mode);
  } catch {
    // Storage disabled. The class is set, so this page view still works.
  }
}

/** Reflect the active mode on every toggle on the page. */
export function paintModeButtons(): void {
  const mode = document.documentElement.classList.contains('normal') ? 'normal' : 'legal';
  for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-mode-set]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.modeSet === mode));
  }
}
