import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  // 公開先は GitHub Pages のサブディレクトリ。preview はビルド結果を配信するため同じ base にする
  base: command === 'build' || isPreview ? '/yumemi-frontend-coding-test/' : '/',
  // 既存の .env.local の変数名をそのまま使う
  envPrefix: 'REACT_APP_',
  server: { port: 3000 },
  // gh-pages のデプロイ対象を変えない
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
}));
