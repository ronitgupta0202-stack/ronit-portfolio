import React from 'react';
import { ArrowUp, Code2, Mail } from 'lucide-react';
import SocialButton from './SocialButton';
import { personalInfo } from '../data/resumeData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#171A1F] border-t border-white/10 py-12 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a href="#home" className="inline-flex items-center gap-2.5 mb-2 focus:outline-none">
              <Code2 className="w-5 h-5 text-[#075FE4] stroke-[2.25]" />
              <span className="font-display font-bold text-white text-lg tracking-tight">
                {personalInfo.name}
              </span>
            </a>
            <p className="text-xs font-mono text-[#9BA4B0]">
              Computer Engineering &bull; University of Mumbai
            </p>
          </div>

          {/* Nav Quick Links */}
          <div className="flex flex-wrap justify-center gap-5 sm:gap-6 text-xs font-medium text-[#B4BCC6]">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#certifications" className="hover:text-white transition-colors">Certifications</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-3">
            <SocialButton
              type="github"
              url={personalInfo.githubUrl}
              iconOnly
              className="p-2.5 rounded-full bg-[#232830] hover:bg-[#2E3540] border border-white/10 text-white transition-colors flex items-center justify-center"
            />
            <SocialButton
              type="linkedin"
              url={personalInfo.linkedinUrl}
              iconOnly
              className="p-2.5 rounded-full bg-[#232830] hover:bg-[#2E3540] border border-white/10 text-white transition-colors flex items-center justify-center"
            />
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-full bg-[#232830] hover:bg-[#2E3540] border border-white/10 text-white transition-colors"
              title="Email Direct"
              aria-label="Email Ronit Gupta"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-full bg-[#075FE4] hover:bg-[#146EF5] text-white transition-colors ml-1 cursor-pointer"
              title="Back to Top"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#9BA4B0] gap-3 text-center sm:text-left">
          <p>&copy; {new Date().getFullYear()} Ronit Gupta. All rights reserved.</p>
          <p>Built with React, Vite &amp; Tailwind CSS</p>
        </div>

      </div>
    </footer>
  );
}
