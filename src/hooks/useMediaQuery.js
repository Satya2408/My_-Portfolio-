import { useCallback, useSyncExternalStore } from 'react';

/**
 * Subscribes to a CSS media query. Uses useSyncExternalStore so the value is
 * read during render (no first-paint flash of the wrong branch) and stays
 * correct if the user resizes, rotates, or flips an OS-level preference
 * mid-session.
 */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    [query]
  );

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);

  // Server/prerender snapshot: assume the conservative branch (no match).
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

/** True when the visitor has asked the OS to minimise animation. */
export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

/**
 * True for genuine mouse/trackpad input. This — not viewport width — is the
 * right gate for the custom cursor and other hover-dependent affordances.
 */
export function useHasFinePointer() {
  return useMediaQuery('(hover: hover) and (pointer: fine)');
}
