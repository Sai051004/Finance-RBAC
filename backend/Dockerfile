# Stage 1: Build & Install dependencies
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Stage 2: Production runner
FROM node:18-alpine
WORKDIR /app
ENV NODE_ENV=production
# Enhance security by providing execution isolation
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
COPY --from=builder /app/node_modules ./node_modules
COPY . .
RUN chown -R appuser:appgroup /app
USER appuser
EXPOSE 5000
CMD ["node", "src/server.js"]
