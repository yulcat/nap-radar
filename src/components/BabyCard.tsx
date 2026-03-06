import { useState } from 'react';
import type { BabyState } from '../hooks/useWakeTimer';
import type { WakeStatus } from '../data/wakeWindows';
import { getWakeWindow } from '../data/wakeWindows';
import WakeBar from './WakeBar';
import AgeSelector from './AgeSelector';

interface Props {
  baby: BabyState;
  status: WakeStatus | null;
  elapsed: string;
  onWake: () => void;
  onSleep: () => void;
  onReset: () => void;
  onAgeChange: (weeks: number) => void;
}

export default function BabyCard({
  baby, status, elapsed, onWake, onSleep, onReset, onAgeChange
}: Props) {
  const [showAge, setShowAge] = useState(false);
  const ww = getWakeWindow(baby.ageWeeks);
  const isOverdue = status?.phase === 'overdue';
  const isSoon = status?.phase === 'soon';

  return (
    <div
      className={`rounded-2xl p-5 transition-all duration-500 animate-slide-up ${
        isOverdue
          ? 'bg-red-950 ring-2 ring-red-500 animate-pulse-ring'
          : isSoon
            ? 'bg-amber-950/60 ring-1 ring-amber-500/50'
            : 'bg-white/5 ring-1 ring-white/10'
      }`}
    >
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{baby.emoji}</span>
          <div>
            <div className="font-bold text-lg leading-tight">{baby.name}</div>
            <button
              onClick={() => setShowAge(!showAge)}
              className="text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              {ww.label} ↓
            </button>
          </div>
        </div>

        {/* 상태 뱃지 */}
        {status && (
          <div
            className="px-3 py-1 rounded-full text-sm font-semibold"
            style={{ backgroundColor: status.bgColor, color: status.color }}
          >
            {status.emoji} {status.phase === 'overdue' ? '지금 재워요!' : status.label.split('(')[0].trim()}
          </div>
        )}
        {baby.isAsleep && (
          <div className="px-3 py-1 rounded-full text-sm font-semibold bg-indigo-950 text-indigo-300">
            💤 수면 중
          </div>
        )}
      </div>

      {/* 개월수 선택 */}
      {showAge && (
        <div className="mb-4 animate-slide-up">
          <AgeSelector ageWeeks={baby.ageWeeks} onChange={(w) => { onAgeChange(w); setShowAge(false); }} />
        </div>
      )}

      {/* 타이머 & 바 */}
      {!baby.isAsleep && status && (
        <div className="mb-4">
          {/* 큰 타이머 */}
          <div className="text-center mb-2">
            <div
              className="text-3xl font-mono font-bold tracking-wider"
              style={{ color: status.color }}
            >
              {elapsed}
            </div>
            <div className="text-xs text-white/40 mt-0.5">
              권장: {ww.minMin}~{ww.maxMin}분
            </div>
          </div>

          {/* 진행 바 */}
          <WakeBar percent={status.percent} color={status.color} phase={status.phase} />

          {/* 팁 */}
          {(isSoon || isOverdue) && (
            <div
              className="mt-2 text-xs text-center font-medium"
              style={{ color: status.color }}
            >
              {isOverdue ? '⚠️ 웨이크 윈도우 초과! 과자극 상태일 수 있어요' : ww.tip}
            </div>
          )}
        </div>
      )}

      {baby.isAsleep && (
        <div className="text-center text-white/30 text-sm py-2 mb-4">
          깨어나면 바로 아래 버튼을 눌러주세요 👇
        </div>
      )}

      {/* 버튼 */}
      <div className="flex gap-2">
        {baby.isAsleep ? (
          <button
            onClick={onWake}
            className="flex-1 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-bold text-base transition-all"
          >
            🌞 깼어요!
          </button>
        ) : (
          <>
            <button
              onClick={onSleep}
              className={`flex-1 py-3.5 rounded-xl font-bold text-base transition-all active:scale-95 ${
                isOverdue
                  ? 'bg-red-600 hover:bg-red-500 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white'
              }`}
            >
              💤 재웠어요
            </button>
            <button
              onClick={onReset}
              className="px-4 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white/70 text-sm transition-all active:scale-95"
              title="타이머 리셋"
            >
              🔄
            </button>
          </>
        )}
      </div>

      {/* 수면 상태에서 twin-log 연동 안내 */}
      {baby.isAsleep && (
        <div className="mt-2 text-center">
          <a
            href="http://100.92.91.95:3468"
            className="text-xs text-indigo-400/60 hover:text-indigo-400 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            📊 둥이로그에서 상세 기록 →
          </a>
        </div>
      )}
    </div>
  );
}
