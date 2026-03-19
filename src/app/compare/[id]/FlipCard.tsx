"use client";

import { useState } from "react";
import { Zap } from "lucide-react";

interface FlipCardProps {
  boostName: string;
  proteinGrams: number;
  boostExplanation: string;
}

export default function FlipCard({ boostName, proteinGrams, boostExplanation }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="relative w-full cursor-pointer"
      style={{ perspective: "1000px", height: "96px" }}
      onClick={() => setFlipped((f) => !f)}
    >
      <div className={`flip-card-inner w-full h-full${flipped ? " flipped" : ""}`}>

        {/* FRONT */}
        <div
          className="flip-card-face absolute inset-0 rounded-2xl px-4 py-3 flex flex-col justify-between"
          style={{ background: "#1B5E20" }}
        >
          <div className="flex items-center gap-1.5">
            <Zap size={13} className="text-[#A5D6A7] fill-[#A5D6A7]" />
            <p className="text-[#A5D6A7] text-[10px] font-bold tracking-widest uppercase">
              Want even more protein?
            </p>
            <span className="ml-auto text-[#A5D6A7] text-[9px] opacity-60">Tap to flip</span>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-white font-semibold text-sm">{boostName}</p>
            <div className="bg-white/20 rounded-full px-3 py-1 ml-3 flex-shrink-0">
              <p className="text-white font-bold text-sm">+{proteinGrams}g</p>
            </div>
          </div>
        </div>

        {/* BACK */}
        <div
          className="flip-card-face flip-card-back absolute inset-0 rounded-2xl px-4 py-3 flex flex-col justify-between"
          style={{ background: "#1B5E20" }}
        >
          <div className="flex items-center gap-1.5">
            <Zap size={13} className="text-[#A5D6A7] fill-[#A5D6A7]" />
            <p className="text-[#A5D6A7] text-[10px] font-bold tracking-widest uppercase">
              {boostName}
            </p>
            <span className="ml-auto text-[#A5D6A7] text-[9px] opacity-60">Tap to flip</span>
          </div>
          <p className="text-white/90 text-[11px] leading-relaxed line-clamp-3">
            {boostExplanation}
          </p>
        </div>

      </div>
    </div>
  );
}
