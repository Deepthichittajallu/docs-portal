# Stage 1: Base
FROM node:20-alpine AS base

# Stage 2: Deps
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json package-lock.json* ./
RUN npm ci

# Stage 3: Builder
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the project
RUN npm run build

# Stage 4: Runner
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV PORT 3000

# Create a non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Copy standalone build
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
# Copy docs and locales if they are read at runtime (using fs), standalone might need them.
# 'standalone' copies files traced by webpack. 
# Since we use `fs` to read `_docs` and `public/locales`, we might need to copy them strictly if they are not imported.
# `public` is copied above. `_docs` is not in `public`. 
# We need to copy `_docs`.
COPY --from=builder --chown=nextjs:nodejs /app/_docs ./_docs

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
