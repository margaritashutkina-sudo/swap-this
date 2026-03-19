"use client";

import { Home, RefreshCcw, User } from "lucide-react";

type Tab = "home" | "swaps" | "profile";

interface BottomNavProps {
  active: Tab;
  onTabChange: (tab: Tab) => void;
}

export default function BottomNav({ active, onTabChange }: BottomNavProps) {
  const tabs: { id: Tab; icon: React.ReactNode; label: string }[] = [
    { id: "home", icon: <Home size={20} />, label: "HOME" },
    { id: "swaps", icon: <RefreshCcw size={20} />, label: "MY SWAPS" },
    { id: "profile", icon: <User size={20} />, label: "PROFILE" },
  ];

  return (
    <nav className="flex items-center justify-around px-4 py-3 bg-white border-t border-[#E8F5E9]">
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex flex-col items-center gap-1 min-w-[64px]"
          >
            {isActive ? (
              <div className="flex items-center gap-1.5 bg-[#1B5E20] text-white px-4 py-2 rounded-full">
                {tab.icon}
                <span className="text-xs font-semibold tracking-wide">{tab.label}</span>
              </div>
            ) : (
              <>
                <span className="text-[#9CB99C]">{tab.icon}</span>
                <span className="text-[9px] font-medium text-[#9CB99C] tracking-wide">{tab.label}</span>
              </>
            )}
          </button>
        );
      })}
    </nav>
  );
}
