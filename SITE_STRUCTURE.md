# SITE_STRUCTURE

## 1. 라우트

| URL | 페이지 | 데이터 |
| --- | --- | --- |
| `/` | 메인 (6개 섹션) | `profile.ts`, `process.ts`, `experience.ts`, `projects.ts`, `explorations.ts` |
| `/work/review-cycle/` | Project 01 성과평가 '회차' 기능 | `projects.ts` |
| `/work/cms-admin/` | Project 02 구독 캘린더 CMS 0→1 | `projects.ts` |
| `/work/review-studio/` | Project 03 AI 기획서 검수 서비스 | `projects.ts` |
| `/404` | 없는 페이지 | |

## 2. 메인 페이지 흐름

```
NAV (sticky, 현재 섹션 표시)
│
├─ 01 HERO          같은 문제를 여러 번 곱씹는 기획자
│                   + 반복을 줄인 기록 3행 (각 행 → 프로젝트 상세)
├─ 02 ABOUT         철학 → 지향하는 기획 3원칙 → 일하는 방식 5단계 노드 → Impact
├─ 03 EXPERIENCE    세일즈포스 → 링커리어 → 디웨일 (세로 타임라인, 펼침 상세)
├─ 04 WORK          인덱스 3행 + 고정 미리보기 패널 (모바일: 행마다 이미지)
├─ 05 EXPLORATIONS  AI로 만든 개인 프로젝트 3개 (작은 갤러리, 회색 밴드)
└─ 06 CONTACT       From the Field to a Working Solution. (다크 밴드)
                    이메일 / 복사 / 메일 쓰기 / 맨 위로
```

### IA 변경과 이유

브리프의 IA 순서는 그대로 유지했습니다. 대신 두 가지를 더했습니다.

1. **Hero의 '반복을 줄인 기록' 3행.** 채용 담당자가 첫 화면에서 바로 프로젝트로 들어갈 수 있는 지름길이자, 슬로건("곱씹는다")의 증거입니다. 스크롤하지 않아도 세 프로젝트의 핵심 성과와 링크가 보입니다.
2. **About 안의 '지향하는 기획 3원칙'.** PDF 각 프로젝트의 Take-away와 Lessons에서 뽑은 문장이라, 철학이 실제 경험에서 나왔다는 연결을 만듭니다.

## 3. 프로젝트 상세 페이지 구조

```
NAV
HEADER     번호 / 제목 / 한 줄 요약
           Overview: 소속, 기간, 역할, 기여도, 결과물 (dl)
           핵심 결과 수치 2~3개
BODY       좌측: 섹션 목차 (sticky, 현재 위치 표시, 데스크톱만)
           우측: 01 배경 → 02 문제 정의 → 03 의사결정 → 04 설계와 실행 → 05 결과 → 배운 점
NEXT       이전 / 다음 프로젝트 (번호 + 제목, 큰 링크)
FOOTER     연락처 한 줄
```

각 섹션의 h2는 범주명(Background) 대신 그 섹션이 말하는 내용을 씁니다. 예: "복사 기능이 없어서가 아니라, 담을 단위가 없었다".
목차 라벨은 범주명(배경, 문제 정의 ...)으로 둡니다.

## 4. 공통 컴포넌트

| 컴포넌트 | 위치 | 설명 |
| --- | --- | --- |
| `Base.astro` | layouts | `<head>` SEO, OG, JSON-LD, 폰트, View Transition |
| `Nav.astro` | components | 데스크톱 링크 / 모바일 메뉴 버튼, 현재 섹션 표시 |
| `Footer.astro` | components | 상세 페이지 하단 |
| `Ledger.astro` | components | Hero 반복 기록 3행 다이어그램 |
| `Process.astro` | components | About 5단계 노드 탭 |
| `Timeline.astro` | components | Experience 타임라인 |
| `WorkIndex.astro` | components | Work 인덱스 + 미리보기 |
| `Blocks.astro` | components | 상세 페이지 콘텐츠 블록 렌더러 |
| `diagrams/*.astro` | components | 회차 전후, 사이클 길이, 업로드 파이프라인, 복사 구조, 재검수 루프 |

## 5. 콘텐츠 블록 타입 (`projects.ts`)

`p` 문단, `list` 목록, `quote` 현장 인용, `compare` 대안 비교, `decision` 결정 한 줄, `table` 표, `figure` 이미지, `diagram` 도식, `steps` 단계, `lessons` 배운 점, `note` 한계와 개선 과제

텍스트, 이미지, 수치는 모두 `src/data/`에서 바꿀 수 있습니다.
