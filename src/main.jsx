import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

/*
  Import order here is load-bearing, not stylistic.

  ES imports are evaluated in source order, and both the Vite dev server and the
  Rollup build emit CSS in module-graph order — so the sequence below is the
  cascade order in the shipped stylesheet:

    1. tokens     custom properties everything downstream reads
    2. base       reset, document defaults, shared primitives
    3. App        pulls in every component's own CSS, including the vendored
                  React Bits stylesheets each component imports itself
    4. overrides  re-skins those vendored components, so it must come last to
                  win ties against the vendor rules at equal specificity

  Moving `App` above the style imports would put component CSS ahead of the
  reset; moving it below the override sheet would let the vendor CSS win.
*/
import './styles/tokens.css';
import './styles/base.css';
import App from './App';
import './styles/reactbits-overrides.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
