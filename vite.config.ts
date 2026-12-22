import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: { entry: 'home/src/index.ts', formats: ['es'], fileName: 'index', cssFileName: 'styles' },
    // build/build.mjs 가 outDir 을 임시 폴더로 바꿔 호출한다. 그 폴더의 토큰 생성물을 지우지 않는다.
    emptyOutDir: false,
    rollupOptions: { external: ['react', 'react-dom', 'react/jsx-runtime'] },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['home/src/test/setup.ts'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
    // npm run test:coverage 에서만 측정한다. CI 가 lcov 를 Codecov 에 올린다.
    coverage: { provider: 'v8', include: ['home/src/**'], reporter: ['text-summary', 'lcov'] },
  },
});
