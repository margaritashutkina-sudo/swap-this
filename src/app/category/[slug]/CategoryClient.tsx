"use client";

import { useState } from "react";
import { Zap } from "lucide-react";
import { useProtein } from "@/context/ProteinContext";
import { getBoostEmoji } from "@/lib/food-emoji";
import AppShell from "@/components/AppShell";
import StatusBar from "@/components/StatusBar";
import AddButton from "./AddButton";
import BackButton from "./BackButton";

export interface CategoryItem {
  id: number;
  category: string;
  craving: string;
  swap: string;
  protein_boost: string;
  protein_grams: number;
  why: string;
}

type Filter = "all" | "max-protein" | "under-12g";

const FILTERS: { id: Filter; label: string; icon: string }[] = [
  { id: "all",         label: "All",        icon: "✦"  },
  { id: "max-protein", label: "Max Protein", icon: "⚡" },
  { id: "under-12g",   label: "Under 12g",   icon: "🌿" },
];

function progressMessage(pct: number): string {
  if (pct >= 100) return "Goal crushed! 🎉";
  if (pct >= 80)  return "Almost there, keep going!";
  if (pct >= 50)  return "Halfway there, great work!";
  if (pct >= 30)  return "Good start, keep adding!";
  return "Let's hit that goal!";
}

interface Props {
  title: string;
  emoji: string;
  items: CategoryItem[];
}

export default function CategoryClient({ title, emoji, items }: Props) {
  const { addProtein, consumed, goal, percentage } = useProtein();
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [bulkAdded, setBulkAdded] = useState(false);

  // Featured = highest protein_grams item (protein_grams belongs to protein_boost — data.json)
  const featured = [...items].sort((a, b) => b.protein_grams - a.protein_grams)[0];

  const filtered = (() => {
    let list = [...items];
    if (activeFilter === "max-protein") {
      list.sort((a, b) => b.protein_grams - a.protein_grams);
    } else if (activeFilter === "under-12g") {
      list = list
        .filter((i) => i.protein_grams < 12)
        .sort((a, b) => a.protein_grams - b.protein_grams);
    }
    return list;
  })();

  const moreSnacks = filtered.filter((i) => i.id !== featured.id);

  function handleBulkAdd() {
    if (bulkAdded) return;
    addProtein(featured.protein_grams);
    setBulkAdded(true);
    setTimeout(() => setBulkAdded(false), 2000);
  }

  return (
    <AppShell>
      <StatusBar />

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="px-5 pt-4 pb-6 flex flex-col gap-4">

          {/* Header */}
          <div className="flex items-center gap-3">
            <BackButton />
            <h1 className="text-[#1B5E20] text-xl font-bold leading-tight">
              {emoji} {title}
            </h1>
          </div>

          {/* Sub-filters */}
          <div>
            <p className="text-[#5C7A5C] text-[10px] font-bold tracking-widest uppercase mb-2">
              Quick Filters
            </p>
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-1.5 rounded-full border text-sm font-medium transition-all ${
                    activeFilter === f.id
                      ? "bg-[#1B5E20] text-white border-[#1B5E20]"
                      : "bg-white text-[#1A3A1A] border-[#C8E6C9] hover:border-[#1B5E20]"
                  }`}
                >
                  <span className="text-xs">{f.icon}</span>
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Featured protein boost card */}
          <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#EDF4EB] border-2 border-[#C8E6C9] flex items-center justify-center text-3xl flex-shrink-0">
              {getBoostEmoji(featured.protein_boost)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[#1B5E20] font-bold text-base leading-tight">
                {featured.protein_boost}
              </p>
              <p className="text-[#9CB99C] text-xs mt-0.5 truncate">
                Pairs with: {featured.swap}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="bg-[#1B5E20] text-white text-xs font-bold px-2.5 py-1 rounded-full">
                {featured.protein_grams}g
              </span>
              <AddButton proteinGrams={featured.protein_grams} />
            </div>
          </div>

          {/* More Snacks — protein_boost name + protein_grams from data.json */}
          {moreSnacks.length > 0 && (
            <div>
              <p className="text-[#5C7A5C] text-[10px] font-bold tracking-widest uppercase mb-1">
                More Snacks
              </p>
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                {moreSnacks.map((item, index) => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-3 px-4 py-3 ${
                      index < moreSnacks.length - 1 ? "border-b border-[#F0F7EE]" : ""
                    }`}
                  >
                    <div className="w-11 h-11 rounded-full bg-[#EDF4EB] border-2 border-[#E8F5E9] flex items-center justify-center text-xl flex-shrink-0">
                      {getBoostEmoji(item.protein_boost)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[#1B5E20] font-semibold text-sm leading-tight truncate">
                        {item.protein_boost}
                      </p>
                      <p className="text-[#9CB99C] text-xs mt-0.5 truncate">
                        {item.protein_grams}g protein · swap for {item.craving}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="bg-[#E8F5E9] text-[#1B5E20] text-xs font-bold px-2 py-0.5 rounded-full">
                        {item.protein_grams}g
                      </span>
                      <AddButton proteinGrams={item.protein_grams} size="sm" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <p className="text-4xl mb-3">🌿</p>
              <p className="text-[#5C7A5C] text-sm">No items match this filter.</p>
            </div>
          )}

          {/* Daily Protein Progress — Forest Green celebration card */}
          <div
            className="rounded-2xl px-4 py-4 overflow-hidden"
            style={{ background: "linear-gradient(135deg, #1B5E20 0%, #2E7D32 100%)" }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Zap size={14} className="text-[#A5D6A7] fill-[#A5D6A7]" />
                <p className="text-white text-xs font-bold tracking-wide uppercase">
                  Daily Protein Progress
                </p>
              </div>
              <p className="text-white font-bold text-sm">
                {consumed}g <span className="text-[#A5D6A7] font-normal">/ {goal}g</span>
              </p>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden mb-2">
              <div
                className="h-full rounded-full bg-white transition-all duration-700"
                style={{ width: `${Math.min(percentage, 100)}%` }}
              />
            </div>
            <p className="text-[#A5D6A7] text-xs font-medium">
              {progressMessage(percentage)}
            </p>
          </div>

        </div>
      </div>

      {/* Sticky CTA — Bulk Add the featured protein_boost */}
      <div className="px-5 pb-8 pt-3 bg-[#EDF4EB]">
        <button
          onClick={handleBulkAdd}
          className={`flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-semibold text-base transition-all ${
            bulkAdded
              ? "bg-[#2E7D32] text-white"
              : "bg-[#1B5E20] text-white active:scale-[0.98]"
          }`}
        >
          {bulkAdded ? (
            <>✓ Added {featured.protein_grams}g to Daily Log!</>
          ) : (
            <>
              <Zap size={18} className="fill-white" />
              Add {featured.protein_boost} to Daily Log
            </>
          )}
        </button>
      </div>
    </AppShell>
  );
}
