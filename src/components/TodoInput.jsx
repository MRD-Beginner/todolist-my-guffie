import React, { useState } from 'react';
import { Plus, Calendar, X } from 'lucide-react';

const PRIORITIES = [
  { label: 'Santai', color: 'bg-[#88C9A1]/15 text-[#4A8B63] border-[#88C9A1]/30' },
  { label: 'Penting', color: 'bg-[#F29F67]/15 text-[#D07438] border-[#F29F67]/30' },
  { label: 'Urgent', color: 'bg-rose-100 text-rose-600 border-rose-200' },
];

const getTodayDate = () => new Date().toISOString().split('T')[0];

export default function TodoInput({ onAdd }) {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState('');
  const [deadline, setDeadline] = useState(getTodayDate());
  const [priority, setPriority] = useState('Santai');

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd({ text: trimmed, priority, deadline });
    setText('');
    setDeadline(getTodayDate());
    setPriority('Santai');
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Action Button (Bottom-Right) */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Tambah tugas baru"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#F29F67] hover:bg-[#e88e52] active:scale-95 text-white shadow-lg flex items-center justify-center transition-all cursor-pointer"
      >
        <Plus className="w-7 h-7" />
      </button>

      {/* Modal Input Tugas */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#3D352E]/40 backdrop-blur-[2px] p-4"
          onClick={handleClose}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white border border-[#F0E6DC] rounded-3xl p-5 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#3D352E]">
                Tambah Tugas Baru
              </h2>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Tutup modal"
                className="p-1.5 text-[#8C8076] hover:text-[#3D352E] hover:bg-[#FFFDF9] rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#8C8076]">
                Nama Task
              </label>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Mau ngapain hari ini, Meow?"
                autoFocus
                required
                className="w-full bg-[#FFFDF9] border border-[#F0E6DC] rounded-2xl px-4 py-2.5 text-sm text-[#3D352E] placeholder-[#8C8076]/70 focus:outline-none focus:border-[#F29F67] transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#8C8076]">
                Deadlinenya Kapan?
              </label>
              <div className="flex items-center gap-2 bg-[#FFFDF9] border border-[#F0E6DC] rounded-2xl px-3.5 py-2.5">
                <Calendar className="w-4 h-4 text-[#F29F67] shrink-0" />
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  required
                  className="flex-1 bg-transparent text-sm font-semibold text-[#3D352E] focus:outline-none cursor-pointer"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#8C8076]">
                Prioritas
              </label>
              <div className="flex items-center gap-1.5">
                {PRIORITIES.map((p) => {
                  const active = priority === p.label;
                  return (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setPriority(p.label)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                        active
                          ? `${p.color} ring-1 ring-offset-1 ring-[#F29F67]/40`
                          : 'bg-[#FFFDF9] text-[#8C8076] border-[#F0E6DC] hover:border-[#F29F67]/50'
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#F29F67] hover:bg-[#e88e52] active:scale-[0.99] text-white font-bold text-sm py-3 rounded-2xl transition-all shadow-xs cursor-pointer"
            >
              Simpan Tugas
            </button>
          </form>
        </div>
      )}
    </>
  );
}
