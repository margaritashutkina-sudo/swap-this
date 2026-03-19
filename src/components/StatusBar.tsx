// Fake status bar — shown only on desktop where the phone chrome is decorative.
// Hidden on real mobile devices (they have their own system status bar).

export default function StatusBar() {
  return (
    <div className="hidden md:flex items-center justify-between px-7 pt-4 pb-1 flex-shrink-0">
      <span className="text-[#1A3A1A] text-sm font-semibold">9:41</span>
      <div className="flex items-center gap-1.5">
        <svg width="16" height="12" viewBox="0 0 16 12" fill="#1A3A1A">
          <rect x="0" y="4" width="3" height="8" rx="0.5" />
          <rect x="4.5" y="2.5" width="3" height="9.5" rx="0.5" />
          <rect x="9" y="0.5" width="3" height="11.5" rx="0.5" />
          <rect x="13.5" y="0" width="2.5" height="12" rx="0.5" opacity="0.3" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="#1A3A1A">
          <path d="M8 2.5 C4.5 2.5 1.5 5 0 8.5 L2 10 C3.2 7.2 5.4 5.5 8 5.5 C10.6 5.5 12.8 7.2 14 10 L16 8.5 C14.5 5 11.5 2.5 8 2.5Z" />
          <circle cx="8" cy="11" r="1.5" />
        </svg>
        <div className="flex items-center gap-0.5">
          <div className="w-5 h-2.5 border border-[#1A3A1A] rounded-sm relative flex items-center pl-0.5">
            <div className="h-1.5 w-3 bg-[#1A3A1A] rounded-sm" />
          </div>
          <div className="w-0.5 h-1.5 bg-[#1A3A1A] rounded-r-sm" />
        </div>
      </div>
    </div>
  );
}
