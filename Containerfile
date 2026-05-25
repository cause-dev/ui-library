# syntax=docker/dockerfile:1.7

# =========================
# Global Build Arguments
# =========================
ARG BUN_IMAGE=oven/bun:1-alpine

# =========================
# Stage 1: Development
# Alpine + Bun, optimized for hot reload / devcontainer
# =========================
FROM ${BUN_IMAGE} AS development

RUN --mount=type=cache,target=/var/cache/apk \
    apk add --no-cache git curl bash libstdc++

WORKDIR /app

ENV NODE_ENV=development \
    HOST=0.0.0.0 \
    PORT=6006 \
    NEXT_TELEMETRY_DISABLED=1 \
    CHOKIDAR_USEPOLLING=true \
    WATCHPACK_POLLING=true

COPY package.json bun.lock* ./

RUN --mount=type=cache,target=/root/.bun \
    bun install --frozen-lockfile

COPY . .

EXPOSE 6006

CMD ["bun", "run", "storybook"]
