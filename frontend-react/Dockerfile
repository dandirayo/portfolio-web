# Stage 1: Build Portfolio Frontend (React 19 + Vite 6)
FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

# Default to root custom domain + Static Demo mode (override via .env for Full-Stack Batch 2)
ARG VITE_BASE_PATH=/
ARG VITE_DEMO_MODE=true
ARG VITE_API_BASE_URL=""
ENV VITE_BASE_PATH=${VITE_BASE_PATH}
ENV VITE_DEMO_MODE=${VITE_DEMO_MODE}
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}

COPY . .
RUN npm run build

# Stage 2: Production Nginx Server (lightweight, 1 worker)
FROM nginx:alpine
RUN sed -i 's/^worker_processes.*/worker_processes 1;/' /etc/nginx/nginx.conf
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:80/healthz >/dev/null || exit 1
CMD ["nginx", "-g", "daemon off;"]
