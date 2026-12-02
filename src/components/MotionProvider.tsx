"use client";

import { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { ScrollProgressBar } from "@/components/ScrollMotion";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressBar />
      {children}
    </MotionConfig>
  );
}
