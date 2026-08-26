import { lazy, Suspense } from 'react';
import { useHasFinePointer, usePrefersReducedMotion } from '../hooks/useMediaQuery';

/* three only loads for the visitors who actually get the trail. */
const GhostCursor = lazy(() => import('./reactbits/GhostCursor'));

/**
 * The smoke trail that follows the pointer.
 *
 * Mounted only for a fine pointer that has not asked for reduced motion, and only
 * while page motion is on — it is a second WebGL context running alongside the
 * backdrop, so the pause button has to be able to take it down, not just dim it.
 * Touch and coarse pointers never load three for it at all.
 *
 * The native cursor is left completely alone. A trail is an embellishment on top
 * of the pointer, not a replacement for it: hiding the real cursor would throw
 * away the pointer hand over links, the text I-beam, and the visitor's own cursor
 * size and contrast settings.
 *
 * The numbers are tuned down hard from the stock demo values, which assume a
 * ~600px box. Every pixel evaluates one blob per trail point, and each blob is
 * three fbm samples of five octaves — at full-viewport size the stock 50-point
 * trail is a few hundred million noise evaluations per frame. A 14-point trail
 * against a 0.4Mpx budget reads the same at a fraction of the cost, and the
 * component parks its own render loop once the pointer stops.
 */
export default function Cursor({ active = true }) {
  const hasFinePointer = useHasFinePointer();
  const prefersReducedMotion = usePrefersReducedMotion();

  if (!active || !hasFinePointer || prefersReducedMotion) return null;

  return (
    <Suspense fallback={null}>
      <GhostCursor
        global
        zIndex={30}
        /* Scarlet at full strength reads as an error state trailing the cursor;
           the softer tint of the same hue reads as light. */
        color="#ff8a94"
        brightness={0.82}
        trailLength={14}
        inertia={0.55}
        /* Blend mode is set on the wrapper in the override sheet instead — a
           blend on the canvas is trapped inside the wrapper's stacking context
           and never reaches the page. */
        mixBlendMode={null}
        grainIntensity={0.035}
        bloomStrength={0.14}
        bloomRadius={0.9}
        bloomThreshold={0.02}
        targetPixels={0.4e6}
        maxDevicePixelRatio={0.5}
        fadeDelayMs={340}
        fadeDurationMs={820}
        /* No edge darkening: on a full-viewport layer it would draw a visible
           box around the page. */
        edgeIntensity={0}
      />
    </Suspense>
  );
}
