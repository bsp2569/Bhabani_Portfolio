import { Link } from "wouter";
import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowRight } from "lucide-react";

export function ProjectCard({ project }: { project: any }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="group flex flex-col bg-card border border-white/5 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300"
    >
      <div className="p-6 flex-grow">
        {/* Mock visual element */}
        <div className="h-12 w-full flex items-end gap-1 mb-6 opacity-30 group-hover:opacity-100 transition-opacity">
          {[...Array(12)].map((_, i) => (
            <div 
              key={i} 
              className="flex-1 bg-primary/40 rounded-t-sm"
              style={{ height: `${Math.random() * 100}%` }}
            />
          ))}
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        
        <p className="text-white/60 text-sm leading-relaxed mb-6 line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.slice(0, 4).map((tech: string) => (
            <span key={tech} className="text-xs font-mono text-primary/80 bg-primary/10 px-2 py-1 rounded">
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="text-xs font-mono text-white/40 px-2 py-1">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>
      </div>

      <div className="p-6 pt-0 flex items-center justify-between border-t border-white/5 mt-auto">
        <div className="flex gap-4">
          <a href={project.github} className="text-white/50 hover:text-white transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href={project.liveDemo} className="text-white/50 hover:text-white transition-colors">
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
        
        <Link href={`/project/${project.id}`} className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
          Case Study <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
}
