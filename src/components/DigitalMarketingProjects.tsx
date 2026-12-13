import React from 'react';
import { motion } from 'framer-motion';
import {
  Megaphone,
  Search,
  CheckCircle2,
  UserCheck,
  Wrench,
  BarChart3,
  Calendar,
  TrendingUp,
  Layers,
  Target,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import GlassCard from './GlassCard';
import { portfolioData, DigitalMarketingProject } from '../data/portfolioData';

const MetaBrandIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 10.5C10.4 8.3 8.9 7 7.5 7 5.6 7 4 9 4 12c0 1.7.6 3 1.5 3 .9 0 1.9-1.1 3-3l3.5-1.5zM12 13.5C13.6 15.7 15.1 17 16.5 17c1.9 0 3.5-2 3.5-5 0-1.7-.6-3-1.5-3-.9 0-1.9 1.1-3 3L12 13.5z"
      stroke="url(#dm-meta-grad)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <defs>
      <linearGradient id="dm-meta-grad" x1="4" y1="7" x2="20" y2="17" gradientUnits="userSpaceOnUse">
        <stop stopColor="#38BDF8" />
        <stop offset="1" stopColor="#A855F7" />
      </linearGradient>
    </defs>
  </svg>
);

const MarketingCaseStudyCard: React.FC<{
  project: DigitalMarketingProject;
  index: number;
}> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="flex h-full"
    >
      <GlassCard className="group flex flex-col h-full w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]/45 hover:bg-[var(--surface)] hover:border-[#A855F7]/40 transition-all duration-500 hover:shadow-2xl hover:shadow-[#A855F7]/10 text-left">
        {/* Top Navy-to-Purple Gradient Header */}
        <div className="relative p-6 sm:p-8 border-b border-[var(--border)] bg-gradient-to-br from-[#0b132b]/95 via-[#161e3d]/90 to-[#3b1d6a]/50 text-white overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.18, 0.28, 0.18] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-[#A855F7]/25 blur-2xl pointer-events-none"
          />
          <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-[#06B6D4]/15 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[10px] font-mono font-bold uppercase tracking-wider text-white">
              <MetaBrandIcon className="w-4 h-4" />
              <span>{project.badge}</span>
            </div>

            {project.reportingPeriod && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#A855F7]/20 border border-[#A855F7]/35 text-[10px] font-mono font-semibold text-purple-100">
                <Calendar size={11} className="text-[#C084FC]" />
                <span>Meta Reporting: {project.reportingPeriod}</span>
              </div>
            )}
          </div>

          <div className="relative z-10">
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#38BDF8] font-bold mb-1.5">
              {project.client} • {project.platform}
            </p>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-snug">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between gap-7">
          {/* Overview + Role & Platforms */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h4 className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest font-bold text-[#A855F7] mb-2">
                  <Layers size={13} />
                  <span>Project Overview</span>
                </h4>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {project.overview}
                </p>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest font-bold text-[#A855F7] mb-3">
                  <Target size={13} />
                  <span>Campaign Scope &amp; Objectives</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.objectives.map((objective, oIdx) => (
                    <motion.div
                      key={oIdx}
                      whileHover={{ x: 3 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-lighter)]/35 hover:border-[#A855F7]/35 transition-colors"
                    >
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#A855F7] to-[#06B6D4] shrink-0" />
                      <span className="text-xs font-semibold text-[var(--fg)]/90">
                        {objective}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest font-bold text-[#A855F7] mb-3">
                  <CheckCircle2 size={13} />
                  <span>Key Responsibilities</span>
                </h4>
                <ul className="space-y-2.5">
                  {project.responsibilities.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--fg)]/85 leading-relaxed"
                    >
                      <CheckCircle2 size={15} className="text-[#A855F7] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-4 rounded-2xl border border-[#A855F7]/20 bg-gradient-to-br from-[#A855F7]/[0.08] via-[#6366F1]/[0.05] to-transparent">
                <h4 className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest font-bold text-[#A855F7] mb-1.5">
                  <UserCheck size={13} />
                  <span>My Role</span>
                </h4>
                <p className="text-xs sm:text-sm font-bold text-[var(--fg)] leading-snug">
                  {project.role}
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-lighter)]/45">
                <h4 className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest font-bold text-[#06B6D4] mb-2.5">
                  <Globe size={13} />
                  <span>Advertising Platforms</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.platforms.map((plat, pIdx) => (
                    <span
                      key={pIdx}
                      className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[var(--surface)] text-[var(--fg)]/90 border border-[var(--border)]"
                    >
                      {plat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-lighter)]/35">
                <h4 className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest font-bold text-[#A855F7] mb-2.5">
                  <Wrench size={13} />
                  <span>Tools &amp; Analytics</span>
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.tools.map((tool, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[var(--surface)] text-[var(--fg)]/85 font-medium border border-[var(--border)] hover:border-[#A855F7]/30 transition-colors"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Platform Breakdown & Verified Campaign Results */}
          {project.platformBreakdowns && project.platformBreakdowns.length > 0 && (
            <div className="pt-6 border-t border-[var(--border)]">
              <h4 className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest font-bold text-[#06B6D4] mb-4">
                <BarChart3 size={13} />
                <span>Platform Execution &amp; Verified Campaign Statistics</span>
              </h4>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {project.platformBreakdowns.map((plat, bIdx) => {
                  const isMetaBlock = plat.name.toLowerCase().includes('meta');
                  return (
                    <div
                      key={bIdx}
                      className="p-5 rounded-2xl border border-[var(--border)] bg-gradient-to-br from-[#0e172a]/70 via-[var(--surface-lighter)]/50 to-[#A855F7]/[0.05] flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center shrink-0">
                              {isMetaBlock ? (
                                <MetaBrandIcon className="w-5 h-5" />
                              ) : (
                                <Search size={16} className="text-[#38BDF8]" />
                              )}
                            </div>
                            <div>
                              <h5 className="text-sm font-extrabold text-[var(--fg)]">
                                {plat.name}
                              </h5>
                              <span className="text-[11px] font-mono text-[var(--text-muted)]">
                                {plat.subtitle}
                              </span>
                            </div>
                          </div>
                        </div>

                        <ul className="space-y-1.5 mb-4">
                          {plat.highlights.map((hl, hIdx) => (
                            <li
                              key={hIdx}
                              className="flex items-start gap-2 text-xs text-[var(--fg)]/85 leading-relaxed"
                            >
                              <CheckCircle2
                                size={13}
                                className={`shrink-0 mt-0.5 ${isMetaBlock ? 'text-[#A855F7]' : 'text-[#06B6D4]'}`}
                              />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {plat.metrics && plat.metrics.length > 0 ? (
                        <div className="space-y-3 pt-3 border-t border-[var(--border)]">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            {plat.metrics.map((metric, mIdx) => (
                              <div
                                key={mIdx}
                                className="p-3 rounded-xl border border-[var(--border)] bg-[var(--surface)]/80"
                              >
                                <span className="text-[9px] font-mono uppercase tracking-wider text-[var(--text-muted)] block mb-0.5">
                                  {metric.label}
                                </span>
                                <span className="text-sm sm:text-base font-extrabold text-[var(--fg)] tracking-tight block">
                                  {metric.value}
                                </span>
                              </div>
                            ))}
                          </div>

                          {plat.trackedKpis && plat.trackedKpis.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] font-bold">
                                Tracked KPIs:
                              </span>
                              {plat.trackedKpis.map((kpi, kIdx) => (
                                <span
                                  key={kIdx}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#06B6D4]/10 text-[#06B6D4] border border-[#06B6D4]/25"
                                >
                                  <TrendingUp size={10} />
                                  {kpi}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="pt-3 border-t border-[var(--border)] flex items-center gap-2 text-xs text-[var(--text-muted)]">
                          <ShieldCheck size={14} className="text-[#06B6D4] shrink-0" />
                          <span>{plat.note}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="text-xs text-[var(--text-muted)] leading-relaxed mt-4">
                {project.resultsSummary}
              </p>
            </div>
          )}
        </div>
      </GlassCard>
    </motion.div>
  );
};

const DigitalMarketingProjects: React.FC = () => {
  const caseStudies = portfolioData.digitalMarketingProjects;

  return (
    <section
      id="digital-marketing-projects"
      className="py-24 relative overflow-hidden bg-[var(--bg)] border-t border-[var(--border)]"
    >
      {/* Ambient Navy & Purple Gradient Glows */}
      <div className="absolute top-1/4 left-0 w-[480px] h-[480px] bg-[#6366F1]/5 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-0 w-[460px] h-[460px] bg-[#A855F7]/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container mx-auto px-5 sm:px-8 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 select-none">
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A855F7]/10 border border-[#A855F7]/25 text-[#A855F7] text-[11px] font-mono font-bold tracking-widest uppercase mb-3">
              <Megaphone size={12} />
              <span>04B // DIGITAL MARKETING</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--fg)] tracking-tight">
              Digital Marketing Projects
            </h2>
            <div className="h-1 w-16 bg-gradient-to-r from-[#A855F7] to-[#06B6D4] rounded-full mt-4" />
            <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-2xl mt-4 leading-relaxed">
              Independent paid advertising case study alongside my Web Development Projects — covering Meta Ads Manager and Google Search campaigns, targeting, budget management, and performance analysis.
            </p>
          </div>

          {/* Profile Tag */}
          <div className="inline-flex flex-col items-start sm:items-end text-left sm:text-right px-4 py-3 rounded-2xl bg-[var(--surface)]/60 border border-[var(--border)] shrink-0 w-fit">
            <span className="text-xs font-extrabold text-[var(--fg)] tracking-tight">
              {portfolioData.name}
            </span>
            <span className="text-[11px] font-mono text-[#A855F7] font-semibold">
              {portfolioData.headline}
            </span>
          </div>
        </div>

        {/* Case Study Grid */}
        <div className={caseStudies.length === 1 ? 'grid grid-cols-1 gap-8' : 'grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch'}>
          {caseStudies.map((project, index) => (
            <MarketingCaseStudyCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DigitalMarketingProjects;
