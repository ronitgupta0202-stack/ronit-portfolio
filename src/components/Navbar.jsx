import React, { useState, useEffect } from 'react';
import { Code2, FileText, X } from 'lucide-react';
import { personalInfo } from '../data/resumeData';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = navItems.map(item => item.href.substring(1));
      const scrollPosition = window.scrollY + 130;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#1B1F24]/95 backdrop-blur-md border-b border-white/10 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-4">
        
        {/* Reference-style Brand Mark: Blue </> Icon + Bold White Name */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 group focus:outline-none shrink-0"
        >
          <Code2 className="w-6 h-6 text-[#075FE4] group-hover:text-[#1A73F8] transition-colors stroke-[2.25]" />
          <span className="font-display font-bold text-white text-lg sm:text-xl tracking-tight">
            {personalInfo.name}
          </span>
        </a>

        {/* Desktop Navigation Links + Resume Action */}
        <div className="hidden lg:flex items-center gap-7">
          <nav aria-label="Main navigation" className="flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[#B4BCC6] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href={personalInfo.resumePdfUrl}
            download="Ronit-Gupta-Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#075FE4] hover:bg-[#146EF5] text-white text-xs font-semibold tracking-wide transition-colors shrink-0"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Tablet & Mobile Controls */}
        <div className="flex lg:hidden items-center gap-3">
          <a
            href={personalInfo.resumePdfUrl}
            download="Ronit-Gupta-Resume.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#075FE4] hover:bg-[#146EF5] text-white text-xs font-semibold transition-colors min-h-[40px]"
            aria-label="Download Resume"
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span>Resume</span>
          </a>

          {/* Minimal 2-line hamburger toggle matching reference image */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white hover:text-[#B4BCC6] focus:outline-none min-h-[40px] min-w-[40px] flex items-center justify-center transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <span className="flex flex-col gap-[6px] w-6" aria-hidden="true">
                <span className="w-full h-[2px] bg-white rounded-full block" />
                <span className="w-full h-[2px] bg-white rounded-full block" />
              </span>
            )}
          </button>
        </div>

      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1B1F24]/98 backdrop-blur-lg border-b border-white/10 px-5 sm:px-8 pt-3 pb-6 mt-3 shadow-2xl">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#232830] text-white'
                      : 'text-[#B4BCC6] hover:bg-[#232830]/60 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#075FE4]" />}
                </a>
              );
            })}
          </nav>

          <div className="pt-4 mt-3 border-t border-white/10">
            <a
              href={personalInfo.resumePdfUrl}
              download="Ronit-Gupta-Resume.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#075FE4] hover:bg-[#146EF5] text-white font-semibold text-xs tracking-wide transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume PDF</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
