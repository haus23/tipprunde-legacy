# Same version as packageManager in the root package.json: older pnpm
# releases fail on newer settings in pnpm-workspace.yaml.
FROM ghcr.io/pnpm/pnpm:12.23.0

COPY . /workspace
WORKDIR /workspace

# Same Node.js version as .node-version in the repository root
RUN pnpm runtime set node 26.14.0 -g
# The build cache gets its own store: mounted over /pnpm/store, it would
# hide the Node.js runtime that pnpm links from there.
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/cache \
    pnpm install --filter=@haus23/tipprunde-unterbau... --frozen-lockfile \
    --store-dir=/pnpm/cache
RUN pnpm --filter=@haus23/tipprunde-unterbau exec node --version

EXPOSE 26515
CMD ["pnpm", "--filter=@haus23/tipprunde-unterbau", "start"]
