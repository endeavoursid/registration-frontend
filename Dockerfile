# ---- STAGE 1: Build frontend (Vite/React) ----
FROM node:20 AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build  # outputs to /app/frontend/dist

# ---- STAGE 2: Install backend deps ----
FROM node:20 AS backend-build
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm install
COPY backend/ ./

# ---- STAGE 3: Final runtime image ----
FROM node:20-slim AS runtime
WORKDIR /app

# Copy built frontend + backend app
COPY --from=frontend-build /app/frontend/dist ./frontend/dist
COPY --from=backend-build /app/backend ./backend

# Install only backend prod dependencies if you want smaller image
WORKDIR /app/backend
RUN npm prune --production

EXPOSE 8080
CMD ["node", "server.js"]
