import { motion } from "framer-motion";
import { Mail, ArrowRight, Github, Linkedin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Transmission Sent",
      description: "Your message has been logged. I'll respond shortly.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Initialize Connection</h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Whether you have a data problem to solve, a GenAI implementation to build, or just want to discuss analytics architectures.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-white/10 rounded-xl p-8 max-w-xl mx-auto text-left"
        >
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-sm font-mono text-white/60 mb-2">Name</label>
              <input 
                required 
                className="w-full bg-background border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm font-mono text-white/60 mb-2">Email</label>
              <input 
                required 
                type="email"
                className="w-full bg-background border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-sm font-mono text-white/60 mb-2">Message</label>
              <textarea 
                required 
                rows={4}
                className="w-full bg-background border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                placeholder="How can I help?"
              />
            </div>
            <button type="submit" className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-medium py-3 rounded-md hover:bg-primary/90 transition-colors mt-4">
              Send Message <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="mailto:bhabanishankarpanigrahi997@gmail.com" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm">
              <Mail className="w-4 h-4" /> bhabanishankarpanigrahi997@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/bhabani-shankar-panigrahi-a2bb51226" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm">
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
            <a href="https://github.com/bsp2569" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm">
              <Github className="w-4 h-4" /> GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
