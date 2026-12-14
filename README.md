# Ian Gavilan

Viola, interactive essays, music software and games. The portfolio runs from the root of GitHub Pages. The source is on `main`. The published branch is `gh-pages`.

## Local setup

Run `npm ci`, then `npm run dev`. The local port is 5140. Run `npm run build` and `npm run check` before publication. Use `npm run preview` with the development server stopped.

## Editing

- The landing page uses the original notebook layout, opening animation, gardener, music panel and project carousel. Keep the artwork in `src/notebook-art.js`, motion and audio in `src/experience.js`, carousel in `src/project-orbit.js`, and typography and layout in `src/styles.css`.
- Update `public/data/projects.json` for the searchable collection. The three groups in `renderFeatured` in `src/main.js` have five entries each. Keep the six featured websites and all five game reels in the carousel.
- Edit `public/data/game-stories.json` for build notes. The build generates the notebook pages in `public/making/`. Old game bookmarks lead to the games tab.
- The archived builds in `public/projects/` include changes specific to this edition. Check the chapter picker, four-part harmony example, pitch test, room navigation and material controls before replacing these builds. External sites are separate deployments.
- Use the existing gameplay clips, stills, photo and fonts within their respective licenses and permissions. Keep the .nojekyll marker. Publish the contents of `dist/` only.

## Listening demos

Ember and Sundown share a score player. The piece selector changes the URL and the measure display follows the tempo map in each notes file. Both Spectral and Concrete Dreams can use Sundown through the shared audio controller in `public/assets/visualizer-audio.js`. They also support a silent mode and optional audio sharing where the browser allows it. Test playback, stop, replay and keyboard access after changing one of these pages.
