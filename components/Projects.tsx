import Section from "./Section";
import ProjectsGrid from "./ProjectsGrid";
import { projects } from "@/lib/data";
import { resolveProjectImage } from "@/lib/projectImage";

export default function Projects() {
  const items = projects.map((project) => ({ project, image: resolveProjectImage(project.title, project.image) }));
  return (
    <Section id="projects" title="Projects">
      <ProjectsGrid items={items} />
    </Section>
  );
}
