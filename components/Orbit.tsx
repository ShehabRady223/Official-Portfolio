"use client";
import { useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import SkillIcon from "./SkillIcon";
import { portfolio as p, skills } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;
const all = skills.flatMap((g) => g.items);
const inner = all.slice(0, 6);
const outer = all.slice(6);
const initials = p.personal.name.split(" ").map((w) => w[0]).join("");

const pos = (i: number, n: number) => {
  const a = (i / n) * Math.PI * 2 - Math.PI / 2;
  return { left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` };
};

function Ring({ items, className, dur, reverse, delay }: { items: typeof all; className: string; dur: number; reverse?: boolean; delay: number }) {
  const style = { "--d": `${dur}s` } as React.CSSProperties;
  return (
    <div className={`absolute rounded-full border ${className} ${reverse ? "spin-rev" : "spin"}`} style={style}>
      {items.map((s, i) => (
        <motion.div key={s.name} className="absolute -ml-[22px] -mt-[22px] h-11 w-11" style={pos(i, items.length)}
          initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: delay + i * 0.07, type: "spring", stiffness: 240, damping: 16 }}>
          <div title={s.name} style={style} className={`grid h-11 w-11 place-items-center rounded-xl border border-line bg-surface text-2xl shadow-lg shadow-black/10 dark:shadow-black/40 ${reverse ? "spin" : "spin-rev"}`}>
            <span className="transition-transform duration-200 hover:scale-125"><SkillIcon icon={s.icon} color={s.color} colorLight={s.colorLight} /></span>
            <span className="sr-only">{s.name}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function Orbit() {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 80, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 80, damping: 18 });
  useEffect(() => {
    const move = (e: MouseEvent) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mx, my]);

  return (
    <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.5, ease }}
      style={{ rotateX, rotateY, transformPerspective: 1100 }} className="orbit relative mx-auto aspect-square w-full max-w-[320px] sm:max-w-[400px]" aria-label="Tools I use">
      <motion.div aria-hidden className="absolute inset-[18%] rounded-full bg-fg/[0.07] blur-3xl" animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
      <Ring items={outer} dur={70} delay={1} className="inset-0 border-dashed border-line" />
      <Ring items={inner} dur={50} reverse delay={1.4} className="inset-[22%] border-line/80" />

      <div className="absolute inset-[37%]">
        <span aria-hidden className="absolute inset-0 animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full border border-line" />
        <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-full border border-line bg-surface font-display text-3xl font-semibold tracking-tight shadow-xl sm:text-4xl">
          {p.personal.photo ? <Image src={p.personal.photo} alt={p.personal.name} fill sizes="120px" className="object-cover" priority /> : initials}
        </div>
      </div>
    </motion.div>
  );
}
