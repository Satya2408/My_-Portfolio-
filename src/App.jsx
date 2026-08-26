import Nav from './components/Nav';
import HyperspeedBackdrop from './components/HyperspeedBackdrop';
import MotionToggle from './components/MotionToggle';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import { useActiveSection } from './hooks/useActiveSection';
import { useMotionPreference } from './hooks/useMotionPreference';
import { usePageVisible } from './hooks/usePageVisible';
import { sections } from './data/resume';

/* Module-level so the array identity is stable — useActiveSection keys its
   observer on it, and a fresh array each render would rebuild the observer. */
const SECTION_IDS = sections.map((section) => section.id);

export default function App() {
  const activeIndex = useActiveSection(SECTION_IDS);

  /* One piece of state for every autoplaying thing on the page — the backdrop,
     the pointer trail, the typed role line — plus the control that stops them.
     Owned here because they are siblings, not nested. */
  const { enabled, setEnabled, canToggle } = useMotionPreference();
  const pageVisible = usePageVisible();

  return (
    <>
      {/* First focusable thing on the page. */}
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* Fixed behind the entire document, so the scene runs from the hero to
          the footer. Content sits above it on z-index 1. */}
      <HyperspeedBackdrop active={enabled && pageVisible} />

      <Nav activeIndex={activeIndex} />

      {/*
        tabIndex -1 so the skip link can actually move focus here: <main> is not
        focusable by default, and several browsers would otherwise scroll without
        moving the focus ring, leaving keyboard users back at the top of the tab
        order. Nav also toggles `inert` on this element while the mobile menu is
        open, which is why the id lives here.
      */}
      <main id="main" tabIndex={-1}>
        <Hero motion={enabled} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />

      <MotionToggle enabled={enabled} setEnabled={setEnabled} canToggle={canToggle} />

      {/* Renders nothing for touch, reduced-motion, or paused visitors. */}
      <Cursor active={enabled} />
    </>
  );
}
