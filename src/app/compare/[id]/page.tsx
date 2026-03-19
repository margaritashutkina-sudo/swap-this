import { notFound } from "next/navigation";
import { Lightbulb, AlertTriangle, CheckCircle2 } from "lucide-react";
import data from "@/data.json";
import { getMeta } from "@/lib/food-meta";
import AppShell from "@/components/AppShell";
import StatusBar from "@/components/StatusBar";
import BackButton from "./BackButton";
import SaveButton from "./SaveButton";
import FlipCard from "./FlipCard";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ComparePage({ params }: PageProps) {
  const { id } = await params;
  const item = data.find((d) => d.id === Number(id));
  if (!item) notFound();

  const meta = getMeta(item.id);

  return (
    <AppShell>
      <StatusBar />

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="px-5 pt-4 pb-6 flex flex-col gap-5">

          {/* Header */}
          <div className="flex items-center gap-3">
            <BackButton />
            <h1 className="text-[#1B5E20] text-xl font-bold">The Better Choice</h1>
          </div>

          {/* Side-by-side comparison cards */}
          <div className="flex gap-3">

            {/* LEFT — Your Craving */}
            <div className="flex-1 bg-white rounded-3xl overflow-hidden shadow-sm">
              <div
                className="h-44 flex items-center justify-center text-7xl"
                style={{ background: "linear-gradient(135deg, #FFF8F0 0%, #FFE5C8 100%)" }}
              >
                {meta.cravingEmoji}
              </div>
              <div className="p-3">
                <p className="text-[9px] font-bold tracking-widest text-[#9CB99C] uppercase mb-1">
                  Your Craving
                </p>
                <p className="text-[#1A3A1A] font-bold text-sm leading-tight mb-1">
                  {item.craving}
                </p>
                {meta.cravingCalories !== "—" && (
                  <p className="text-[#9CB99C] text-[11px] mb-2">{meta.cravingCalories}</p>
                )}
                <span className="inline-flex items-center gap-1 bg-[#FFF0F0] text-[#E53935] text-[10px] font-semibold px-2 py-0.5 rounded-full">
                  <AlertTriangle size={9} />
                  {meta.cravingBadge}
                </span>
              </div>
            </div>

            {/* RIGHT — Smart Swap */}
            <div
              className="flex-1 rounded-3xl overflow-hidden shadow-md"
              style={{ background: "#fff", outline: "2.5px solid #1B5E20", outlineOffset: "-1px" }}
            >
              <div
                className="h-44 flex items-center justify-center text-7xl"
                style={{ background: "linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%)" }}
              >
                {meta.swapEmoji}
              </div>
              <div className="p-3">
                <p className="text-[9px] font-bold tracking-widest text-[#1B5E20] uppercase mb-1">
                  The Smart Swap
                </p>
                <p className="text-[#1A3A1A] font-bold text-sm leading-tight mb-1">
                  {item.swap}
                </p>
                {meta.swapCalories !== "—" && (
                  <p className="text-[#9CB99C] text-[11px] mb-2">{meta.swapCalories}</p>
                )}
                {meta.swapBadgeType === "protein" ? (
                  <span className="inline-flex items-center gap-1 bg-[#E8F5E9] text-[#1B5E20] text-[10px] font-semibold px-2 py-0.5 rounded-full">
                    <CheckCircle2 size={9} />
                    {meta.swapBadge}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 bg-[#F0F4F1] text-[#7A8C7A] text-[10px] font-semibold px-2 py-0.5 rounded-full">
                    <CheckCircle2 size={9} />
                    {meta.swapBadge}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* ── Why it works — explains the CRAVING → SWAP transition ── */}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb size={16} className="text-[#1B5E20]" />
              <h2 className="text-[#1A3A1A] font-bold text-base">Why it works</h2>
            </div>
            <p className="text-[#5C7A5C] text-sm leading-relaxed">
              {item.swap_explanation}
            </p>
          </div>

          {/* ── Protein Boost FlipCard ── */}
          <FlipCard
            boostName={item.protein_boost}
            proteinGrams={item.protein_grams}
            boostExplanation={(item as { boost_explanation?: string }).boost_explanation ?? ""}
          />

        </div>
      </div>

      {/* Sticky CTA */}
      <div className="px-5 pb-8 pt-3 bg-[#EDF4EB]">
        <SaveButton label="Save to My Swaps" />
      </div>
    </AppShell>
  );
}
