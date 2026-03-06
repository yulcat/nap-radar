// Wake Window 데이터 (분 단위)
// 출처: AAP, Harvey Karp, Huckleberry Sleep Guides 기반

export interface WakeWindowRange {
  label: string;
  minMin: number; // 최소 깨어있기 적정 시간 (분)
  maxMin: number; // 최대 깨어있기 적정 시간 (분)
  tip: string;
}

export const WAKE_WINDOWS: Record<number, WakeWindowRange> = {
  // 주차 기반 (4주 = 1개월로 환산)
  0: { label: '신생아 (0~2주)', minMin: 40, maxMin: 60, tip: '아직 너무 작아요. 깨면 바로 재우세요 💕' },
  1: { label: '생후 2~4주', minMin: 45, maxMin: 60, tip: '45~60분이 지나면 슬슬 재울 준비를!' },
  2: { label: '생후 4~8주', minMin: 55, maxMin: 75, tip: '55~75분 뒤 졸린 신호 찾아보세요' },
  3: { label: '생후 2개월', minMin: 60, maxMin: 90, tip: '눈 비비거나 하품 3번이면 재울 때!' },
  4: { label: '생후 3개월', minMin: 75, maxMin: 105, tip: '낮잠 전 조용한 루틴 만들어보세요' },
  5: { label: '생후 4개월', minMin: 90, maxMin: 120, tip: '이제 낮잠 패턴이 잡히기 시작해요' },
};

// 개월수(weeks) → 가장 가까운 키 찾기
export function getWakeWindow(ageWeeks: number): WakeWindowRange {
  const keys = Object.keys(WAKE_WINDOWS).map(Number).sort((a, b) => a - b);
  const closestKey = keys.reduce((prev, curr) =>
    Math.abs(curr - ageWeeks) < Math.abs(prev - ageWeeks) ? curr : prev
  );
  return WAKE_WINDOWS[closestKey];
}

// 경과 시간 → 상태 계산
export interface WakeStatus {
  phase: 'safe' | 'ready' | 'soon' | 'overdue';
  color: string;
  bgColor: string;
  label: string;
  emoji: string;
  percent: number; // 최대값 대비 %
}

export function calcStatus(elapsedMin: number, ww: WakeWindowRange): WakeStatus {
  const percent = Math.min((elapsedMin / ww.maxMin) * 100, 150);
  const remaining = ww.maxMin - elapsedMin;

  if (elapsedMin < ww.minMin * 0.6) {
    return { phase: 'safe', color: '#4ade80', bgColor: '#14532d', label: '잘 놀고 있어요', emoji: '😊', percent };
  } else if (elapsedMin < ww.minMin) {
    return { phase: 'ready', color: '#a3e635', bgColor: '#365314', label: '슬슬 준비해요', emoji: '🥱', percent };
  } else if (elapsedMin <= ww.maxMin) {
    const minLeft = Math.round(remaining);
    return { phase: 'soon', color: '#fbbf24', bgColor: '#451a03', label: `재울 때! (${minLeft}분 이내)`, emoji: '😴', percent };
  } else {
    return { phase: 'overdue', color: '#f87171', bgColor: '#450a0a', label: '지금 당장 재우세요!', emoji: '😭', percent };
  }
}

export const AGE_OPTIONS = [
  { weeks: 0, label: '신생아 (0~2주)' },
  { weeks: 1, label: '2~4주' },
  { weeks: 2, label: '1~2개월' },
  { weeks: 3, label: '2개월' },
  { weeks: 4, label: '3개월' },
  { weeks: 5, label: '4개월+' },
];
