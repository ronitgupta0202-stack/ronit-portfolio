import React from 'react';
import {
  GraduationCap,
  Globe2,
  BookOpen,
  CheckCircle2,
  Calendar,
  MapPin,
  Trophy,
  Cpu,
  Layers,
  ArrowRight
} from 'lucide-react';
import { personalInfo, education, languages, learningMindset } from '../data/resumeData';

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 md:py-28 bg-[#171A1F] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16 text-left">
          <div>
            <div className="w-12 h-[3px] bg-[#075FE4] mb-5" />
            <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#9BA4B0] mb-2">
              About Me
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-tight">
              Academic Foundation &amp; Engineering Focus
            </h2>
          </div>

          <a href="#experience" className="dev-link-underline shrink-0 self-start lg:self-end">
            <span>View Experience</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Main 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch mb-8">
          
          {/* Professional Summary Card */}
          <div className="lg:col-span-7 dev-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between text-left">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#1B1F24] border border-white/10 flex items-center justify-center text-[#075FE4] shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">Professional Summary</h3>
                  <p className="text-xs font-mono text-[#9BA4B0]">Software Engineering &amp; Applied AI</p>
                </div>
              </div>

              <p className="text-[#B4BCC6] leading-relaxed text-sm sm:text-base mb-6">
                {personalInfo.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-white/10">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#075FE4] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Algorithmic Problem Solving</h4>
                    <p className="text-xs text-[#9BA4B0] mt-0.5">Strong fundamentals in Python and Java core programming.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#075FE4] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">AI Model &amp; Data Curation</h4>
                    <p className="text-xs text-[#9BA4B0] mt-0.5">Dataset validation, content curation, and structured publishing.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between text-xs text-[#9BA4B0] font-mono gap-2">
              <span>{personalInfo.location}</span>
              <span className="text-white">University of Mumbai</span>
            </div>
          </div>

          {/* Education & Languages Card */}
          <div className="lg:col-span-5 dev-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between text-left">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#1B1F24] border border-white/10 flex items-center justify-center text-[#075FE4] shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">Education</h3>
                  <p className="text-xs font-mono text-[#9BA4B0]">Degree &amp; Specialization</p>
                </div>
              </div>

              {education.map((edu, idx) => (
                <div key={idx} className="space-y-4">
                  <div>
                    <h4 className="text-base font-bold text-white leading-snug">{edu.degree}</h4>
                    <p className="text-sm font-medium text-[#B4BCC6] mt-1">{edu.institution}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#9BA4B0]">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#075FE4] shrink-0" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#9BA4B0] shrink-0" />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 text-xs text-[#B4BCC6] pt-4 border-t border-white/10">
                    {edu.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#075FE4] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-[#9BA4B0] mb-2.5">
                <Globe2 className="w-3.5 h-3.5 text-[#075FE4]" />
                <span>Spoken Languages</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang, lIdx) => (
                  <div
                    key={lIdx}
                    className="px-2.5 py-1 rounded-md bg-[#1B1F24] border border-white/10 text-xs font-mono text-[#B4BCC6]"
                  >
                    <span className="text-white font-medium">{lang.name}:</span> {lang.proficiency}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Continuous Learning Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
          {learningMindset.map((item, idx) => (
            <div key={idx} className="dev-card rounded-2xl p-6">
              <div className="w-9 h-9 rounded-lg bg-[#1B1F24] border border-white/10 flex items-center justify-center text-[#075FE4] mb-4">
                {idx === 0 ? <Trophy className="w-4 h-4" /> : idx === 1 ? <Cpu className="w-4 h-4" /> : <Layers className="w-4 h-4" />}
              </div>
              <h4 className="font-display text-base font-bold text-white mb-1.5">{item.title}</h4>
              <p className="text-xs sm:text-sm text-[#9BA4B0] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
