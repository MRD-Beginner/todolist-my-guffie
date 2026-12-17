import React from 'react';
import { Search, X } from 'lucide-react';

const TABS = [
  { id: 'all', label: 'Semua' },
  { id: 'active', label: 'Aktif' },
  { id: 'completed', label: 'Selesai' },
];

const PRIORITIES = ['Semua', 'Santai', 'Penting', 'Urgent'];

export default function FilterTabs({
  filter,
  onFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  searchQuery,
  onSearchChange,
  hasCompleted,
  onClearCompleted,
}) {
  return (
    <div className="space-y-3 mb-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#8C8076] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari tugas..."
          className="w-full bg-white border border-[#F0E6DC] rounded-2xl pl-10 pr-9 py-2.5 text-sm text-[#3D352E] placeholder-[#8C8076]/70 focus:outline-none focus:border-[#F29F67] transition-colors"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Hapus pencarian"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#8C8076] hover:text-[#3D352E] rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Status Tabs & Clear Completed */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 bg-white border border-[#F0E6DC] p-1 rounded-2xl">
          {TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onFilterChange(tab.id)}
                className={`text-xs font-bold px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                  active
                    ? 'bg-[#F29F67] text-white shadow-2xs'
                    : 'text-[#8C8076] hover:text-[#3D352E]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {hasCompleted && (
          <button
            type="button"
            onClick={onClearCompleted}
            className="text-xs font-semibold text-[#8C8076] hover:text-rose-500 px-2.5 py-1.5 rounded-xl hover:bg-rose-50 transition-colors cursor-pointer"
          >
            Bersihkan yang Selesai
          </button>
        )}
      </div>

      {/* Priority Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
        {PRIORITIES.map((p) => {
          const active = priorityFilter === p;
          return (
            <button
              key={p}
              type="button"
              onClick={() => onPriorityFilterChange(p)}
              className={`text-xs font-semibold px-3 py-1 rounded-full border transition-all cursor-pointer shrink-0 ${
                active
                  ? 'bg-[#3D352E] text-white border-[#3D352E]'
                  : 'bg-white text-[#8C8076] border-[#F0E6DC] hover:border-[#F29F67]/50'
              }`}
            >
              {p === 'Semua' ? 'Semua Prioritas' : p}
            </button>
          );
        })}
      </div>
    </div>
  );
}
