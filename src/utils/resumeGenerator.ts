import { jsPDF } from 'jspdf';
import { portfolioData } from '../data/portfolioData';

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN_X = 14;
const MARGIN_TOP = 13;
const MARGIN_BOTTOM = 12;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

const COLOR_NAVY: [number, number, number] = [30, 58, 138];
const COLOR_DARK: [number, number, number] = [15, 23, 42];
const COLOR_BODY: [number, number, number] = [30, 41, 59];
const COLOR_MUTED: [number, number, number] = [71, 85, 105];
const COLOR_LINK: [number, number, number] = [2, 132, 199];
const COLOR_RULE: [number, number, number] = [203, 213, 225];

const sanitizePdfText = (text: string): string => text.replace(/₹/g, 'INR ');

export const buildResumePDFDocument = (): jsPDF => {
  const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
  const {
    name,
    headline,
    contact,
    socialLinks,
    skills,
    internships,
    projects,
    digitalMarketingProjects,
    certificates,
    achievements,
    education,
  } = portfolioData;

  let y = MARGIN_TOP;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > PAGE_H - MARGIN_BOTTOM) {
      pdf.addPage();
      y = MARGIN_TOP;
    }
  };

  const drawSectionHeader = (title: string) => {
    ensureSpace(10);
    y += 1.8;
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9.8);
    pdf.setTextColor(...COLOR_NAVY);
    pdf.text(title.toUpperCase(), MARGIN_X, y);
    y += 1.3;
    pdf.setDrawColor(...COLOR_NAVY);
    pdf.setLineWidth(0.45);
    pdf.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
    y += 3.8;
  };

  const drawWrappedText = (
    text: string,
    x: number,
    maxW: number,
    fontSize: number,
    color: [number, number, number],
    fontStyle: 'normal' | 'bold' = 'normal',
    lineHeightMm = 3.7
  ) => {
    const cleanText = sanitizePdfText(text);
    pdf.setFont('helvetica', fontStyle);
    pdf.setFontSize(fontSize);
    pdf.setTextColor(...color);
    const lines = pdf.splitTextToSize(cleanText, maxW) as string[];
    for (const line of lines) {
      ensureSpace(lineHeightMm + 1);
      pdf.text(line, x, y);
      y += lineHeightMm;
    }
  };

  const drawInlineLinksRow = (items: { label: string; url?: string }[]) => {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.2);
    let cursorX = MARGIN_X;
    const rowHeight = 3.8;

    items.forEach((item, idx) => {
      const sepText = idx < items.length - 1 ? '  |  ' : '';
      const labelW = pdf.getTextWidth(item.label);
      const sepW = sepText ? pdf.getTextWidth(sepText) : 0;

      if (cursorX + labelW > PAGE_W - MARGIN_X) {
        y += rowHeight;
        cursorX = MARGIN_X;
      }

      if (item.url) {
        pdf.setTextColor(...COLOR_LINK);
        pdf.textWithLink(item.label, cursorX, y, { url: item.url });
      } else {
        pdf.setTextColor(...COLOR_MUTED);
        pdf.text(item.label, cursorX, y);
      }
      cursorX += labelW;

      if (sepText) {
        pdf.setTextColor(...COLOR_RULE);
        pdf.text(sepText, cursorX, y);
        cursorX += sepW;
      }
    });
    y += 4.2;
  };

  // ── HEADER ──────────────────────────────────────────────────────────────────
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(18.5);
  pdf.setTextColor(...COLOR_NAVY);
  pdf.text(name, MARGIN_X, y);
  y += 5.2;

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9.2);
  pdf.setTextColor(...COLOR_DARK);
  pdf.text(headline, MARGIN_X, y);
  y += 4.3;

  drawInlineLinksRow([
    { label: contact.location },
    { label: contact.phone },
    { label: contact.email, url: `mailto:${contact.email}` },
    { label: 'Portfolio', url: 'https://anamika-portfolio-navy.vercel.app/' },
    { label: 'LinkedIn', url: socialLinks.linkedin },
    { label: 'GitHub', url: socialLinks.github },
  ]);

  // ── 1. PROFESSIONAL SUMMARY ─────────────────────────────────────────────────
  drawSectionHeader('1. Professional Summary');
  drawWrappedText(portfolioData.about.bio, MARGIN_X, CONTENT_W, 8.5, COLOR_BODY, 'normal', 3.7);
  y += 0.6;

  // ── 2. TECHNICAL SKILLS ─────────────────────────────────────────────────────
  drawSectionHeader('2. Technical Skills');
  const skillGroups: { label: string; category: string }[] = [
    { label: 'Frontend Development', category: 'Frontend Development' },
    { label: 'Digital Marketing', category: 'Digital Marketing' },
    { label: 'Tools', category: 'Tools' },
    { label: 'Other Skills', category: 'Other Skills' },
  ];

  for (const group of skillGroups) {
    const items = skills
      .filter((s) => s.category === group.category)
      .map((s) => s.name)
      .join(', ');
    if (!items) continue;

    ensureSpace(5);
    const labelText = `${group.label}: `;
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8.4);
    pdf.setTextColor(...COLOR_DARK);
    pdf.text(labelText, MARGIN_X, y);
    const labelW = pdf.getTextWidth(labelText);

    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(...COLOR_BODY);
    const wrapped = pdf.splitTextToSize(items, CONTENT_W - labelW) as string[];
    wrapped.forEach((line, i) => {
      if (i > 0) {
        y += 3.6;
        ensureSpace(4.2);
      }
      pdf.text(line, MARGIN_X + (i === 0 ? labelW : 0), y);
    });
    y += 3.9;
  }

  // ── 3. PROFESSIONAL EXPERIENCE ──────────────────────────────────────────────
  drawSectionHeader('3. Professional Experience');
  for (const exp of internships) {
    ensureSpace(14);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9.2);
    pdf.setTextColor(...COLOR_DARK);
    pdf.text(exp.role, MARGIN_X, y);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.2);
    pdf.setTextColor(...COLOR_MUTED);
    const periodW = pdf.getTextWidth(exp.period);
    pdf.text(exp.period, PAGE_W - MARGIN_X - periodW, y);
    y += 3.7;

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8.3);
    pdf.setTextColor(...COLOR_LINK);
    const metaText = `${exp.company}  |  ${exp.location}  |  ${exp.type}`;
    pdf.text(metaText, MARGIN_X, y);
    if (exp.website) {
      const siteLabel = `  |  ${exp.website}`;
      const metaW = pdf.getTextWidth(metaText);
      pdf.textWithLink(siteLabel, MARGIN_X + metaW, y, { url: exp.website });
    }
    y += 3.6;

    const bullets =
      exp.websiteResponsibilities || exp.marketingResponsibilities
        ? [
            ...(exp.websiteResponsibilities
              ? [`Website Development: ${exp.websiteResponsibilities.join('; ')}.`]
              : []),
            ...(exp.marketingResponsibilities
              ? [`Digital Marketing: ${exp.marketingResponsibilities.join('; ')}.`]
              : []),
          ]
        : exp.responsibilities;

    for (const bullet of bullets) {
      drawWrappedText(`• ${bullet}`, MARGIN_X + 2, CONTENT_W - 2, 8.1, COLOR_BODY, 'normal', 3.5);
    }

    if (exp.technologies.length > 0) {
      drawWrappedText(
        `Technologies & Tools: ${exp.technologies.join(', ')}`,
        MARGIN_X + 2,
        CONTENT_W - 2,
        7.8,
        COLOR_MUTED,
        'normal',
        3.4
      );
    }
    y += 1.3;
  }

  // ── 4. PROJECTS ─────────────────────────────────────────────────────────────
  drawSectionHeader('4. Projects');
  for (const proj of projects) {
    ensureSpace(12);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8.9);
    pdf.setTextColor(...COLOR_DARK);
    const titleStr = `${proj.title}${proj.role ? ` (${proj.role})` : proj.subtitle ? ` – ${proj.subtitle}` : ''}`;
    pdf.text(titleStr, MARGIN_X, y);

    const hasLiveSite = proj.live && !proj.live.includes('github.com');
    const linkLabel = hasLiveSite ? 'Live Website' : 'GitHub';
    const linkUrl = hasLiveSite ? proj.live : proj.github;
    if (linkUrl) {
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8);
      pdf.setTextColor(...COLOR_LINK);
      const lw = pdf.getTextWidth(linkLabel);
      pdf.textWithLink(linkLabel, PAGE_W - MARGIN_X - lw, y, { url: linkUrl });
    }
    y += 3.5;

    if (hasLiveSite) {
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7.9);
      pdf.setTextColor(...COLOR_LINK);
      pdf.textWithLink(proj.live, MARGIN_X + 2, y, { url: proj.live });
      y += 3.3;
    }

    drawWrappedText(
      `Tech: ${(proj.technology ?? proj.tech).join(', ')} — ${proj.description}`,
      MARGIN_X + 2,
      CONTENT_W - 2,
      8,
      COLOR_BODY,
      'normal',
      3.4
    );
    y += 1;
  }

  // Digital Marketing Projects within Projects section
  for (const dm of digitalMarketingProjects) {
    ensureSpace(11);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8.9);
    pdf.setTextColor(...COLOR_DARK);
    pdf.text(`${dm.title} (${dm.platforms.join(', ')})`, MARGIN_X, y);
    y += 3.5;
    drawWrappedText(dm.resultsSummary, MARGIN_X + 2, CONTENT_W - 2, 8, COLOR_BODY, 'normal', 3.4);
    y += 1;
  }

  // ── 5. EDUCATION ────────────────────────────────────────────────────────────
  drawSectionHeader('5. Education');
  for (const edu of education) {
    ensureSpace(8.5);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8.6);
    pdf.setTextColor(...COLOR_DARK);
    pdf.text(edu.degree, MARGIN_X, y);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.1);
    pdf.setTextColor(...COLOR_MUTED);
    const pw = pdf.getTextWidth(edu.period);
    pdf.text(edu.period, PAGE_W - MARGIN_X - pw, y);
    y += 3.5;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.setTextColor(...COLOR_BODY);
    pdf.text(
      `${edu.institution}  |  ${edu.location}${edu.cgpa ? `  |  CGPA: ${edu.cgpa}` : ''}`,
      MARGIN_X,
      y
    );
    y += 4;
  }

  // ── 6. CERTIFICATIONS & ACHIEVEMENTS ────────────────────────────────────────
  drawSectionHeader('6. Certifications & Achievements');
  for (const cert of certificates) {
    ensureSpace(6);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8.3);
    pdf.setTextColor(...COLOR_DARK);
    pdf.text(`• ${cert.title}`, MARGIN_X, y);

    const rightText = `${cert.organization} | ${cert.date}`;
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.setTextColor(...COLOR_MUTED);
    const rw = pdf.getTextWidth(rightText);
    pdf.text(rightText, PAGE_W - MARGIN_X - rw, y);
    y += 3.5;

    if (cert.skillsCovered && cert.skillsCovered.length > 0) {
      drawWrappedText(
        `Skills covered: ${cert.skillsCovered.join(', ')}`,
        MARGIN_X + 3,
        CONTENT_W - 3,
        7.8,
        COLOR_MUTED,
        'normal',
        3.3
      );
    }
  }

  for (const ach of achievements) {
    ensureSpace(5);
    drawWrappedText(
      `• Achievement — ${ach.title} (${ach.subtitle}): ${ach.description}`,
      MARGIN_X,
      CONTENT_W,
      7.9,
      COLOR_BODY,
      'normal',
      3.4
    );
  }

  return pdf;
};

export const generateResumePDF = async (_templateId: string = 'modern'): Promise<void> => {
  const toast = document.createElement('div');
  toast.className =
    'fixed bottom-6 right-6 z-[9999] flex items-center gap-3 px-5 py-4 rounded-2xl border backdrop-blur-xl shadow-2xl bg-indigo-950/95 border-indigo-500/30 text-indigo-200 transition-all duration-300';
  toast.style.fontFamily = 'system-ui, -apple-system, sans-serif';
  toast.innerHTML = `
    <div class="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400">
      <svg class="animate-spin h-4 w-4 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    </div>
    <div class="flex flex-col text-left">
      <span class="text-[9px] uppercase font-black tracking-widest opacity-50">System Action</span>
      <span class="text-xs font-semibold">Generating ATS resume PDF...</span>
    </div>
  `;
  document.body.appendChild(toast);

  try {
    const pdf = buildResumePDFDocument();
    pdf.save(`${portfolioData.name.replace(/\s+/g, '_')}_Resume.pdf`);

    toast.className =
      'fixed bottom-6 right-6 z-[9999] flex items-center gap-3 px-5 py-4 rounded-2xl border backdrop-blur-xl shadow-2xl bg-emerald-950/95 border-emerald-500/30 text-emerald-200 transition-all duration-300';
    toast.innerHTML = `
      <div class="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </div>
      <div class="flex flex-col text-left">
        <span class="text-[9px] uppercase font-black tracking-widest opacity-50">System Action</span>
        <span class="text-xs font-semibold">ATS Resume downloaded successfully!</span>
      </div>
    `;
    setTimeout(() => toast.remove(), 4000);
  } catch (error) {
    console.error('PDF Generation Error:', error);
    toast.className =
      'fixed bottom-6 right-6 z-[9999] flex items-center gap-3 px-5 py-4 rounded-2xl border backdrop-blur-xl shadow-2xl bg-rose-950/95 border-rose-500/30 text-rose-200 transition-all duration-300';
    toast.innerHTML = `
      <div class="p-1.5 rounded-lg bg-rose-500/20 text-rose-400">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
      </div>
      <div class="flex flex-col text-left">
        <span class="text-[9px] uppercase font-black tracking-widest opacity-50">System Error</span>
        <span class="text-xs font-semibold">Failed to generate PDF. Check console.</span>
      </div>
    `;
    setTimeout(() => toast.remove(), 5000);
  }
};
