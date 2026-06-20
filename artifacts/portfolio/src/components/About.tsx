import { motion } from "framer-motion";
import { Database, LineChart, BrainCircuit, Award, ExternalLink } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold font-mono text-white mb-2"><span className="text-primary">01.</span> Background</h2>
          <div className="w-full h-[1px] bg-white/10 mt-4 relative">
            <div className="absolute left-0 top-0 h-full w-24 bg-primary" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              B.Tech Civil Engineering graduate from <strong className="text-white font-semibold">IIT (BHU), Varanasi</strong> with hands-on experience in Python, SQL, machine learning, dashboard automation, reporting, ETL pipelines, data validation, customer segmentation, and GenAI-based analytics systems.
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              I specialize in bridging the gap between raw, unstructured datasets and actionable business intelligence, using everything from classical statistical methods to modern RAG architectures.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="p-6 bg-card border border-white/5 rounded-lg">
              <Database className="w-8 h-8 text-primary mb-4" />
              <div className="text-2xl font-bold text-white mb-1">Data Eng</div>
              <div className="text-sm text-white/60">ETL & Validation</div>
            </div>
            <div className="p-6 bg-card border border-white/5 rounded-lg">
              <LineChart className="w-8 h-8 text-indigo-400 mb-4" />
              <div className="text-2xl font-bold text-white mb-1">Analytics</div>
              <div className="text-sm text-white/60">BI & Dashboards</div>
            </div>
            <div className="p-6 bg-card border border-white/5 rounded-lg sm:col-span-2 flex items-center gap-6">
              <BrainCircuit className="w-10 h-10 text-cyan-400 shrink-0" />
              <div>
                <div className="text-2xl font-bold text-white mb-1">GenAI & ML</div>
                <div className="text-sm text-white/60">RAG, LangChain, Predictive Modeling</div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 pt-10 border-t border-white/5"
        >
          <h3 className="text-sm font-mono text-white/40 uppercase tracking-widest mb-5">Certifications</h3>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://assets.nextleap.app/submissions/Data_analyst_SQL-d2c215e8-3937-4e21-aa9b-e701dd2ac2d0.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-card border border-white/10 rounded-md text-sm text-white/70 hover:text-white hover:border-primary/50 transition-all group"
            >
              <Award className="w-4 h-4 text-primary shrink-0" />
              NextLeap Data Analyst Fellowship
              <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <div className="flex items-center gap-2 px-4 py-2 bg-card border border-white/10 rounded-md text-sm text-white/70">
              <Award className="w-4 h-4 text-indigo-400 shrink-0" />
              IBM Data Science Professional Certificate
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-card border border-white/10 rounded-md text-sm text-white/70">
              <Award className="w-4 h-4 text-cyan-400 shrink-0" />
              Data Structures & Algorithms – GeeksforGeeks
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
