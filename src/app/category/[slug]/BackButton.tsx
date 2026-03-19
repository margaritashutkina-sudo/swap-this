"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

export default function BackButton() {
  const router = useRouter();
  return (
    <button
      onClick={() => router.back()}
      className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-[#EDF4EB] transition-colors flex-shrink-0"
      aria-label="Go back"
    >
      <ChevronLeft size={20} className="text-[#1A3A1A]" />
    </button>
  );
}
