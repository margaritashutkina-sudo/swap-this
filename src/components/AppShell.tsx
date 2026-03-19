// Responsive layout shell used by every screen.
// Mobile  → true full-screen, no chrome, bg matches app
// Desktop → centered 450px column with soft phone-card shadow

import { ReactNode } from "react";

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#EDF4EB] md:bg-[#D0E8CC] md:flex md:items-center md:justify-center md:py-10">
      <div className="flex flex-col w-full bg-[#EDF4EB] min-h-screen md:min-h-0 md:max-w-[450px] md:h-[844px] md:rounded-[44px] md:overflow-hidden md:shadow-[0_32px_80px_rgba(0,0,0,0.28)]">
        {children}
      </div>
    </div>
  );
}
