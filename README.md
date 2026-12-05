# 표은빈 포트폴리오 웹사이트

Astro 하나만 쓰는 정적 사이트입니다. 빌드 결과(`dist/`)를 어떤 정적 호스팅에 올려도 동작합니다.

## 실행

```bash
npm install
npm run dev       # http://localhost:4321 개발 서버
npm run build     # dist/ 에 정적 파일 생성
npm run preview   # 빌드 결과 미리보기
```

## 내용 수정은 data 폴더에서

| 바꾸고 싶은 것 | 파일 |
| --- | --- |
| 이름, 한 줄 소개, 이메일, 전화번호, 전화 노출 여부(`showPhone`), SEO 문구, 기획 철학, 마무리 문장 | `src/data/profile.ts` |
| 일하는 방식 5단계와 프로젝트별 근거 | `src/data/process.ts` |
| 경력 (세일즈포스코리아, 링커리어, 디웨일) | `src/data/experience.ts` |
| 대표 프로젝트 3개와 상세 페이지 본문 | `src/data/projects.ts` |
| 사이드 프로젝트 3개, 링크(`url`) | `src/data/explorations.ts` |
| 이미지 | `public/images/` (work, explore, about) |

- 상세 페이지 본문은 `sections[].blocks` 배열입니다. 블록 종류(lead, p, list, quote, decision, compare, table, figure, diagram, steps, lessons, note, defs, h3)는 `src/data/projects.ts` 맨 위 타입 정의를 참고하세요.
- 프로젝트를 추가하면 `/work/<slug>/` 페이지와 이전/다음 연결이 자동으로 생깁니다.
- 사이드 프로젝트에 `url`을 넣으면 그때만 링크 버튼이 나타납니다.

## 디자인

- 토큰(색, 글꼴, 간격, 모션): `src/styles/tokens.css`
- 공통 규칙과 다이어그램 스타일: `src/styles/base.css`, `src/styles/site.css`
- 다이어그램(프로젝트 도식): `src/components/diagrams/`
- 설계 문서: `CONTENT_PLAN.md`, `DESIGN_SYSTEM.md`, `SITE_STRUCTURE.md`

## 배포

1. `astro.config.mjs`에 `site`를 넣습니다. 하위 경로 배포라면 `base`도 넣습니다.
   예: `site: 'https://eunbin1341-hash.github.io', base: '/portfolio'`
2. `site`가 있으면 canonical, og:url, og:image가 절대경로로 출력됩니다. 공유 썸네일용 `public/og.png`(1200×630)를 함께 넣어 주세요.
3. `npm run build` 후 `dist/`를 GitHub Pages, Netlify, Vercel 등에 올립니다. `404.html`은 대부분의 호스팅이 자동으로 사용합니다.

`_source/`(원본 PDF와 추출 자료)는 `.gitignore`로 저장소에서 제외됩니다.
