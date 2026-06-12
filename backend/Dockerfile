# syntax=docker/dockerfile:1

# ---- Builder: install deps, generate Prisma client, compile TS ----
FROM node:20-alpine AS builder
WORKDIR /app

# Prisma's query engine needs OpenSSL (musl build) on Alpine.
RUN apk add --no-cache openssl

COPY package*.json ./
RUN npm ci

# Generate the client before compiling (src imports @prisma/client types).
COPY prisma ./prisma
RUN npx prisma generate

COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# ---- Runner: lean runtime image ----
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

RUN apk add --no-cache openssl

# Reuse the already-installed modules (includes Prisma CLI + tsx, needed at
# runtime for `migrate deploy` and the optional seed) — no second install.
COPY package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY docker-entrypoint.sh ./docker-entrypoint.sh
RUN chmod +x docker-entrypoint.sh

EXPOSE 4000
ENTRYPOINT ["./docker-entrypoint.sh"]
