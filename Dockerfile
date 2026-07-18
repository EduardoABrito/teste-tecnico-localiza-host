FROM node:24-alpine3.19 AS base

RUN corepack enable && apk add --no-cache libc6-compat \
    && corepack prepare pnpm@10.27.0 --activate

WORKDIR /src

ENTRYPOINT ["sh", "-c", "set -eu; if [ \"$#\" -gt 0 ]; then exec \"$@\"; fi; script=\"${PNPM_SCRIPT:-dev}\"; if [ \"$script\" = 'start' ] || echo \"$script\" | grep -q 'start '; then if [ -f /src/server.js ]; then echo '[startup-check][wfe-admin-web] ok -> node /src/server.js'; exec node /src/server.js; fi; if [ -f /src/.next/standalone/server.js ]; then echo '[startup-check][wfe-admin-web] ok -> node /src/.next/standalone/server.js'; exec node /src/.next/standalone/server.js; fi; if [ ! -d /src/.next ] || [ ! -f /src/.next/BUILD_ID ]; then echo '[startup-check][wfe-admin-web] build de producao ausente em /src/.next. Rode docker compose build admin-web (ou up --build).'; ls -la /src/.next 2>/dev/null || true; exit 21; fi; echo '[startup-check][wfe-admin-web] build standalone ausente. Ajuste o Dockerfile/output do Next.'; exit 23; fi; if [ ! -d /src/node_modules ]; then echo '[startup-check][wfe-admin-web] node_modules ausente em /src/node_modules. Rebuild da imagem pode ser necessario.'; exit 20; fi; if [ ! -d /src/src ] && [ ! -d /src/app ]; then echo '[startup-check][wfe-admin-web] diretorio fonte ausente (/src/src ou /src/app) para modo dev.'; exit 22; fi; echo \"[startup-check][wfe-admin-web] ok -> pnpm $script\"; exec pnpm $script", "--"]

FROM base AS deps-dev

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm-store-admin-web,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --prefer-offline

FROM deps-dev AS source

COPY . .

FROM source AS build

RUN pnpm build

FROM base AS dev

ENV NODE_ENV=development
ENV PNPM_SCRIPT=dev
ENV HOSTNAME=0.0.0.0

COPY --from=deps-dev /src/node_modules ./node_modules
COPY --from=source /src .

EXPOSE 3000

FROM base AS prod

ENV NODE_ENV=production
ENV PNPM_SCRIPT=start
ENV HOSTNAME=0.0.0.0

COPY --from=build /src/.next/standalone ./
COPY --from=build /src/.next/static ./.next/static
COPY --from=build /src/public ./public

USER node

EXPOSE 3000

CMD ["node", "server.js"]
