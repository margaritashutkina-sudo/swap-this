"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

const BASE_CONSUMED = 68; // matches the design's starting 68%
const GOAL = 100;

interface ProteinContextValue {
  consumed: number;
  goal: number;
  percentage: number;
  addProtein: (grams: number) => void;
}

const ProteinContext = createContext<ProteinContextValue | null>(null);

export function ProteinProvider({ children }: { children: ReactNode }) {
  const [consumed, setConsumed] = useState(BASE_CONSUMED);

  const addProtein = useCallback((grams: number) => {
    setConsumed((prev) => Math.min(prev + grams, GOAL));
  }, []);

  const percentage = Math.round((consumed / GOAL) * 100);

  return (
    <ProteinContext.Provider value={{ consumed, goal: GOAL, percentage, addProtein }}>
      {children}
    </ProteinContext.Provider>
  );
}

export function useProtein() {
  const ctx = useContext(ProteinContext);
  if (!ctx) throw new Error("useProtein must be used inside ProteinProvider");
  return ctx;
}
