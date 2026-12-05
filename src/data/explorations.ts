// AI Activity: Claude Code로 만든 개인 프로젝트 (PDF 18장 원문)
// url: 실제 배포 주소가 확인되면 넣으세요. null이면 링크를 노출하지 않습니다.

export type Exploration = {
  id: string;
  title: string;
  sub: string;
  points: string[];
  stack: string[];
  url: string | null;
  urlNote?: string;
  images: { src: string; width: number; height: number; alt: string }[];
  shape: 'phone' | 'wide';
};

export const explorations: Exploration[] = [
  {
    id: 'pm-quiz',
    title: 'PM 퀴즈',
    sub: '모바일 PM(서비스 기획) 퀴즈 풀이 사이트',
    points: [
      '평소 학습하던 PM 자료집 PDF를 활용해 핵심 개념을 퀴즈로 복습하는 서비스',
      'Claude의 디자인 기능으로 학습 기능과 모바일 사용 환경을 설계',
      '출퇴근 등 이동 중에도 틈틈이 공부할 수 있도록 구현',
    ],
    stack: ['Claude Code', 'Mobile web'],
    url: 'https://eunbin1341-hash.github.io/pm_quiz/',
    images: [
      { src: '/images/explore/quiz-home.webp', width: 700, height: 1518, alt: 'PM 용어 퀴즈 홈 화면: 학습 진도와 오늘의 퀴즈 시작 버튼' },
      { src: '/images/explore/quiz-glossary.webp', width: 700, height: 1518, alt: 'PM 용어집 화면: Agile, Scrum, Sprint 설명' },
    ],
    shape: 'phone',
  },
  {
    id: 'workspace',
    title: '지식 관리 워크스페이스',
    sub: '나만의 지식 관리 워크스페이스 앱',
    points: [
      '노션, 메모장에 흩어져 있던 기획 공부 자료와 결과물을 한곳에서 관리하려는 필요에서 출발',
      'Study, Result, Note 구조와 블록 에디터, 백업/복원 기능을 기획하고 구현',
      '맥 Dock에서 앱처럼 열리게 구성해 매일 쓰는 도구로 운영',
    ],
    stack: ['Claude Code', 'Local-first'],
    url: null,
    urlNote: '개인 로컬 앱으로 운영 중',
    images: [
      { src: '/images/explore/workspace-study.webp', width: 1600, height: 1106, alt: '워크스페이스 Study 목록 화면' },
    ],
    shape: 'wide',
  },
  {
    id: 'food-map',
    title: '맛집 지도',
    sub: '맛집 탐색 웹사이트',
    points: [
      'GitHub에 공개된 서울 맛집 목록과 카카오맵 링크 데이터를 활용한 맛집 탐색 웹사이트',
      'Claude로 기존 데이터를 검색, 탐색하기 쉬운 화면으로 구성',
      'Netlify로 배포해 친구들과 실제로 사용하는 서비스로 구현',
    ],
    stack: ['Claude Code', 'Netlify'],
    url: 'https://sparkly-cassata-0cc9b6.netlify.app/',
    images: [
      { src: '/images/explore/map-home.webp', width: 600, height: 1318, alt: '맛집 지도 홈 화면: 검색창과 카테고리 목록' },
      { src: '/images/explore/map-detail.webp', width: 600, height: 1300, alt: '맛집 상세 화면: 주소, 전화, 카카오맵 연결' },
    ],
    shape: 'phone',
  },
];
