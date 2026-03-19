"use client";

import { useState } from "react";
import { Bookmark, Check } from "lucide-react";

export default function SaveButton({ label }: { label: string }) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      onClick={() => setSaved(true)}
      className={`flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-semibold text-base transition-all ${
        saved
          ? "bg-[#2E7D32] text-white"
          : "bg-[#1B5E20] text-white active:scale-[0.98]"
      }`}
    >
      {saved ? (
        <>
          <Check size={20} />
          Saved to My Swaps!
        </>
      ) : (
        <>
          <Bookmark size={20} />
          {label}
        </>
      )}
    </button>
  );
}
