import tailwindcss from '@tailwindcss/vite';
import {
  type Config,
  TanStackRouterVite as tanstackRouter,
} from '@tanstack/router-plugin/vite';
import react from '@vitejs/plugin-react';
import { cn } from 'cn/vite';
import { defineConfig } from 'vite';

import pkg from './package.json' with { type: 'json' };

const routerConfig = {
  target: 'react',
  autoCodeSplitting: true,
  routesDirectory: './app/routes',
  generatedRouteTree: './app/routeTree.gen.ts',
} satisfies Partial<Config>;

export default defineConfig({
  build: {
    // Since Vite 8.4 the chunks every page loads at startup end up in the
    // entry chunk (about 530 kB). Same code as before, just one file.
    chunkSizeWarningLimit: 600,
  },
  define: {
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(pkg.version),
  },
  plugins: [
    tanstackRouter(routerConfig),
    react(),
    tailwindcss(),
    cn({ content: ['app/**/*.{ts,tsx}'], out: 'app/utils/cn-tables.ts' }),
  ],
});
