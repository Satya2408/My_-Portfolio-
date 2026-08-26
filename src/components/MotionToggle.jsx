import './MotionToggle.css';

/**
 * Pause/play for every autoplaying animation on the page: the WebGL backdrop,
 * the pointer trail, and the typed role line in the hero.
 *
 * It used to live inside the hero and scroll away with it. Now that the scene
 * runs behind the entire document, the control has to stay reachable — an
 * indefinite animation you can only stop by scrolling back to the top is not a
 * control. So it is fixed to the viewport, bottom-left, clear of the footer's
 * back-to-top button and the mobile menu toggle.
 *
 * Renders nothing when the OS already asks for reduced motion: everything it
 * governs is off in that case and cannot be turned on from the page.
 */
export default function MotionToggle({ enabled, setEnabled, canToggle }) {
  if (!canToggle) return null;

  return (
    <button
      type="button"
      className="motiontoggle"
      /* The label states the action; aria-pressed carries the on/off truth. */
      aria-pressed={!enabled}
      onClick={() => setEnabled(!enabled)}
    >
      {enabled ? (
        <svg viewBox="0 0 14 14" width="11" height="11" aria-hidden="true" focusable="false">
          <rect x="3" y="2.5" width="2.6" height="9" rx="1" fill="currentColor" />
          <rect x="8.4" y="2.5" width="2.6" height="9" rx="1" fill="currentColor" />
        </svg>
      ) : (
        <svg viewBox="0 0 14 14" width="11" height="11" aria-hidden="true" focusable="false">
          <path d="M4 2.6 11.5 7 4 11.4z" fill="currentColor" />
        </svg>
      )}
      <span className="motiontoggle__label">
        {enabled ? 'Pause motion' : 'Play motion'}
      </span>
    </button>
  );
}
