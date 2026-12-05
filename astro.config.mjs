import { defineConfig } from 'astro/config';

// 배포 도메인이 정해지면 site 값을 넣어 주세요.
// 예: site: 'https://eunbin1341-hash.github.io', base: '/portfolio'
// site가 있으면 canonical, og:url, og:image가 절대경로로 자동 출력됩니다.
export default defineConfig({
  site: 'https://eunbin1341-hash.github.io',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  vite: { build: { cssMinify: false } },
});
