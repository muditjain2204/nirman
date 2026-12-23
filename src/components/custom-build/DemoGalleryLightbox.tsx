"use client";

import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { PreviewKey } from "@/data/custom-build-catalog";
import { FeatureMockupPreview } from "./FeatureMockupPreview";

export interface LightboxEntry {
  id: string;
  title: string;
  caption: string;
  previewKey: PreviewKey;
  imageUrl?: string | null;
  categoryLabel?: string;
  relatedCategoryId?: string;
}

interface DemoGalleryLightboxProps {
  entries: LightboxEntry[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  onJumpToCategory?: (categoryId: string) => void;
}

export function DemoGalleryLightbox({
  entries,
  activeIndex,
  onClose,
  onChangeIndex,
  onJumpToCategory,
}: DemoGalleryLightboxProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < entries.length;
  const current = isOpen ? entries[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % entries.length);
      }
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + entries.length) % entries.length);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, activeIndex, entries.length, onClose, onChangeIndex]);

  if (!isOpen || !current) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#130c08]/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-[24px] border border-white/15 bg-[#1a110c] text-[#f7f5f0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="min-w-0">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#ff633e] uppercase">
              {current.categoryLabel || "Interactive UI Preview"} · {activeIndex + 1} /{" "}
              {entries.length}
            </span>
            <h3 className="truncate text-lg font-semibold">{current.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#f7f5f0] transition-colors hover:border-[#ff633e] hover:text-[#ff633e]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="bg-[#130c08] p-5 sm:p-8">
          <FeatureMockupPreview
            previewKey={current.previewKey}
            imageUrl={current.imageUrl}
            title={current.title}
            size="lg"
          />
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm text-[#a69f96]">{current.caption}</p>
          <div className="flex items-center gap-2">
            {current.relatedCategoryId && onJumpToCategory ? (
              <button
                type="button"
                onClick={() => {
                  onJumpToCategory(current.relatedCategoryId!);
                  onClose();
                }}
                className="rounded-full bg-[#f24e1e] px-4 py-2 text-xs font-semibold text-[#f7f5f0] transition-colors hover:bg-[#ff633e]"
              >
                Explore Features
              </button>
            ) : null}
            {entries.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onChangeIndex((activeIndex - 1 + entries.length) % entries.length)
                  }
                  aria-label="Previous preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#f7f5f0] hover:border-[#32AFFF]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % entries.length)}
                  aria-label="Next preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#f7f5f0] hover:border-[#32AFFF]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
