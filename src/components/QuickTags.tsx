"use client";

import Link from "next/link";
import { ALL_TAGS, toSlug } from "@/lib/category-utils";

export default function QuickTags() {
  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
      {ALL_TAGS.map((tag) => (
        <Link
          key={tag}
          href={`/category/${toSlug(tag)}`}
          className="flex-shrink-0 px-4 py-1.5 rounded-full border border-[#C8E6C9] bg-white text-[#1A3A1A] text-sm font-medium hover:border-[#1B5E20] hover:bg-[#EDF4EB] transition-all"
        >
          {tag}
        </Link>
      ))}
    </div>
  );
}
