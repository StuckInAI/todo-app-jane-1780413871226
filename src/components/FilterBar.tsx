import { Search, Trash2 } from 'lucide-react';
import clsx from 'clsx';
import { Filter } from '@/types';

type FilterBarProps = {
  filter: Filter;
  setFilter: (f: Filter) => void;
  search: string;
  setSearch: (s: string) => void;
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
  onClearCompleted: () => void;
  completedCount: number;
};

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function FilterBar({
  filter,
  setFilter,
  search,
  setSearch,
  categories,
  selectedCategory,
  setSelectedCategory,
  onClearCompleted,
  completedCount,
}: FilterBarProps) {
  return (
    <div className="mb-4 space-y-3">
      <div className="flex items-center gap-2 bg-[#1e1e2e] border border-[#3f3f5a] rounded-xl px-3 py-2">
        <Search className="w-4 h-4 text-[#9090aa] flex-shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search todos…"
          className="flex-1 bg-transparent text-white placeholder-[#9090aa] outline-none text-sm"
        />
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex bg-[#1e1e2e] border border-[#3f3f5a] rounded-xl p-1 gap-1">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={clsx(
                'px-3 py-1 rounded-lg text-sm font-medium transition-colors',
                filter === f.value
                  ? 'bg-indigo-500 text-white'
                  : 'text-[#9090aa] hover:text-white'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {categories.length > 1 && (
          <div className="flex gap-1 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={clsx(
                  'px-3 py-1 rounded-lg text-xs font-medium border transition-colors capitalize',
                  selectedCategory === cat
                    ? 'bg-[#313145] border-indigo-500 text-white'
                    : 'bg-transparent border-[#3f3f5a] text-[#9090aa] hover:border-[#6060a0]'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="ml-auto flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 transition-colors px-2 py-1"
          >
            <Trash2 className="w-3 h-3" />
            Clear {completedCount} done
          </button>
        )}
      </div>
    </div>
  );
}
