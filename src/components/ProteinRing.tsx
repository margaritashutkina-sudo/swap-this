"use client";

import { useProtein } from "@/context/ProteinContext";

export default function ProteinRing() {
  const { percentage, goal } = useProtein();

  const radius = 22;
  const stroke = 3.5;
  const normalizedRadius = radius - stroke / 2;
  const circumference = 2 * Math.PI * normalizedRadius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-16 h-16">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 44 44"
          className="-rotate-90"
          style={{ transition: "all 0.5s ease" }}
        >
          {/* Background track */}
          <circle
            cx="22"
            cy="22"
            r={normalizedRadius}
            fill="none"
            stroke="#C8E6C9"
            strokeWidth={stroke}
          />
          {/* Progress arc */}
          <circle
            cx="22"
            cy="22"
            r={normalizedRadius}
            fill="none"
            stroke="#1B5E20"
            strokeWidth={stroke}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(0.4, 0, 0.2, 1)" }}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[11px] font-bold leading-none" style={{ color: "#1B5E20" }}>
            {percentage}%
          </span>
        </div>
      </div>
      <span className="text-[9px] mt-0.5" style={{ color: "#5C7A5C" }}>
        of {goal}g
      </span>
      <span className="text-[9px]" style={{ color: "#5C7A5C" }}>
        Daily Goal
      </span>
    </div>
  );
}
