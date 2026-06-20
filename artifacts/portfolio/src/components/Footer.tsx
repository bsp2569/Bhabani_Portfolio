import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-white/80 font-semibold font-mono">Bhabani Shankar Panigrahi</p>
          <p className="text-white/40 text-xs mt-1">Data Scientist · Data Analyst · GenAI Builder</p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="mailto:bhabanishankarpanigrahi997@gmail.com"
            className="text-white/40 hover:text-white transition-colors"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/bhabani-shankar-panigrahi-a2bb51226"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://github.com/bsp2569"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
