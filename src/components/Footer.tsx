import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ChevronUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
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

interface FooterProps {
  onScrollTop: () => void;
}

const Footer: React.FC<FooterProps> = ({ onScrollTop }) => {
  const { name, role } = portfolioData;
  const { email } = portfolioData.contact;
  const { linkedin, github, leetcode, instagram, whatsapp, x, behance, hashnode, dev, upwork, facebook, threads, yahooMail } = portfolioData.socialLinks;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--surface)]/40 py-12 font-sans select-none transition-colors duration-300">
      <div className="container mx-auto px-5 sm:px-8 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <div className="flex items-center gap-2">
            <span className="text-base font-extrabold text-[var(--fg)] tracking-tight">
              ANAMIKA<span className="text-[#A855F7]">.</span>
            </span>
            <span className="text-xs font-mono text-[var(--text-muted)]">• {role}</span>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            © {currentYear} {name}. Designed &amp; Developed with React &amp; TypeScript.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center flex-wrap gap-2.5">
          <a 
            href={github} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2.5 rounded-full bg-[var(--surface-lighter)] text-[var(--fg)] hover:text-white hover:bg-[#A855F7] transition-all duration-300 shadow-sm hover:scale-110"
            aria-label="GitHub Profile"
          >
            <Github size={16} />
          </a>
          <a 
            href={linkedin} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2.5 rounded-full bg-[var(--surface-lighter)] text-[var(--fg)] hover:text-white hover:bg-[#0A66C2] transition-all duration-300 shadow-sm hover:scale-110"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={16} />
          </a>
          <a 
            href={leetcode} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2.5 rounded-full bg-[var(--surface-lighter)] text-[var(--fg)] hover:text-white hover:bg-[#FFA116] transition-all duration-300 shadow-sm hover:scale-110"
            aria-label="LeetCode Profile"
          >
            <LeetCodeIcon size={16} />
          </a>
          <a 
            href={instagram} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2.5 rounded-full bg-[var(--surface-lighter)] text-[var(--fg)] hover:text-white hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] transition-all duration-300 shadow-sm hover:scale-110"
            aria-label="Instagram Profile @BUILDWITHANAMIKA"
            title="@BUILDWITHANAMIKA"
          >
            <InstagramIcon size={16} />
          </a>
          <a 
            href={whatsapp} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2.5 rounded-full bg-[var(--surface-lighter)] text-[var(--fg)] hover:text-white hover:bg-[#25D366] transition-all duration-300 shadow-sm hover:scale-110"
            aria-label="WhatsApp Chat"
            title="WhatsApp"
          >
            <WhatsAppIcon size={16} />
          </a>
          <a 
            href={x} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2.5 rounded-full bg-[var(--surface-lighter)] text-[var(--fg)] hover:text-white hover:bg-slate-900 transition-all duration-300 shadow-sm hover:scale-110"
            aria-label="X (Twitter) Profile"
            title="X (Twitter)"
          >
            <XTwitterIcon size={16} />
          </a>
          <a 
            href={behance} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2.5 rounded-full bg-[var(--surface-lighter)] text-[var(--fg)] hover:text-white hover:bg-[#1769FF] transition-all duration-300 shadow-sm hover:scale-110"
            aria-label="Behance Portfolio"
            title="Behance"
          >
            <BehanceIcon size={16} />
          </a>
          <a 
            href={hashnode} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2.5 rounded-full bg-[var(--surface-lighter)] text-[var(--fg)] hover:text-white hover:bg-[#2962FF] transition-all duration-300 shadow-sm hover:scale-110"
            aria-label="Hashnode Blog"
            title="Hashnode"
          >
            <HashnodeIcon size={16} />
          </a>
          <a 
            href={dev} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2.5 rounded-full bg-[var(--surface-lighter)] text-[var(--fg)] hover:text-white hover:bg-slate-950 transition-all duration-300 shadow-sm hover:scale-110"
            aria-label="DEV Community Profile"
            title="DEV Community"
          >
            <DevCommunityIcon size={16} />
          </a>
          <a 
            href={upwork} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2.5 rounded-full bg-[var(--surface-lighter)] text-[var(--fg)] hover:text-white hover:bg-[#14A800] transition-all duration-300 shadow-sm hover:scale-110"
            aria-label="Upwork Freelancer Profile"
            title="Upwork"
          >
            <UpworkIcon size={16} />
          </a>
          <a 
            href={facebook} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2.5 rounded-full bg-[var(--surface-lighter)] text-[var(--fg)] hover:text-white hover:bg-[#1877F2] transition-all duration-300 shadow-sm hover:scale-110"
            aria-label="Facebook Profile"
            title="Facebook"
          >
            <FacebookIcon size={16} />
          </a>
          <a 
            href={threads} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-2.5 rounded-full bg-[var(--surface-lighter)] text-[var(--fg)] hover:text-white hover:bg-neutral-900 transition-all duration-300 shadow-sm hover:scale-110"
            aria-label="Threads Profile @buildwithanamika"
            title="Threads (@buildwithanamika)"
          >
            <ThreadsIcon size={16} />
          </a>
          <a 
            href={yahooMail} 
            className="p-2.5 rounded-full bg-[var(--surface-lighter)] text-[var(--fg)] hover:text-white hover:bg-[#6001D2] transition-all duration-300 shadow-sm hover:scale-110"
            aria-label="Yahoo Mail anamikapandey08@yahoo.com"
            title="Yahoo Mail: anamikapandey08@yahoo.com"
          >
            <YahooMailIcon size={16} />
          </a>
          <a 
            href={`mailto:${email}`} 
            className="p-2.5 rounded-full bg-[var(--surface-lighter)] text-[var(--fg)] hover:text-white hover:bg-[#06B6D4] transition-all duration-300 shadow-sm hover:scale-110"
            aria-label="Send Email"
          >
            <Mail size={16} />
          </a>
        </div>

        {/* Back to Top Action */}
        <motion.button
          onClick={onScrollTop}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
          className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface-lighter)] border border-[var(--border)] text-[var(--fg)] text-xs font-mono font-semibold hover:border-[#A855F7]/40 hover:text-[#A855F7] transition-all cursor-pointer"
          aria-label="Back to Top"
        >
          <span>Back to top</span>
          <ChevronUp size={14} className="group-hover:-translate-y-0.5 transition-transform text-[#A855F7]" />
        </motion.button>

      </div>
    </footer>
  );
};

export default Footer;


