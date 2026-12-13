"use client";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Wordmark({ text }: { text: string }) {
  return (
    <div aria-hidden className="mx-auto max-w-5xl select-none overflow-hidden pt-10">
      <div className="flex flex-wrap gap-x-[0.25em] font-display text-[clamp(3rem,11vw,8.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
        {text.split(" ").map((w, wi) => (
          <span key={wi} className="flex overflow-hidden pb-[0.1em]">
            {[...w].map((ch, ci) => (
              <motion.span key={ci} initial={{ y: "110%" }} whileInView={{ y: 0 }} viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.8, delay: wi * 0.2 + ci * 0.04, ease }}
                className="inline-block text-transparent transition-[-webkit-text-stroke-color] duration-300 [-webkit-text-stroke:1px_rgb(var(--muted)/0.45)] hover:[-webkit-text-stroke-color:rgb(var(--fg))]">
                {ch}
              </motion.span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
