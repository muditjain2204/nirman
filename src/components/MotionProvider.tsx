"use client";

import { ReactNode } from "react";
import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import { ScrollProgressBar } from "@/components/ScrollMotion";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <ScrollProgressBar />
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
