# API image for Railway or any other Docker host. Includes Chromium for PDFs.
FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

FROM node:22-bookworm-slim
ENV NODE_ENV=production PLAYWRIGHT_BROWSERS_PATH=/ms-playwright
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
# Headless-only build of Chromium plus the system libraries and fonts it needs.
RUN npx playwright install --with-deps --only-shell chromium && rm -rf /var/lib/apt/lists/*
COPY --from=build /app/dist ./dist
USER node
CMD ["node", "dist/app.js"]
