"use client";

import { useState, useMemo } from "react";
import { Apple, Zap } from "lucide-react";
import data from "@/data.json";
import AppShell from "@/components/AppShell";
import StatusBar from "@/components/StatusBar";
import ProteinRing from "@/components/ProteinRing";
import SearchBar from "@/components/SearchBar";
import QuickTags from "@/components/QuickTags";
import ProteinRescueCard from "@/components/ProteinRescueCard";
import SwapResultCard, { SwapItem } from "@/components/SwapResultCard";
import BottomNav from "@/components/BottomNav";

const RESCUE_ITEMS = [...data]
  .sort((a, b) => b.protein_grams - a.protein_grams)
  .slice(0, 8);

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"home" | "swaps" | "profile">("home");

  // Search only matches the craving field — what the user is hungry for
  const results: SwapItem[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return (data as SwapItem[]).filter((item) =>
      item.craving.toLowerCase().includes(q)
    );
  }, [query]);

  const hasResults = results.length > 0;
  const isSearching = query.trim().length > 0;

  return (
    <AppShell>
      <StatusBar />

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="px-5 pt-5 pb-6">

          {/* Header */}
          <div className="flex items-start justify-between mb-5">
            <div>
              <p className="text-[#1A3A1A] text-base mb-0.5">Hi there! 👋</p>
              <h1 className="text-[#1A3A1A] text-[26px] font-bold leading-tight">
                What are you<br />craving?
              </h1>
            </div>
            <div className="mt-1">
              <ProteinRing />
            </div>
          </div>

          {/* Search bar */}
          <div className="mb-4">
            <SearchBar value={query} onChange={setQuery} />
          </div>

          {/* Quick tags */}
          <div className="mb-5">
            <p className="text-[#5C7A5C] text-xs font-semibold tracking-widest uppercase mb-2">
              Quick Tags
            </p>
            <QuickTags />
          </div>

          {/* Protein Rescue — shown when not searching */}
          {!isSearching && (
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-3">
                <Zap size={16} className="text-[#1B5E20] fill-[#1B5E20]" />
                <h2 className="text-[#1A3A1A] font-bold text-base">Protein Rescue</h2>
              </div>
              <div className="space-y-2">
                {RESCUE_ITEMS.map((item) => (
                  <ProteinRescueCard
                    key={item.id}
                    id={item.id}
                    proteinBoost={item.protein_boost}
                    proteinGrams={item.protein_grams}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Search results */}
          {isSearching && hasResults && (
            <div className="space-y-3">
              <p className="text-[#5C7A5C] text-xs font-semibold tracking-widest uppercase">
                {results.length} Swap{results.length !== 1 ? "s" : ""} Found
              </p>
              {results.map((item) => (
                <SwapResultCard key={item.id} item={item} />
              ))}
            </div>
          )}

          {/* No results */}
          {isSearching && !hasResults && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-20 h-20 rounded-full bg-[#D8EED8] flex items-center justify-center mb-4">
                <Apple size={40} className="text-[#1B5E20]" strokeWidth={1.5} />
              </div>
              <p className="text-[#5C7A5C] text-sm text-center leading-relaxed">
                No cravings found for &ldquo;{query}&rdquo;.<br />
                Try something like &ldquo;chips&rdquo; or &ldquo;pizza&rdquo;.
              </p>
            </div>
          )}

          {/* Default empty state */}
          {!isSearching && (
            <div className="flex flex-col items-center justify-center py-6">
              <div className="w-20 h-20 rounded-full bg-[#D8EED8] flex items-center justify-center mb-4">
                <Apple size={40} className="text-[#1B5E20]" strokeWidth={1.5} />
              </div>
              <p className="text-[#5C7A5C] text-sm text-center leading-relaxed">
                Search for any food to find a<br />healthier swap!
              </p>
            </div>
          )}

        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav active={activeTab} onTabChange={setActiveTab} />
    </AppShell>
  );
}
