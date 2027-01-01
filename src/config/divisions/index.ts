import type { Division, DivisionService } from "@/types/division";
import { AI_AUTOMATION_DIVISION } from "./ai-automation";
import { CREATIVE_MARKETING_DIVISION } from "./creative-marketing";
import { WEB_DEVELOPMENT_DIVISION } from "./web-development";

/**
 * Central Division Registry for Nirman Studio.
 * Adding a new division requires only adding its config module here.
 */
export const DIVISIONS: Division[] = [
  WEB_DEVELOPMENT_DIVISION,
  AI_AUTOMATION_DIVISION,
  CREATIVE_MARKETING_DIVISION,
].sort((a, b) => a.order - b.order);

export const ACTIVE_DIVISIONS: Division[] = DIVISIONS.filter((d) => d.isActive);

export function getDivisionBySlug(slug: string): Division | undefined {
  return ACTIVE_DIVISIONS.find((d) => d.slug === slug);
}

export function getDivisionServiceBySlug(
  divisionSlug: string,
  serviceSlug: string
): { division: Division; service: DivisionService } | undefined {
  const division = getDivisionBySlug(divisionSlug);
  if (!division) return undefined;
  const service = division.services.find((s) => s.slug === serviceSlug);
  if (!service) return undefined;
  return { division, service };
}
