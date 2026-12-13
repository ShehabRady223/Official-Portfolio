import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { FiDownload, FiArrowUpRight, FiArrowUp } from "react-icons/fi";
import Section from "./Section";
import Reveal from "./Reveal";
import Wordmark from "./Wordmark";
import { portfolio as p } from "@/lib/data";

export default function Contact() {
  return (
    <>
      <Section id="contact" title="Let's Work Together">
        <Reveal>
          <p className="max-w-2xl text-lg text-muted">Whether you&apos;re hiring for a team, have a project that needs a developer, or just
            want to talk about one of my projects, I&apos;d love to hear from you. Send me an
            email and I&apos;ll get back to you.</p>
          {/* <p className="max-w-2xl text-lg text-muted">Have a role, a project, or an idea you'd like to talk about? I'm open to full-time opportunities and freelance work. Send me an email and I'll get back to you.</p> */}
          <a href={`mailto:${p.personal.email}`} className="group mt-6 flex items-start gap-2 break-all font-display text-3xl font-semibold tracking-tight sm:text-5xl"><span className="link-u">{p.personal.email}</span><FiArrowUpRight className="mt-1 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" /></a>
          <p className="mt-3 text-sm text-muted">I usually reply within 24 hours. Based in Cairo, Egypt, and happy to work remotely.</p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <a href={p.personal.linkedin} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-2"><FaLinkedinIn className="text-[#0A66C2] dark:text-[#4C9BE8]" /> LinkedIn</a>
            <a href={p.personal.github} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-2"><FaGithub /> GitHub</a>
            <a href={p.personal.cv} download className="link-u inline-flex items-center gap-2"><FiDownload /> Download CV</a>
          </div>
        </Reveal>
      </Section>
      <footer className="px-6 pb-10 text-sm text-muted"><Wordmark text={p.personal.name} /><div className="mx-auto mt-8 flex max-w-5xl items-center justify-between border-t border-line pt-6"><span>© {new Date().getFullYear()} {p.personal.name}</span><a href="#top" className="group inline-flex items-center gap-2 transition-colors hover:text-fg">Back to top <FiArrowUp className="transition-transform duration-300 group-hover:-translate-y-1" /></a></div></footer>
    </>
  );
}
