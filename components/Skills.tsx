"use client";
import { motion } from "framer-motion";
import Section from "./Section";
import SkillIcon from "./SkillIcon";
import SpotlightCard from "./SpotlightCard";
import { skills } from "@/lib/data";

const list = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const tile = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } } };

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="space-y-10">
        {skills.map((g) => (
          <div key={g.group} className="grid gap-4 md:grid-cols-[200px_1fr]">
            <h3 className="font-display text-lg font-medium text-muted">{g.group}</h3>
            <motion.ul variants={list} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {g.items.map((s) => (
                <motion.li key={s.name} variants={tile}>
                  <SpotlightCard className="group">
                    <div className="flex items-center gap-3 px-4 py-4">
                      <SkillIcon icon={s.icon} color={s.color} colorLight={s.colorLight} className="shrink-0 text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                      <span className="font-medium leading-tight">{s.name}</span>
                    </div>
                  </SpotlightCard>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
