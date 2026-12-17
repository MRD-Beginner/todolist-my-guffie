import React from 'react';

function CatMascot({ mood }) {
  // mood: 'sleepy' (0%), 'working' (1-99%), 'happy' (100%)
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-12 h-12 shrink-0 transition-transform duration-300"
      aria-label={`Kucing sedang ${mood}`}
    >
      {/* Ears */}
      <polygon points="12,26 16,8 28,18" fill="#F29F67" />
      <polygon points="52,26 48,8 36,18" fill="#F29F67" />
      <polygon points="15,23 18,12 25,19" fill="#FAD2B4" />
      <polygon points="49,23 46,12 39,19" fill="#FAD2B4" />

      {/* Head */}
      <ellipse cx="32" cy="36" rx="22" ry="19" fill="#F29F67" />

      {/* Cheeks */}
      <ellipse cx="18" cy="40" rx="3.5" ry="2" fill="#FAD2B4" opacity="0.8" />
      <ellipse cx="46" cy="40" rx="3.5" ry="2" fill="#FAD2B4" opacity="0.8" />

      {/* Eyes based on mood */}
      {mood === 'sleepy' && (
        <>
          <path d="M20 34 Q23 37 26 34" stroke="#3D352E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M38 34 Q41 37 44 34" stroke="#3D352E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>
      )}
      {mood === 'working' && (
        <>
          <circle cx="23" cy="34" r="2.8" fill="#3D352E" />
          <circle cx="41" cy="34" r="2.8" fill="#3D352E" />
          <circle cx="24" cy="33" r="0.9" fill="#FFFFFF" />
          <circle cx="42" cy="33" r="0.9" fill="#FFFFFF" />
        </>
      )}
      {mood === 'happy' && (
        <>
          <path d="M20 35 Q23 31 26 35" stroke="#3D352E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M38 35 Q41 31 44 35" stroke="#3D352E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      )}

      {/* Nose & Mouth */}
      <polygon points="30,39 34,39 32,41.5" fill="#3D352E" />
      <path d="M28 43 Q30 45 32 42.5 Q34 45 36 43" stroke="#3D352E" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Whiskers */}
      <line x1="8" y1="36" x2="15" y2="37" stroke="#3D352E" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <line x1="8" y1="41" x2="15" y2="40" stroke="#3D352E" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <line x1="56" y1="36" x2="49" y2="37" stroke="#3D352E" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <line x1="56" y1="41" x2="49" y2="40" stroke="#3D352E" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export default function Header({ totalCount, completedCount }) {
  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  let mood = 'sleepy';
  let statusText = 'Santai dulu, belum ada yang dicentang.';
  if (totalCount > 0 && percentage === 100) {
    mood = 'happy';
    statusText = 'Mantap! Semua tugas beres, dapat jatah whiskas.';
  } else if (percentage > 0) {
    mood = 'working';
    statusText = `Semangat! ${completedCount} dari ${totalCount} tugas selesai.`;
  }

  return (
    <header className="bg-white border border-[#F0E6DC] rounded-3xl p-5 shadow-xs mb-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#3D352E] flex items-center gap-2">
            MeowDo <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#F29F67]/15 text-[#F29F67]">PWA</span>
          </h1>
          <p className="text-sm text-[#8C8076] mt-0.5">{statusText}</p>
        </div>
        <CatMascot mood={mood} />
      </div>

      {/* Progress Bar Mood Kucing */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-semibold text-[#8C8076]">
          <span>Mood Progres Harian</span>
          <span className={percentage === 100 && totalCount > 0 ? 'text-[#88C9A1] font-bold' : 'text-[#F29F67]'}>
            {percentage}%
          </span>
        </div>
        <div className="w-full h-2.5 bg-[#FFFDF9] border border-[#F0E6DC] rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ease-out ${
              percentage === 100 && totalCount > 0 ? 'bg-[#88C9A1]' : 'bg-[#F29F67]'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </header>
  );
}
