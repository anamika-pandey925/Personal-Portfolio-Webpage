import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Globe, Sparkles } from 'lucide-react';
import GlassCard from './GlassCard';
import { portfolioData, ProfessionalProfile } from '../data/portfolioData';

const ProfilePlatformIcon: React.FC<{ id: ProfessionalProfile['id']; className?: string }> = ({
  id,
  className = 'w-6 h-6',
}) => {
  switch (id) {
    case 'portfolio':
      return <Globe className={className} aria-hidden="true" />;
    case 'x':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'behance':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
        </svg>
      );
    case 'hashnode':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M22.351 8.019l-6.37-6.37a5.63 5.63 0 0 0-7.962 0l-6.37 6.37a5.63 5.63 0 0 0 0 7.962l6.37 6.37a5.63 5.63 0 0 0 7.962 0l6.37-6.37a5.63 5.63 0 0 0 0-7.962zM12 15.953a3.953 3.953 0 1 1 0-7.906 3.953 3.953 0 0 1 0 7.906z" />
        </svg>
      );
    case 'dev':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M7.42 10.05c-.18-.16-.46-.23-.84-.23H6v4.36h.58c.37 0 .65-.08.84-.23.21-.17.31-.45.31-.84v-2.22c0-.39-.1-.67-.31-.84zM22 4H2C.9 4 0 4.9 0 6v12c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM9.2 13.52c0 .65-.2 1.17-.6 1.54-.4.37-.96.56-1.69.56H4.4V8.38h2.51c.73 0 1.29.18 1.69.55.4.37.6.89.6 1.55v3.04zm5.19-3.6h-2.5v1.34h1.68v1.45h-1.68v1.4h2.5v1.51h-4.1V8.38h4.1v1.54zm4.82 4.35c-.15.56-.5 1.35-1.16 1.35s-1.01-.79-1.16-1.35l-1.39-5.89h1.62l.93 4.39.93-4.39h1.62l-1.39 5.89z" />
        </svg>
      );
    case 'upwork':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
        </svg>
      );
  }
};

const iconColorClasses: Record<ProfessionalProfile['id'], string> = {
  portfolio: 'bg-[#06B6D4]/15 text-[#06B6D4] border-[#06B6D4]/30 group-hover:bg-[#06B6D4] group-hover:text-white group-hover:border-[#06B6D4]',
  x: 'bg-slate-500/15 text-[var(--fg)] border-[var(--border)] group-hover:bg-slate-900 group-hover:text-white group-hover:border-white/30',
  behance: 'bg-[#1769FF]/15 text-[#1769FF] border-[#1769FF]/30 group-hover:bg-[#1769FF] group-hover:text-white group-hover:border-[#1769FF]',
  hashnode: 'bg-[#2962FF]/15 text-[#2962FF] border-[#2962FF]/30 group-hover:bg-[#2962FF] group-hover:text-white group-hover:border-[#2962FF]',
  dev: 'bg-sky-500/15 text-sky-400 border-sky-500/30 group-hover:bg-slate-950 group-hover:text-white group-hover:border-sky-400/50',
  upwork: 'bg-[#14A800]/15 text-[#14A800] border-[#14A800]/30 group-hover:bg-[#14A800] group-hover:text-white group-hover:border-[#14A800]',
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

        {/* Responsive 6-Profile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {profiles.map((profile, idx) => (
            <motion.a
              key={profile.id}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              whileHover={{ y: -6 }}
              className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-3xl"
              aria-label={`${profile.name} — ${profile.handle} (opens in a new tab)`}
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
                    {profile.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </span>
                  <span className="text-[#A855F7] font-mono text-[11px] uppercase tracking-wider shrink-0">
                    Visit ↗
                  </span>
                </div>
              </GlassCard>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProfessionalProfiles;
