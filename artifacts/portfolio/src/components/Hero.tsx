import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin } from "lucide-react";
import avatarPhoto from "@assets/Screenshot_2026-06-20_at_11.02.39_AM_1781933565597.png";

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[128px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-8 h-[1px] bg-primary" />
            <span className="font-mono text-primary text-sm tracking-wider uppercase">Systems Online</span>
          </motion.div>

          {/* Name + avatar row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-5 mb-4"
          >
            {/* Circle avatar */}
            <div className="relative shrink-0">
              <div className="absolute inset-0 rounded-full bg-primary/30 blur-md scale-110" />
              <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-primary/50 overflow-hidden shadow-lg shadow-primary/20">
                <img
                  src={avatarPhoto}
                  alt="Bhabani Shankar Panigrahi"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
              Bhabani Shankar <br className="hidden sm:block" />Panigrahi
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl font-mono text-white/60 mb-8"
          >
            Data Scientist <span className="text-primary/50">|</span> Data Analyst <span className="text-primary/50">|</span> GenAI Analytics Builder
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg text-white/70 leading-relaxed mb-10 max-w-2xl"
          >
            I build data analytics, machine learning, dashboarding, and GenAI-powered insight systems that convert raw data into business decisions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={scrollToProjects}
              className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-sm hover:bg-primary/90 transition-colors"
            >
              View Projects <ArrowDown className="w-4 h-4" />
            </button>
            <a
              href="/resume.pdf"
              className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-white font-medium rounded-sm hover:bg-white/10 transition-colors"
            >
              Download Resume <Download className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/bsp2569"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 text-white rounded-sm hover:bg-white/10 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/bhabani-shankar-panigrahi-a2bb51226"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 text-white rounded-sm hover:bg-white/10 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
