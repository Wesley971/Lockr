FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json .

RUN npm ci

COPY prisma ./prisma

RUN npx prisma generate

COPY . .

RUN npm run build


FROM node:24-alpine

WORKDIR /app

COPY package*.json .

COPY prisma ./prisma

COPY prisma.config.ts .

RUN npm ci --omit=dev

COPY --from=builder /app/prisma/generated ./prisma/generated

COPY --from=builder /app/dist ./dist

CMD [ "node","dist/src/main.js" ]