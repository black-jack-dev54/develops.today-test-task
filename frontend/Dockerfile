# syntax=docker/dockerfile:1

# ---- Builder: produce the static bundle ----
# Node 20 (not 18): the TanStack Router codegen depends on chokidar v4 (ESM),
# which requires `require(ESM)` support — available only on Node >= 20.19 / 22.
FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# API base URL is baked into the bundle at build time. Defaults to "/api", which
# nginx proxies to the backend (see nginx.conf) — no CORS, no hardcoded host.
ARG VITE_API_URL=/api
RUN echo "VITE_API_URL=${VITE_API_URL}" > .env.production
RUN npm run build

# ---- Runner: nginx serving static files + /api proxy ----
FROM nginx:1.27-alpine AS runner
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
