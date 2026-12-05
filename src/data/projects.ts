// 대표 프로젝트 3개. 원본 PDF(4~17장)의 사실관계와 수치를 그대로 옮겼고,
// 웹에서 읽기 좋게 문장 길이와 순서만 재편집했습니다.
// 제3자 명칭은 익명화했습니다 (CONTENT_PLAN.md 4장 참고).

export type Img = { src: string; width: number; height: number; alt: string; caption?: string };

export type Block =
  | { type: 'p'; text: string }
  | { type: 'lead'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string; who: string }
  | { type: 'decision'; text: string }
  | { type: 'compare'; options: { name: string; title: string; points: string[]; chosen?: boolean }[]; verdict: string }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'figure'; images: Img[]; caption: string }
  | { type: 'diagram'; key: DiagramKey; caption?: string }
  | { type: 'steps'; items: { title: string; text: string; outcome?: string }[] }
  | { type: 'lessons'; items: { title: string; text: string }[] }
  | { type: 'note'; title: string; items: string[]; next?: string }
  | { type: 'defs'; items: { term: string; tag?: string; points: string[]; accent?: boolean }[] }
  | { type: 'h3'; text: string };

export type DiagramKey =
  | 'cycle-problem'
  | 'cycle-before-after'
  | 'cycle-lengths'
  | 'bulk-math'
  | 'upload-flow'
  | 'copy-structure'
  | 'copy-result'
  | 'review-pipeline'
  | 'review-loop';

export type KeyResult = { from?: string; value: string; label: string; note?: string };

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  meta: { label: string; value: string }[];
  keyResults: KeyResult[];
  ledger: { label: string; from: number; to: number; fromText: string; toText: string; note?: string };
  cover: DiagramKey;
  coverImage?: Img;
  link?: { label: string; href: string };
  sections: { id: string; nav: string; heading: string; blocks: Block[] }[];
  takeaways: string[];
};

export const projects: Project[] = [
  // ───────────────────────────────── Project 01
  {
    slug: 'review-cycle',
    index: '01',
    title: "성과평가 '회차' 기능 기획",
    category: 'B2B HR SaaS 신규 기능 기획',
    summary: '고객이 요청한 복사 기능을 넘어, 목표가 반복 등록되는 원인을 제거하는 회차 기능을 기획했습니다.',
    meta: [
      { label: '소속', value: '디웨일 (D.Whale)' },
      { label: '기간', value: '2026.08 ~ 2026.10' },
      { label: '역할', value: '서비스 기획자 (1인 기획)' },
      { label: '기여도', value: '100%' },
      { label: '결과물', value: 'PRD, 전체 명세서, 고객사 제안서, 10/6 릴리즈' },
    ],
    keyResults: [
      { from: '3회', value: '1회', label: '여러 분기에 걸친 목표의 담당자 등록 횟수', note: '등록 흐름 설계 기준' },
      { from: '4개', value: '1개', label: '분기별 사이클 관리에서 1개의 사이클로 연간 관리' },
      { value: '2개 + 6건', label: '신규 화면 2개 추가와 기존 화면 6건 개선' },
    ],
    ledger: { label: '목표 등록', from: 3, to: 1, fromText: '3회', toText: '1회', note: '설계 기준' },
    cover: 'cycle-before-after',
    sections: [
      {
        id: 'background',
        nav: '배경',
        heading: '대형 고객사의 27년도 평가 방식 변경에서\n시작했습니다',
        blocks: [
          { type: 'lead', text: "HR SaaS '클랩'의 성과연계 평가 개선 기능 기획입니다. 대형 고객사 S사와의 미팅에서 27년도에 바뀔 리뷰 및 평가 방식 설명을 듣고 니즈 구체화와 기능 발굴을 맡았습니다." },
          {
            type: 'list',
            items: [
              '니즈 파악 후 고객사에 신규 기능 제안서 작업 및 전달',
              'CSM, AM과 니즈를 구체화해 PRD 작성',
              '전체 명세서 작성, 개발과 QA 단계 이슈 대응',
              'S사 대상 커스텀 기능으로 개발',
            ],
          },
        ],
      },
      {
        id: 'problem',
        nav: '문제 정의',
        heading: '복사 기능이 없어서가 아니라,\n목표를 담을 단위가 없었습니다',
        blocks: [
          { type: 'quote', text: '1분기, 2분기에 걸친 목표는 분기별로 여러 번 등록해야 해서 너무 불편합니다. 복사 기능이 있었으면 좋겠어요.', who: 'S사 HR 담당자' },
          { type: 'p', text: 'CSM, AM과의 대화와 고객사 VOC, 미팅에서 같은 니즈가 반복해서 제기됐습니다. 2, 3분기에 걸친 목표는 담당자가 2번 등록해야 했습니다.' },
          { type: 'h3', text: '기존 성과 평가 프로세스: 목표 기간과 평가 사이클이 1:1로 묶여 있음' },
          { type: 'diagram', key: 'cycle-problem', caption: '구성원 A의 목표 "매출액 15% 증가"가 1~3분기에 걸칠 때' },
          {
            type: 'list',
            items: [
              '사이클 1개당 리뷰 1개만 생성 → 분기 리뷰 4번을 위해 1년에 사이클 4개 운영',
              '목표는 사이클에 고정 → 여러 분기에 걸친 목표는 걸친 분기 수만큼 반복 등록',
            ],
          },
          { type: 'decision', text: "원인: 복사 기능이 없어서가 아니라, 여러 분기에 걸친 목표를 담을 단위가 '사이클'밖에 없는 구조." },
        ],
      },
      {
        id: 'decision',
        nav: '의사결정',
        heading: '복사가 아니라,\n복사가 필요한 구조를 해결하기로 했습니다',
        blocks: [
          { type: 'p', text: "가설: 사이클 안에 '목표를 점검하는 구간'을 분리하면 복사가 필요한 상황 자체가 사라지고, 목표 재등록 같은 불편도 함께 해소된다." },
          {
            type: 'compare',
            options: [
              {
                name: 'A안',
                title: '복사 기능만 개발',
                points: ['기존 구조와 동일하게 유지', '다른 사이클에 있는 목표 복사 기능만 추가', '등록 시간은 단축되나 반복 등록하는 상황은 동일'],
              },
              {
                name: 'B안',
                title: "신규 개념 '회차' 추가 및 화면 개편",
                points: ["한 개의 사이클 안에서 '회차' 추가 가능", '하나의 사이클로 분기별 관리가 가능해짐', '목표 재등록이나 복사가 필요한 상황 자체를 제거'],
                chosen: true,
              },
            ],
            verdict: '한 사이클 안에서 목표를 분기별로 관리하려는 니즈가 있었기에, 등록을 빠르게 하는 A가 아닌 반복 등록 상황 자체를 없애는 B로 결정했습니다.',
          },
          { type: 'h3', text: '대형 고객사 S사와의 검증' },
          {
            type: 'list',
            items: [
              '회차 구조 제안서로 S사와 N차 싱크 → 제안 내용 전체 합의 후 개발 착수',
              '제안서를 기반으로 싱크를 맞추며 개발되는 기능의 정합성을 높임',
              '고객사 담당자의 내부 상부 보고를 고려해 변경점 기준 PPT 형식으로 전달',
            ],
          },
          {
            type: 'figure',
            images: [
              { src: '/images/work/clap-proposal-1.webp', width: 1200, height: 671, alt: '고객사 제안서 장표: 목표 관리 대시보드 회차별 필터 기능 추가' },
              { src: '/images/work/clap-proposal-2.webp', width: 1200, height: 666, alt: '고객사 제안서 장표: 회차 설정 기능 추가' },
            ],
            caption: '변경점 기준으로 구성한 고객사 제안서 (고객사 정보 보호를 위해 블러 처리)',
          },
        ],
      },
      {
        id: 'design',
        nav: '설계와 실행',
        heading: "'회차'라는 개념 하나로\n고객사마다 다른 관리 주기를 수용했습니다",
        blocks: [
          {
            type: 'defs',
            items: [
              { term: '사이클', tag: '기존', points: ['목표 수립 그룹과 관리 인원을 담는 운영 단위', '사이클 1개당 리뷰 1개 생성', '개별 구성원이 생성한 목표는 다른 사이클로 이동 불가'] },
              { term: '회차', tag: '신규', points: ['사이클 안에서 리뷰가 생성되는 구간 → 사이클 1개에 리뷰 N개', '회차 수와 기간은 관리자가 설정'], accent: true },
            ],
          },
          { type: 'diagram', key: 'cycle-lengths', caption: '고객사마다 다른 사이클 길이와 관리 주기를 하나의 구조로 수용' },
          { type: 'decision', text: 'S사 요청으로 개발했지만, 필요한 고객사만 쓸 수 있도록 고객사별 On/Off 커스텀 기능으로 제공했습니다.' },
          { type: 'h3', text: '필요 화면 구성: 신규 화면 2개 추가와 기존 화면 6건 개선' },
          {
            type: 'table',
            head: ['화면', '변경 내용', '설계 이유'],
            rows: [
              ['회차 설정 (신규, 관리자 전용)', '사이클 안에 회차 수와 기간을 설정하는 화면 추가', '고객사마다 다른 관리 주기를 하나의 구조로 수용'],
              ['평가(리뷰)', '리뷰 기간과 겹치는 목표를 자동으로 불러오는 설정값 추가', '여러 회차에 걸친 목표의 재등록 제거'],
              ['관리 대시보드', '구성원 탭: 회차 필터 추가 / 목표 탭: 회차 열 추가', '기존 탭 구조를 고려해 탭별로 다르게 구현. 구성원 기준 탭은 회차별 목표 수가 보이도록 필터로, 목표 기준 탭은 각 목표가 속한 회차가 보이도록 열로'],
            ],
          },
        ],
      },
      {
        id: 'result',
        nav: '결과',
        heading: '담당자는 기간을 지정하고\n한 번만 입력합니다',
        blocks: [
          { type: 'diagram', key: 'cycle-before-after', caption: '목표 A = 1~3분기에 걸친 "매출 15% 증가". 리뷰 시 기간 내 목표를 자동으로 불러옵니다.' },
          {
            type: 'list',
            items: [
              '09/30 목표 배포 일정이었으나 QA 관련 엣지케이스가 추가되어 10/6 릴리즈',
              '릴리즈 후 분기별 복사 요청 VOC 건수를 성과 지표로 정의',
            ],
          },
          {
            type: 'lessons',
            items: [
              { title: '요청된 기능과 해결할 문제는 다르다', text: "고객은 '복사'를 요청했지만 반복의 원인은 '사이클 1개 = 리뷰 1개' 구조였습니다. 요청을 그대로 해석하기보다 요청이 나온 배경을 WHY라는 질문으로 접근했습니다." },
              { title: '개념 하나는 화면 하나로 끝나지 않는다', text: '회차 1개 추가가 기존 화면 6건 수정으로 범위가 확장됐습니다. 이후 기획할 때 영향 범위를 먼저 정의하는 것의 중요성을 알게 됐습니다.' },
              { title: '아는 것과 모르는 것을 구분해 질문하기', text: '제품 구조가 복잡해 고객사, 사수와 확인할 일이 많았습니다. 이해한 내용과 모르는 부분을 나눠 서면으로 정리한 뒤 질문하자 싱크가 빨라졌습니다.' },
              { title: "고객사는 기능이 아니라 '그래서 뭘 할 수 있나'를 본다", text: '제안서는 기능 설명이 아니라 무엇이 바뀌는지, 왜 바꾸는지, 그래서 무엇을 할 수 있는지로 구성해야 커뮤니케이션 비용이 줄어듭니다.' },
            ],
          },
        ],
      },
    ],
    takeaways: [
      '이해한 내용을 서면으로 간단히 작성해 공유하는 습관이 싱크를 맞추는 데 효과적입니다.',
      '기존 기능과의 정합성도 고려해야 합니다. 기존 기능들이 만들어진 데에는 모두 이유가 있습니다.',
    ],
  },

  // ───────────────────────────────── Project 02
  {
    slug: 'cms-admin',
    index: '02',
    title: '구독 캘린더 CMS 0→1 기획',
    category: '신규 서비스 운영 어드민 구축',
    summary: '신규 서비스의 운영 어드민을 0부터 설계하고, 운영팀의 반복 입력은 줄이면서 잘못된 일정이 노출되지 않는 구조를 만들었습니다.',
    meta: [
      { label: '소속', value: '링커리어 (Linkareer)' },
      { label: '기간', value: '2025.09 ~ 2026.01' },
      { label: '역할', value: '서비스 기획자 (단독 기획)' },
      { label: '기여도', value: '100%' },
      { label: '결과물', value: '요구사항 정의, IA, Figma 설계, 기획서, 운영 정책서' },
    ],
    keyResults: [
      { from: '750건', value: '15회', label: '일정 개별 등록 수작업을 시트 업로드로 전환', note: '1회 최대 50건' },
      { from: '20번', value: '1번', label: '20개 그룹이 출연하는 같은 일정의 등록 횟수' },
      { value: '5개 팀', label: '운영 정책 등록 시트로 맞춘 협업 기준' },
    ],
    ledger: { label: '일정 등록', from: 750, to: 15, fromText: '750건', toText: '15회', note: '시트 업로드' },
    cover: 'upload-flow',
    sections: [
      {
        id: 'background',
        nav: '배경',
        heading: '서비스는 피벗하는데,\n운영할 시스템이 없었습니다',
        blocks: [
          { type: 'lead', text: '앱테크 서비스에서 구독 캘린더 서비스로 피벗이 예정되어 있었습니다. 웹 기반으로 초기 오픈할 서비스에 전용 운영 시스템이 없었고, 카테고리 구조와 운영 정책 같은 내부 기준도 새로 세워야 했습니다.' },
          { type: 'h3', text: '요구사항 정의부터 Figma 설계, 스펙 명세, 개발팀 협의까지 전 사이클 수행' },
          {
            type: 'list',
            items: [
              '참고할 내부 레퍼런스가 없어 B2B 운영 어드민 서비스에 직접 가입하고 사용하며 구조를 파악, IA 전체를 직접 설계',
              '5개 팀의 협업 기준을 맞추기 위해 운영 정책 등록 시트를 직접 만들어 공유',
              '스프레드시트로 단계별 로드맵을 관리하고 엣지케이스가 생기면 바로 히스토리로 기록',
            ],
          },
        ],
      },
      {
        id: 'problem',
        nav: '문제 정의',
        heading: '캘린더 50개, 일정 15개씩이면\n750건을 손으로 입력해야 했습니다',
        blocks: [
          { type: 'quote', text: '캘린더 1개당 일정 50개면… 이걸 단건으로 하나씩 올려야 하나요?', who: '운영팀 팀원' },
          { type: 'p', text: '1차로 필요한 기능 범위를 모두 기획한 뒤, 2차 개선점을 찾으려고 진행한 운영팀 인터뷰에서 직접 들은 말입니다. 캘린더 하나에 수백 개의 일정이 필요한데 개별 등록 방식으로는 운영 공수가 과도했습니다.' },
          { type: 'diagram', key: 'bulk-math' },
          {
            type: 'list',
            items: [
              '목표 캘린더 50개 기준, 단건 등록 시 최소 750건 수작업',
              '서비스 오픈 전 초기 데이터 셋업이 현실적으로 불가',
              '반복 수작업으로 휴먼 에러가 쌓일 가능성이 높음',
            ],
          },
        ],
      },
      {
        id: 'decision',
        nav: '의사결정',
        heading: '일괄 등록 시스템을 설계하고,\n기술 검증으로 범위를 다시 잡았습니다',
        blocks: [
          {
            type: 'steps',
            items: [
              {
                title: '일괄 등록 방식 결정',
                text: '프론트엔드 개발자와 논의하며 "콘텐츠 대량 업로드 시 CSV, 엑셀 시트를 일괄 작성한 뒤 서버에 올리는 방식이 업계에서 많이 쓰인다"는 레퍼런스를 확보했습니다. 콘텐츠 관리 시스템의 일반적인 패턴을 서비스 운영 구조에 맞게 적용했습니다.',
                outcome: '서버 과부하를 고려해 1번의 일괄 등록은 최대 50건으로 제한',
              },
              {
                title: '일괄 등록 시트 구조 설계',
                text: '마케팅팀, 운영팀이 실제로 쓰던 시트 양식을 직접 요청해 하나씩 열어보며 컬럼 구조와 작성 방식을 파악했습니다. 운영자가 시트를 작성하는 단계에서 바로 오류를 확인할 수 있도록 컬럼마다 유효성 검증 함수를 넣었습니다.',
                outcome: '7개 필수 컬럼 정의',
              },
              {
                title: 'Figma UI 설계 (업로드 모달, 에러 처리 화면)',
                text: '처음에는 수백 건 단위 업로드를 상정했습니다. 기술적 구현 난이도를 고려하지 않은 채 시트와 UI 설계가 일정 부분 완성된 시점에 FE, BE 개발자와 기술 검증을 진행했고, 서버 부하 임계값 기준으로는 50건이 처리 가능하다는 결론이 나왔습니다.',
                outcome: '설계한 UX 흐름 일부 수정, 안내 문구와 에러 케이스 재정의 → 공수 추가 발생',
              },
            ],
          },
          {
            type: 'figure',
            images: [
              { src: '/images/work/cms-upload-sheet.webp', width: 1600, height: 759, alt: '일괄 등록 업로드 양식 시트: 행마다 유효성 검증 결과 성공 또는 실패 표시' },
              { src: '/images/work/cms-upload-spec.webp', width: 1600, height: 897, alt: '일정 등록 페이지 기획서: 엑셀 파일 업로드 모달, 에러 토스트, 저장 완료 토스트 정의' },
            ],
            caption: '일괄 등록 시트(유효성 검증 함수 포함)와 업로드 화면 기획서. 일정 데이터의 제3자 명칭은 블러 처리했습니다.',
          },
          { type: 'h3', text: '같은 일정을 캘린더 수만큼 반복 입력하는 문제' },
          { type: 'p', text: '일괄 등록 시트를 설계하다가 두 번째 반복을 발견했습니다. 대형 시상식처럼 여러 아티스트가 동시에 출연하는 행사는 같은 일정을 캘린더 수만큼 입력해야 했습니다. 20개 그룹이 참여하면 같은 일정을 20번 등록해야 합니다.' },
          { type: 'diagram', key: 'copy-structure', caption: '복사한 일정을 원본과 연동할지, 독립 데이터로 둘지 백엔드팀과 의견이 갈렸습니다' },
          {
            type: 'compare',
            options: [
              { name: '연동 구조', title: '백엔드팀 제안', points: ['복사된 일정을 원본과 동일하게 관리', '원본과 복사본이 같은 데이터로 유지되어 같은 행사 일정 추적 가능', 'A 수정 시 B, C, D 전부 자동 반영'] },
              { name: '독립 구조', title: '기획팀 제안', points: ['복사된 순간부터 별개 일정으로 취급', '아티스트별 무대 시간과 순서가 달라 복사본마다 개별 값이 필요', 'A 수정 시 B, C, D 영향 없음'], chosen: true },
            ],
            verdict: '같은 일정이어도 아티스트별 정보가 달라 복사 직후 개별 수정이 필수입니다. 원본 수정이 전체 복사본을 덮어쓰는 연동 구조는 오반영 리스크가 크다고 판단했고, 수정 엣지케이스를 정리한 보고서로 백엔드팀을 설득해 독립 구조를 확정했습니다.',
          },
          { type: 'h3', text: '복사 기능 UI는 모달로' },
          {
            type: 'list',
            items: [
              '기존 CMS는 캘린더마다 개별 진입해 일정을 등록하는 구조라, 여러 캘린더에 동시 등록하려면 현재 페이지를 벗어나야 했음',
              '운영자가 현재 캘린더 페이지를 벗어나지 않고 바로 복사를 끝낼 수 있도록 모달 구조 채택',
              '핀테크 결제 서비스 등 운영 어드민 레퍼런스를 직접 사용해 보며 구조와 정책 기준 결정',
            ],
          },
          {
            type: 'figure',
            images: [
              { src: '/images/work/cms-copy-spec.webp', width: 1434, height: 806, alt: '일정 복사 모달 기획서: 캘린더 선택 영역, 선택한 일정 목록, 성공 토스트 정의' },
              { src: '/images/work/cms-policy-sheet.webp', width: 1600, height: 642, alt: '운영 정책 및 카테고리 정리 시트: 일정 복사 기능 정책 행 포함' },
            ],
            caption: '일정 복사 모달 기획서와 운영 정책서. 제3자 명칭은 블러 처리했습니다.',
          },
        ],
      },
      {
        id: 'design',
        nav: '설계와 실행',
        heading: '대량 업로드는\n오류가 섞일 수 있는 데이터로 다뤘습니다',
        blocks: [
          { type: 'p', text: '업로드한 일정을 바로 공개하지 않고 임시저장 상태로 생성합니다. 운영자가 검수한 뒤 공개로 전환해 잘못된 일정이 노출되는 것을 막습니다.' },
          { type: 'diagram', key: 'upload-flow', caption: '일괄 등록 6단계와 유효성 검증 규칙' },
        ],
      },
      {
        id: 'result',
        nav: '결과',
        heading: '운영팀의 반복 입력을 줄이고,\n신규 서비스 론칭 일정에 맞췄습니다',
        blocks: [
          {
            type: 'list',
            items: [
              '신규 서비스 론칭 일정에 맞춰 백오피스 구축 완료',
              '일정 750건의 개별 등록 작업을 최대 50건씩 15회 업로드하는 방식으로 전환',
              '복사 기능으로 한 번의 등록만으로 여러 캘린더에 같은 일정을 등록',
            ],
          },
          { type: 'diagram', key: 'copy-result', caption: '같은 행사여도 아티스트별 무대 시간이 달라 복사본은 독립 데이터로 관리 (시간은 예시)' },
          {
            type: 'note',
            title: '한계: 모든 복사본에 공통으로 적용되는 변경은 개별 수정이 필요합니다',
            items: ['독립 구조를 택하면서 연동 구조의 일괄 반영 편의성을 포기했습니다.', '행사 날짜와 장소처럼 모든 복사본에 공통인 변경은 하나씩 수정해야 합니다.'],
            next: '개선 과제: 복사 시 원본 연결 정보를 남겨 공통 필드(날짜, 장소)만 선택 반영할 수 있는 구조로 확장',
          },
        ],
      },
    ],
    takeaways: [
      '기준이 없다면 직접 만들기보다 먼저 사용할 사람에게 물어볼 것. 필요한 것을 모은 뒤 역방향으로 설계하는 것이 생각보다 많이 도움이 됩니다.',
      '초기에 뼈대를 잡는 작업에 공수를 많이 들여야 합니다. 특히 기술 검증을 설계 초기에 함께 해야 하고, 그 결과로 전체 릴리즈 기간을 정해야 합니다.',
    ],
  },

  // ───────────────────────────────── Project 03
  {
    slug: 'review-studio',
    index: '03',
    title: 'AI 기획서 검수 서비스',
    category: 'AI 서비스 기획, 개발, 배포 (1인)',
    summary: '기획서 리뷰가 반복되는 문제에서 출발해, 리뷰 전에 스스로 보완하는 AI 검수 도구를 1인으로 기획하고 설계해 배포했습니다.',
    meta: [
      { label: '구분', value: 'Side Project (1인)' },
      { label: '기간', value: '2026.03 ~ 2026.04' },
      { label: '역할', value: '기획, 개발, 배포 전 과정 1인 수행' },
      { label: '기여도', value: '100%' },
      { label: '결과물', value: 'Claude, Gemini API 연동 기획서 리뷰 웹서비스 배포' },
    ],
    keyResults: [
      { from: '3회', value: '1회', label: '재직 중 GPT Builder 검수 봇으로 줄인 기획 리뷰 사이클', note: '팀 표준 검수 방식으로 정착' },
      { value: '3가지', label: '검수 기준: 논리 흐름 오류, 실현 불가 항목, 보고용 요약 누락' },
      { value: '배포 완료', label: '웹사이트 배포 경험 없이 시작해 GitHub Pages로 실서비스 배포' },
    ],
    ledger: { label: '기획 리뷰', from: 3, to: 1, fromText: '3회', toText: '1회', note: 'GPT Builder 검수 봇' },
    cover: 'review-pipeline',
    coverImage: { src: '/images/work/review-result.webp', width: 1400, height: 1072, alt: 'PM Review Studio 리뷰 결과 화면: 논리 구조 78점, 강점과 보완 필요 항목' },
    link: { label: 'PM Review Studio 열기', href: 'https://eunbin1341-hash.github.io/pm-review-studio/' },
    sections: [
      {
        id: 'background',
        nav: '배경',
        heading: '기획 리뷰가\n평균 3번씩 반복되고 있었습니다',
        blocks: [
          { type: 'lead', text: '링커리어 재직 중 기획 리뷰 사이클이 평균 3회 반복되는 패턴을 발견했습니다. 원인을 찾으려고 개발자, 디자이너, QA를 직접 인터뷰했고 직군마다 체크 포인트가 다르다는 것을 확인했습니다.' },
          { type: 'diagram', key: 'review-pipeline', caption: '기획서 작성 → N번째 검수와 수정 발생 → AI 기반 사전 검수로 해결' },
          {
            type: 'list',
            items: [
              '실제 업무 사이클에서 주요 확인 사항 3가지 파악: 논리 흐름 오류, 실현 불가 항목, 보고용(공유) 요약 누락',
              '세 가지를 혼자서 동시에 잡기 어려움',
              '재직 중 GPT Builder 검수 봇으로 리뷰 3회 → 1회, 팀 표준 검수 방식으로 정착',
              '퇴사 후 누구나 쓸 수 있는 웹 서비스로 확장',
            ],
          },
        ],
      },
      {
        id: 'problem',
        nav: '문제 정의',
        heading: '기획은 할 수 있었지만,\n만들어 본 적은 없었습니다',
        blocks: [
          { type: 'p', text: 'AI를 활용한 첫 서비스 기획이었습니다. 기능을 기획한 경험만 있고 구현 경험은 없었습니다. Claude Code로 기획과 코드 작성을 진행했지만 GitHub와 배포 환경이 낯설었습니다.' },
          {
            type: 'table',
            head: ['진행 사항', '상태'],
            rows: [
              ['기획 및 PRD 작성', '작성 가능'],
              ['웹사이트 배포 및 만들기', '진행 경험 없음'],
            ],
          },
          { type: 'p', text: '웹으로 만들지, 브라우저에 어떻게 배포할지, Gemini나 GPT 같은 AI와 어떤 방식으로 연동할지를 먼저 정하는 것이 중요하다고 판단했습니다.' },
        ],
      },
      {
        id: 'decision',
        nav: '의사결정',
        heading: '고쳐 주는 도구가 아니라,\n고칠 곳을 짚어 주는 도구로 범위를 정했습니다',
        blocks: [
          {
            type: 'steps',
            items: [
              { title: '주변 개발자 인터뷰', text: '인터뷰로 리뷰 반복 원인을 분석해 논리 흐름 오류, 실현 불가 항목, 보고용 요약 누락이라는 3가지 검수 기준을 정의했습니다.' },
              { title: '범위 한정', text: '결과물을 직접 고쳐 주는 기능은 만들지 않고 점수 도출과 수정 필요 부분 표시까지로 범위를 정했습니다. 기획서 작성은 아직 사람의 판단이 필요한 부분이라고 봤습니다.' },
              { title: '만드는 방법', text: '노코드 툴과 외주도 고려했지만 혼자 하는 사이드 프로젝트라 비용을 고려해 Claude Code 기반 바이브 코딩을 선택했습니다.' },
            ],
          },
          { type: 'h3', text: '설계 원칙 4가지' },
          {
            type: 'table',
            head: ['결정', '내용'],
            rows: [
              ['서버를 만들지 않음', '브라우저에서 Claude, Gemini API 키를 연결해 호출. 별도 서버가 없어 기획서가 서비스 쪽에 저장되지 않음'],
              ['데모 모드', '가짜 응답으로 API 키 없이도 전체 화면을 체험 가능'],
              ['결과 활용', '논리 구조, 실현 가능성, 핵심 요약, 개선안 4개 항목 도출. 클립보드 복사와 PDF 저장으로 실제 보고에 활용'],
              ['AI 응답 형식 통일', 'Claude와 Gemini 모두 JSON 4개 항목으로 답하도록 강제해 탭 구조와 1:1로 맞춤'],
            ],
          },
        ],
      },
      {
        id: 'design',
        nav: '설계와 실행',
        heading: 'PRD부터 배포까지,\n단일 HTML 하나로 완성했습니다',
        blocks: [
          {
            type: 'list',
            items: [
              '기획 관련 AI 매니페스트 기반으로 PRD와 와이어프레임 제작',
              'Claude Code로 웹 서비스 개발, 고도화, 배포 진행',
              '서버와 빌드 환경 없이 단일 HTML 파일로 GitHub Pages에 배포하는 구조 완성',
            ],
          },
          {
            type: 'figure',
            images: [{ src: '/images/work/review-prd-map.webp', width: 2000, height: 1218, alt: 'PRD 기능 구조 마인드맵: 기획서 입력, AI 리뷰 생성, 분석 결과 UI, 결과 내보내기, API 키와 데모 모드' }],
            caption: 'PRD 기능 구조: 기획서 입력과 전처리, AI 리뷰 생성, 결과 UI, 내보내기, API 키와 데모 모드',
          },
          {
            type: 'figure',
            images: [
              { src: '/images/work/review-home.webp', width: 1400, height: 1286, alt: 'PM Review Studio 첫 화면: 기획서 텍스트 입력과 파일 업로드' },
              { src: '/images/work/review-result.webp', width: 1400, height: 1072, alt: 'PM Review Studio 리뷰 결과 화면: 논리 구조 점수 78점과 강점, 보완 필요 항목' },
            ],
            caption: '실제 서비스 화면: 기획서 입력과 리뷰 결과(논리 구조, 실현 가능성, 핵심 요약, 개선안 탭)',
          },
        ],
      },
      {
        id: 'result',
        nav: '결과',
        heading: '배포는 끝났고,\n다음은 수정과 재검수의 루프입니다',
        blocks: [
          {
            type: 'list',
            items: [
              '직접 사용하며 설명 오류와 UI 정합성 문제를 발견할 때마다 수정',
              '성공 기준: 기획서 검수에 적용했을 때 수정할 점을 2가지 이상 도출할 수 있는가',
              '기획자 3명이 사용 → "수정할 점을 단계별로 명확히 알려달라"는 피드백을 우선순위별 개선안으로 반영 예정',
            ],
          },
          { type: 'diagram', key: 'review-loop', caption: '수정 완료 체크가 아니라 점수 변화로 개선 효과를 확인. 점수는 설명을 위한 예시입니다.' },
          {
            type: 'note',
            title: '한계: 검수 효과를 아직 수치로 확인하지 못했습니다',
            items: [
              '수정할 점을 찾아 주는 데까지만 검증했고, 실제 리뷰 횟수가 줄었는지는 측정하지 못했습니다.',
              '같은 기획서도 실행할 때마다, 모델(Claude, Gemini)에 따라 점수가 달라질 수 있어 점수만으로 개선 여부를 판단하기 어렵습니다.',
            ],
            next: '개선 과제: 평가 모델과 기준을 고정하고 여러 번 실행한 평균 점수로 비교 → 재검수 루프로 수정 전후 효과 측정',
          },
        ],
      },
    ],
    takeaways: [
      '좋은 서비스를 기획하려면 개발 구조를 이해해야 더 실현 가능한 스펙을 정의할 수 있다는 것을 직접 만들며 체감했습니다.',
      'PRD와 스펙에 Background, Scope & Goal, Feature, Edge case 외에 개발단 확인 필요 사항 섹션을 두는 것의 중요성을 알게 됐습니다.',
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)!;
