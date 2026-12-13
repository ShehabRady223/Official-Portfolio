"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiClock, FiCpu, FiMail } from "react-icons/fi";

const ease = [0.22, 1, 0.36, 1] as const;
const view = { once: true, margin: "-40px" };

function Kanban() {
  const cols = [[44, 30, 38], [34, 48], [40, 28]];
  return (
    <div className="grid h-full grid-cols-3 gap-3">
      {cols.map((c, ci) => (
        <div key={ci} className="space-y-2.5">
          <div className="h-2 w-1/2 rounded-full bg-fg/25" />
          {c.map((h, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9, y: 10 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={view}
              transition={{ delay: ci * 0.12 + i * 0.1, duration: 0.5, ease }}
              className="rounded-md border border-line bg-fg/[0.07] p-2" style={{ height: h }}>
              <motion.div animate={ci === 0 && i === 1 ? { y: [0, -3, 0] } : undefined} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
                <div className="h-1.5 w-3/4 rounded-full bg-fg/25" /><div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-fg/15" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Api() {
  const rows: [number, number][] = [[0, 45], [1, 70], [1, 55], [1, 62], [0, 30], [1, 66], [1, 40]];
  return (
    <div>
      <div className="flex items-center gap-2 text-xs">
        <span className="rounded bg-fg px-1.5 py-0.5 font-semibold text-bg">GET</span>
        <span className="text-muted">/api/orders</span>
        <span className="ml-auto rounded border border-line px-1.5 py-0.5 text-muted">200 OK</span>
      </div>
      <div className="mt-4 space-y-2">
        {rows.map(([indent, w], i) => (
          <motion.div key={i} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={view} transition={{ delay: i * 0.08, duration: 0.6, ease }}
            className="h-2 origin-left rounded-full bg-fg/20" style={{ width: `${w}%`, marginLeft: indent * 18 }} />
        ))}
      </div>
    </div>
  );
}

function Chart() {
  const bars = [38, 62, 48, 80, 58, 92, 70];
  return (
    <div className="relative h-full">
      <div className="flex h-full items-end gap-2.5">
        {bars.map((h, i) => (
          <motion.div key={i} initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={view} transition={{ delay: i * 0.07, duration: 0.7, ease }}
            className="flex-1 origin-bottom rounded-t bg-fg/20" style={{ height: `${h}%` }} />
        ))}
      </div>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
        <motion.path d="M4 60 L19 36 L33 50 L47 22 L61 40 L76 10 L92 28" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke"
          className="text-fg" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={view} transition={{ delay: 0.5, duration: 1.2, ease }} />
      </svg>
    </div>
  );
}

function Flow() {
  const nodes = [{ I: FiClock, t: "Schedule" }, { I: FiCpu, t: "Summarize" }, { I: FiMail, t: "Send email" }];
  return (
    <div className="relative flex h-full items-center justify-between px-2">
      <div className="absolute inset-x-8 top-1/2 h-px bg-line" />
      <motion.span className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-fg" animate={{ left: ["8%", "92%"] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }} />
      {nodes.map(({ I, t }, i) => (
        <motion.div key={t} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={view} transition={{ delay: i * 0.18, duration: 0.5, ease }}
          className="relative z-10 flex w-24 flex-col items-center gap-2 rounded-xl border border-line bg-surface px-3 py-4 text-xs text-muted">
          <I className="text-xl text-fg" />{t}
        </motion.div>
      ))}
    </div>
  );
}

function Schema() {
  const tables: [number, number][] = [[6, 6], [138, 6], [72, 76]];
  return (
    <svg viewBox="0 0 220 130" className="h-full w-full" fill="none" aria-hidden>
      {["M44 54 C44 68 110 62 110 76", "M176 54 C176 68 110 62 110 76"].map((d, i) => (
        <motion.path key={i} d={d} className="stroke-fg/40" strokeWidth="1" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          viewport={view} transition={{ delay: 0.6 + i * 0.2, duration: 0.9, ease }} />
      ))}
      {tables.map(([x, y], i) => (
        <motion.g key={i} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ delay: i * 0.15, duration: 0.6, ease }}>
          <rect x={x} y={y} width="76" height="48" rx="4" className="fill-surface stroke-fg/25" />
          <rect x={x} y={y} width="76" height="12" rx="4" className="fill-fg/15" />
          <rect x={x + 8} y={y + 20} width="40" height="4" rx="2" className="fill-fg/25" />
          <rect x={x + 8} y={y + 28} width="28" height="4" rx="2" className="fill-fg/25" />
          <rect x={x + 8} y={y + 36} width="34" height="4" rx="2" className="fill-fg/25" />
        </motion.g>
      ))}
    </svg>
  );
}

const map = { kanban: Kanban, api: Api, schema: Schema, chart: Chart, flow: Flow } as const;
const byType: Record<string, keyof typeof map> = { Backend: "api", Automation: "flow" };

/** Screenshot when one exists, otherwise an animated illustration (works for backend-only projects). */
export default function ProjectMedia({ kind, type, image, title }: { kind: string; type: string; image?: string | null; title: string }) {
  const View = map[kind as keyof typeof map] ?? map[byType[type] ?? "kanban"];
  return image ? (
    <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg">
      <motion.div className="absolute inset-0" initial={{ opacity: 0, scale: 1.14 }} whileInView={{ opacity: 1, scale: 1 }} viewport={view} transition={{ duration: 1.3, ease }}>
        <Image src={image} alt={`${title} screenshot`} fill sizes="(min-width: 768px) 480px, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
      </motion.div>
    </div>
  ) : (
    <div className="aspect-[16/10] overflow-hidden border-b border-line bg-fg/[0.03] p-6" aria-hidden>
      <div className="h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"><View /></div>
    </div>
  );
}
