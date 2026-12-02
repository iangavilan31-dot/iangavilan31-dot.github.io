# Ian Gavilan’s portfolio

A static GitHub Pages portfolio for games, websites, music, and research. The sketchbook opens with two photographs of Ian and includes three interactive studies using gameplay footage, matching lighting captures, and his viola recording. Every catalog entry has its own HTML page and remains discoverable with JavaScript disabled.

## Local development

Run `npm install` and `npm run dev` for the Vite development server on port 5140. Run `npm run build` to render the release into `dist/` and `npm run check` to validate the built pages and local destinations. Use `npm run preview` to serve the build on port 5140.

## Content and design

- Edit `public/data/projects.json` for project metadata, media, downloads, and public destinations. Keep IDs stable.
- Edit `public/data/game-stories.json` for game development notes. Projects with stories retain their `/making/<id>/` addresses. Other entries use `/work/<id>/`.
- Edit `src/catalog-pages.mjs` for page templates, `public/assets/portfolio.css` for the visual design, and `public/assets/portfolio.js` for archive filters, notebook navigation, and playback controls.
- Run `node scripts/build-portfolio.mjs` after changing the catalog or templates. Commit the rendered index and project pages along with their sources.
- Keep the self-contained exhibits in `public/projects/` and licensed project assets alongside their notices. Developer documentation belongs outside the public directory.

## Publication

The source branch is `main`. Publish the contents of `dist/`, including `.nojekyll`, to `gh-pages`. Embedded projects use paths relative to the domain root. Existing `/#project=<id>` bookmarks open the corresponding project page.

Moonbite’s public page at `/making/moonbite/` contains the project reel and development notes. The playable prototype is private.

The stage photograph, two-second performance excerpt, and measured pitch traces come from the public [Inside the Performance](https://github.com/iangavilan31-dot/inside-the-performance) project. The graph covers 25.30–26.55 seconds of the combined viola and piano recording. The beach photograph is a crop of the original portfolio photograph.
