# CLAUDE.md

This file guides Claude Code (claude.ai/code) when it works in this repository.

## Project

A web app built with:

- **Backend:** Node.js and Express 5 (`server/`).
- **Frontend:** React 19 and Vite 8 (`client/`), with plain HTML, JavaScript (JSX) and CSS. No TypeScript, and no CSS framework unless one is added on purpose.

This is one npm workspaces repo. The root `package.json` lists `server` and `client` as workspaces, and there is a single `package-lock.json` at the root. All code uses ES modules (`"type": "module"`).

When you add structure, scripts or conventions, update this file to match.

`LEGITEXT000006072050.txt` is the full text of the Code du travail. It is a source for writing content, not part of the app: it is not committed, and `.dockerignore` excludes it.

- Do **not** write an extraction or parsing script (an "extracteur") for this file, and do not make the app read it.
- To build or update content, find the relevant articles with `grep`, `sed` or `awk`, then write the content by hand into the modules in `server/src/modules/`.

Other source texts, also not committed:

- `titre1.txt` to `titre13.txt`: the Syntec collective agreement (IDCC 1486), one file per titre, downloaded from syntec.fr. Titre 8 is missing because the site redirects that page in a loop.
- `accord-1999-duree-du-travail.txt`: the Syntec branch agreement of 22 June 1999 on working time, with its amendments of 1 April 2014 and 13 December 2022 appended. This is the source for the Syntec content of the RTT module. Its PDFs are under `https://www.syntec.fr/app/uploads/...`, not `/wp-content/uploads/`.

The same rule applies: read them with `grep` or `sed`, and write the content by hand.

## Docker: Node runs only in containers

The host's Node (v18) is too old, and you must not use it. Every `node` and `npm` command runs inside Docker. The images are built from `ubuntu:24.04` with the **latest stable Node.js**, downloaded from nodejs.org and checked against its checksum (currently v26). To pin a version, use `--build-arg NODE_VERSION=v26.15.0`.

- **Containers always run as the host user**, with `--user "$(id -u):$(id -g)"`. Never run them as root. This keeps `node_modules`, the lockfile and build output owned by the user.
- The stages in `Dockerfile`:
  - `base`: Ubuntu with Node.
  - `dev`: the source is bind-mounted at `/app` and the stage runs `npm run dev`.
  - `build`: runs `npm ci` and the client build.
  - `prod`: the server with production dependencies only, plus `client/dist`.

## Commands

```bash
./rebuild.bsh       # build the dev image, run npm install in a container, build the prod image
./start.bsh         # production: server and built client on http://localhost:3001
./start.bsh dev     # dev with hot reload: Vite on http://localhost:5173 (proxies /api to 3001)
./stop.bsh          # stop the running app (prod or dev containers)
```

To run any other npm or node command, for example to add a package, use this:

```bash
docker run --rm --user "$(id -u):$(id -g)" -v "$PWD":/app -w /app codedutravail-dev \
  npm install -w client <pkg>        # or: -w server <pkg>, -D for dev dependencies
```

Inside the containers, the root npm scripts do the following:

- `npm run dev` runs `concurrently`: the server with `node --watch`, and Vite.
- `npm run build` builds the client into `client/dist`.
- `npm start` runs the server in production.
- `npm run build:pages` builds the static GitHub Pages site into `client/dist` (see GitHub Pages below).

No tests exist yet.

## GitHub Pages

The site is published at https://xavierdpt.github.io/codedutravail/ by `.github/workflows/pages.yml` on every push to `master`. That workflow runs Node directly on the GitHub runner, not in Docker.

The Pages build has no server: `vite build --mode pages` sets `base` to `/codedutravail/`, and a Vite plugin in `vite.config.js` imports `server/src/modules/index.js` and writes `api/modules.json` and `api/modules/<id>.json` into `client/dist`. The client gets its URLs from `src/api.js`, which picks the static files in `pages` mode and the Express API otherwise. Navigation is by hash, so no 404 fallback is needed.

## Architecture

- `server/src/index.js` is the Express app. API routes live under `/api`: `GET /api/health`, `GET /api/modules` (list: id, title, summary) and `GET /api/modules/:id` (one full module, 404 if unknown). When `NODE_ENV=production`, the server also serves `client/dist` and sends `index.html` for any path outside `/api/`, so client-side routing works.
- `server/src/modules/` holds the content modules, one file per topic: temps de travail, heures supplémentaires, RTT, congés, arrêt maladie and carence, télétravail. `index.js` lists them in display order. Each module is `{ id, title, summary, calculator?, sections: [{ title, facts?, points }], faq, situations, articles }`. `faq` is a list of `{ question, answer, refs, kind? }`: frequently asked questions, each answer checked against `LEGITEXT000006072050.txt` and the `titre*.txt` files and citing its sources in `refs` (`\n` in `answer` separates paragraphs). `situations` is a list of `{ id, component, title, summary, points }`: frequent particular cases, made interactive. Unlike a calculator, a situation is one concrete case with its own context and parameters (for example a CDI employee taking leave during the trial period), often with a time control to watch the figures change. `component` names its client component, and `points` (same shape as section points, `kind` included) state the rules that apply to it. Every `ref` used in `facts`, `points`, `faq` or `situations` must have an entry in `articles`. For a Code du travail article the key is its id (for example `L3121-27`) and the value is its text. For another source, such as the Syntec agreement, the value is `{ label, text }`, and the key is a free id such as `syntec-c2-a3`.
- `server/src/modules/sources/syntec.js` holds the Syntec texts shared by the modules, as `{ label, text }`. A module only cites their ids. `index.js` copies the cited texts into the module, and the server refuses to start if a reference has no text.
- **Differences and contradictions must be stated, never smoothed over.** A point with `kind: 'difference'` says where the collective agreement sets a different rule from the Code. A point with `kind: 'contradiction'` says where two applicable texts conflict. Each such point names what each text says and doesn't decide which one prevails unless a text settles it. Begin it with a short topic sentence (for example `"Jours fériés. …"`): the UI uses it as the title in the box listing the module's differences and contradictions.
- `client/` is a Vite app: `index.html` loads `src/main.jsx`, which renders `src/App.jsx`. `App.jsx` navigates by hash (`#/<module-id>` for the module, `#/<module-id>/faq` and `#/<module-id>/situations` for its other tabs; no router). `ModuleView.jsx` shows a module with three tabs. The « Fiche » tab has a sticky table of contents, the box of differences and contradictions, the sections, and, if the module names a `calculator`, the matching component from `src/calculators/`. The « Questions fréquentes » tab lists the `faq` entries, with the same `difference` and `contradiction` badges. The « Situations » tab (`#/<module-id>/situations`) shows each situation: its summary, its component from `src/situations/` (registered in `src/situations/index.js`), then its points. Each situation has its own component; only small UI pieces are shared (`dates.js`, `fields.jsx`, `TimeControl.jsx` for the play-and-slide time control, `LineChart.jsx`). Each tab ends with the reference texts it cites, grouped by source. Styles are in `src/index.css`, with CSS variables for the theme and a dark mode that follows the system setting. In dev, `vite.config.js` proxies `/api` to `localhost:3001`, so outside the Pages build the client calls relative `/api/...` URLs (from `src/api.js`). The Vite server listens on `0.0.0.0` (`host: true`) so that it can be reached from outside the container.
