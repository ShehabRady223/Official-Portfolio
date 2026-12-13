"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import type { Project } from "@/lib/data";

type Item = { project: Project; image: string | null };
const ease = [0.22, 1, 0.36, 1] as const;

export default function ProjectsGrid({ items }: { items: Item[] }) {
  const types = ["All", ...Array.from(new Set(items.map((i) => i.project.type)))];
  const [active, setActive] = useState("All");
  const shown = items.filter((i) => active === "All" || i.project.type === active);
  const count = (t: string) => (t === "All" ? items.length : items.filter((i) => i.project.type === t).length);

  return (
    <>
      <div role="tablist" aria-label="Filter projects" className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {types.map((t) => (
          <button key={t} role="tab" aria-selected={active === t} onClick={() => setActive(t)}
            className="relative shrink-0 rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-fg/40">
            {active === t && <motion.span layoutId="project-chip" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
            <span className={`relative flex items-center gap-2 font-medium ${active === t ? "text-bg" : "text-muted"}`}>
              {t}<span className="text-xs opacity-60">{count(t)}</span>
            </span>
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((i) => (
            <motion.div key={i.project.title} layout initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.45, ease }}>
              <ProjectCard project={i.project} image={i.image} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
