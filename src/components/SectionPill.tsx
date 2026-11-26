import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";

interface SectionPillProps {
  label: string;
  tone?: "dark" | "light";
}

export function SectionPill({ label, tone = "dark" }: SectionPillProps) {
  const styles =
    tone === "dark"
      ? "border-white/20 bg-white/[0.03] text-[#f7f5f0]/85"
      : "border-[#171717]/20 bg-[#171717]/[0.03] text-[#171717]/80";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-tight ${styles}`}
    >
      <ChevronDown className="h-3.5 w-3.5 text-[#ff633e]" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

interface ActionPillButtonProps {
  href: string;
  label: string;
  variant?: "orange" | "dark-outline" | "ivory";
  onClick?: () => void;
  className?: string;
}

export function ActionPillButton({
  href,
  label,
  variant = "orange",
  onClick,
  className = "",
}: ActionPillButtonProps) {
  const containerStyles =
    variant === "orange"
      ? "bg-[#f24e1e] text-[#f7f5f0] hover:bg-[#ff633e]"
      : variant === "ivory"
        ? "bg-[#f7f5f0] text-[#171717] hover:bg-[#e8e6e1]"
        : "border border-white/20 bg-transparent text-[#f7f5f0] hover:border-[#ff633e]";

  const badgeStyles =
    variant === "orange"
      ? "bg-[#f7f5f0] text-[#f24e1e]"
      : variant === "ivory"
        ? "bg-[#171717] text-[#f7f5f0]"
        : "bg-[#f7f5f0] text-[#171717]";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-3 rounded-full py-2 pr-2 pl-5 text-sm font-medium tracking-tight transition-all duration-200 ${containerStyles} ${className}`}
    >
      <span>{label}</span>
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${badgeStyles}`}
      >
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </Link>
  );
}
