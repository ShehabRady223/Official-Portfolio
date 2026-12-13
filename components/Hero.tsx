"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { FiDownload, FiArrowDown, FiMail } from "react-icons/fi";
import Magnetic from "./Magnetic";
import Orbit from "./Orbit";
import { portfolio as p } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;
const words = p.personal.name.split(" ");
const roles = p.personal.roles;

function RoleCycler() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2400); return () => clearInterval(t); }, []);
  return (
    <p className="mt-5 flex items-baseline gap-2 text-xl text-muted sm:text-2xl">
      I build
      <span className="relative inline-block h-[1.4em] overflow-hidden align-bottom font-medium text-fg">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={roles[i]} className="block whitespace-nowrap" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.45, ease }}>
            {roles[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="top" ref={ref} className="hero relative flex min-h-[100svh] items-center overflow-hidden px-6 pb-24 pt-28"
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); bg.current?.style.setProperty("--mx", `${e.clientX - r.left}px`); bg.current?.style.setProperty("--my", `${e.clientY - r.top}px`); }}>
      <div ref={bg} aria-hidden className="pointer-events-none absolute inset-0">
        <div className="dots absolute inset-0" />
        <div className="dots-hi absolute inset-0" />
      </div>

      <motion.div style={{ y, opacity }} className="relative mx-auto grid w-full max-w-5xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-sm text-muted backdrop-blur">
            <span className="relative flex justify-center items-center h-3 w-3"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-40" /><span className="relative h-2 w-2 rounded-full bg-green-600" /></span>
            {p.personal.openToWork ? "Available for junior roles" : p.personal.location}
          </motion.p>

          <h1 aria-label={p.personal.name} className="font-display text-[clamp(3.25rem,9.5vw,8rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
            {words.map((w, wi) => (
              <span key={w} aria-hidden className="block overflow-hidden pb-[0.08em]">
                {[...w].map((ch, ci) => (
                  <motion.span key={ci} className="inline-block" initial={{ y: "110%", rotate: 6 }} animate={{ y: 0, rotate: 0 }}
                    transition={{ duration: 0.85, delay: 0.15 + wi * 0.28 + ci * 0.045, ease }}>{ch}</motion.span>
                ))}
              </span>
            ))}
          </h1>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.75, ease }}>
            <p className="mt-8 font-display text-2xl font-medium tracking-tight sm:text-3xl">{p.personal.headline}</p>
            <RoleCycler />
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{p.personal.intro}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Magnetic>
                <a href={p.personal.cv} download className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 font-medium text-bg">
                  <FiDownload /> Download CV
                </a>
              </Magnetic>
              <a href="#projects" className="group inline-flex items-center gap-2 font-medium">
                <span className="link-u">See my work</span> <FiArrowDown className="transition-transform group-hover:translate-y-1" />
              </a>
              <div className="flex items-center gap-4 text-xl">
                <a href={p.personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-transform hover:-translate-y-0.5"><FaGithub /></a>
                <a href={p.personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-[#0A66C2] transition-transform hover:-translate-y-0.5 dark:text-[#4C9BE8]"><FaLinkedinIn /></a>
                <a href={`mailto:${p.personal.email}`} aria-label="Email" className="text-muted transition-all hover:-translate-y-0.5 hover:text-fg"><FiMail /></a>
              </div>
            </div>
          </motion.div>
        </div>

        <Orbit />
      </motion.div>

      <motion.a href="#about" aria-label="Scroll to about" style={{ opacity }} className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 sm:block"
        initial={{ y: 10 }} animate={{ y: 0 }} transition={{ delay: 1.8, duration: 0.8 }}>
        <span className="flex h-10 w-6 justify-center rounded-full border border-muted/50 pt-2"><span className="cue-dot h-1.5 w-1 rounded-full bg-muted" /></span>
      </motion.a>
    </section>
  );
}
