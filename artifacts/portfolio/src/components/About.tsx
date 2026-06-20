import { motion } from "framer-motion";
import { Database, LineChart, BrainCircuit, Award } from "lucide-react";
import profilePhoto from "@assets/IMG_4095_1781933473100.jpeg";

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
          <h2 className="text-3xl font-bold font-mono text-white mb-2">
            <span className="text-primary">01.</span> Background
          </h2>
          <div className="w-full h-[1px] bg-white/10 mt-4 relative">
            <div className="absolute left-0 top-0 h-full w-24 bg-primary" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 items-start">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex justify-center md:justify-start"
          >
            <div className="relative w-56 h-56 md:w-64 md:h-64 shrink-0">
              <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-2xl scale-110" />
              <div className="relative w-full h-full rounded-2xl border border-primary/30 overflow-hidden shadow-2xl">
                <img
                  src={profilePhoto}
                  alt="Bhabani Shankar Panigrahi"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-full h-full rounded-2xl border border-white/10 -z-10" />
            </div>
          </motion.div>

          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-1"
          >
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              B.Tech Civil Engineering graduate from{" "}
              <strong className="text-white font-semibold">IIT (BHU), Varanasi</strong>{" "}
              with hands-on experience in Python, SQL, machine learning, dashboard automation,
              reporting, ETL pipelines, data validation, customer segmentation, and GenAI-based
              analytics systems.
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              I specialize in bridging the gap between raw, unstructured datasets and actionable
              business intelligence, using everything from classical statistical methods to modern
              RAG architectures.
            </p>
          </motion.div>

          {/* Stat cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4"
          >
            <div className="p-5 bg-card border border-white/5 rounded-lg flex items-center gap-4">
              <Database className="w-7 h-7 text-primary shrink-0" />
              <div>
                <div className="text-lg font-bold text-white">Data Engineering</div>
                <div className="text-sm text-white/60">ETL & Validation</div>
              </div>
            </div>
            <div className="p-5 bg-card border border-white/5 rounded-lg flex items-center gap-4">
              <LineChart className="w-7 h-7 text-indigo-400 shrink-0" />
              <div>
                <div className="text-lg font-bold text-white">Analytics</div>
                <div className="text-sm text-white/60">BI & Dashboards</div>
              </div>
            </div>
            <div className="p-5 bg-card border border-white/5 rounded-lg flex items-center gap-4 sm:col-span-2 md:col-span-1">
              <BrainCircuit className="w-7 h-7 text-cyan-400 shrink-0" />
              <div>
                <div className="text-lg font-bold text-white">GenAI & ML</div>
                <div className="text-sm text-white/60">RAG, LangChain, Predictive Modeling</div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 pt-10 border-t border-white/5"
        >
          <h3 className="text-sm font-mono text-white/40 uppercase tracking-widest mb-5">Certifications</h3>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-card border border-white/10 rounded-md text-sm text-white/70">
              <Award className="w-4 h-4 text-primary shrink-0" />
              NextLeap Data Analyst Fellowship
            </div>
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
