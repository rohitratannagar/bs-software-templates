# syntax=docker/dockerfile:1

FROM node:${{ values.nodeVersion }}-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --omit=dev

FROM node:${{ values.nodeVersion }}-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

FROM node:${{ values.nodeVersion }}-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=${{ values.port }}
USER node
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
EXPOSE ${{ values.port }}
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:${{ values.port }}/health || exit 1
CMD ["node", "dist/index.js"]
