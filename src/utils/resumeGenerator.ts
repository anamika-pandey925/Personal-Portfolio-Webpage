import { jsPDF } from 'jspdf';
import { portfolioData } from '../data/portfolioData';

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN_X = 14;
const MARGIN_TOP = 13;
const MARGIN_BOTTOM = 12;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

type RGB = [number, number, number];

const COLOR_NAVY: RGB = [30, 58, 138];
const COLOR_PLUM: RGB = [109, 40, 217];
const COLOR_DARK: RGB = [15, 23, 42];
const COLOR_BODY: RGB = [30, 41, 59];
const COLOR_MUTED: RGB = [71, 85, 105];
const COLOR_LINK: RGB = [2, 132, 199];
const COLOR_RULE: RGB = [203, 213, 225];

export const FRONTEND_RESUME_FILENAME = 'Anamika_Pandey_Frontend_Developer_Resume.pdf';
export const DIGITAL_MARKETING_RESUME_FILENAME = 'Anamika_Pandey_Digital_Marketing_Resume.pdf';

const sanitizePdfText = (text: string): string =>
  text
    .replace(/₹/g, 'INR ')
    .replace(/[–—]/g, '-')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/•/g, '-');

interface PdfWriter {
  pdf: jsPDF;
  getY: () => number;
  addY: (delta: number) => void;
  ensureSpace: (neededMm: number) => void;
  drawHeader: (titleName: string, subtitle: string, links: { label: string; url?: string }[]) => void;
  drawSectionHeader: (title: string) => void;
  drawWrappedText: (
    text: string,
    x: number,
    maxW: number,
    fontSize: number,
    color: RGB,
    fontStyle?: 'normal' | 'bold',
    lineHeightMm?: number
  ) => void;
  drawTwoColRow: (
    leftText: string,
    rightText: string,
    options?: {
      leftFontSize?: number;
      rightFontSize?: number;
      leftColor?: RGB;
      rightColor?: RGB;
      leftStyle?: 'normal' | 'bold';
      rightLinkUrl?: string;
      lineHeightMm?: number;
    }
  ) => void;
  drawSkillGroups: (groups: { label: string; items: string[] }[]) => void;
  drawEducationSection: () => void;
}

const createPdfWriter = (accentColor: RGB): PdfWriter => {
  const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
  let y = MARGIN_TOP;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > PAGE_H - MARGIN_BOTTOM) {
      pdf.addPage();
      y = MARGIN_TOP;
    }
  };

  const drawWrappedText = (
    text: string,
    x: number,
    maxW: number,
    fontSize: number,
    color: RGB,
    fontStyle: 'normal' | 'bold' = 'normal',
    lineHeightMm = 3.8
  ) => {
    const cleanText = sanitizePdfText(text);
    pdf.setFont('helvetica', fontStyle);
    pdf.setFontSize(fontSize);
    pdf.setTextColor(...color);
    const lines = pdf.splitTextToSize(cleanText, maxW) as string[];
    for (const line of lines) {
      ensureSpace(lineHeightMm + 0.8);
      pdf.text(line, x, y);
      y += lineHeightMm;
    }
  };

  const drawSectionHeader = (title: string) => {
    ensureSpace(11);
    y += 1.8;
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9.8);
    pdf.setTextColor(...accentColor);
    pdf.text(sanitizePdfText(title).toUpperCase(), MARGIN_X, y);
    y += 1.4;
    pdf.setDrawColor(...accentColor);
    pdf.setLineWidth(0.45);
    pdf.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
    y += 3.9;
  };

  const drawHeader = (titleName: string, subtitle: string, links: { label: string; url?: string }[]) => {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(18.5);
    pdf.setTextColor(...accentColor);
    pdf.text(sanitizePdfText(titleName), MARGIN_X, y);
    y += 5.4;

    drawWrappedText(subtitle, MARGIN_X, CONTENT_W, 9.2, COLOR_DARK, 'bold', 4.1);
    y += 0.3;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.2);
    let cursorX = MARGIN_X;
    const rowHeight = 3.9;

    links.forEach((item, idx) => {
      const cleanLabel = sanitizePdfText(item.label);
      const sepText = idx < links.length - 1 ? '  |  ' : '';
      const labelW = pdf.getTextWidth(cleanLabel);
      const sepW = sepText ? pdf.getTextWidth(sepText) : 0;

      if (cursorX + labelW > PAGE_W - MARGIN_X) {
        y += rowHeight;
        cursorX = MARGIN_X;
      }

      if (item.url) {
        pdf.setTextColor(...COLOR_LINK);
        pdf.textWithLink(cleanLabel, cursorX, y, { url: item.url });
      } else {
        pdf.setTextColor(...COLOR_MUTED);
        pdf.text(cleanLabel, cursorX, y);
      }
      cursorX += labelW;

      if (sepText) {
        pdf.setTextColor(...COLOR_RULE);
        pdf.text(sepText, cursorX, y);
        cursorX += sepW;
      }
    });
    y += 4.3;
  };

  const drawTwoColRow = (
    leftText: string,
    rightText: string,
    options?: {
      leftFontSize?: number;
      rightFontSize?: number;
      leftColor?: RGB;
      rightColor?: RGB;
      leftStyle?: 'normal' | 'bold';
      rightLinkUrl?: string;
      lineHeightMm?: number;
    }
  ) => {
    const leftFontSize = options?.leftFontSize ?? 9;
    const rightFontSize = options?.rightFontSize ?? 8.1;
    const leftColor = options?.leftColor ?? COLOR_DARK;
    const rightColor = options?.rightColor ?? COLOR_MUTED;
    const leftStyle = options?.leftStyle ?? 'bold';
    const lineHeightMm = options?.lineHeightMm ?? 3.7;

    const cleanLeft = sanitizePdfText(leftText);
    const cleanRight = sanitizePdfText(rightText);

    pdf.setFont('helvetica', options?.rightLinkUrl ? 'bold' : 'normal');
    pdf.setFontSize(rightFontSize);
    const rightW = cleanRight ? pdf.getTextWidth(cleanRight) : 0;
    const maxLeftW = cleanRight ? Math.max(40, CONTENT_W - rightW - 5) : CONTENT_W;

    pdf.setFont('helvetica', leftStyle);
    pdf.setFontSize(leftFontSize);
    const leftLines = pdf.splitTextToSize(cleanLeft, maxLeftW) as string[];

    ensureSpace(Math.max(1, leftLines.length) * lineHeightMm + 1);

    if (cleanRight) {
      pdf.setFont('helvetica', options?.rightLinkUrl ? 'bold' : 'normal');
      pdf.setFontSize(rightFontSize);
      pdf.setTextColor(...rightColor);
      if (options?.rightLinkUrl) {
        pdf.textWithLink(cleanRight, PAGE_W - MARGIN_X - rightW, y, { url: options.rightLinkUrl });
      } else {
        pdf.text(cleanRight, PAGE_W - MARGIN_X - rightW, y);
      }
    }

    pdf.setFont('helvetica', leftStyle);
    pdf.setFontSize(leftFontSize);
    pdf.setTextColor(...leftColor);
    leftLines.forEach((line) => {
      ensureSpace(lineHeightMm + 0.8);
      pdf.text(line, MARGIN_X, y);
      y += lineHeightMm;
    });
  };

  const drawSkillGroups = (groups: { label: string; items: string[] }[]) => {
    for (const group of groups) {
      const itemsText = sanitizePdfText(group.items.join(', '));
      if (!itemsText) continue;

      const labelText = sanitizePdfText(`${group.label}:`);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8.4);
      const labelW = pdf.getTextWidth(labelText) + 1.5;

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8.4);
      const firstLineMaxW = CONTENT_W - labelW;
      const wrapped = pdf.splitTextToSize(itemsText, firstLineMaxW) as string[];

      ensureSpace(wrapped.length * 3.7 + 1);

      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(...COLOR_DARK);
      pdf.text(labelText, MARGIN_X, y);

      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(...COLOR_BODY);

      // First line sits beside label; remaining text wraps cleanly across full CONTENT_W
      if (wrapped.length > 0) {
        pdf.text(wrapped[0], MARGIN_X + labelW, y);
        y += 3.7;
      }
      if (wrapped.length > 1) {
        const remainingText = wrapped.slice(1).join(' ');
        const fullLines = pdf.splitTextToSize(remainingText, CONTENT_W) as string[];
        for (const line of fullLines) {
          ensureSpace(4.2);
          pdf.text(line, MARGIN_X, y);
          y += 3.7;
        }
      }
      y += 0.5;
    }
  };

  const drawEducationSection = () => {
    for (const edu of portfolioData.education) {
      ensureSpace(9);
      drawTwoColRow(edu.degree, edu.period, {
        leftFontSize: 8.7,
        rightFontSize: 8.1,
        leftColor: COLOR_DARK,
        rightColor: COLOR_MUTED,
        leftStyle: 'bold',
        lineHeightMm: 3.6,
      });

      const subLine = `${edu.institution}  |  ${edu.location}${edu.cgpa ? `  |  CGPA: ${edu.cgpa}` : ''}`;
      drawWrappedText(subLine, MARGIN_X, CONTENT_W, 8.1, COLOR_BODY, 'normal', 3.6);
      y += 0.8;
    }
  };

  return {
    pdf,
    getY: () => y,
    addY: (delta: number) => {
      y += delta;
    },
    ensureSpace,
    drawHeader,
    drawSectionHeader,
    drawWrappedText,
    drawTwoColRow,
    drawSkillGroups,
    drawEducationSection,
  };
};

/**
 * Resume 1: Frontend Developer Resume (Strictly Frontend & Technical Only)
 * Zero digital marketing services, Meta Ads, Facebook/Instagram Ads, Google Ads, or campaign metrics.
 */
export const buildFrontendResumePDF = (): jsPDF => {
  const writer = createPdfWriter(COLOR_NAVY);
  const { name, contact, socialLinks, internships, projects, certificates, achievements, resumeTracks } =
    portfolioData;
  const track = resumeTracks.frontend;

  writer.drawHeader(name, track.headline, [
    { label: contact.location },
    { label: contact.phone },
    { label: contact.email, url: `mailto:${contact.email}` },
    { label: 'Portfolio', url: socialLinks.portfolio },
    { label: 'GitHub', url: socialLinks.github },
    { label: 'LinkedIn', url: socialLinks.linkedin },
  ]);

  // 1. Professional Summary
  writer.drawSectionHeader('1. Professional Summary - Frontend Developer');
  writer.drawWrappedText(track.summary, MARGIN_X, CONTENT_W, 8.5, COLOR_BODY, 'normal', 3.8);
  writer.addY(0.8);

  // 2. Technical Skills
  writer.drawSectionHeader('2. Technical Skills');
  writer.drawSkillGroups(track.skillGroups);

  // 3. Developer Experience & Internships
  writer.drawSectionHeader('3. Developer Internships & Experience');
  for (const exp of internships) {
    const override =
      track.experienceOverrides[exp.company as keyof typeof track.experienceOverrides];

    const roleTitle = override?.role ?? exp.role;
    const bullets = override?.bullets ?? exp.responsibilities;
    const techs = override?.technologies ?? exp.technologies;

    writer.ensureSpace(14);
    writer.drawTwoColRow(roleTitle, exp.period, {
      leftFontSize: 9.1,
      rightFontSize: 8.1,
      leftColor: COLOR_DARK,
      rightColor: COLOR_MUTED,
      leftStyle: 'bold',
      lineHeightMm: 3.7,
    });

    const metaText = `${exp.company}  |  ${exp.location}  |  ${exp.type}${
      exp.website ? `  |  ${exp.website}` : ''
    }`;
    writer.drawWrappedText(metaText, MARGIN_X, CONTENT_W, 8.2, COLOR_LINK, 'bold', 3.6);

    for (const bullet of bullets) {
      writer.drawWrappedText(`- ${bullet}`, MARGIN_X + 2, CONTENT_W - 2, 8.1, COLOR_BODY, 'normal', 3.5);
    }

    if (techs.length > 0) {
      writer.drawWrappedText(
        `Technologies: ${techs.join(', ')}`,
        MARGIN_X + 2,
        CONTENT_W - 2,
        7.8,
        COLOR_MUTED,
        'normal',
        3.4
      );
    }
    writer.addY(1.3);
  }

  // 4. Frontend Development Projects
  writer.drawSectionHeader('4. Frontend Development Projects');
  for (const proj of projects) {
    const projOverride =
      track.projectOverrides[proj.title as keyof typeof track.projectOverrides];
    const description = projOverride?.description ?? proj.description;

    const titleStr = `${proj.title}${
      proj.role ? ` (${proj.role})` : proj.subtitle ? ` - ${proj.subtitle}` : ''
    }`;
    const hasLiveSite = Boolean(proj.live && !proj.live.includes('github.com'));
    const linkLabel = hasLiveSite ? 'Live Website' : 'GitHub';
    const linkUrl = hasLiveSite ? proj.live : proj.github;

    writer.ensureSpace(12);
    writer.drawTwoColRow(titleStr, linkUrl ? linkLabel : '', {
      leftFontSize: 8.9,
      rightFontSize: 8,
      leftColor: COLOR_DARK,
      rightColor: COLOR_LINK,
      leftStyle: 'bold',
      rightLinkUrl: linkUrl,
      lineHeightMm: 3.6,
    });

    if (hasLiveSite) {
      writer.pdf.setFont('helvetica', 'normal');
      writer.pdf.setFontSize(7.9);
      writer.pdf.setTextColor(...COLOR_LINK);
      writer.ensureSpace(3.8);
      writer.pdf.textWithLink(proj.live, MARGIN_X + 2, writer.getY(), { url: proj.live });
      writer.addY(3.4);
    }

    writer.drawWrappedText(
      `Tech: ${(proj.technology ?? proj.tech).join(', ')} - ${description}`,
      MARGIN_X + 2,
      CONTENT_W - 2,
      8.0,
      COLOR_BODY,
      'normal',
      3.5
    );
    writer.addY(1.0);
  }

  // 5. Education
  writer.drawSectionHeader('5. Education');
  writer.drawEducationSection();

  // 6. Technical Certifications & Achievements (Verified Only)
  writer.drawSectionHeader('6. Technical Certifications & Achievements');
  for (const cert of certificates) {
    const rightText = `${cert.organization} | ${cert.date}`;
    writer.drawTwoColRow(`- ${cert.title}`, rightText, {
      leftFontSize: 8.3,
      rightFontSize: 7.9,
      leftColor: COLOR_DARK,
      rightColor: COLOR_MUTED,
      leftStyle: 'bold',
      lineHeightMm: 3.6,
    });

    if (cert.skillsCovered && cert.skillsCovered.length > 0) {
      writer.drawWrappedText(
        `Skills covered: ${cert.skillsCovered.join(', ')}`,
        MARGIN_X + 3,
        CONTENT_W - 3,
        7.8,
        COLOR_MUTED,
        'normal',
        3.4
      );
    }
  }

  for (const ach of achievements) {
    writer.drawWrappedText(
      `- Achievement - ${ach.title} (${ach.subtitle}): ${ach.description}`,
      MARGIN_X,
      CONTENT_W,
      7.9,
      COLOR_BODY,
      'normal',
      3.5
    );
  }

  return writer.pdf;
};

/**
 * Resume 2: Digital Marketing Resume (Strictly Digital Marketing & Paid Campaigns Only)
 * Zero frontend developer skills, React.js, Angular, JavaScript, HTML, CSS, or software dev projects.
 */
export const buildDigitalMarketingResumePDF = (): jsPDF => {
  const writer = createPdfWriter(COLOR_PLUM);
  const { name, contact, socialLinks, digitalMarketingProjects, resumeTracks } = portfolioData;
  const track = resumeTracks.digitalMarketing;

  writer.drawHeader(name, track.headline, [
    { label: contact.location },
    { label: contact.phone },
    { label: contact.email, url: `mailto:${contact.email}` },
    { label: 'Portfolio', url: socialLinks.portfolio },
    { label: 'LinkedIn', url: socialLinks.linkedin },
    { label: 'Upwork', url: socialLinks.upwork },
    { label: 'Behance', url: socialLinks.behance },
  ]);

  // 1. Professional Summary
  writer.drawSectionHeader('1. Professional Summary - Digital Marketing Specialist');
  writer.drawWrappedText(track.summary, MARGIN_X, CONTENT_W, 8.6, COLOR_BODY, 'normal', 3.9);
  writer.addY(1.0);

  // 2. Digital Marketing Skills & Core Competencies
  writer.drawSectionHeader('2. Digital Marketing Skills & Core Competencies');
  writer.drawSkillGroups(track.skillGroups);
  writer.addY(0.8);

  // 3. Digital Marketing Experience
  writer.drawSectionHeader('3. Digital Marketing Experience');
  for (const exp of track.experience) {
    writer.ensureSpace(16);
    writer.drawTwoColRow(exp.role, exp.period, {
      leftFontSize: 9.2,
      rightFontSize: 8.1,
      leftColor: COLOR_DARK,
      rightColor: COLOR_MUTED,
      leftStyle: 'bold',
      lineHeightMm: 3.8,
    });

    const metaText = `${exp.company}  |  ${exp.location}  |  ${exp.type}${
      exp.website ? `  |  ${exp.website}` : ''
    }`;
    writer.drawWrappedText(metaText, MARGIN_X, CONTENT_W, 8.2, COLOR_LINK, 'bold', 3.7);
    writer.addY(0.4);

    for (const bullet of exp.bullets) {
      writer.drawWrappedText(`- ${bullet}`, MARGIN_X + 2, CONTENT_W - 2, 8.2, COLOR_BODY, 'normal', 3.7);
    }

    writer.drawWrappedText(
      `Platforms & Tools: ${exp.tools.join(', ')}`,
      MARGIN_X + 2,
      CONTENT_W - 2,
      7.9,
      COLOR_MUTED,
      'normal',
      3.5
    );
    writer.addY(1.5);
  }

  // 4. Marketing Projects & Campaign Experience
  writer.drawSectionHeader('4. Marketing Projects & Campaign Experience');
  for (const dm of digitalMarketingProjects) {
    writer.ensureSpace(16);
    writer.drawTwoColRow(
      dm.title,
      dm.reportingPeriod ?? dm.platform,
      {
        leftFontSize: 9.0,
        rightFontSize: 8.0,
        leftColor: COLOR_DARK,
        rightColor: COLOR_MUTED,
        leftStyle: 'bold',
        lineHeightMm: 3.7,
      }
    );

    writer.drawWrappedText(
      `Client: ${dm.client}  |  Platforms: ${dm.platforms.join(', ')}`,
      MARGIN_X + 2,
      CONTENT_W - 2,
      8.0,
      COLOR_LINK,
      'bold',
      3.5
    );

    writer.drawWrappedText(
      `- Overview: ${dm.overview}`,
      MARGIN_X + 2,
      CONTENT_W - 2,
      8.1,
      COLOR_BODY,
      'normal',
      3.6
    );

    writer.drawWrappedText(
      `- Objectives: ${dm.objectives.join(', ')}`,
      MARGIN_X + 2,
      CONTENT_W - 2,
      8.0,
      COLOR_BODY,
      'normal',
      3.5
    );

    for (const resp of dm.responsibilities) {
      writer.drawWrappedText(`- ${resp}`, MARGIN_X + 2, CONTENT_W - 2, 8.0, COLOR_BODY, 'normal', 3.5);
    }

    if (dm.metrics && dm.metrics.length > 0) {
      const metricsLine = dm.metrics.map((m) => `${m.label}: ${m.value}`).join('  |  ');
      writer.drawWrappedText(
        `- Verified Campaign Metrics: ${metricsLine}`,
        MARGIN_X + 2,
        CONTENT_W - 2,
        8.1,
        COLOR_DARK,
        'bold',
        3.6
      );
    }

    if (dm.trackedKpis && dm.trackedKpis.length > 0) {
      writer.drawWrappedText(
        `- Tracked KPIs: ${dm.trackedKpis.join(', ')}`,
        MARGIN_X + 2,
        CONTENT_W - 2,
        8.0,
        COLOR_BODY,
        'normal',
        3.5
      );
    }

    writer.drawWrappedText(
      `- Campaign Summary: ${dm.resultsSummary}`,
      MARGIN_X + 2,
      CONTENT_W - 2,
      8.0,
      COLOR_MUTED,
      'normal',
      3.5
    );

    writer.drawWrappedText(
      `Marketing Tools: ${dm.tools.join(', ')}`,
      MARGIN_X + 2,
      CONTENT_W - 2,
      7.8,
      COLOR_MUTED,
      'normal',
      3.4
    );
    writer.addY(1.6);
  }

  // 5. Education
  writer.drawSectionHeader('5. Education');
  writer.drawEducationSection();

  // 6. Digital Marketing Course & Training
  if (track.trainingAndCourses && track.trainingAndCourses.length > 0) {
    writer.drawSectionHeader('6. Digital Marketing Course & Training');
    for (const course of track.trainingAndCourses) {
      writer.ensureSpace(10);
      writer.drawTwoColRow(course.title, course.duration, {
        leftFontSize: 8.8,
        rightFontSize: 8.1,
        leftColor: COLOR_DARK,
        rightColor: COLOR_MUTED,
        leftStyle: 'bold',
        lineHeightMm: 3.7,
      });
      writer.drawWrappedText(
        course.institution,
        MARGIN_X,
        CONTENT_W,
        8.1,
        COLOR_LINK,
        'bold',
        3.6
      );
      writer.drawWrappedText(
        course.details,
        MARGIN_X,
        CONTENT_W,
        8.0,
        COLOR_BODY,
        'normal',
        3.5
      );
      writer.addY(0.8);
    }
  }

  return writer.pdf;
};

const triggerResumeDownload = async (
  builder: () => jsPDF,
  filename: string,
  label: string
): Promise<void> => {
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
      <span class="text-[9px] uppercase font-black tracking-widest opacity-50">ATS Resume Builder</span>
      <span class="text-xs font-semibold">Generating ${label}...</span>
    </div>
  `;
  document.body.appendChild(toast);

  try {
    const pdf = builder();
    pdf.save(filename);

    toast.className =
      'fixed bottom-6 right-6 z-[9999] flex items-center gap-3 px-5 py-4 rounded-2xl border backdrop-blur-xl shadow-2xl bg-emerald-950/95 border-emerald-500/30 text-emerald-200 transition-all duration-300';
    toast.innerHTML = `
      <div class="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </div>
      <div class="flex flex-col text-left">
        <span class="text-[9px] uppercase font-black tracking-widest opacity-50">Downloaded</span>
        <span class="text-xs font-semibold">${filename}</span>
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

export const downloadFrontendResumePDF = async (): Promise<void> => {
  await triggerResumeDownload(
    buildFrontendResumePDF,
    FRONTEND_RESUME_FILENAME,
    'Frontend Developer Resume'
  );
};

export const downloadDigitalMarketingResumePDF = async (): Promise<void> => {
  await triggerResumeDownload(
    buildDigitalMarketingResumePDF,
    DIGITAL_MARKETING_RESUME_FILENAME,
    'Digital Marketing Resume'
  );
};
