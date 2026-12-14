# Ian Gavilan

Viola, interactive essays, music software and games. The portfolio runs from the root of GitHub Pages. The source is on `main`. The published branch is `gh-pages`.

## Local setup

Run `npm ci`, then `npm run dev`. The local port is 5140. Run `npm run build` and `npm run check` before publication. Use `npm run preview` with the development server stopped.

## Editing

- Use `public/data/projects.json` for the index. Six entries marked `featured` appear in the opening gallery. The order of projects with gameplay recordings determines the playlist. Make sure each prototype has the correct status.
- Keep build notes in `public/data/game-stories.json`. The build generates the individual pages in `public/making/`. Old bookmarks to retired guides lead back to the games section.
- Edit the landing page in `index.html`, `src/styles.css`, `src/render.js` and `src/main.js`. Vite renders the links and summaries into HTML at build time. Search, project notes and media controls enhance the static page.
- The archived builds in `public/projects/` include changes specific to this edition. Check the chapter picker, four-part harmony example, pitch test, room navigation and material controls before replacing these builds. External sites are separate deployments.
- Use the existing gameplay clips, stills, photo and fonts within their respective licenses and permissions. Keep the .nojekyll marker. Publish the contents of `dist/` only.

## Listening demos

Ember and Sundown share a score player. The piece selector changes the URL and the measure display follows the tempo map in each notes file. Both Spectral and Concrete Dreams can use Sundown through the shared audio controller in `public/assets/visualizer-audio.js`. They also support a silent mode and optional audio sharing where the browser allows it. Test playback, stop, replay and keyboard access after changing one of these pages.
