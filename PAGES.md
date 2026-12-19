# GitHub Pages

The curriculum, games, exams, and 3D screens are built for the existing GitHub Pages URL. Pages publishes the root of `main`. The root `index.html` and `pages-assets/` are generated. Edit `src/pages/app-shell.html` to change the HTML shell, or edit the React source under `src/` to change the app.

To update the Pages build, install with `bun install --frozen-lockfile`, run `npm run lint`, and run `node scripts/build-github-pages.mjs` from the project. Commit the updated source, `index.html`, and `pages-assets/` together. The script does not push. `npm run dev` continues to use the source shell and the Express development server rather than the generated Pages index.

The Pages build does not send chat requests. The separate AI tutor needs the Express app in `server.ts`, a server-side `GEMINI_API_KEY`, and access to the tutor model configured in that file. Do not add the key to a client build or commit it. To enable the tutor, host the normal production build and Express app together at a server's root, or explicitly wire the frontend to a separate secured API. Review privacy and abuse protections before offering live chat to students.
