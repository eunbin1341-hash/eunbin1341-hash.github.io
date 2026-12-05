// 개인 정보와 사이트 전역 문구. 문구를 바꿀 때는 이 파일만 수정하면 됩니다.

export const profile = {
  nameKo: '표은빈',
  nameEn: 'Eunbin Pyo',
  role: 'Product Planner',
  motto: 'Always Curious, Always Improving',
  basedIn: 'Based in Korea',

  // Hero
  headline: ['같은 문제를', '여러 번 곱씹는 기획자'],
  heroLine: '여러 번 곱씹어, 사용자가 반복하는 일을 구조로 없앱니다.',

  // 연락처 (원본 PDF 기준)
  email: 'dmsqls2115@naver.com',
  phone: '', // 공개 저장소라 비워 둠. 노출하려면 번호를 넣고 showPhone을 true로
  // 공개 웹사이트에 전화번호를 노출하지 않으려면 false로 바꾸세요.
  showPhone: false,

  // About 사진 (원본 PDF About 페이지). 숨기려면 null.
  photo: {
    src: '/images/about/presenting.webp',
    width: 900,
    height: 1200,
    alt: '발표하는 표은빈',
  } as { src: string; width: number; height: number; alt: string } | null,

  seo: {
    // false: 검색엔진(구글, 네이버)에 노출하지 않음. 링크를 받은 사람만 보게 하려는 설정. 공개하려면 true.
    indexable: false,
    title: '표은빈 | Product Planner 포트폴리오',
    description:
      '같은 문제를 여러 번 곱씹어, 사용자가 반복하는 일을 구조로 없애는 서비스 기획자 표은빈의 포트폴리오입니다. HR SaaS 회차 기능, 구독 캘린더 CMS 0→1, AI 기획서 검수 서비스.',
  },
};

// About: 기획자로서의 철학 (PDF About Me 원문에서 발췌)
export const philosophy = {
  heading: '고객과 현장의 목소리에서 문제의 본질을 찾습니다',
  paragraphs: [
    '제가 가장 큰 보람을 느끼는 순간은 고객과 현장의 목소리에서 문제의 본질을 발견하고 이를 실제 제품과 서비스의 변화로 만들어낼 때입니다.',
    '좋은 제품은 한 사람의 생각만으로 만들어지지 않는다고 생각합니다. 다양한 고객과 이해관계자의 목소리를 이해하고 서로 다른 관점을 하나의 개선안으로 연결하는 과정에서 더 나은 제품이 만들어집니다.',
  ],
};

// About: 지향하는 제품 기획 (각 프로젝트의 Lessons, Take-away 원문에서)
// 제가 지향하는 기획: eva가 직접 정한 3가지 원칙 (2026-12-05). 사례는 eva가 준 내용 기준, 고위드 사례는 제외.
export type Principle = {
  title: string;
  en: string;
  body: string;
  evidence: { org: string; text: string; slug?: string }[];
  question: string;
};

export const principles: Principle[] = [
  {
    title: '요청보다 문제의 본질을 먼저 파악합니다',
    en: 'Solve the Root Problem, Not the Surface Request',
    body: '요청받은 기능을 그대로 만들기 전에, 그 요청이 왜 나왔는지와 실제로 풀어야 할 문제가 무엇인지 먼저 확인합니다.',
    evidence: [
      { org: '디웨일', text: '목표 복사 요청의 원인을 사이클 하나에 리뷰 하나뿐인 구조로 보고 회차 구조 제안', slug: 'review-cycle' },
      { org: '뱅크샐러드', text: '제휴사에 데이터를 더 주기보다 필요한 지표만 안전하게 공유하는 방식으로 해결' },
      { org: '링커리어', text: '중복 캐시 발행의 차단 시점을 비용이 생기기 전인 가입 단계로 앞당김' },
    ],
    question: '문제가 생기는 구조 자체를 바꿀 수 있는가?',
  },
  {
    title: '더 적은 비용과 복잡도로 지속 가능한 해결책을 찾습니다',
    en: 'Design for Efficiency & Scalability',
    body: '당장의 불편을 없애는 데서 멈추지 않고, 반복해서 쓸 수 있고 운영 부담까지 줄이는 구조를 고릅니다.',
    evidence: [
      { org: '링커리어', text: '750건 이상의 수작업 일정 등록을 엑셀 일괄 업로드 CMS로 전환', slug: 'cms-admin' },
      { org: '디웨일', text: '한 고객사의 분기 평가가 아니라 고객사마다 평가 주기를 정하는 회차 구조로 설계', slug: 'review-cycle' },
      { org: '세일즈포스', text: '반복 데이터 수집을 자동화하고, 다른 팀도 쓰도록 매뉴얼과 교육까지 진행' },
    ],
    question: '반복되는 문제를 줄이고 다른 상황에도 확장할 수 있는가?',
  },
  {
    title: '실제 사용자와 현장의 변화로 이어지게 합니다',
    en: 'Turn Insights into Real Impact',
    body: '기획서와 화면은 결과가 아니라 과정입니다. 사용자가 편해졌는지, 운영 업무가 줄었는지, 비즈니스에 변화가 생겼는지로 결과를 봅니다.',
    evidence: [
      { org: '링커리어', text: '사용성 테스트로 개선안 12건을 도출해 실제 UX 개선으로 연결' },
      { org: '뱅크샐러드', text: '랜딩 화면에서 사용자가 이전에 고른 콘텐츠의 맥락을 이어가도록 개선안 제안' },
    ],
    question: '만든 것이 실제 사용자와 현장의 변화로 이어졌는가?',
  },
];

// Contact / Closing (PDF 마지막 장, 회사 맞춤 문장 제거)
export const closing = {
  heading: 'From the Field to a Working Solution.',
  lines: [
    '현업의 요청을 바로 받아 적기 전에, 그 불편이 왜 반복되는지 현장에서 먼저 묻겠습니다.',
    '제품을 실제로 쓰고 운영하는 사람이 어디서 막히고 어떤 예외를 겪는지 데이터와 대화로 확인하고, 그 원인을 요구사항과 정책으로 풀어내겠습니다.',
  ],
};
