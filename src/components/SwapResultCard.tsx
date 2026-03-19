"use client";

import Link from "next/link";
import { Zap, ChevronRight } from "lucide-react";

export interface SwapItem {
  id: number;
  category: string;
  craving: string;
  swap: string;
  swap_explanation: string;
  protein_boost: string;
  protein_grams: number;
  why: string;
}

export default function SwapResultCard({ item }: { item: SwapItem }) {
  return (
    <Link
      href={`/compare/${item.id}`}
      className="block bg-white rounded-2xl shadow-sm border border-[#E8F5E9] hover:shadow-md hover:border-[#C8E6C9] transition-all active:scale-[0.99] overflow-hidden"
    >
      {/* ── Craving header — the prominent "what you're giving up" ── */}
      <div className="px-4 pt-4 pb-3 border-b border-[#F0F7EE] flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-widest text-[#9CB99C] uppercase mb-1">
            You&rsquo;re craving
          </p>
          <h3 className="text-[#1A3A1A] font-bold text-xl leading-tight">
            {item.craving}
          </h3>
          <span className="inline-block mt-1.5 text-[10px] font-semibold text-[#1B5E20] bg-[#E8F5E9] px-2 py-0.5 rounded-full">
            {item.category}
          </span>
        </div>
        <ChevronRight size={18} className="text-[#C8E6C9] mt-1 flex-shrink-0" />
      </div>

      {/* ── Swap + Boost rows ── */}
      <div className="px-4 py-3 space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-[#9CB99C] uppercase tracking-wide w-14 flex-shrink-0">
            Swap
          </span>
          <span className="text-sm text-[#1A3A1A]">{item.swap}</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 w-14 flex-shrink-0">
            <Zap size={11} className="text-[#1B5E20]" />
            <span className="text-[10px] font-bold text-[#1B5E20] uppercase tracking-wide">
              Boost
            </span>
          </div>
          <span className="text-sm text-[#1A3A1A] font-medium flex-1 min-w-0 truncate">
            {item.protein_boost}
          </span>
          <span className="text-xs font-bold text-white bg-[#1B5E20] px-2 py-0.5 rounded-full whitespace-nowrap flex-shrink-0">
            +{item.protein_grams}g
          </span>
        </div>
      </div>
    </Link>
  );
}
