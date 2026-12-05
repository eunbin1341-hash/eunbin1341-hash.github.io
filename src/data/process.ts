// About: 일하는 방식 5단계. 각 단계의 근거는 PDF 프로젝트에 실제로 있는 행동만 사용했습니다.

export type ProcessStep = {
  id: string;
  ko: string;
  en: string;
  summary: string;
  evidence: { project: string; slug: string; text: string }[];
};

export const processSteps: ProcessStep[] = [
  {
    id: 'listen',
    ko: '현장에서 듣기',
    en: 'Listen',
    summary: '문제는 회의실보다 현장에서 먼저 들립니다. 실제로 쓰고 운영하는 사람의 말을 직접 듣습니다.',
    evidence: [
      { project: '01', slug: 'review-cycle', text: 'CSM, AM과의 대화와 S사 미팅에서 반복 제기된 VOC 확인' },
      { project: '02', slug: 'cms-admin', text: '운영팀 인터뷰 중 "단건으로 하나씩 올려야 하나요?"를 직접 청취' },
      { project: '03', slug: 'review-studio', text: '개발자, 디자이너, QA를 인터뷰해 직군별 체크 포인트 차이 확인' },
    ],
  },
  {
    id: 'why',
    ko: '이유를 묻기',
    en: 'Ask why',
    summary: '요청된 기능을 바로 받아 적지 않고, 그 요청이 왜 반복되는지 원인을 찾습니다.',
    evidence: [
      { project: '01', slug: 'review-cycle', text: '원인은 복사 기능 부재가 아니라 목표를 담을 단위가 사이클뿐인 구조' },
      { project: '02', slug: 'cms-admin', text: '캘린더 50개 × 일정 15개, 단건 등록이면 최소 750건 수작업' },
      { project: '03', slug: 'review-studio', text: '리뷰 반복의 원인을 논리 흐름, 실현 가능성, 보고용 요약 3가지로 정리' },
    ],
  },
  {
    id: 'structure',
    ko: '구조로 설계하기',
    en: 'Structure',
    summary: '증상을 하나씩 고치기보다 반복이 생기지 않는 구조를 설계합니다.',
    evidence: [
      { project: '01', slug: 'review-cycle', text: '사이클 안에 리뷰 구간 "회차"를 새 개념으로 추가' },
      { project: '02', slug: 'cms-admin', text: '7개 필수 컬럼과 유효성 검증 함수를 넣은 일괄 등록 시트' },
      { project: '03', slug: 'review-studio', text: 'Claude, Gemini 응답을 JSON 4개 항목으로 고정해 탭 구조와 1:1 매칭' },
    ],
  },
  {
    id: 'validate',
    ko: '함께 검증하기',
    en: 'Validate',
    summary: '고객사, 개발팀과 근거를 맞춘 뒤에 만듭니다. 설득은 정리된 문서로 합니다.',
    evidence: [
      { project: '01', slug: 'review-cycle', text: '회차 구조 제안서로 S사와 N차 싱크, 전체 합의 후 개발 착수' },
      { project: '02', slug: 'cms-admin', text: '수정 엣지케이스를 정리한 보고서로 백엔드팀을 설득해 독립 구조 확정' },
      { project: '03', slug: 'review-studio', text: '주변 기획자에게 공유하고 "단계별로 알려달라"는 피드백 수집' },
    ],
  },
  {
    id: 'ship',
    ko: '제품의 변화로 잇기',
    en: 'Ship',
    summary: '기획서에서 끝내지 않고 출시와 운영까지 이어 실제 제품의 변화로 만듭니다.',
    evidence: [
      { project: '01', slug: 'review-cycle', text: 'QA 엣지케이스 반영 후 10/6 릴리즈, 고객사별 On/Off 커스텀 기능' },
      { project: '02', slug: 'cms-admin', text: '신규 서비스 론칭 일정에 맞춰 백오피스 구축 완료' },
      { project: '03', slug: 'review-studio', text: '단일 HTML로 GitHub Pages에 직접 배포' },
    ],
  },
];

export const impact = {
  ko: 'Product & Business Impact',
  summary: '사용자가 반복하던 일이 줄어든 만큼이 결과입니다.',
};
