import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Navbar() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-md border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="font-mono text-xl font-bold tracking-tighter text-primary">
          BSP<span className="text-white/50">_</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <button onClick={() => scrollTo("about")} className="hover:text-primary transition-colors">About</button>
          <button onClick={() => scrollTo("skills")} className="hover:text-primary transition-colors">Skills</button>
          <button onClick={() => scrollTo("experience")} className="hover:text-primary transition-colors">Experience</button>
          <button onClick={() => scrollTo("projects")} className="hover:text-primary transition-colors">Projects</button>
          <button onClick={() => scrollTo("contact")} className="hover:text-primary transition-colors">Contact</button>
        </div>
      </div>
    </motion.nav>
  );
}
