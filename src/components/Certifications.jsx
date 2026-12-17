import React from 'react';
import { CheckCircle2, ShieldCheck, BarChart3, Leaf, Cpu } from 'lucide-react';
import { certifications } from '../data/resumeData';

export default function Certifications() {
  const getCertIcon = (category) => {
    const cls = "w-5 h-5 text-[#075FE4]";
    if (category.includes('Software')) return <Cpu className={cls} />;
    if (category.includes('Cyber')) return <ShieldCheck className={cls} />;
    if (category.includes('Analytics')) return <BarChart3 className={cls} />;
    return <Leaf className={cls} />;
  };

  return (
    <section id="certifications" className="py-20 sm:py-24 md:py-28 bg-[#171A1F] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 text-left">
          <div className="w-12 h-[3px] bg-[#075FE4] mb-5" />
          <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#9BA4B0] mb-2">
            Credentials
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight">
            Industry Certifications &amp; Job Simulations
          </h2>
          <p className="mt-3 text-[#9BA4B0] text-sm sm:text-base max-w-2xl">
            Verified enterprise simulations and industry certifications across software engineering, security, analytics, and sustainability.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-left">
          {certifications.map((cert, idx) => (
            <article key={idx} className="dev-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#1B1F24] border border-white/10 flex items-center justify-center shrink-0">
                      {getCertIcon(cert.category)}
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-[#9BA4B0] block uppercase tracking-wider">
                        {cert.issuer}
                      </span>
                      <h3 className="font-display text-base sm:text-lg font-bold text-white mt-0.5">
                        {cert.title}
                      </h3>
                    </div>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full bg-[#1B1F24] border border-white/10 text-[#B4BCC6] font-mono text-[11px] shrink-0">
                    {cert.subtitle}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#B4BCC6] leading-relaxed mb-5">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-[#B4BCC6] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#075FE4] shrink-0" />
                  {cert.date}
                </span>

                <span className="text-[#9BA4B0]">
                  {cert.category}
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
