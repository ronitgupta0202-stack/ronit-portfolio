import React from 'react';
import { Calendar, MapPin, CheckCircle2, Building2 } from 'lucide-react';
import { experience } from '../data/resumeData';

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 md:py-28 bg-[#1B1F24] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 text-left">
          <div className="w-12 h-[3px] bg-[#075FE4] mb-5" />
          <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#9BA4B0] mb-2">
            Experience
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight">
            Internship &amp; Practical Experience
          </h2>
          <p className="mt-3 text-[#9BA4B0] text-sm sm:text-base max-w-2xl">
            Hands-on technical roles across generative AI dataset curation, CAD drafting, and web application development.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 text-left">
          {experience.map((exp, idx) => (
            <article
              key={idx}
              className="dev-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-white/10">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[#075FE4]/15 text-[#66A3FF] border border-[#075FE4]/30">
                        {exp.type}
                      </span>
                      <span className="text-xs font-mono text-[#B4BCC6] flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#9BA4B0]" />
                        {exp.company}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {exp.role}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#9BA4B0] pt-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#075FE4]" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#9BA4B0]" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <div className="pt-5 space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9BA4B0] block">
                    Key Contributions
                  </span>
                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#B4BCC6] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#075FE4] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-2">
                {exp.skillsUsed.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-1 rounded-md bg-[#1B1F24] border border-white/10 text-xs font-mono text-[#B4BCC6]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
