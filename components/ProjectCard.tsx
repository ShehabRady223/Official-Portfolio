"use client";
import { FaGithub } from "react-icons/fa6";
import { FiExternalLink, FiLayers, FiServer, FiZap, FiMonitor } from "react-icons/fi";
import type { IconType } from "react-icons";
import SpotlightCard from "./SpotlightCard";
import SkillIcon from "./SkillIcon";
import ProjectMedia from "./ProjectMedia";
import { findSkill, type Project } from "@/lib/data";

const typeIcon: Record<string, IconType> = { "Full-stack": FiLayers, Backend: FiServer, Automation: FiZap, Frontend: FiMonitor };

export default function ProjectCard({ project: pr, image }: { project: Project; image: string | null }) {
  const TypeIcon = typeIcon[pr.type] ?? FiLayers;
  return (
    <SpotlightCard className="group h-full">
      <div className="relative">
        <ProjectMedia kind={pr.preview} type={pr.type} image={image} title={pr.title} />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-bg/80 px-2.5 py-1 text-xs text-muted backdrop-blur">
          <TypeIcon /> {pr.type}
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-display text-2xl font-semibold tracking-tight">{pr.title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{pr.description}</p>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
          {pr.tech.map((t) => {
            const s = findSkill(t);
            return (
              <li key={t} className="flex items-center gap-1.5">
                {s && <SkillIcon icon={s.icon} color={s.color} colorLight={s.colorLight} className="text-base" />}
                {t}
              </li>
            );
          })}
        </ul>
        <div className="mt-5 flex gap-5 text-sm font-medium">
          {pr.github && <a href={pr.github} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1.5"><FaGithub /> Code</a>}
          {pr.live && <a href={pr.live} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1.5"><FiExternalLink /> Live site</a>}
        </div>
      </div>
    </SpotlightCard>
  );
}
