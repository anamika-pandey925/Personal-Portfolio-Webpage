import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import GlassCard from './GlassCard';
import { portfolioData, ProfessionalProfile } from '../data/portfolioData';
import {
  PortfolioGlobeIcon,
  XTwitterIcon,
  BehanceIcon,
  HashnodeIcon,
  DevCommunityIcon,
  UpworkIcon,
  FacebookIcon,
  ThreadsIcon,
  YahooMailIcon,
} from './SocialIcons';

const ProfilePlatformIcon: React.FC<{ id: ProfessionalProfile['id']; className?: string }> = ({
  id,
  className = 'w-6 h-6',
}) => {
  switch (id) {
    case 'portfolio':
      return <PortfolioGlobeIcon size={20} className={className} />;
    case 'x':
      return <XTwitterIcon size={20} className={className} />;
    case 'behance':
      return <BehanceIcon size={20} className={className} />;
    case 'hashnode':
      return <HashnodeIcon size={20} className={className} />;
    case 'dev':
      return <DevCommunityIcon size={20} className={className} />;
    case 'upwork':
      return <UpworkIcon size={20} className={className} />;
    case 'facebook':
      return <FacebookIcon size={20} className={className} />;
    case 'threads':
      return <ThreadsIcon size={20} className={className} />;
    case 'yahoo':
      return <YahooMailIcon size={20} className={className} />;
  }
};

const iconColorClasses: Record<ProfessionalProfile['id'], string> = {
  portfolio: 'bg-[#06B6D4]/15 text-[#06B6D4] border-[#06B6D4]/30 group-hover:bg-[#06B6D4] group-hover:text-white group-hover:border-[#06B6D4]',
  x: 'bg-slate-500/15 text-[var(--fg)] border-[var(--border)] group-hover:bg-slate-900 group-hover:text-white group-hover:border-white/30',
  behance: 'bg-[#1769FF]/15 text-[#1769FF] border-[#1769FF]/30 group-hover:bg-[#1769FF] group-hover:text-white group-hover:border-[#1769FF]',
  hashnode: 'bg-[#2962FF]/15 text-[#2962FF] border-[#2962FF]/30 group-hover:bg-[#2962FF] group-hover:text-white group-hover:border-[#2962FF]',
  dev: 'bg-sky-500/15 text-sky-400 border-sky-500/30 group-hover:bg-slate-950 group-hover:text-white group-hover:border-sky-400/50',
  upwork: 'bg-[#14A800]/15 text-[#14A800] border-[#14A800]/30 group-hover:bg-[#14A800] group-hover:text-white group-hover:border-[#14A800]',
  facebook: 'bg-[#1877F2]/15 text-[#1877F2] border-[#1877F2]/30 group-hover:bg-[#1877F2] group-hover:text-white group-hover:border-[#1877F2]',
  threads: 'bg-slate-500/15 text-[var(--fg)] border-[var(--border)] group-hover:bg-neutral-900 group-hover:text-white group-hover:border-white/30',
  yahoo: 'bg-[#6001D2]/15 text-[#8B5CF6] border-[#6001D2]/30 group-hover:bg-[#6001D2] group-hover:text-white group-hover:border-[#6001D2]',
};

const ProfessionalProfiles: React.FC = () => {
  const profiles = portfolioData.professionalProfiles;

  return (
    <section
      id="profiles"
      className="py-24 relative overflow-hidden bg-[var(--bg)] border-t border-[var(--border)]"
    >
      {/* Ambient Background Glows */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#06B6D4]/5 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#A855F7]/5 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="container mx-auto px-5 sm:px-8 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 select-none">
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A855F7]/10 border border-[#A855F7]/25 text-[#A855F7] text-[11px] font-mono font-bold tracking-widest uppercase mb-3">
              <Sparkles size={12} />
              <span>09 // MY PROFESSIONAL PROFILES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--fg)] tracking-tight">
              Connect With Me
            </h2>
            <div className="h-1 w-16 bg-gradient-to-r from-[#A855F7] to-[#06B6D4] rounded-full mt-4" />
          </div>

          <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md text-left md:text-right leading-relaxed">
            Explore my portfolio, technical writing, UI/UX showcases, and freelance presence across platforms.
          </p>
        </div>

        {/* Responsive Profile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {profiles.map((profile, idx) => {
            const isMailto = profile.url.startsWith('mailto:');
            return (
            <motion.a
              key={profile.id}
              href={profile.url}
              target={isMailto ? undefined : '_blank'}
              rel={isMailto ? undefined : 'noopener noreferrer'}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              whileHover={{ y: -6 }}
              className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-3xl"
              aria-label={`${profile.name} — ${profile.handle}${isMailto ? '' : ' (opens in a new tab)'}`}
            >
              <GlassCard className="h-full p-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/45 hover:bg-[var(--surface)] hover:border-[#A855F7]/45 transition-all duration-300 flex flex-col justify-between text-left relative overflow-hidden">
                {/* Subtle corner hover glow */}
                <div
                  className="absolute -top-10 -right-10 w-28 h-28 rounded-full opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500 pointer-events-none"
                  style={{ backgroundColor: profile.accentColor }}
                />

                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-sm shrink-0 ${iconColorClasses[profile.id]}`}
                    >
                      <ProfilePlatformIcon id={profile.id} className="w-5 h-5" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--surface-lighter)]/80 border border-[var(--border)] text-[var(--text-muted)]">
                        {profile.category}
                      </span>
                      <span className="w-8 h-8 rounded-full border border-[var(--border)] bg-[var(--surface-lighter)]/60 flex items-center justify-center text-[var(--text-muted)] group-hover:text-white group-hover:bg-gradient-to-tr group-hover:from-[#A855F7] group-hover:to-[#06B6D4] group-hover:border-transparent transition-all duration-300">
                        <ArrowUpRight
                          size={14}
                          className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        />
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-[var(--fg)] group-hover:text-[#A855F7] transition-colors tracking-tight mb-1">
                    {profile.name}
                  </h3>
                  <p className="text-xs font-mono text-[#06B6D4] font-semibold mb-3 truncate">
                    {profile.handle}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {profile.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-[var(--border)] flex items-center justify-between text-xs font-semibold">
                  <span className="text-[var(--text-muted)] group-hover:text-[var(--fg)] transition-colors truncate max-w-[80%]">
                    {profile.url.replace(/^https?:\/\//, '').replace(/^mailto:/, '').replace(/\/$/, '')}
                  </span>
                  <span className="text-[#A855F7] font-mono text-[11px] uppercase tracking-wider shrink-0">
                    {isMailto ? 'Email ↗' : 'Visit ↗'}
                  </span>
                </div>
              </GlassCard>
            </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProfessionalProfiles;
