FROM node:22-alpine AS base
WORKDIR /app

COPY package.json package-lock.json* ./
COPY prisma ./prisma
RUN npm install
RUN npx prisma generate

COPY tsconfig.json ./
COPY src ./src

FROM base AS development
ENV NODE_ENV=development
EXPOSE 9000
CMD ["sh", "-c", "npx prisma migrate deploy && npx tsx prisma/seed.ts && npx tsx watch src/server.ts"]

FROM base AS production
RUN npm run build
ENV NODE_ENV=production
EXPOSE 9000
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/src/server.js"]
