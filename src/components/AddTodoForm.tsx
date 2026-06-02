import { useState } from 'react';
import { Plus, ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import { Priority } from '@/types';

type AddTodoFormProps = {
  onAdd: (text: string, priority: Priority, category: string) => void;
};

const PRIORITIES: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'text-emerald-400' },
  { value: 'medium', label: 'Medium', color: 'text-amber-400' },
  { value: 'high', label: 'High', color: 'text-rose-400' },
];

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState('');
  const [expanded, setExpanded] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority, category);
    setText('');
    setCategory('');
    setPriority('medium');
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="bg-[#1e1e2e] rounded-2xl border border-[#3f3f5a] overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a new todo…"
            className="flex-1 bg-transparent text-white placeholder-[#9090aa] outline-none text-base"
          />
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="text-[#9090aa] hover:text-white transition-colors p-1"
            title="More options"
          >
            <ChevronDown
              className={clsx('w-4 h-4 transition-transform duration-200', expanded && 'rotate-180')}
            />
          </button>
          <button
            type="submit"
            disabled={!text.trim()}
            className="w-8 h-8 rounded-lg bg-indigo-500 hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
          >
            <Plus className="w-4 h-4 text-white" />
          </button>
        </div>

        {expanded && (
          <div className="border-t border-[#3f3f5a] px-4 py-3 flex flex-wrap gap-4">
            <div>
              <label className="text-xs text-[#9090aa] uppercase tracking-wider block mb-1">Priority</label>
              <div className="flex gap-2">
                {PRIORITIES.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setPriority(p.value)}
                    className={clsx(
                      'px-3 py-1 rounded-lg text-sm font-medium border transition-colors',
                      priority === p.value
                        ? 'bg-[#313145] border-indigo-500 text-white'
                        : 'bg-transparent border-[#3f3f5a] text-[#9090aa] hover:border-[#6060a0]'
                    )}
                  >
                    <span className={p.color}>{p.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 min-w-[140px]">
              <label className="text-xs text-[#9090aa] uppercase tracking-wider block mb-1">Category</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Work, Personal…"
                className="w-full bg-[#2a2a3e] border border-[#3f3f5a] rounded-lg px-3 py-1 text-sm text-white placeholder-[#9090aa] outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
