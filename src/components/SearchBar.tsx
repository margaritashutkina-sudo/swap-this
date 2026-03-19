"use client";

import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative flex items-center bg-white rounded-2xl shadow-sm px-4 py-3">
      <Search size={18} className="text-[#9CB99C] flex-shrink-0 mr-3" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g., Potato Chips or Pizza"
        className="flex-1 bg-transparent text-[#1A3A1A] text-sm placeholder-[#9CB99C] outline-none"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="ml-2 flex-shrink-0 text-[#9CB99C] hover:text-[#1A3A1A] transition-colors"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
