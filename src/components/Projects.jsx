import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  Cpu,
  Eye,
  Tv,
  X,
  Code,
  Workflow,
  Sparkles
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { projects } from '../data/resumeData';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const getProjectIcon = (id) => {
    switch (id) {
      case 'ecobatch-ai':
        return <Sparkles className="w-5 h-5 text-[#075FE4]" />;
      case 'attendance-face-detection':
        return <Eye className="w-5 h-5 text-[#075FE4]" />;
      case 'cinema-ticket-booking':
        return <Tv className="w-5 h-5 text-[#075FE4]" />;
      case 'industrial-approval-workflow':
        return <Workflow className="w-5 h-5 text-[#075FE4]" />;
      case 'revunivo-ai':
        return <Cpu className="w-5 h-5 text-[#075FE4]" />;
      default:
        return <Code className="w-5 h-5 text-[#075FE4]" />;
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-24 md:py-28 bg-[#171A1F] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16 text-left">
          <div>
            <div className="w-12 h-[3px] bg-[#075FE4] mb-5" />
            <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#9BA4B0] mb-2">
              My Portfolio
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight">
              Featured Engineering Projects
            </h2>
            <p className="mt-3 text-[#9BA4B0] text-sm sm:text-base max-w-2xl">
              Selected builds spanning AI review generation, real-time facial recognition, batch optimization, and Java OOP architecture.
            </p>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch text-left">
          {projects.map((project, index) => {
            const hasRepo = Boolean(project.githubUrl && project.githubUrl.trim().length > 0);

            return (
              <article
                key={project.id}
                className="dev-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between group"
              >
                <div>
                  {/* Card Top Meta */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#1B1F24] border border-white/10 flex items-center justify-center shrink-0">
                        {getProjectIcon(project.id)}
                      </div>
                      <span className="font-mono text-xs text-[#9BA4B0]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-[#1B1F24] border border-white/10 text-[11px] font-mono text-[#B4BCC6]">
                      {project.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1.5 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-[#66A3FF] mb-4">
                    {project.tagline}
                  </p>

                  {/* Overview */}
                  <p className="text-[#B4BCC6] text-sm leading-relaxed mb-5 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md bg-[#1B1F24] border border-white/10 text-xs font-mono text-[#B4BCC6]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-white/10">
                    {project.keyFeatures.slice(0, 2).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-[#B4BCC6]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#075FE4] shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  {hasRepo ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#B4BCC6] hover:text-white transition-colors"
                    >
                      <GithubIcon className="w-4 h-4 text-[#075FE4]" />
                      <span>View Code</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9BA4B0]">
                      <Code className="w-3.5 h-3.5 text-[#075FE4]" />
                      <span>Featured Solution</span>
                    </span>
                  )}

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="dev-link-underline cursor-pointer"
                  >
                    <span>Project Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

      </div>

      {/* Project Specs Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#232830] border border-white/15 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-lg bg-[#1B1F24] hover:bg-[#2A303A] border border-white/10 text-[#B4BCC6] hover:text-white transition-colors cursor-pointer"
              aria-label="Close Project Modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4 pr-10">
              <div className="w-10 h-10 rounded-xl bg-[#1B1F24] border border-white/10 flex items-center justify-center shrink-0">
                {getProjectIcon(selectedProject.id)}
              </div>
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#1B1F24] text-[#B4BCC6] border border-white/10">
                  {selectedProject.badge}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                  {selectedProject.title}
                </h3>
              </div>
            </div>

            <p className="text-xs font-mono text-[#66A3FF] mb-4">{selectedProject.tagline}</p>

            <p className="text-[#B4BCC6] text-sm leading-relaxed mb-6">
              {selectedProject.description}
            </p>

            <div className="mb-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9BA4B0] block mb-3">
                Key Features &amp; Capabilities
              </span>
              <ul className="space-y-2.5">
                {selectedProject.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#B4BCC6]">
                    <CheckCircle2 className="w-4 h-4 text-[#075FE4] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9BA4B0] block mb-3">
                Technologies Used
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md bg-[#1B1F24] border border-white/10 text-xs font-mono text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-white/10 flex items-center justify-between flex-wrap gap-3">
              {selectedProject.githubUrl && selectedProject.githubUrl.trim().length > 0 ? (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#075FE4] hover:bg-[#146EF5] text-white font-semibold text-xs transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
              ) : (
                <span className="text-xs font-mono text-[#9BA4B0] flex items-center gap-1.5">
                  <Code className="w-4 h-4 text-[#075FE4]" />
                  <span>Repository Configurable</span>
                </span>
              )}

              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-full bg-[#1B1F24] hover:bg-[#2A303A] border border-white/10 text-[#B4BCC6] hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
