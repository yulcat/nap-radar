import { useState } from 'react';

const SIGNALS = [
  { emoji: '😴', text: '눈 비비기' },
  { emoji: '🥱', text: '하품 (2~3번)' },
  { emoji: '👀', text: '멍한 시선' },
  { emoji: '😮‍💨', text: '칭얼거림' },
  { emoji: '🤏', text: '귀 잡아당기기' },
  { emoji: '😣', text: '찡그리거나 아치형' },
];

export default function WakeGuide() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white/5 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 text-left"
      >
        <span className="text-sm font-medium text-white/70">
          🌙 졸음 신호 알아보기
        </span>
        <span className="text-white/40 text-lg">{open ? '↑' : '↓'}</span>
      </button>

      {open && (
        <div className="px-4 pb-4 animate-slide-up">
          <p className="text-xs text-white/50 mb-3">
            이 신호가 보이면 즉시 수면 루틴으로 들어가세요!
          </p>
          <div className="grid grid-cols-2 gap-2">
            {SIGNALS.map(s => (
              <div key={s.text} className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2">
                <span className="text-lg">{s.emoji}</span>
                <span className="text-xs text-white/70">{s.text}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-yellow-300/60 mt-3">
            ⚠️ 쌍둥이는 한 명이 피곤하면 다른 한 명도 함께 재우는 게 효과적!
          </p>
        </div>
      )}
    </div>
  );
}
