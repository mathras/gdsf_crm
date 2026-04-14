# ===== base =====
FROM node:20-alpine AS base
WORKDIR /app
COPY package.json ./
RUN npm install

# ===== dev =====
FROM base AS dev
COPY . .
EXPOSE 3000
CMD ["npm", "run", "start:dev"]

# ===== build =====
FROM base AS build
COPY . .
RUN npm run build

# ===== prod =====
FROM node:20-alpine AS prod
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY package.json ./
EXPOSE 3000
CMD ["node", "dist/main.js"]
