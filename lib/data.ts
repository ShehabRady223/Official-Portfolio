import data from "@/data/portfolio.json";

export type Skill = { name: string; icon: string; color: string; colorLight?: string };
export type SkillGroup = { group: string; items: Skill[] };
export type Project = { title: string; description: string; tech: string[]; github: string; live?: string; preview: string; type: string; image?: string };

export const portfolio = data;
export const skills: SkillGroup[] = data.skills;
export const projects: Project[] = data.projects;

const all = skills.flatMap((g) => g.items);
export const findSkill = (tech: string) =>
  all.find((s) => {
    const a = s.name.toLowerCase(), b = tech.toLowerCase();
    return a === b || a.startsWith(b) || a.includes(`(${b})`);
  });
