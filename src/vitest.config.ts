import { defineConfig } from 'vitest/config';

import * as analog from '@analogjs/vitest-angular';

const angularPlugin = (analog as any).default || (analog as any).angular || analog;

export default defineConfig({
  plugins: [angularPlugin()],
  test: {
    globals: true,
    setupFiles: ['src/test-setup.ts'],
    environment: 'jsdom',
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    css: true,
    server: {
      deps: {
        inline: ['@analogjs/vitest-angular', '@angular/core', '@angular/common', 'rxjs'],
      },
    },
  },
  resolve: {
    mainFields: ['module', 'jsnext:main', 'jsnext'],
    alias: {
      '@analogjs/vitest-angular': '@analogjs/vitest-angular',
    },
  },
});
