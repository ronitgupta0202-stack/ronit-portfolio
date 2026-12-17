import React from 'react';
import { ArrowRight, ChevronDown, Mail, Phone } from 'lucide-react';
import SocialButton from './SocialButton';
import { personalInfo } from '../data/resumeData';
import profilePhoto from '../assets/ronit-profile.jpg';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-36 lg:pb-0 min-h-[auto] lg:min-h-[760px] flex items-center overflow-hidden bg-[#1B1F24]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column - Signature Accent Bar, Display Heading, Intro & Blue Circular Scroll CTA */}
          <div className="lg:col-span-5 flex flex-col items-start text-left lg:pb-16">
            <div className="w-14 sm:w-16 h-[4px] bg-white mb-6 sm:mb-8" />

            <h1 className="font-display text-4xl sm:text-5xl xl:text-[56px] font-bold text-white leading-[1.08] tracking-[-0.025em]">
              I'm Ronit, a Software &amp; AI Developer
            </h1>

            <p className="mt-5 text-[#9BA4B0] text-sm sm:text-base leading-relaxed max-w-md">
              Computer Engineering student at University of Mumbai with hands-on experience in AI Content Curation, CAD &amp; Web Development, Python, Java, and OpenCV.
            </p>

            {/* Primary Circular Blue Action + Direct Download Resume Link */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-6 sm:gap-7">
              <a
                href="#about"
                aria-label="Scroll to About Me section"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#075FE4] hover:bg-[#146EF5] flex items-center justify-center text-white transition-all duration-200 hover:translate-y-0.5 shadow-lg shadow-[#075FE4]/25 shrink-0"
              >
                <ChevronDown className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.2]" />
              </a>

              <a
                href={personalInfo.resumePdfUrl}
                download="Ronit-Gupta-Resume.pdf"
                className="dev-link-underline"
              >
                <span>Download Resume</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Center Column - Vertical Dark Studio Profile Frame matching Reference Composition */}
          <div className="lg:col-span-4 flex justify-center lg:self-end">
            <div className="relative w-full max-w-[330px] sm:max-w-[360px] lg:max-w-full rounded-t-3xl bg-[#232830] border-x border-t border-white/10 pt-8 pb-7 px-6 flex flex-col items-center text-center shadow-2xl">
              
              {/* Finalized Circular Profile Photo & Non-Overlapping Badge */}
              <div className="relative mb-7">
                <div className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-[#1B1F24] border-2 border-white/15 overflow-hidden shadow-lg">
                  <div
                    className="absolute inset-0"
                    style={{
                      transform: 'translate(-4.1%, -27.06%) scale(1.55)',
                      transformOrigin: 'center center',
                    }}
                  >
                    <img
                      src={profilePhoto}
                      alt={`${personalInfo.name} portrait`}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-auto max-w-none select-none"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <span className="px-3 py-1 rounded-full bg-[#075FE4] text-white font-mono text-[10px] font-semibold tracking-wider uppercase shadow-md border border-[#1B1F24]">
                    BE Comp Engg
                  </span>
                </div>
              </div>

              <h2 className="font-display text-xl font-bold text-white tracking-tight">
                {personalInfo.name}
              </h2>
              <p className="text-xs font-medium text-[#9BA4B0] mt-1">
                {personalInfo.subtext}
              </p>

              {/* Key Verified Facts Row */}
              <div className="w-full grid grid-cols-3 gap-2 mt-6 pt-5 border-t border-white/10 text-center">
                <div>
                  <span className="block font-display text-lg font-bold text-white">2027</span>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-[#9BA4B0]">Graduating</span>
                </div>
                <div className="border-x border-white/10">
                  <span className="block font-display text-lg font-bold text-white">2</span>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-[#9BA4B0]">Internships</span>
                </div>
                <div>
                  <span className="block font-display text-lg font-bold text-white">5</span>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-[#9BA4B0]">Projects</span>
                </div>
              </div>

              <p className="mt-5 text-[11px] font-mono text-[#9BA4B0]">
                {personalInfo.location} &bull; Open for Roles
              </p>
            </div>
          </div>

          {/* Right Column - Exact Reference Editorial Sidebar (About Me, My Work, Follow Me) */}
          <div className="lg:col-span-3 flex flex-col text-left lg:pb-14">
            
            {/* About Me Block */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-white mb-2.5">
                About Me
              </h2>
              <p className="text-sm text-[#9BA4B0] leading-relaxed mb-4">
                B.Tech Computer Engineering student passionate about Software Development, Generative AI, and building practical applications.
              </p>
              <a href="#about" className="dev-link-underline">
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="border-t border-white/10 my-6 sm:my-7" />

            {/* My Work Block */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-white mb-2.5">
                My Work
              </h2>
              <p className="text-sm text-[#9BA4B0] leading-relaxed mb-4">
                Explore real-world builds spanning RevunivoAI, OpenCV face detection, EcoBatch AI, and Java OOP systems.
              </p>
              <a href="#projects" className="dev-link-underline">
                <span>Browse Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="border-t border-white/10 my-6 sm:my-7" />

            {/* Follow Me Icon Row */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-white mb-3.5">
                Follow Me
              </h2>
              <div className="flex items-center gap-5">
                <SocialButton
                  type="github"
                  url={personalInfo.githubUrl}
                  iconOnly
                  iconClassName="w-[18px] h-[18px] shrink-0"
                  className="text-white/85 hover:text-[#075FE4] transition-colors inline-flex items-center justify-center"
                />
                <SocialButton
                  type="linkedin"
                  url={personalInfo.linkedinUrl}
                  iconOnly
                  iconClassName="w-[18px] h-[18px] shrink-0"
                  className="text-white/85 hover:text-[#075FE4] transition-colors inline-flex items-center justify-center"
                />
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-white/85 hover:text-[#075FE4] transition-colors inline-flex items-center justify-center"
                  title={`Email: ${personalInfo.email}`}
                  aria-label="Send email"
                >
                  <Mail className="w-[18px] h-[18px]" />
                </a>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="text-white/85 hover:text-[#075FE4] transition-colors inline-flex items-center justify-center"
                  title={`Call: +91 ${personalInfo.phone}`}
                  aria-label="Call phone"
                >
                  <Phone className="w-[18px] h-[18px]" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
