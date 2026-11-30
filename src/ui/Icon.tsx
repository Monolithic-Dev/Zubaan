import {
  ArrowLeft,
  ArrowRight,
  AudioLines,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  Clock3,
  Download,
  FilePlus2,
  FolderOpen,
  Globe2,
  Grid2X2,
  Keyboard,
  LockKeyhole,
  LogOut,
  Menu,
  Mic,
  Moon,
  Presentation,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  UserRound,
  Volume2,
  X,
  type LucideIcon,
} from "lucide-react";

export const iconSet = {
  "arrow-left": ArrowLeft,
  "arrow-right": ArrowRight,
  audio: AudioLines,
  book: BookOpen,
  browser: BriefcaseBusiness,
  check: Check,
  chevron: ChevronRight,
  clock: Clock3,
  download: Download,
  "file-plus": FilePlus2,
  folder: FolderOpen,
  globe: Globe2,
  grid: Grid2X2,
  help: CircleHelp,
  keyboard: Keyboard,
  lock: LockKeyhole,
  logout: LogOut,
  menu: Menu,
  mic: Mic,
  moon: Moon,
  presentation: Presentation,
  search: Search,
  settings: Settings2,
  shield: ShieldCheck,
  sparkles: Sparkles,
  sun: Sun,
  trash: Trash2,
  user: UserRound,
  verify: ClipboardCheck,
  volume: Volume2,
  x: X,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconSet;

export function Icon({
  name,
  size = 20,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const Component = iconSet[name];
  return (
    <Component
      aria-hidden="true"
      className={className}
      focusable="false"
      size={size}
      strokeWidth={1.8}
    />
  );
}
