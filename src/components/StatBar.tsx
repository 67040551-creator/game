interface StatBarProps {
  label: string;
  value: number;
  barColor: string;
  critical?: boolean;
  note?: string;
}

export function StatBar({label, value, barColor, critical, note}: StatBarProps) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const statusText = critical
    ? 'วิกฤต'
    : pct >= 75
      ? 'ดีมาก'
      : pct >= 45
        ? 'ปานกลาง'
        : 'ต่ำ';

  return (
    <div className="space-y-1">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 font-semibold text-[#211c17]">
          <span>{label}</span>
          {note && <span className="font-normal text-[#615547]">· {note}</span>}
        </div>
        <div className="flex items-center gap-1.5 font-num">
          <span className={critical ? 'text-[#b53e32] font-semibold' : 'text-[#615547]'}>
            {statusText}
          </span>
          <span className="font-semibold text-[#211c17] w-7 text-right">{pct}</span>
        </div>
      </div>
      <div className="w-full h-3 bg-[#e2d8c5] border-2 border-[#211c17] overflow-hidden">
        <div
          className="h-full transition-transform duration-200 origin-left"
          style={{
            width: '100%',
            transform: `scaleX(${pct / 100})`,
            backgroundColor: critical ? '#c84b3e' : barColor,
          }}
        />
      </div>
    </div>
  );
}
