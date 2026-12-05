// 배포 경로(base)가 바뀌어도 링크와 이미지가 깨지지 않도록 모든 내부 경로는 이 함수를 거칩니다.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path: string) => (path.startsWith('http') || path.startsWith('mailto:') || path.startsWith('tel:') ? path : `${base}${path.startsWith('/') ? '' : '/'}${path}`);
