import clsx from 'clsx';

type StatsBarProps = {
  activeCount: number;
  completedCount: number;
  total: number;
};

export default function StatsBar({ activeCount, completedCount, total }: StatsBarProps) {
  const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  return (
    <div className="mb-6 bg-[#1e1e2e] rounded-2xl p-4 border border-[#3f3f5a]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{total}</div>
            <div className="text-xs text-[#9090aa] uppercase tracking-wider">Total</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-indigo-400">{activeCount}</div>
            <div className="text-xs text-[#9090aa] uppercase tracking-wider">Active</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">{completedCount}</div>
            <div className="text-xs text-[#9090aa] uppercase tracking-wider">Done</div>
          </div>
        </div>
        <div className="text-right">
          <div className={clsx('text-2xl font-bold', percent === 100 ? 'text-emerald-400' : 'text-indigo-400')}>
            {percent}%
          </div>
          <div className="text-xs text-[#9090aa] uppercase tracking-wider">Complete</div>
        </div>
      </div>
      <div className="w-full h-2 bg-[#2a2a3e] rounded-full overflow-hidden">
        <div
          className={clsx(
            'h-full rounded-full transition-all duration-500',
            percent === 100 ? 'bg-emerald-500' : 'bg-indigo-500'
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
