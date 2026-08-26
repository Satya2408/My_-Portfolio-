/**
 * Resolves a file in /public against the configured base path.
 *
 * vite.config.js uses a relative base so the build works from a subdirectory
 * (GitHub Pages project sites, preview folders). Absolute "/foo.jpg" strings in
 * JS are not rewritten by Vite, so they must go through here.
 */
export const asset = (file) => `${import.meta.env.BASE_URL}${file}`;
