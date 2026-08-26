import { useEffect, useState } from 'react';

/**
 * True while the tab is actually being looked at.
 *
 * The page backdrop used to be gated on the hero being in view, which no longer
 * applies now that it runs the length of the document. This is what is left of
 * that idea: there is no reason to keep a WebGL render loop and a GPU awake for
 * a tab sitting in the background.
 */
export function usePageVisible() {
  const [visible, setVisible] = useState(
    () => typeof document === 'undefined' || document.visibilityState !== 'hidden'
  );

  useEffect(() => {
    const onChange = () => setVisible(document.visibilityState !== 'hidden');
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, []);

  return visible;
}
