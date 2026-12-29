import { MOTION_WORKS, type MotionWork } from "./motion-works";

// 띄어쓰기, 대소문자, 기호가 달라도 같은 말로 봅니다. ("매치컷" = "매치 컷", "flowfield" = "Flow Field")
const plain = (text: string) => text.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}@%.]/gu, "");

// 같은 기법을 부르는 다른 이름입니다. 왼쪽으로 찾으면 오른쪽 말도 함께 찾습니다.
const ALIASES: Record<string, string> = {
  파티클: "입자", particle: "입자", particles: "입자", 타이포그래피: "타이포", typography: "타이포", transition: "전환", camera: "카메라",
  morph: "모프", morphing: "모프", 모핑: "모프", matchcut: "매치 컷", glitch: "글리치", tunnel: "터널", parallax: "패럴랙스", logo: "로고", glass: "유리", neon: "네온",
  도미노: "연쇄 반응", 슬로모션: "슬로 모션", slowmotion: "슬로 모션", 매치컷: "매치 컷", graphicmatch: "형태 매치 컷", 탑뷰: "top view", 정렬: "놀링", 타임랩스: "타임랩스 조명", timelapse: "타임랩스 조명", 스톱트릭: "바꿔치기 컷", 바꿔치기: "바꿔치기 컷", 의인화: "사물 의인화", personification: "사물 의인화",
};

const names = (work: MotionWork) => [work.title, work.subject, work.kind, work.method, ...work.skills, ...work.tags, ...work.techniques.map(item => item.name)].map(plain);
const INDEX = new Map(MOTION_WORKS.map(work => [work.slug, { names: names(work), summary: plain(`${work.effect} ${work.summary}`) }]));

// 찾는 말이 통째로 들어 있는 작품을 먼저 찾고, 하나도 없으면 낱말이 모두 들어 있는 작품을 찾습니다.
export function searchMotion(works: MotionWork[], query: string): MotionWork[] {
  const whole = plain(query);
  if (!whole) return works;
  const has = (work: MotionWork, word: string) => {
    const entry = INDEX.get(work.slug)!;
    return [word, plain(ALIASES[word] ?? "")].some(item => item !== "" && (entry.names.some(name => name.includes(item)) || entry.summary.includes(item)));
  };
  const exact = works.filter(work => has(work, whole));
  if (exact.length > 0) return exact;
  const words = query.split(/\s+/).map(plain).filter(Boolean);
  return words.length > 1 ? works.filter(work => words.every(word => has(work, word))) : [];
}

// 입력하는 동안 보여 줄 추천 말: 작품 제목과 태그.
export const MOTION_SUGGESTIONS = [...new Set(MOTION_WORKS.flatMap(work => [work.title, ...work.tags]))].sort((a, b) => a.localeCompare(b, "ko"));
