"use client";

import { useState } from "react";
import { Plus, Check } from "lucide-react";
import { useProtein } from "@/context/ProteinContext";

interface AddButtonProps {
  proteinGrams: number;
  size?: "sm" | "md";
}

export default function AddButton({ proteinGrams, size = "md" }: AddButtonProps) {
  const { addProtein } = useProtein();
  const [state, setState] = useState<"idle" | "added">("idle");

  function handleAdd() {
    if (state === "added") return;
    addProtein(proteinGrams);
    setState("added");
    setTimeout(() => setState("idle"), 1400);
  }

  const isAdded = state === "added";
  const dim = size === "sm" ? "w-8 h-8" : "w-9 h-9";
  const iconSize = size === "sm" ? 14 : 16;

  return (
    <button
      onClick={handleAdd}
      aria-label={isAdded ? "Added!" : `Add ${proteinGrams}g protein`}
      className={`${dim} rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
        isAdded
          ? "bg-[#1B5E20] scale-110"
          : "border-2 border-[#1B5E20] bg-white hover:bg-[#E8F5E9] active:scale-95"
      }`}
    >
      {isAdded ? (
        <Check size={iconSize} className="text-white" strokeWidth={2.5} />
      ) : (
        <Plus size={iconSize} className="text-[#1B5E20]" strokeWidth={2.5} />
      )}
    </button>
  );
}
