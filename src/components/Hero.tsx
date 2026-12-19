import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, Github, Linkedin, Terminal, CheckCircle2, Code2, Megaphone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import {
  downloadFrontendResumePDF,
  downloadDigitalMarketingResumePDF,
} from '../utils/resumeGenerator';
import {
  LeetCodeIcon,
  InstagramIcon,
  WhatsAppIcon,
  XTwitterIcon,
  BehanceIcon,
  HashnodeIcon,
  DevCommunityIcon,
  UpworkIcon,
  FacebookIcon,
  ThreadsIcon,
  YahooMailIcon,
} from './SocialIcons';

interface HeroProps {
  onProjectsClick: () => void;
  onContactClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onProjectsClick, onContactClick }) => {
  const { name, role, socialLinks } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section 
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 lg:py-24 overflow-hidden bg-[var(--bg)]"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#A855F7]/15 via-[#06B6D4]/10 to-transparent blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[320px] h-[320px] bg-[#A855F7]/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="container mx-auto px-5 sm:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Introduction & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Availability Badge */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] dark:bg-white/[0.03] border border-white/[0.09] shadow-sm backdrop-blur-md mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold tracking-wide text-[var(--fg)]/90">
                Open to Frontend Developer Opportunities
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-[var(--fg)] leading-[1.08] mb-3"
            >
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-[#06B6D4]">{name}</span>
            </motion.h1>

            {/* Second Line Role */}
            <motion.h2 
              variants={itemVariants}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--fg)]/80 mb-6 flex items-center gap-3 flex-wrap"
            >
              <span>{role}</span>
              <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-[#A855F7]/10 text-[#A855F7] border border-[#A855F7]/25">
                React.js | JavaScript | Digital Marketing
              </span>
            </motion.h2>

            {/* Short Description */}
            <motion.p 
              variants={itemVariants}
              className="text-base sm:text-lg text-[var(--text-muted)] font-normal leading-relaxed mb-8 max-w-2xl"
            >
              {portfolioData.about.bio}
            </motion.p>

            {/* Primary Action Buttons */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col gap-3 mb-10 w-full"
            >
              <div className="flex flex-wrap items-center gap-3 w-full">
                {/* View My Work */}
                <button
                  onClick={onProjectsClick}
                  className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#A855F7] to-[#7C3AED] text-white font-bold text-sm tracking-wide transition-all duration-300 shadow-lg shadow-[#A855F7]/25 hover:shadow-xl hover:shadow-[#A855F7]/40 hover:scale-[1.02] active:scale-95 focus:outline-none w-full sm:w-auto cursor-pointer"
                >
                  <span>View My Work</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Contact Me */}
                <button
                  onClick={onContactClick}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[var(--border)] bg-[var(--surface-lighter)]/40 hover:bg-[var(--surface-lighter)] text-[var(--fg)] font-bold text-sm tracking-wide transition-all duration-300 hover:border-[#A855F7]/40 hover:scale-[1.02] active:scale-95 focus:outline-none w-full sm:w-auto cursor-pointer"
                >
                  <span>Get In Touch</span>
                </button>
              </div>

              {/* Dual Independent Resume Download Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 w-full">
                <button
                  type="button"
                  onClick={() => downloadFrontendResumePDF()}
                  className="group inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[#06B6D4]/35 bg-[#06B6D4]/10 hover:bg-gradient-to-r hover:from-[#06B6D4] hover:to-[#2563EB] text-[var(--fg)] hover:text-white font-semibold text-xs tracking-wide transition-all duration-300 hover:border-transparent hover:shadow-lg hover:shadow-[#06B6D4]/25 active:scale-95 focus:outline-none w-full sm:w-auto cursor-pointer"
                >
                  <Code2 size={14} className="text-[#06B6D4] group-hover:text-white shrink-0 transition-colors" />
                  <Download size={13} className="shrink-0" />
                  <span>Download Frontend Developer Resume</span>
                </button>

                <button
                  type="button"
                  onClick={() => downloadDigitalMarketingResumePDF()}
                  className="group inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[#A855F7]/35 bg-[#A855F7]/10 hover:bg-gradient-to-r hover:from-[#A855F7] hover:to-[#EC4899] text-[var(--fg)] hover:text-white font-semibold text-xs tracking-wide transition-all duration-300 hover:border-transparent hover:shadow-lg hover:shadow-[#A855F7]/25 active:scale-95 focus:outline-none w-full sm:w-auto cursor-pointer"
                >
                  <Megaphone size={14} className="text-[#A855F7] group-hover:text-white shrink-0 transition-colors" />
                  <Download size={13} className="shrink-0" />
                  <span>Download Digital Marketing Resume</span>
                </button>
              </div>
            </motion.div>

            {/* Social Links & Quick Contact */}
            <motion.div 
              variants={itemVariants}
              className="flex items-center flex-wrap gap-2.5 sm:gap-3 pt-4 border-t border-[var(--border)] w-full max-w-xl"
            >
              <span className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] mr-1 sm:mr-2">
                Connect //
              </span>

              <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
                {/* GitHub */}
                <a 
                  href={socialLinks.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 sm:p-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--fg)]/70 hover:text-white hover:bg-[#A855F7] hover:border-[#A855F7] transition-all duration-300 hover:scale-110 shadow-sm" 
                  aria-label="GitHub Profile"
                >
                  <Github size={16} />
                </a>

                {/* LinkedIn */}
                <a 
                  href={socialLinks.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 sm:p-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--fg)]/70 hover:text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] transition-all duration-300 hover:scale-110 shadow-sm" 
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={16} />
                </a>

                {/* LeetCode */}
                <a 
                  href={socialLinks.leetcode} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 sm:p-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--fg)]/70 hover:text-white hover:bg-[#FFA116] hover:border-[#FFA116] transition-all duration-300 hover:scale-110 shadow-sm" 
                  aria-label="LeetCode Profile"
                >
                  <LeetCodeIcon size={16} />
                </a>

                {/* Instagram with Instagram gradient on hover */}
                <a 
                  href={socialLinks.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 sm:p-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--fg)]/70 hover:text-white hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:border-transparent transition-all duration-300 hover:scale-110 shadow-sm" 
                  aria-label="Instagram Profile @BUILDWITHANAMIKA"
                  title="@BUILDWITHANAMIKA"
                >
                  <InstagramIcon size={16} />
                </a>

                {/* WhatsApp with WhatsApp green on hover */}
                <a 
                  href={socialLinks.whatsapp} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 sm:p-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--fg)]/70 hover:text-white hover:bg-[#25D366] hover:border-[#25D366] transition-all duration-300 hover:scale-110 shadow-sm" 
                  aria-label="Chat on WhatsApp"
                >
                  <WhatsAppIcon size={16} />
                </a>

                {/* X (Twitter) */}
                <a
                  href={socialLinks.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 sm:p-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--fg)]/70 hover:text-white hover:bg-slate-900 hover:border-white/30 transition-all duration-300 hover:scale-110 shadow-sm"
                  aria-label="X (Twitter) Profile"
                  title="X (Twitter)"
                >
                  <XTwitterIcon size={16} />
                </a>

                {/* Behance */}
                <a
                  href={socialLinks.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 sm:p-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--fg)]/70 hover:text-white hover:bg-[#1769FF] hover:border-[#1769FF] transition-all duration-300 hover:scale-110 shadow-sm"
                  aria-label="Behance Portfolio"
                  title="Behance"
                >
                  <BehanceIcon size={16} />
                </a>

                {/* Hashnode */}
                <a
                  href={socialLinks.hashnode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 sm:p-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--fg)]/70 hover:text-white hover:bg-[#2962FF] hover:border-[#2962FF] transition-all duration-300 hover:scale-110 shadow-sm"
                  aria-label="Hashnode Blog"
                  title="Hashnode"
                >
                  <HashnodeIcon size={16} />
                </a>

                {/* DEV Community */}
                <a
                  href={socialLinks.dev}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 sm:p-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--fg)]/70 hover:text-white hover:bg-slate-950 hover:border-sky-400/50 transition-all duration-300 hover:scale-110 shadow-sm"
                  aria-label="DEV Community Profile"
                  title="DEV Community"
                >
                  <DevCommunityIcon size={16} />
                </a>

                {/* Upwork */}
                <a
                  href={socialLinks.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 sm:p-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--fg)]/70 hover:text-white hover:bg-[#14A800] hover:border-[#14A800] transition-all duration-300 hover:scale-110 shadow-sm"
                  aria-label="Upwork Freelancer Profile"
                  title="Upwork"
                >
                  <UpworkIcon size={16} />
                </a>

                {/* Facebook */}
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 sm:p-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--fg)]/70 hover:text-white hover:bg-[#1877F2] hover:border-[#1877F2] transition-all duration-300 hover:scale-110 shadow-sm"
                  aria-label="Facebook Profile"
                  title="Facebook"
                >
                  <FacebookIcon size={16} />
                </a>

                {/* Threads */}
                <a
                  href={socialLinks.threads}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 sm:p-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--fg)]/70 hover:text-white hover:bg-neutral-900 hover:border-white/30 transition-all duration-300 hover:scale-110 shadow-sm"
                  aria-label="Threads Profile @buildwithanamika"
                  title="Threads (@buildwithanamika)"
                >
                  <ThreadsIcon size={16} />
                </a>

                {/* Yahoo Mail */}
                <a
                  href={socialLinks.yahooMail}
                  className="p-2 sm:p-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--fg)]/70 hover:text-white hover:bg-[#6001D2] hover:border-[#6001D2] transition-all duration-300 hover:scale-110 shadow-sm"
                  aria-label="Yahoo Mail anamikapandey08@yahoo.com"
                  title="Yahoo Mail: anamikapandey08@yahoo.com"
                >
                  <YahooMailIcon size={16} />
                </a>
              </div>
            </motion.div>
          </motion.div>


          {/* Right Column: 3D Developer Code Visual Card */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="relative w-full max-w-[480px]"
            >
              {/* Outer Glow Halo */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#A855F7] via-[#6366F1] to-[#06B6D4] rounded-3xl opacity-20 blur-xl -z-10 group-hover:opacity-40 transition-opacity duration-700" />

              {/* Code Terminal Mockup Card */}
              <div className="rounded-3xl border border-white/[0.1] bg-[#0c101c]/90 backdrop-blur-2xl shadow-2xl overflow-hidden font-mono text-left">
                {/* Terminal Header Bar */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#111728]/80 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
                    <Terminal size={12} className="text-[#A855F7]" />
                    <span>DeveloperProfile.tsx</span>
                  </div>
                  <div className="text-[10px] text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                    Active
                  </div>
                </div>

                {/* Code Content */}
                <div className="p-5 text-xs sm:text-[13px] leading-relaxed text-slate-300 overflow-x-auto selection:bg-[#A855F7]/30">
                  <p className="text-slate-500 italic">// Frontend Developer Profile</p>
                  <p className="mt-1">
                    <span className="text-[#F43F5E]">const</span> <span className="text-[#38BDF8]">developer</span>: <span className="text-[#FBBF24]">DeveloperProfile</span> = &#123;
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">name:</span> <span className="text-[#34D399]">'Anamika Pandey'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">role:</span> <span className="text-[#34D399]">'Frontend Developer'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">education:</span> <span className="text-[#34D399]">'MCA @ Galgotias University'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">coreStack:</span> [
                  </p>
                  <p className="pl-8 text-[#A855F7]">
                    'React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'TypeScript'
                  </p>
                  <p className="pl-4">],</p>
                  <p className="pl-4">
                    <span className="text-slate-400">digitalMarketing:</span> [
                  </p>
                  <p className="pl-8 text-[#38BDF8]">
                    'Meta Ads', 'Google Ads', 'Lead Generation', 'Analytics'
                  </p>
                  <p className="pl-4">],</p>
                  <p className="pl-4">
                    <span className="text-slate-400">status:</span> <span className="text-emerald-400">'Ready for Impact 🚀'</span>
                  </p>
                  <p>&#125;;</p>

                  <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-400 font-sans">
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <CheckCircle2 size={13} className="text-emerald-400" />
                      Compiled successfully
                    </span>
                    <span className="text-[#A855F7] font-mono font-bold">0 errors / 0 warnings</span>
                  </div>
                </div>
              </div>

              {/* Floating Technology Badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -top-5 -right-4 p-2.5 sm:p-3 rounded-2xl bg-[#0c101c]/90 border border-white/10 shadow-xl backdrop-blur-xl items-center gap-2 text-xs font-bold text-white z-20 pointer-events-none"
              >
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#61DAFB]/15 flex items-center justify-center text-[#61DAFB] text-sm">
                  ⚛️
                </div>
                <span>React Specialist</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="hidden sm:flex absolute -bottom-5 -left-4 p-2.5 sm:p-3 rounded-2xl bg-[#0c101c]/90 border border-white/10 shadow-xl backdrop-blur-xl items-center gap-2 text-xs font-bold text-white z-20 pointer-events-none"
              >
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#38BDF8]/15 flex items-center justify-center text-[#38BDF8] text-sm">
                  🎨
                </div>
                <span>Modern UI / UX</span>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;

