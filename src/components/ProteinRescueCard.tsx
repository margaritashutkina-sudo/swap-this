"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getBoostEmoji } from "@/lib/food-emoji";

interface ProteinRescueCardProps {
  id: number;
  proteinBoost: string;
  proteinGrams: number;
}

export default function ProteinRescueCard({ id, proteinBoost, proteinGrams }: ProteinRescueCardProps) {
  return (
    <Link
      href={`/compare/${id}`}
      className="flex items-center gap-3 w-full bg-white rounded-2xl px-4 py-3 shadow-sm hover:shadow-md hover:bg-[#FAFFFE] transition-all active:scale-[0.99]"
    >
      <div className="w-12 h-12 rounded-full bg-[#EDF4EB] flex items-center justify-center text-2xl flex-shrink-0 border-2 border-[#C8E6C9]">
        {getBoostEmoji(proteinBoost)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[#1A3A1A] font-semibold text-sm leading-tight truncate">
          {proteinBoost}
        </p>
        <p className="text-[#1B5E20] text-xs font-medium mt-0.5">
          +{proteinGrams}g Protein
        </p>
      </div>
      <ChevronRight size={16} className="text-[#9CB99C] flex-shrink-0" />
    </Link>
  );
}
