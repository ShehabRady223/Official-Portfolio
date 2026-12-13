import type { CSSProperties } from "react";
import { getIcon } from "@/lib/icons";

/** The only place color is used on the site: brand colors on tool icons. */
export default function SkillIcon({ icon, color, colorLight, className = "" }: { icon: string; color: string; colorLight?: string; className?: string }) {
  const Icon = getIcon(icon);
  if (!color) return <Icon aria-hidden className={className} />;
  const style = { "--ic": color, "--icl": colorLight ?? color } as CSSProperties;
  return <Icon aria-hidden style={style} className={`text-[color:var(--icl)] dark:text-[color:var(--ic)] ${className}`} />;
}
