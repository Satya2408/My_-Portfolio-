import { Suspense, lazy } from 'react';
import './HyperspeedBackdrop.css';

/* three + postprocessing are ~600 KB of the bundle. Split them out so the hero
   text and navigation are interactive before the WebGL scene lands. */
const Hyperspeed = lazy(() => import('./reactbits/Hyperspeed'));

/**
 * Module-level constant, not an inline object: Hyperspeed's effect runs in a
 * useEffect keyed on this prop, so a fresh object each render would tear down
 * and rebuild the entire WebGL scene.
 *
 * Read as a night highway — scarlet tail-lights receding on one side, warm
 * headlights approaching on the other.
 */
const HYPERSPEED_OPTIONS = {
  distortion: 'turbulentDistortion',
  length: 400,
  roadWidth: 9,
  islandWidth: 2,
  lanesPerRoad: 3,
  fov: 90,
  fovSpeedUp: 150,
  speedUp: 2,
  carLightsFade: 0.4,
  totalSideLightSticks: 24,
  lightPairsPerRoadWay: 40,
  shoulderLinesWidthPercentage: 0.05,
  brokenLinesWidthPercentage: 0.1,
  brokenLinesLengthPercentage: 0.5,
  lightStickWidth: [0.12, 0.5],
  lightStickHeight: [1.3, 1.7],
  movingAwaySpeed: [60, 80],
  movingCloserSpeed: [-120, -160],
  carLightsLength: [400 * 0.03, 400 * 0.2],
  carLightsRadius: [0.05, 0.14],
  carWidthPercentage: [0.3, 0.5],
  carShiftX: [-0.8, 0.8],
  carFloorSeparation: [0, 5],
  colors: {
    roadColor: 0x07070a,
    islandColor: 0x0a0a0f,
    background: 0x050507,
    /* Lane markings stay dim — they are texture, not content, and should never
       compete with the headline for attention. */
    shoulderLines: 0x33333d,
    brokenLines: 0x33333d,
    leftCars: [0xff2f45, 0xb30f22, 0xff6b7a],
    rightCars: [0xfff1e6, 0xffd9a0, 0xffffff],
    sticks: 0xff2f45,
  },
};

/**
 * The page backdrop.
 *
 * `active` is the AND of three things, decided by the caller: the visitor has
 * not asked for reduced motion, has not paused the backdrop, and the tab is
 * actually in the foreground. When it is false the scene is unmounted (disposing
 * the renderer) and the static layer below shows through.
 */
export default function HyperspeedBackdrop({ active }) {
  return (
    <div className="backdrop" aria-hidden="true">
      {/* Always painted: it is the first frame, the paused state, and the
          no-WebGL state all at once. */}
      <div className="backdrop__static" />

      {active ? (
        <Suspense fallback={null}>
          <Hyperspeed effectOptions={HYPERSPEED_OPTIONS} />
        </Suspense>
      ) : null}

      <div className="backdrop__vignette" />
    </div>
  );
}
