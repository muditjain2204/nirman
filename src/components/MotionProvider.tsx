"use client";

import { ReactNode } from "react";
import { domMax, LazyMotion, MotionConfig } from "framer-motion";
import { ScrollProgressBar } from "@/components/ScrollMotion";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax}>
      <MotionConfig reducedMotion="user">
        <ScrollProgressBar />
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
