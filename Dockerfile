# ── Stage 1: dependencias ────────────────────────────────────────────────────
FROM node:20-alpine AS deps

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

# ── Stage 2: imagen final ─────────────────────────────────────────────────────
FROM node:20-alpine

RUN addgroup -S appgroup && adduser -S appuser -G appgroup

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules

COPY src ./src
COPY package*.json ./

ENV NODE_ENV=production \
    PORT=8080

USER appuser

EXPOSE 8080

CMD ["node", "src/server.js"]
