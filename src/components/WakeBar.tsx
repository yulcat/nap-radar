interface Props {
  percent: number; // 0~150
  color: string;
  phase: string;
}

export default function WakeBar({ percent, color, phase }: Props) {
  const width = Math.min(percent, 100);
  const overflow = Math.max(percent - 100, 0);

  return (
    <div className="relative h-3 rounded-full bg-white/10 overflow-hidden">
      {/* 기본 바 */}
      <div
        className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000"
        style={{
          width: `${width}%`,
          backgroundColor: color,
          opacity: phase === 'overdue' ? 1 : 0.9,
        }}
      />
      {/* 초과 바 (오버레이 효과) */}
      {overflow > 0 && (
        <div
          className="absolute inset-y-0 right-0 rounded-full animate-alert-flash"
          style={{ width: `${Math.min(overflow * 2, 100)}%` }}
        />
      )}
      {/* 마커: 최소 wake window */}
      <div
        className="absolute inset-y-0 w-0.5 bg-white/30"
        style={{ left: '40%' }}
        title="권장 최소 시간"
      />
      {/* 마커: 최대 wake window */}
      <div
        className="absolute inset-y-0 w-0.5 bg-white/50"
        style={{ left: '100%', transform: 'translateX(-1px)' }}
        title="권장 최대 시간"
      />
    </div>
  );
}
