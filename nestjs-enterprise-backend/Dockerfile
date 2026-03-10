# ── Build Stage ──
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

COPY . .
RUN npm run build

# ── Production Stage ──
FROM node:22-alpine AS production

WORKDIR /app

# Security: non-root user
RUN addgroup -g 1001 nestjs && \
    adduser -S -u 1001 -G nestjs nestjs

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/api/v1/health/live || exit 1

USER nestjs

EXPOSE 3000

CMD ["node", "dist/main.js"]
