FROM node:24-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci
COPY . .

RUN npm run build


FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/src ./src
COPY --from=builder /app/knexfile.ts ./knexfile.ts

RUN npx knex migrate:latest
RUN npx knex seed:run


EXPOSE 3000

USER node
CMD ["node", "dist/src/index.js"]