"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion, useScroll } from "framer-motion";
import { FiSun, FiMoon } from "react-icons/fi";
import { portfolio as p } from "@/lib/data";

const links = ["about", "skills", "projects", "contact"];

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    links.forEach((l) => { const el = document.getElementById(l); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  const dark = resolvedTheme === "dark";

  return (
    <motion.header initial={{ y: -56, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 bg-bg/80 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6" aria-label="Main">
        <a href="#top" className="font-display font-semibold tracking-tight">{p.personal.name}</a>
        <div className="flex items-center gap-5 sm:gap-7">
          <ul className="flex items-center gap-4 text-sm sm:gap-7">
            {links.map((l) => (
              <li key={l} className={l === "about" || l === "skills" ? "hidden sm:block" : ""}>
                <a href={`#${l}`} className={`link-u capitalize transition-colors ${active === l ? "text-fg" : "text-muted hover:text-fg"}`}>{l}</a>
              </li>
            ))}
          </ul>
          <motion.button whileTap={{ scale: 0.88, rotate: 20 }} aria-label="Toggle theme" onClick={() => setTheme(dark ? "light" : "dark")}
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg">
            {mounted && (dark ? <FiSun /> : <FiMoon />)}
          </motion.button>
        </div>
      </nav>
      <div className="h-px bg-line/70"><motion.div style={{ scaleX: scrollYProgress }} className="h-px origin-left bg-fg" /></div>
    </motion.header>
  );
}
