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
export const principles = [
  {
    title: '요청된 기능과 해결할 문제는 다릅니다',
    body: '고객은 복사를 요청했지만 반복의 원인은 구조에 있었습니다. 요청을 그대로 받아 적기 전에 그 요청이 나온 배경을 WHY로 묻습니다.',
    source: { label: 'Project 01', slug: 'review-cycle' },
  },
  {
    title: '기준이 없다면 쓸 사람에게 먼저 묻습니다',
    body: '직접 만들기보다 사용할 사람에게 필요한 것을 먼저 모으고, 거기서부터 역방향으로 설계합니다.',
    source: { label: 'Project 02', slug: 'cms-admin' },
  },
  {
    title: '개발 구조를 알아야 실현 가능한 스펙이 나옵니다',
    body: '직접 만들어 보며 체감했습니다. 그래서 기능명세에 개발단 확인 필요 사항을 따로 두고, 기술 검증을 설계 초기에 함께 합니다.',
    source: { label: 'Project 03', slug: 'review-studio' },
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
