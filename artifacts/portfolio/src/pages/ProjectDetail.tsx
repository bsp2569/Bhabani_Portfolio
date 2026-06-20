import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { ArrowLeft, ExternalLink, Github, Database, Activity, GitCommit, Target, BarChart2, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Project not found. <Link href="/" className="ml-2 text-primary hover:underline">Go back</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 flex flex-col">
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link href="/#projects" className="inline-flex items-center gap-2 text-white/50 hover:text-white mb-8 transition-colors text-sm font-mono">
            <ArrowLeft className="w-4 h-4" /> Return to Dashboard
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {project.title}
          </h1>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.techStack.map(tech => (
              <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-primary font-mono">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {project.github && project.github !== "#" && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 text-white rounded-md hover:bg-white/10 transition-colors text-sm font-medium"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
            )}
            {project.liveDemo && project.liveDemo !== "#" && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium"
              >
                <ExternalLink className="w-4 h-4" /> Live Demo
              </a>
            )}
            {project.nextleap && (
              <a
                href={project.nextleap}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-md hover:bg-cyan-500/20 transition-colors text-sm font-medium"
              >
                <BookOpen className="w-4 h-4" /> View on NextLeap
              </a>
            )}
          </div>
        </motion.div>

        <div className="space-y-12">
          {/* Problem Statement */}
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            <h2 className="text-xl font-mono text-primary flex items-center gap-2 mb-4">
              <Target className="w-5 h-5" /> Problem Statement
            </h2>
            <p className="text-white/80 leading-relaxed text-lg bg-card border border-white/5 p-6 rounded-lg">
              {project.problem}
            </p>
          </motion.section>

          {/* Dataset & Features */}
          <div className="grid md:grid-cols-2 gap-8">
            <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <h2 className="text-xl font-mono text-primary flex items-center gap-2 mb-4">
                <Database className="w-5 h-5" /> Dataset
              </h2>
              <div className="bg-card border border-white/5 p-6 rounded-lg h-full">
                <p className="text-white/70 leading-relaxed text-sm">
                  {project.dataset}
                </p>
              </div>
            </motion.section>

            <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              <h2 className="text-xl font-mono text-primary flex items-center gap-2 mb-4">
                <GitCommit className="w-5 h-5" /> Feature Engineering
              </h2>
              <div className="bg-card border border-white/5 p-6 rounded-lg h-full">
                <p className="text-white/70 leading-relaxed text-sm">
                  {project.featureEngineering}
                </p>
              </div>
            </motion.section>
          </div>

          {/* KPIs Tracked */}
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            <h2 className="text-xl font-mono text-primary flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5" /> KPIs Tracked
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {project.kpis.map((kpi: string, i: number) => (
                <div key={i} className="bg-card border border-white/5 p-4 rounded-lg text-center flex items-center justify-center">
                  <span className="text-white/90 text-sm font-medium">{kpi}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Approach & Impact */}
          <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <h2 className="text-xl font-mono text-primary flex items-center gap-2 mb-4">
              <BarChart2 className="w-5 h-5" /> ML / Analytics Approach
            </h2>
            <div className="bg-card border-l-2 border-primary/50 p-6 rounded-r-lg mb-8">
              <p className="text-white/80 leading-relaxed">
                {project.approach}
              </p>
            </div>

            <h2 className="text-xl font-mono text-primary flex items-center gap-2 mb-4">
              Business Impact
            </h2>
            <div className="bg-primary/10 border border-primary/20 p-6 rounded-lg">
              <p className="text-white font-medium leading-relaxed text-lg">
                {project.impact}
              </p>
            </div>
          </motion.section>

          {/* Bottom action row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-3 pt-4 border-t border-white/5"
          >
            {project.github && project.github !== "#" && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 text-white rounded-md hover:bg-white/10 transition-colors text-sm font-medium"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
            )}
            {project.liveDemo && project.liveDemo !== "#" && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm font-medium"
              >
                <ExternalLink className="w-4 h-4" /> Live Demo
              </a>
            )}
            {project.nextleap && (
              <a
                href={project.nextleap}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-md hover:bg-cyan-500/20 transition-colors text-sm font-medium"
              >
                <BookOpen className="w-4 h-4" /> View on NextLeap
              </a>
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
