# CLAUDE.md

This file guides Claude Code (claude.ai/code) when it works in this repository.

## Project

A web app built with:

- **Backend:** Node.js and Express 5 (`server/`).
- **Frontend:** React 19 and Vite 8 (`client/`), with plain HTML, JavaScript (JSX) and CSS. No TypeScript, and no CSS framework unless one is added on purpose.

This is one npm workspaces repo. The root `package.json` lists `server` and `client` as workspaces, and there is a single `package-lock.json` at the root. All code uses ES modules (`"type": "module"`).

When you add structure, scripts or conventions, update this file to match.

Ignore `LEGITEXT000006072050.txt` for now. It is not part of the app.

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

No tests exist yet.

## Architecture

- `server/src/index.js` is the Express app. API routes live under `/api` (for now only `GET /api/health`). When `NODE_ENV=production`, the server also serves `client/dist` and sends `index.html` for any path outside `/api/`, so client-side routing works.
- `client/` is a Vite app: `index.html` loads `src/main.jsx`, which renders `src/App.jsx`. In dev, `vite.config.js` proxies `/api` to `localhost:3001`, so the client always calls relative `/api/...` URLs. The Vite server listens on `0.0.0.0` (`host: true`) so that it can be reached from outside the container.
