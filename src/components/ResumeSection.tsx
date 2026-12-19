import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Megaphone,
  Download,
  FileText,
  CheckCircle2,
  Eye,
  X,
  GraduationCap,
  Briefcase,
  FolderGit2,
  Award,
  TrendingUp,
  Sparkles,
  FileCheck2,
} from 'lucide-react';
import GlassCard from './GlassCard';
import { portfolioData } from '../data/portfolioData';
import {
  downloadFrontendResumePDF,
  downloadDigitalMarketingResumePDF,
  FRONTEND_RESUME_FILENAME,
  DIGITAL_MARKETING_RESUME_FILENAME,
} from '../utils/resumeGenerator';

type ResumeTrackType = 'frontend' | 'digital-marketing';

const ResumeSection: React.FC = () => {
  const [downloadingFrontend, setDownloadingFrontend] = useState(false);
  const [downloadingMarketing, setDownloadingMarketing] = useState(false);
  const [previewTrack, setPreviewTrack] = useState<ResumeTrackType | null>(null);

  const { frontend, digitalMarketing } = portfolioData.resumeTracks;

  const handleFrontendDownload = async () => {
    setDownloadingFrontend(true);
    try {
      await downloadFrontendResumePDF();
    } finally {
      setTimeout(() => setDownloadingFrontend(false), 900);
    }
  };

  const handleMarketingDownload = async () => {
    setDownloadingMarketing(true);
    try {
      await downloadDigitalMarketingResumePDF();
    } finally {
      setTimeout(() => setDownloadingMarketing(false), 900);
    }
  };

  return (
    <section
      id="resumes"
      className="py-24 relative overflow-hidden bg-[var(--bg)] border-t border-[var(--border)]"
    >
      {/* Background Glows */}
      <div className="absolute top-1/4 left-10 w-[420px] h-[420px] bg-[#06B6D4]/5 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-10 w-[420px] h-[420px] bg-[#A855F7]/5 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="container mx-auto px-5 sm:px-8 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 select-none">
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A855F7]/10 border border-[#A855F7]/25 text-[#A855F7] text-[11px] font-mono font-bold tracking-widest uppercase mb-3">
              <FileText size={12} />
              <span>05 // ATS-FRIENDLY RESUMES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--fg)] tracking-tight">
              Specialized Resumes
            </h2>
            <div className="h-1 w-16 bg-gradient-to-r from-[#A855F7] to-[#06B6D4] rounded-full mt-4" />
            <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-2xl mt-4 leading-relaxed">
              Two completely separate, ATS-friendly, selectable-text PDF resumes tailored for each career track — Frontend Development and Digital Marketing — with zero overlap between tracks.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--surface)]/70 border border-[var(--border)] text-xs font-mono text-[var(--text-muted)] shrink-0 w-fit">
            <FileCheck2 size={14} className="text-emerald-400" />
            <span>Selectable Vector PDFs • Independent Downloads</span>
          </div>
        </div>

        {/* Two Separate Resume Preview Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* RESUME 1: FRONTEND DEVELOPER */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex h-full"
          >
            <GlassCard className="group flex flex-col justify-between h-full w-full overflow-hidden rounded-3xl border border-[#06B6D4]/25 bg-[var(--surface)]/45 hover:bg-[var(--surface)] hover:border-[#06B6D4]/55 transition-all duration-500 hover:shadow-2xl hover:shadow-[#06B6D4]/10 text-left">
              <div>
                {/* Distinct Cyan-Indigo Header Banner */}
                <div className="relative p-6 sm:p-8 border-b border-[var(--border)] bg-gradient-to-br from-[#07192f]/95 via-[#0e2240]/90 to-[#0d3b52]/65 text-white overflow-hidden">
                  <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#06B6D4]/20 blur-2xl pointer-events-none" />

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06B6D4]/20 border border-[#06B6D4]/35 text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-100">
                      <Code2 size={13} className="text-[#38BDF8]" />
                      <span>Resume 01 • Technical Track</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono font-semibold text-slate-200">
                      ATS-Friendly PDF
                    </span>
                  </div>

                  <h3 className="relative z-10 text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-1.5">
                    Frontend Developer Resume
                  </h3>
                  <p className="relative z-10 text-xs font-mono text-[#38BDF8] font-semibold">
                    React.js • JavaScript (ES6+) • HTML5 • CSS3 • Tailwind CSS
                  </p>
                </div>

                {/* Preview Body */}
                <div className="p-6 sm:p-8 space-y-5">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#06B6D4] block mb-1.5">
                      Professional Summary
                    </span>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                      {frontend.summary}
                    </p>
                  </div>

                  {/* Included Technical Sections */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-lighter)]/45">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#06B6D4] font-bold mb-1">
                        <Briefcase size={12} />
                        <span>Experience</span>
                      </div>
                      <p className="text-xs font-bold text-[var(--fg)]">
                        {portfolioData.internships.length} Dev Roles &amp; Internships
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-lighter)]/45">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#06B6D4] font-bold mb-1">
                        <FolderGit2 size={12} />
                        <span>Projects</span>
                      </div>
                      <p className="text-xs font-bold text-[var(--fg)]">
                        {portfolioData.projects.length} Web &amp; Mobile Apps
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-lighter)]/45">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#06B6D4] font-bold mb-1">
                        <GraduationCap size={12} />
                        <span>Education</span>
                      </div>
                      <p className="text-xs font-bold text-[var(--fg)]">
                        MCA (7.96) &amp; BCA (8.28)
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-lighter)]/45">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#06B6D4] font-bold mb-1">
                        <Award size={12} />
                        <span>Certifications</span>
                      </div>
                      <p className="text-xs font-bold text-[var(--fg)]">
                        {portfolioData.certificates.length} Verified Tech Certs
                      </p>
                    </div>
                  </div>

                  {/* Skill Highlights */}
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[var(--text-muted)] block mb-2">
                      Included Technical Skills Only
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {frontend.skillGroups[0].items.map((skill) => (
                        <span
                          key={skill}
                          className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-lg bg-[#06B6D4]/10 text-[#06B6D4] border border-[#06B6D4]/25"
                        >
                          {skill}
                        </span>
                      ))}
                      <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-lg bg-[var(--surface-lighter)] text-[var(--text-muted)] border border-[var(--border)]">
                        + Git, GitHub, Firebase, REST APIs
                      </span>
                    </div>
                  </div>

                  {/* Strict Scope Notice */}
                  <div className="flex items-start gap-2 text-[11px] text-[var(--text-muted)] p-3 rounded-xl bg-[var(--surface-lighter)]/35 border border-[var(--border)]">
                    <CheckCircle2 size={14} className="text-[#06B6D4] shrink-0 mt-0.5" />
                    <span>
                      Contains strictly software engineering, frontend projects, GitHub/portfolio links, and technical certifications.
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-6 sm:px-8 sm:pb-8 pt-4 border-t border-[var(--border)] flex flex-col gap-3">
                <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                  <span className="truncate">{FRONTEND_RESUME_FILENAME}</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleFrontendDownload}
                    disabled={downloadingFrontend}
                    data-testid="download-frontend-resume"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-[#06B6D4] to-[#2563EB] text-white font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-[#06B6D4]/25 hover:shadow-xl hover:shadow-[#06B6D4]/40 hover:scale-[1.01] active:scale-95 transition-all disabled:opacity-60 cursor-pointer"
                  >
                    <Download size={15} className={downloadingFrontend ? 'animate-bounce' : ''} />
                    <span>
                      {downloadingFrontend
                        ? 'Generating Frontend PDF...'
                        : 'Download Frontend Developer Resume'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreviewTrack('frontend')}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-lighter)]/60 hover:bg-[var(--surface-lighter)] hover:border-[#06B6D4]/40 text-[var(--fg)] font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                    aria-label="Preview Frontend Developer Resume"
                  >
                    <Eye size={15} className="text-[#06B6D4]" />
                    <span>Preview</span>
                  </button>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* RESUME 2: DIGITAL MARKETING SPECIALIST */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="flex h-full"
          >
            <GlassCard className="group flex flex-col justify-between h-full w-full overflow-hidden rounded-3xl border border-[#A855F7]/25 bg-[var(--surface)]/45 hover:bg-[var(--surface)] hover:border-[#A855F7]/55 transition-all duration-500 hover:shadow-2xl hover:shadow-[#A855F7]/10 text-left">
              <div>
                {/* Distinct Purple-Rose Header Banner */}
                <div className="relative p-6 sm:p-8 border-b border-[var(--border)] bg-gradient-to-br from-[#230b36]/95 via-[#381457]/90 to-[#5b1852]/65 text-white overflow-hidden">
                  <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#EC4899]/20 blur-2xl pointer-events-none" />

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A855F7]/25 border border-[#A855F7]/40 text-[10px] font-mono font-bold uppercase tracking-wider text-purple-100">
                      <Megaphone size={13} className="text-[#F472B6]" />
                      <span>Resume 02 • Marketing Track</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono font-semibold text-slate-200">
                      ATS-Friendly PDF
                    </span>
                  </div>

                  <h3 className="relative z-10 text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-1.5">
                    Digital Marketing Resume
                  </h3>
                  <p className="relative z-10 text-xs font-mono text-[#F472B6] font-semibold">
                    Meta Ads • Facebook &amp; Instagram Ads • Google Search Ads • Lead Gen
                  </p>
                </div>

                {/* Preview Body */}
                <div className="p-6 sm:p-8 space-y-5">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#A855F7] block mb-1.5">
                      Professional Summary
                    </span>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                      {digitalMarketing.summary}
                    </p>
                  </div>

                  {/* Included Marketing Sections */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-lighter)]/45">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#A855F7] font-bold mb-1">
                        <Briefcase size={12} />
                        <span>Experience</span>
                      </div>
                      <p className="text-xs font-bold text-[var(--fg)]">
                        Executive &amp; 6-Mo Trainer
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-lighter)]/45">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#A855F7] font-bold mb-1">
                        <TrendingUp size={12} />
                        <span>Campaigns</span>
                      </div>
                      <p className="text-xs font-bold text-[var(--fg)]">
                        Meta Ads &amp; Google Search Ads
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-lighter)]/45">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#A855F7] font-bold mb-1">
                        <Sparkles size={12} />
                        <span>Reported Reach</span>
                      </div>
                      <p className="text-xs font-bold text-[var(--fg)]">
                        139,033 Impressions (Meta)
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-lighter)]/45">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#A855F7] font-bold mb-1">
                        <GraduationCap size={12} />
                        <span>Education</span>
                      </div>
                      <p className="text-xs font-bold text-[var(--fg)]">
                        MCA (7.96) &amp; BCA (8.28)
                      </p>
                    </div>
                  </div>

                  {/* Skill Highlights */}
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[var(--text-muted)] block mb-2">
                      Included Marketing Competencies Only
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        'Meta Ads Management',
                        'Facebook Ads',
                        'Instagram Ads',
                        'Google Search Ads',
                        'Lead Generation',
                        'Audience Targeting',
                        'Campaign Optimization',
                        'Social Media Marketing',
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-lg bg-[#A855F7]/10 text-[#C084FC] border border-[#A855F7]/25"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Strict Scope Notice */}
                  <div className="flex items-start gap-2 text-[11px] text-[var(--text-muted)] p-3 rounded-xl bg-[var(--surface-lighter)]/35 border border-[var(--border)]">
                    <CheckCircle2 size={14} className="text-[#A855F7] shrink-0 mt-0.5" />
                    <span>
                      Contains strictly paid advertising, social media marketing, campaign case studies, and verified marketing metrics.
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-6 sm:px-8 sm:pb-8 pt-4 border-t border-[var(--border)] flex flex-col gap-3">
                <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                  <span className="truncate">{DIGITAL_MARKETING_RESUME_FILENAME}</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleMarketingDownload}
                    disabled={downloadingMarketing}
                    data-testid="download-marketing-resume"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-[#A855F7] to-[#EC4899] text-white font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-[#A855F7]/25 hover:shadow-xl hover:shadow-[#A855F7]/40 hover:scale-[1.01] active:scale-95 transition-all disabled:opacity-60 cursor-pointer"
                  >
                    <Download size={15} className={downloadingMarketing ? 'animate-bounce' : ''} />
                    <span>
                      {downloadingMarketing
                        ? 'Generating Marketing PDF...'
                        : 'Download Digital Marketing Resume'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreviewTrack('digital-marketing')}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-lighter)]/60 hover:bg-[var(--surface-lighter)] hover:border-[#A855F7]/40 text-[var(--fg)] font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                    aria-label="Preview Digital Marketing Resume"
                  >
                    <Eye size={15} className="text-[#A855F7]" />
                    <span>Preview</span>
                  </button>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>

      {/* Resume Preview Modal rendered via Portal above fixed Navbar */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {previewTrack && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setPreviewTrack(null)}
                data-lenis-prevent
                className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
              >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white text-slate-900 shadow-2xl border border-slate-200 p-6 sm:p-10 text-left relative"
            >
              <button
                type="button"
                onClick={() => setPreviewTrack(null)}
                className="sticky top-0 float-right p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                aria-label="Close Resume Preview"
              >
                <X size={18} />
              </button>

              {previewTrack === 'frontend' ? (
                <div className="space-y-6">
                  <div className="border-b-2 border-blue-900 pb-4">
                    <h3 className="text-2xl font-black text-blue-900">{portfolioData.name}</h3>
                    <p className="text-sm font-bold text-slate-800 mt-1">{frontend.headline}</p>
                    <p className="text-xs text-slate-600 mt-2">
                      {portfolioData.contact.location} | {portfolioData.contact.phone} |{' '}
                      {portfolioData.contact.email} | GitHub | Portfolio
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-blue-900 border-b border-slate-300 pb-1 mb-2">
                      1. Professional Summary - Frontend Developer
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{frontend.summary}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-blue-900 border-b border-slate-300 pb-1 mb-2">
                      2. Technical Skills
                    </h4>
                    <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                      {frontend.skillGroups.map((g) => (
                        <p key={g.label}>
                          <strong className="text-slate-900">{g.label}:</strong> {g.items.join(', ')}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-blue-900 border-b border-slate-300 pb-1 mb-2">
                      3. Developer Internships &amp; Experience
                    </h4>
                    <div className="space-y-3">
                      {portfolioData.internships.map((exp, i) => {
                        const ov =
                          frontend.experienceOverrides[
                            exp.company as keyof typeof frontend.experienceOverrides
                          ];
                        return (
                          <div key={i} className="text-xs sm:text-sm">
                            <div className="flex justify-between font-bold text-slate-900">
                              <span>{ov?.role ?? exp.role}</span>
                              <span className="text-slate-500 font-normal">{exp.period}</span>
                            </div>
                            <p className="text-sky-700 font-semibold">
                              {exp.company} | {exp.location} | {exp.type}
                            </p>
                            <ul className="list-disc pl-5 text-slate-700 mt-1 space-y-0.5">
                              {(ov?.bullets ?? exp.responsibilities).map((b, j) => (
                                <li key={j}>{b}</li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-blue-900 border-b border-slate-300 pb-1 mb-2">
                      4. Frontend Development Projects
                    </h4>
                    <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                      {portfolioData.projects.map((p) => (
                        <p key={p.title}>
                          <strong className="text-slate-900">{p.title}</strong> ({p.tech.join(', ')}) —{' '}
                          {frontend.projectOverrides[p.title as keyof typeof frontend.projectOverrides]
                            ?.description ?? p.description}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-blue-900 border-b border-slate-300 pb-1 mb-2">
                      5. Education &amp; Technical Certifications
                    </h4>
                    <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                      {portfolioData.education.map((e) => (
                        <p key={e.degree}>
                          <strong className="text-slate-900">{e.degree}</strong> — {e.institution} (
                          {e.period}){e.cgpa ? ` | CGPA: ${e.cgpa}` : ''}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex justify-end">
                    <button
                      type="button"
                      onClick={handleFrontendDownload}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#2563EB] text-white font-bold text-xs cursor-pointer"
                    >
                      <Download size={14} />
                      <span>Download Frontend Developer Resume</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="border-b-2 border-purple-800 pb-4">
                    <h3 className="text-2xl font-black text-purple-800">{portfolioData.name}</h3>
                    <p className="text-sm font-bold text-slate-800 mt-1">{digitalMarketing.headline}</p>
                    <p className="text-xs text-slate-600 mt-2">
                      {portfolioData.contact.location} | {portfolioData.contact.phone} |{' '}
                      {portfolioData.contact.email} | LinkedIn | Upwork | Behance
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-purple-800 border-b border-slate-300 pb-1 mb-2">
                      1. Professional Summary - Digital Marketing Specialist
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {digitalMarketing.summary}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-purple-800 border-b border-slate-300 pb-1 mb-2">
                      2. Digital Marketing Skills &amp; Core Competencies
                    </h4>
                    <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                      {digitalMarketing.skillGroups.map((g) => (
                        <p key={g.label}>
                          <strong className="text-slate-900">{g.label}:</strong> {g.items.join(', ')}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-purple-800 border-b border-slate-300 pb-1 mb-2">
                      3. Digital Marketing Experience
                    </h4>
                    <div className="space-y-3">
                      {digitalMarketing.experience.map((exp, i) => (
                        <div key={i} className="text-xs sm:text-sm">
                          <div className="flex justify-between font-bold text-slate-900">
                            <span>{exp.role}</span>
                            <span className="text-slate-500 font-normal">{exp.period}</span>
                          </div>
                          <p className="text-purple-700 font-semibold">
                            {exp.company} | {exp.location} | {exp.type}
                          </p>
                          <ul className="list-disc pl-5 text-slate-700 mt-1 space-y-0.5">
                            {exp.bullets.map((b, j) => (
                              <li key={j}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-purple-800 border-b border-slate-300 pb-1 mb-2">
                      4. Marketing Projects &amp; Campaign Experience
                    </h4>
                    <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                      {portfolioData.digitalMarketingProjects.map((dm) => (
                        <div key={dm.id}>
                          <p className="font-bold text-slate-900">
                            {dm.title} ({dm.platforms.join(', ')})
                          </p>
                          <p className="mt-0.5">{dm.resultsSummary}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-purple-800 border-b border-slate-300 pb-1 mb-2">
                      5. Education
                    </h4>
                    <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                      {portfolioData.education.map((e) => (
                        <p key={e.degree}>
                          <strong className="text-slate-900">{e.degree}</strong> — {e.institution} (
                          {e.period}){e.cgpa ? ` | CGPA: ${e.cgpa}` : ''}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-purple-800 border-b border-slate-300 pb-1 mb-2">
                      6. Digital Marketing Course &amp; Training
                    </h4>
                    <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                      {digitalMarketing.trainingAndCourses.map((course) => (
                        <div key={course.title}>
                          <p>
                            <strong className="text-slate-900">{course.title}</strong> —{' '}
                            {course.institution} ({course.duration})
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5">{course.details}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex justify-end">
                    <button
                      type="button"
                      onClick={handleMarketingDownload}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#EC4899] text-white font-bold text-xs cursor-pointer"
                    >
                      <Download size={14} />
                      <span>Download Digital Marketing Resume</span>
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default ResumeSection;
