import Section from "./Section";
import Reveal from "./Reveal";
import { portfolio as p } from "@/lib/data";

const rows: [string, string][] = [
  ["Based in", p.personal.location],
  ["Education", `${p.education.title}, ${p.education.place} (${p.education.period})`],
  // ["Learning", p.learning.join(", ")],
  ["Status", p.personal.openToWork ? "Open to junior roles" : "Not looking right now"],
];

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="max-w-prose space-y-5 text-lg leading-relaxed text-muted">
          {p.about.map((t, i) => <Reveal key={t} delay={i * 0.12}><p>{t}</p></Reveal>)}
        </div>
        <dl className="space-y-5">
          {rows.map(([k, v], i) => (
            <Reveal key={k} delay={0.1 + i * 0.1}>
              <div className="border-l border-line pl-4"><dt className="text-sm text-muted">{k}</dt><dd className="mt-0.5 font-medium">{v}</dd></div>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}
