import { useEffect } from 'react';
import Stars from './components/Stars';
import BabyCard from './components/BabyCard';
import WakeGuide from './components/WakeGuide';
import { useWakeTimer } from './hooks/useWakeTimer';

export default function App() {
  const {
    babies, setWake, setSleep, setAge, resetWake,
    getStatus, formatElapsed
  } = useWakeTimer();

  // Screen Wake Lock
  useEffect(() => {
    let wakeLock: WakeLockSentinel | null = null;
    const acquire = async () => {
      try {
        if ('wakeLock' in navigator) {
          wakeLock = await (navigator as any).wakeLock.request('screen');
        }
      } catch {}
    };
    acquire();
    const onVisible = () => { if (document.visibilityState === 'visible') acquire(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      wakeLock?.release();
    };
  }, []);

  const anyOverdue = babies.some(b => getStatus(b)?.phase === 'overdue');
  const anySoon = !anyOverdue && babies.some(b => getStatus(b)?.phase === 'soon');

  return (
    <div className="min-h-dvh relative">
      <Stars />

      {/* 배경 그라디언트 */}
      <div
        className="fixed inset-0 pointer-events-none transition-colors duration-1000"
        style={{
          background: anyOverdue
            ? 'radial-gradient(ellipse at top, #450a0a 0%, #0f0e1a 60%)'
            : anySoon
              ? 'radial-gradient(ellipse at top, #2d1b00 0%, #0f0e1a 60%)'
              : 'radial-gradient(ellipse at top, #1e1b4b 0%, #0f0e1a 60%)',
        }}
      />

      <div className="relative z-10 max-w-md mx-auto px-4 py-6 pb-10">
        {/* 헤더 */}
        <div className="text-center mb-6">
          <div className="text-4xl mb-1">🌙</div>
          <h1 className="text-xl font-bold text-white">낮잠 레이더</h1>
          <p className="text-xs text-white/40 mt-1">신생아 웨이크 윈도우 타이머</p>
        </div>

        {/* 전체 경고 배너 */}
        {anyOverdue && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-red-900/70 border border-red-500/50 text-center animate-pulse-ring">
            <div className="text-base font-bold text-red-300">
              ⚠️ 지금 재워야 해요!
            </div>
            <div className="text-xs text-red-400/80 mt-0.5">
              웨이크 윈도우 초과 시 과자극으로 더 재우기 힘들어져요
            </div>
          </div>
        )}

        {anySoon && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-amber-900/50 border border-amber-500/30 text-center">
            <div className="text-sm font-medium text-amber-300">
              😴 슬슬 재울 준비를 해요
            </div>
          </div>
        )}

        {/* 아기 카드 */}
        <div className="flex flex-col gap-4">
          {babies.map(baby => (
            <BabyCard
              key={baby.id}
              baby={baby}
              status={getStatus(baby)}
              elapsed={formatElapsed(baby)}
              onWake={() => setWake(baby.id)}
              onSleep={() => setSleep(baby.id)}
              onReset={() => resetWake(baby.id)}
              onAgeChange={(w) => setAge(baby.id, w)}
            />
          ))}
        </div>

        {/* 동시 수면 팁 */}
        {babies.every(b => b.isAsleep) && (
          <div className="mt-4 text-center">
            <div className="text-3xl mb-2">💤</div>
            <div className="text-sm text-white/50">둘 다 자고 있어요</div>
            <div className="text-xs text-indigo-400/70 mt-1">지금 부모님도 쉬세요! 🌟</div>
          </div>
        )}

        {babies.every(b => !b.isAsleep) && (
          <div className="mt-3 px-4 py-2.5 rounded-xl bg-white/5 text-center">
            <div className="text-xs text-yellow-300/70">
              💡 쌍둥이 꿀팁: 두 아기 동시에 재우면 부모 수면 시간이 2배!
            </div>
          </div>
        )}

        {/* 졸음 신호 가이드 */}
        <div className="mt-4">
          <WakeGuide />
        </div>

        {/* 푸터 */}
        <div className="mt-6 text-center text-xs text-white/20">
          <div>낮잠 레이더 🌙 아둥이 &amp; 바둥이를 위해</div>
          <div className="mt-1">Screen Wake Lock 활성 중 — 화면이 꺼지지 않아요</div>
        </div>
      </div>
    </div>
  );
}
