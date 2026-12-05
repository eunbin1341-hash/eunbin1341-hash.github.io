// 경력. 기간, 소속, 담당업무는 eva가 확정한 이력서 원문 기준이며 새로 만든 내용은 없습니다.
// growth: 이 경험으로 넓어진 기획 역량 (해석 문장)

export type Experience = {
  company: string;
  companyEn: string;
  period: string;
  start: string; // ISO yyyy-mm, 정렬용
  team: string;
  role: string;
  growth: string;
  scope: string;
  groups: { title: string; items: string[] }[];
  related?: { label: string; slug: string }[];
};

export const experiences: Experience[] = [
  {
    company: '세일즈포스코리아',
    companyEn: 'Salesforce Korea',
    period: '2024.07 ~ 2024.12',
    start: '2024-07',
    team: '사업개발팀',
    role: '사업기획 운영 인턴',
    growth: '반복되는 업무를 데이터와 자동화로 줄이기 시작했습니다',
    scope: 'B2B SaaS 영업 데이터 관리 및 업무 자동화 도구 기획',
    groups: [
      {
        title: '영업 데이터 분석 및 타겟 리드 선정',
        items: [
          'Inbound 리드 데이터 정제, 필터링 및 타겟 기업 선정',
          '캠페인/타겟 영업 전략별 진행 현황을 Google Sheets 대시보드로 구축 및 관리',
        ],
      },
      {
        title: '업무 리서치 프로세스 자동화',
        items: [
          '리서치 효율화를 위한 자동화 툴 6종 비교 테스트 및 Listly 도입',
          '신규 데이터 수집 프로세스 설계, 매뉴얼 제작 및 팀원 교육 세션 진행',
          '리서치 소요시간 2~3일 → 6시간 단축 (약 90% 절감)',
        ],
      },
      {
        title: '사내 업무 지원 슬랙봇 기획, 개발 및 운영',
        items: [
          'Sales Cloud 기반 영업 지표 4개를 하나의 대시보드로 통합, Apps Script 및 Slack 웹훅으로 회의 전 메시지 자동 알림',
          '전사 칭찬봇 기획: 일정 잡기 플로우 기획, 임직원 80% 이상 참여 및 사내 커피챗 활성화',
        ],
      },
    ],
  },
  {
    company: '링커리어',
    companyEn: 'Linkareer',
    period: '2025.07 ~ 2026.01',
    start: '2025-07',
    team: '팀 타임스프레드',
    role: '서비스 기획자',
    growth: '운영 시스템을 0에서 직접 설계했습니다',
    scope: '구독 캘린더 서비스 CMS(어드민) 기획 및 서비스 운영',
    groups: [
      {
        title: 'CMS 어드민 기획 (단독 기획)',
        items: [
          '통계, 캘린더 관리, 일정 등록, SEO, 배너, 유저 관리, KPI 지표 등 CMS 신규 기능 기획 및 런칭',
          '운영팀 인터뷰로 일정 수기 등록 병목 발굴, 엑셀 일괄 등록 기능 기획 (필수 컬럼 7개, 유효성 검증) → 수작업 750건+를 시트 업로드 15회로 전환',
          'FE, BE, QA와 스쿼드 단위 협업',
        ],
      },
      {
        title: '기능 지표 트래킹 및 데이터 기반 개선',
        items: [
          'DA팀 쿼리를 정리하고 BigQuery에서 직접 실행해 기능별 사용자 수, 캐시 발행량 데이터 추출',
          '20개 이상 기능의 플랫폼별 일별 사용자 수와 소스별 캐시 발행량을 일간/주간 단위로 집계한 대시보드 시트 구성 및 주간 보고',
          '기능별, 플랫폼별 사용량으로 VOC 개선 우선순위 판단, 정책 변경 시점을 함께 기록해 증감 원인 추적',
        ],
      },
      {
        title: '서비스 운영 및 UX 개선',
        items: [
          'CS 일 평균 5건 이상 대응: 기능 개선 요청 및 백로그 적재',
          '어뷰징 대응 기획: 캐시 중복 발행 이슈 대응, 가입 퍼널 재설계로 1인당 캐시 발행량 약 10% 감소',
          '앱 UT 기획 및 운영, 개선 사항 도출 및 개선 기획',
        ],
      },
    ],
    related: [
      { label: 'Project 02 CMS 0→1', slug: 'cms-admin' },
      { label: 'Project 03의 출발점', slug: 'review-studio' },
    ],
  },
  {
    company: '디웨일',
    companyEn: 'D.Whale',
    period: '2026.06 ~ 2026.10',
    start: '2026-06',
    team: '프로덕트팀',
    role: '서비스 기획자',
    growth: '고객의 요청을 제품의 구조로 번역했습니다',
    scope: "B2B HR SaaS '클랩' 고객 요구 기반 정책 설계 및 피처 개선",
    groups: [
      {
        title: '고객 니즈 발굴 및 운영 정책 설계',
        items: [
          'CSM, AM과 협업해 고객사 니즈를 요구사항으로 구체화, 대기업 고객사 대상 기능 제안 PPT 제작',
          '권한별 노출/비활성/예외 상태 정의',
          '기능명세서 작성, 스쿼드 단위 FE/BE/QA 협업 릴리즈',
        ],
      },
      {
        title: "성과평가 '회차' 구조 기획 (1인 기획)",
        items: [
          '"목표 복사" 요청의 원인 분석, 한 평가 주기 안에 회차를 나누는 구조 제안',
          '고객사별 On/Off 기능으로 출시, 반복 목표 등록 3회 → 1회 (설계 기준)',
          '신규 화면 2개, 기존 화면 6건 개선',
        ],
      },
      {
        title: '고객사 요구 기반 신규 기능 기획',
        items: [
          '점수 산정 정책: 목표 난이도 기반 계산식, 커스텀 기능 출시',
          '리뷰 결과 대시보드: 조회 화면, 엑셀 다운로드, 커스텀 기능 출시',
        ],
      },
    ],
    related: [{ label: "Project 01 '회차' 기능", slug: 'review-cycle' }],
  },
];
