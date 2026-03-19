"use client";

import { ProteinProvider } from "@/context/ProteinContext";
import { ReactNode } from "react";

export default function Providers({ children }: { children: ReactNode }) {
  return <ProteinProvider>{children}</ProteinProvider>;
}
