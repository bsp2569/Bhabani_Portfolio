import { motion } from "framer-motion";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold font-mono text-white mb-2"><span className="text-primary">03.</span> Experience</h2>
          <div className="w-full h-[1px] bg-white/10 mt-4 relative">
            <div className="absolute left-0 top-0 h-full w-24 bg-primary" />
          </div>
        </motion.div>

        <div className="space-y-12 border-l border-white/10 pl-6 ml-3">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative"
            >
              <div className="absolute -left-[33px] top-1.5 w-4 h-4 rounded-full bg-background border-2 border-primary" />
              
              <div className="mb-2">
                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                <div className="flex items-center gap-3 text-sm mt-1">
                  <span className="text-primary font-medium">{exp.company}</span>
                  <span className="text-white/30">•</span>
                  <span className="font-mono text-white/50">{exp.period}</span>
                </div>
              </div>
              
              <ul className="space-y-2 mt-4">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="text-white/70 leading-relaxed flex items-start gap-2">
                    <span className="text-primary mt-1.5">▹</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
