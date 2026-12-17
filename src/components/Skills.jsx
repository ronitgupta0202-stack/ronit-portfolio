import React from 'react';
import {
  Code2,
  Coffee,
  FileCode,
  Layout,
  Palette,
  FileJson,
  Sparkles,
  Eye,
  PenTool,
  Users,
  Wrench
} from 'lucide-react';
import { skillCategories } from '../data/resumeData';

export default function Skills() {
  const renderSkillIcon = (iconName) => {
    const cls = "w-4 h-4 text-[#075FE4]";
    switch (iconName) {
      case 'Code2': return <Code2 className={cls} />;
      case 'Coffee': return <Coffee className={cls} />;
      case 'FileCode': return <FileCode className={cls} />;
      case 'Layout': return <Layout className={cls} />;
      case 'Palette': return <Palette className={cls} />;
      case 'FileJson': return <FileJson className={cls} />;
      case 'Sparkles': return <Sparkles className={cls} />;
      case 'Eye': return <Eye className={cls} />;
      case 'PenTool': return <PenTool className={cls} />;
      case 'Users': return <Users className={cls} />;
      default: return <Wrench className={cls} />;
    }
  };

  return (
    <section id="skills" className="py-20 sm:py-24 md:py-28 bg-[#1B1F24] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 text-left">
          <div className="w-12 h-[3px] bg-[#075FE4] mb-5" />
          <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#9BA4B0] mb-2">
            Capabilities
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight">
            Technical Skills &amp; Stack
          </h2>
          <p className="mt-3 text-[#9BA4B0] text-sm sm:text-base max-w-2xl">
            Structured competencies backed by academic coursework, internships, and production builds.
          </p>
        </div>

        {/* Categorized Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-left">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="dev-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {cat.category}
                  </h3>
                  <span className="text-[11px] font-mono text-[#B4BCC6] bg-[#1B1F24] px-2.5 py-0.5 rounded-full border border-white/10">
                    {cat.skills.length} skills
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#9BA4B0] mb-6 leading-relaxed">
                  {cat.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center justify-between p-3.5 rounded-xl bg-[#1B1F24] border border-white/10 hover:border-[#075FE4]/50 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="p-1.5 rounded-lg bg-[#232830] border border-white/10 shrink-0">
                          {renderSkillIcon(skill.icon)}
                        </div>
                        <span className="text-xs sm:text-sm font-medium text-white truncate">
                          {skill.name}
                        </span>
                      </div>

                      <span className="text-[10px] sm:text-[11px] font-mono text-[#9BA4B0] shrink-0 ml-2">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
