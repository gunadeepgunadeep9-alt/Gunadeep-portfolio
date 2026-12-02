import { EDUCATION_ITEMS, PERSONAL_INFO, PROJECTS, TECHNICAL_SKILLS } from '../data/portfolioData';

/**
 * Escapes special PDF literal string characters and replaces non-ASCII characters
 * with safe ASCII equivalents for standard Type1 Helvetica fonts.
 */
function sanitizePdfText(input: string): string {
  return input
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00B7/g, '|')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

/**
 * Word-wraps a string to a maximum character width for clean single-page layout.
 */
function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

/**
 * Generates a valid, downloadable single-page PDF 1.4 document strictly from
 * the verified information provided in portfolioData.ts (zero invented claims).
 */
export function buildResumePdfBlob(): Blob {
  const pageWidth = 595.28; // A4 width in pt
  const pageHeight = 841.89; // A4 height in pt
  const marginX = 52;
  const contentWidth = pageWidth - marginX * 2;
  let y = pageHeight - 58;

  const ops: string[] = [];

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    font: 'F1' | 'F2',
    size: number,
    rgb: [number, number, number]
  ) => {
    ops.push(
      `BT /${font} ${size} Tf ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg 1 0 0 1 ${x.toFixed(2)} ${yPos.toFixed(2)} Tm (${sanitizePdfText(text)}) Tj ET`
    );
  };

  const drawRule = (yPos: number, rgb: [number, number, number], width = 0.8) => {
    ops.push(
      `${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} RG ${width} w ${marginX} ${yPos.toFixed(2)} m ${(marginX + contentWidth).toFixed(2)} ${yPos.toFixed(2)} l S`
    );
  };

  const navy: [number, number, number] = [0.05, 0.12, 0.25];
  const blue: [number, number, number] = [0.15, 0.39, 0.92];
  const slateDark: [number, number, number] = [0.15, 0.2, 0.28];
  const slateMuted: [number, number, number] = [0.36, 0.43, 0.52];
  const divider: [number, number, number] = [0.82, 0.87, 0.93];

  // Header
  drawText(PERSONAL_INFO.name, marginX, y, 'F2', 22, navy);
  y -= 20;
  drawText(`${PERSONAL_INFO.degree} | ${PERSONAL_INFO.university}`, marginX, y, 'F1', 10.5, blue);
  y -= 16;
  drawText(
    `Email: ${PERSONAL_INFO.email}   |   GitHub: github.com/gunadeepgunadeep9-alt`,
    marginX,
    y,
    'F1',
    9,
    slateMuted
  );
  y -= 13;
  drawText(`LinkedIn: linkedin.com/in/et-gunadeep-aa43/`, marginX, y, 'F1', 9, slateMuted);
  y -= 12;
  drawRule(y, blue, 1.2);
  y -= 24;

  const drawSectionHeading = (title: string) => {
    drawText(title, marginX, y, 'F2', 11.5, navy);
    y -= 6;
    drawRule(y, divider, 0.7);
    y -= 16;
  };

  // Profile
  drawSectionHeading('PROFILE');
  for (const line of wrapText(PERSONAL_INFO.heroSummary, 92)) {
    drawText(line, marginX, y, 'F1', 9.5, slateDark);
    y -= 14;
  }
  y -= 12;

  // Education
  drawSectionHeading('EDUCATION');
  for (const edu of EDUCATION_ITEMS) {
    drawText(`${edu.qualification}`, marginX, y, 'F2', 10, slateDark);
    y -= 14;
    drawText(`${edu.institution}, ${edu.location}  (${edu.level})`, marginX, y, 'F1', 9.2, slateMuted);
    y -= 18;
  }
  y -= 6;

  // Technical Skills
  drawSectionHeading('TECHNICAL SKILLS');
  const skillsLine = TECHNICAL_SKILLS.map((s) => s.name).join('   |   ');
  for (const line of wrapText(skillsLine, 92)) {
    drawText(line, marginX, y, 'F1', 9.8, slateDark);
    y -= 14;
  }
  y -= 14;

  // Projects
  drawSectionHeading('PROJECTS');
  for (const project of PROJECTS) {
    drawText(`${project.title} - ${project.tagline}`, marginX, y, 'F2', 10, slateDark);
    y -= 14;
    for (const line of wrapText(project.description, 92)) {
      drawText(line, marginX, y, 'F1', 9.2, slateDark);
      y -= 13;
    }
    drawText(
      `Technologies: ${project.technologies.join(', ')}`,
      marginX,
      y,
      'F1',
      8.8,
      blue
    );
    y -= 20;
  }

  // Footer note
  drawRule(48, divider, 0.6);
  drawText(
    `Academic Portfolio Summary - ${PERSONAL_INFO.name} (${PERSONAL_INFO.university})`,
    marginX,
    34,
    'F1',
    8,
    slateMuted
  );

  const streamContent = ops.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n`,
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

/**
 * Triggers a clean browser download of the generated PDF resume file.
 */
export function downloadResumePdf(): void {
  const blob = buildResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'E_T_Gunadeep_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
