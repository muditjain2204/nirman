import {
  Bot,
  Building2,
  Camera,
  FileText,
  Globe,
  Headphones,
  Layout,
  LayoutDashboard,
  Megaphone,
  MessageSquare,
  Mic,
  Palette,
  Search,
  Share2,
  ShoppingBag,
  Sparkles,
  Store,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  globe: Globe,
  layout: Layout,
  "shopping-bag": ShoppingBag,
  store: Store,
  "layout-dashboard": LayoutDashboard,
  bot: Bot,
  sparkles: Sparkles,
  "message-square": MessageSquare,
  mic: Mic,
  headphones: Headphones,
  workflow: Workflow,
  "file-text": FileText,
  palette: Palette,
  megaphone: Megaphone,
  search: Search,
  camera: Camera,
  "building-2": Building2,
  "share-2": Share2,
};

export function DivisionIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? Globe;
  return <Icon className={className} aria-hidden="true" />;
}
