import { useState } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';
import { Todo } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

const PRIORITY_STYLES = {
  low: 'border-l-4 border-l-emerald-500',
  medium: 'border-l-4 border-l-amber-500',
  high: 'border-l-4 border-l-rose-500',
};

const PRIORITY_BADGE = {
  low: 'bg-emerald-500/10 text-emerald-400',
  medium: 'bg-amber-500/10 text-amber-400',
  high: 'bg-rose-500/10 text-rose-400',
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleEditSave() {
    if (editText.trim()) {
      onEdit(todo.id, editText);
    }
    setEditing(false);
  }

  function handleEditCancel() {
    setEditText(todo.text);
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleEditSave();
    if (e.key === 'Escape') handleEditCancel();
  }

  return (
    <li
      className={clsx(
        'group flex items-center gap-3 bg-[#1e1e2e] rounded-xl px-4 py-3 border border-[#3f3f5a] hover:border-[#5f5f8a] transition-all duration-200',
        PRIORITY_STYLES[todo.priority],
        todo.completed && 'opacity-60'
      )}
    >
      <button
        onClick={() => onToggle(todo.id)}
        className={clsx(
          'flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors',
          todo.completed
            ? 'bg-indigo-500 border-indigo-500'
            : 'border-[#6060a0] hover:border-indigo-400'
        )}
      >
        {todo.completed && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
      </button>

      <div className="flex-1 min-w-0">
        {editing ? (
          <input
            autoFocus
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full bg-[#2a2a3e] border border-indigo-500 rounded-lg px-2 py-1 text-sm text-white outline-none"
          />
        ) : (
          <span
            className={clsx(
              'text-sm text-white block truncate',
              todo.completed && 'line-through text-[#9090aa]'
            )}
          >
            {todo.text}
          </span>
        )}
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-[#9090aa] capitalize">{todo.category}</span>
          <span
            className={clsx(
              'text-xs px-1.5 py-0.5 rounded-md font-medium capitalize',
              PRIORITY_BADGE[todo.priority]
            )}
          >
            {todo.priority}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {editing ? (
          <>
            <button
              onClick={handleEditSave}
              className="w-7 h-7 rounded-lg bg-indigo-500 hover:bg-indigo-600 flex items-center justify-center transition-colors"
            >
              <Check className="w-3 h-3 text-white" />
            </button>
            <button
              onClick={handleEditCancel}
              className="w-7 h-7 rounded-lg bg-[#2a2a3e] hover:bg-[#313145] flex items-center justify-center transition-colors"
            >
              <X className="w-3 h-3 text-[#9090aa]" />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setEditing(true)}
              className="w-7 h-7 rounded-lg hover:bg-[#2a2a3e] flex items-center justify-center transition-colors"
            >
              <Pencil className="w-3 h-3 text-[#9090aa] hover:text-white" />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="w-7 h-7 rounded-lg hover:bg-rose-500/20 flex items-center justify-center transition-colors"
            >
              <Trash2 className="w-3 h-3 text-[#9090aa] hover:text-rose-400" />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
