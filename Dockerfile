# syntax=docker/dockerfile:1

# ---- base: Ubuntu + latest stable Node.js from nodejs.org ----
FROM ubuntu:24.04 AS base
# "latest" = newest stable release; pass e.g. --build-arg NODE_VERSION=v26.15.0 to pin.
ARG NODE_VERSION=latest
RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates curl xz-utils libatomic1 \
 && rm -rf /var/lib/apt/lists/* \
 && ARCH="$(dpkg --print-architecture)" \
 && case "$ARCH" in amd64) ARCH=x64 ;; arm64) ARCH=arm64 ;; *) echo "unsupported arch $ARCH" && exit 1 ;; esac \
 && BASE_URL="https://nodejs.org/dist/${NODE_VERSION}" \
 && curl -fsSLO "$BASE_URL/SHASUMS256.txt" \
 && TARBALL="$(grep -oE "node-v[0-9.]+-linux-${ARCH}\.tar\.xz" SHASUMS256.txt | head -1)" \
 && curl -fsSLO "$BASE_URL/$TARBALL" \
 && grep " $TARBALL\$" SHASUMS256.txt | sha256sum -c - \
 && tar -xJf "$TARBALL" -C /usr/local --strip-components=1 --no-same-owner \
 && rm "$TARBALL" SHASUMS256.txt \
 && node --version && npm --version
# Writable npm cache for any --user uid.
ENV npm_config_cache=/tmp/.npm \
    npm_config_update_notifier=false
WORKDIR /app

# ---- dev: source is bind-mounted at /app ----
FROM base AS dev
EXPOSE 5173 3001
CMD ["npm", "run", "dev"]

# ---- build: install deps and build the client ----
FROM base AS build
COPY package.json package-lock.json ./
COPY server/package.json server/
COPY client/package.json client/
RUN npm ci
COPY . .
RUN npm run build

# ---- prod: server + built client, production deps only ----
FROM base AS prod
ENV NODE_ENV=production
COPY package.json package-lock.json ./
COPY server/package.json server/
COPY client/package.json client/
RUN npm ci --omit=dev -w server --include-workspace-root=false && rm -rf /tmp/.npm
COPY server/src server/src
COPY --from=build /app/client/dist client/dist
# Default non-root user; the Makefile overrides it with the host uid:gid.
USER ubuntu
EXPOSE 3001
CMD ["node", "server/src/index.js"]
