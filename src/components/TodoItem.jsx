import React, { useState } from 'react';
import { Trash2, Pencil, Check, X, Calendar } from 'lucide-react';

const PRIORITY_STYLES = {
  Santai: 'bg-[#88C9A1]/15 text-[#4A8B63]',
  Penting: 'bg-[#F29F67]/15 text-[#D07438]',
  Urgent: 'bg-rose-100 text-rose-600',
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    const trimmed = editText.trim();
    if (trimmed) {
      onEdit(todo.id, trimmed);
    } else {
      setEditText(todo.text);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <div
      className={`group bg-white border border-[#F0E6DC] rounded-2xl p-3.5 flex items-start gap-3 transition-all duration-200 ${
        todo.completed ? 'opacity-70 bg-[#FFFDF9]' : 'hover:border-[#F29F67]/50 shadow-2xs'
      }`}
    >
      {/* Paw-print / soft round checkbox */}
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Tandai belum selesai' : 'Tandai selesai'}
        className={`mt-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all cursor-pointer ${
          todo.completed
            ? 'bg-[#88C9A1] border-[#88C9A1] text-white'
            : 'border-[#F29F67]/60 hover:border-[#F29F67] bg-[#FFFDF9]'
        }`}
      >
        {todo.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              className="flex-1 bg-[#FFFDF9] border border-[#F29F67] rounded-xl px-2.5 py-1 text-sm text-[#3D352E] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleSave}
              className="p-1 text-[#88C9A1] hover:bg-[#88C9A1]/10 rounded-lg cursor-pointer"
              aria-label="Simpan"
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setEditText(todo.text);
                setIsEditing(false);
              }}
              className="p-1 text-[#8C8076] hover:bg-gray-100 rounded-lg cursor-pointer"
              aria-label="Batal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <p
            onDoubleClick={() => setIsEditing(true)}
            className={`text-sm font-medium break-words transition-all ${
              todo.completed ? 'line-through text-[#8C8076]' : 'text-[#3D352E]'
            }`}
          >
            {todo.text}
          </p>
        )}

        {/* Meta tags: priority & deadline */}
        {(todo.priority || todo.deadline) && (
          <div className="flex flex-wrap items-center gap-2 mt-1.5">
            {todo.priority && (
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  PRIORITY_STYLES[todo.priority] || PRIORITY_STYLES.Santai
                }`}
              >
                {todo.priority}
              </span>
            )}
            {todo.deadline && (
              <span className="inline-flex items-center gap-1 text-[11px] text-[#8C8076]">
                <Calendar className="w-3 h-3 text-[#F29F67]" />
                {todo.deadline}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      {!isEditing && (
        <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            aria-label="Edit tugas"
            className="p-1.5 text-[#8C8076] hover:text-[#F29F67] hover:bg-[#F29F67]/10 rounded-xl transition-colors cursor-pointer"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(todo.id)}
            aria-label="Hapus tugas"
            className="p-1.5 text-[#8C8076] hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
