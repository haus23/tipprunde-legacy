# Same version as packageManager in the root package.json: older pnpm
# releases fail on newer settings in pnpm-workspace.yaml.
FROM ghcr.io/pnpm/pnpm:12.23.0

COPY . /workspace
WORKDIR /workspace

RUN pnpm runtime set node 22 -g
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
    pnpm install --filter=@haus23/tipprunde-unterbau... --frozen-lockfile
RUN pnpm --filter=@haus23/tipprunde-unterbau exec node --version

EXPOSE 26515
CMD ["pnpm", "--filter=@haus23/tipprunde-unterbau", "start"]
