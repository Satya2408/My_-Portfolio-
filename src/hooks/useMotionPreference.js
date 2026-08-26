import { useCallback, useEffect, useState } from 'react';
import { usePrefersReducedMotion } from './useMediaQuery';

const STORAGE_KEY = 'satyakann:backdrop-motion';

function readStored() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'on' ? true : value === 'off' ? false : null;
  } catch {
    // Private mode / blocked storage — fall back to the session default.
    return null;
  }
}

/**
 * Whether the page's autoplaying animations should run — the WebGL backdrop, the
 * pointer trail, and the typed role line.
 *
 * The OS-level reduced-motion preference always wins and is not overridable
 * from the page. Otherwise the visitor gets an explicit control, because these
 * are indefinite autoplaying animations sitting alongside real content and so
 * need a way to stop them. The choice is remembered.
 */
export function useMotionPreference() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [userChoice, setUserChoice] = useState(readStored);

  // Someone flipping the OS setting mid-session should not be left with a stale
  // "on" choice from before.
  useEffect(() => {
    if (prefersReducedMotion) setUserChoice(null);
  }, [prefersReducedMotion]);

  const enabled = prefersReducedMotion ? false : (userChoice ?? true);

  const setEnabled = useCallback((next) => {
    setUserChoice(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off');
    } catch {
      // Persistence is a nicety; the in-memory state is what drives the UI.
    }
  }, []);

  return {
    enabled,
    setEnabled,
    /* No control is offered when the OS already asked for less motion — there
       is nothing running for it to stop. */
    canToggle: !prefersReducedMotion,
  };
}
