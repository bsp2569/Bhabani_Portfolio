import { motion } from "framer-motion";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-card/30">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold font-mono text-white mb-2">
            <span className="text-primary">02.</span> Core Competencies
          </h2>
          <div className="w-full h-[1px] bg-white/10 mt-4 relative">
            <div className="absolute left-0 top-0 h-full w-24 bg-primary" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 bg-card/50 border border-white/5 rounded-xl hover:border-primary/30 transition-colors"
            >
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map(skill => (
                  <a
                    key={skill.name}
                    href={skill.docs}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`skill-tag-${skill.name.toLowerCase().replace(/\s+/g, "-")}`}
                    className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-white/80 font-mono hover:bg-primary/10 hover:border-primary/40 hover:text-white transition-all cursor-pointer"
                  >
                    {skill.name}
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
