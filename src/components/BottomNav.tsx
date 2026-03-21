"use client";

import { Home, RefreshCcw, User } from "lucide-react";
import { useState } from "react";

type Tab = "home" | "swaps" | "profile";

interface BottomNavProps {
  active: Tab;
  onTabChange: (tab: Tab) => void;
}

export default function BottomNav({ active, onTabChange }: BottomNavProps) {
  const [toast, setToast] = useState(false);

  const tabs: { id: Tab; icon: React.ReactNode; label: string; comingSoon?: boolean }[] = [
    { id: "home", icon: <Home size={20} />, label: "HOME" },
    { id: "swaps", icon: <RefreshCcw size={20} />, label: "MY SWAPS", comingSoon: true },
    { id: "profile", icon: <User size={20} />, label: "PROFILE", comingSoon: true },
  ];

  const handleClick = (tab: (typeof tabs)[0]) => {
    if (tab.comingSoon) {
      setToast(true);
      setTimeout(() => setToast(false), 2000);
    } else {
      onTabChange(tab.id);
    }
  };

  return (
    <>
      {/* Coming Soon Toast */}
      <div
        className={`fixed bottom-24 left-1/2 -translate-x-1/2 bg-[#1B5E20] text-white text-xs font-medium px-4 py-2 rounded-full shadow-lg transition-all duration-300 ${
          toast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        Coming soon ✨
      </div>

      <nav className="flex items-center justify-around px-4 py-3 bg-white border-t border-[#E8F5E9]">
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleClick(tab)}
              className={`flex flex-col items-center gap-1 min-w-[64px] ${tab.comingSoon ? "opacity-50" : ""}`}
            >
              {isActive ? (
                <div className="flex items-center gap-1.5 bg-[#1B5E20] text-white px-4 py-2 rounded-full">
                  {tab.icon}
                  <span className="text-xs font-semibold tracking-wide">{tab.label}</span>
                </div>
              ) : (
                <div className="relative flex flex-col items-center gap-1">
                  <span className="text-[#9CB99C]">{tab.icon}</span>
                  <span className="text-[9px] font-medium text-[#9CB99C] tracking-wide">{tab.label}</span>
                  {tab.comingSoon && (
                    <span className="absolute -top-1 -right-3 text-[8px] font-semibold text-white bg-[#1B5E20] px-1 py-0.5 rounded-full leading-none">
                      Soon
                    </span>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
}
