import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';
import {
  CONTACT,
  EDUCATION,
  EXPERIENCES,
  HERO_CONTENT,
  HERO_HIGHLIGHTS,
  IMPLEMENTATIONS,
  LANGS_LINE,
  OTHER_PROJECTS,
  UI_LABELS,
  type Lang,
} from '../src/data/cv';

/**
 * Normaliza glifos fuera de WinAnsiEncoding para garantizar extracción 100% limpia
 * en sistemas ATS (Workday, Greenhouse, Lever, Taleo, pdftotext).
 */
function cleanText(input: string): string {
  return input
    .replace(/→/g, '->')
    .replace(/←/g, '<-')
    .replace(/`/g, "'")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"');
}

function buildPdfForLang(lang: Lang, outPath: string): Promise<number> {
  return new Promise((resolve, reject) => {
    fs.mkdirSync(path.dirname(outPath), { recursive: true });

    const doc = new PDFDocument({
      size: 'LETTER',
      bufferPages: true,
      margins: { top: 38, bottom: 34, left: 38, right: 38 },
      info: {
        Title: `${CONTACT.fullName} — CV (${lang.toUpperCase()})`,
        Author: CONTACT.fullName,
        Subject: cleanText(HERO_CONTENT[lang].nameLine),
        Keywords:
          'Full-Stack, Systems Engineering Student, Linux, Python, TypeScript, Next.js, Express, Laravel, FastAPI, YOLOv8, SQLite, Security',
      },
    });

    const stream = fs.createWriteStream(outPath);
    doc.pipe(stream);

    const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
    const leftX = doc.page.margins.left;
    const indentX = leftX + 12;
    const indentWidth = pageWidth - 12;
    const contentBottom = doc.page.height - doc.page.margins.bottom;

    const ensureSpace = (needed: number) => {
      if (doc.y + needed > contentBottom) {
        doc.addPage();
      }
    };

    const drawSectionHeading = (title: string) => {
      ensureSpace(26);
      doc.y += 3;
      doc.font('Courier-Bold').fontSize(8.6).fillColor('#000000');
      doc.text(cleanText(title.toUpperCase()), leftX, doc.y, { width: pageWidth });
      doc
        .moveTo(leftX, doc.y + 1)
        .lineTo(leftX + pageWidth, doc.y + 1)
        .lineWidth(0.5)
        .strokeColor('#aaaaaa')
        .stroke();
      doc.y += 3;
    };

    // 1. Identidad & Contacto ATS (primera línea legible para cualquier parser)
    doc.font('Helvetica-Bold').fontSize(14.5).fillColor('#000000');
    doc.text(cleanText(CONTACT.fullName), leftX, doc.y, { width: pageWidth });

    const contactParts = [
      CONTACT.location,
      CONTACT.email,
      CONTACT.phone,
      CONTACT.githubHandle,
      'pypi.org/project/aether-linux',
      CONTACT.linkedinLabel,
    ].filter(Boolean);

    doc.y += 2;
    doc.font('Courier').fontSize(7.8).fillColor('#222222');
    doc.text(cleanText(contactParts.join('  ·  ')), leftX, doc.y, { width: pageWidth });
    doc.y += 3;

    // 2. NAME, SYNOPSIS & DESCRIPTION (resumen ejecutivo de 15 segundos)
    drawSectionHeading(UI_LABELS[lang].sections.name);
    doc.font('Helvetica-Bold').fontSize(8.7).fillColor('#111111');
    doc.text(cleanText(HERO_CONTENT[lang].nameLine), indentX, doc.y, { width: indentWidth });

    drawSectionHeading(UI_LABELS[lang].sections.synopsis);
    doc.font('Courier').fontSize(7.8).fillColor('#111111');
    doc.text(
      cleanText(`${HERO_CONTENT[lang].synopsisCommand} ${HERO_CONTENT[lang].synopsisArgs.join(' ')}`),
      indentX,
      doc.y,
      { width: indentWidth }
    );

    drawSectionHeading(UI_LABELS[lang].sections.description);
    doc.font('Helvetica').fontSize(8.0).fillColor('#1a1a1a');
    HERO_CONTENT[lang].descriptionParagraphs.forEach((p, idx) => {
      if (idx > 0) doc.y += 1.8;
      doc.text(cleanText(p), indentX, doc.y, { width: indentWidth, lineGap: 0.5 });
    });

    drawSectionHeading(UI_LABELS[lang].sections.highlights);
    HERO_HIGHLIGHTS.forEach((item) => {
      ensureSpace(14);
      doc.font('Helvetica-Bold').fontSize(8.0).fillColor('#000000');
      doc.text(cleanText(`•  ${item.metric[lang]} — `), indentX + 4, doc.y, {
        width: indentWidth - 4,
        continued: true,
      });
      doc.font('Helvetica').fontSize(7.9).fillColor('#222222');
      doc.text(cleanText(item.label[lang]), { lineGap: 0.4 });
    });

    // 3. EXPERIENCE
    drawSectionHeading(UI_LABELS[lang].sections.experience);
    EXPERIENCES.forEach((exp, idx) => {
      ensureSpace(50);
      if (idx > 0) doc.y += 4;

      const rowY = doc.y;
      doc.font('Helvetica-Bold').fontSize(9.0).fillColor('#000000');
      doc.text(cleanText(exp.role[lang]), indentX, rowY, { width: indentWidth - 95 });
      const nextY = doc.y;

      doc.font('Courier').fontSize(7.6).fillColor('#444444');
      doc.text(cleanText(exp.period[lang]), indentX, rowY, {
        width: indentWidth,
        align: 'right',
      });
      doc.y = Math.max(nextY, doc.y);

      doc.font('Helvetica-Bold').fontSize(8.0).fillColor('#333333');
      doc.text(cleanText(`${exp.organization[lang]}  ·  ${exp.location}`), indentX, doc.y, {
        width: indentWidth,
      });

      doc.y += 1.5;
      doc.font('Helvetica').fontSize(8.1).fillColor('#1a1a1a');
      exp.bullets[lang].forEach((b) => {
        ensureSpace(18);
        doc.text(cleanText(`•  ${b}`), indentX + 4, doc.y, {
          width: indentWidth - 4,
          lineGap: 0.5,
        });
        doc.y += 1.0;
      });
    });

    // 4. IMPLEMENTATIONS / PROJECTS
    drawSectionHeading(UI_LABELS[lang].sections.implementations);
    IMPLEMENTATIONS.forEach((imp, idx) => {
      ensureSpace(46);
      if (idx > 0) doc.y += 3;

      const rowY = doc.y;
      doc.font('Courier-Bold').fontSize(8.3).fillColor('#000000');
      doc.text(cleanText(`${imp.manRef} — ${imp.title[lang]}`), indentX, rowY, {
        width: indentWidth - 42,
      });
      const nextY = doc.y;

      doc.font('Courier').fontSize(7.6).fillColor('#444444');
      doc.text(imp.year, indentX, rowY, { width: indentWidth, align: 'right' });
      doc.y = Math.max(nextY, doc.y);

      const linksLine = [imp.repoLabel, imp.secondaryLabel, `[${imp.stack.join(', ')}]`]
        .filter(Boolean)
        .join('  ·  ');
      doc.font('Courier').fontSize(7.1).fillColor('#333333');
      doc.text(cleanText(linksLine), indentX, doc.y, { width: indentWidth });

      doc.y += 1.0;
      doc.font('Helvetica').fontSize(8.1).fillColor('#1a1a1a');
      doc.text(cleanText(imp.synopsis[lang]), indentX, doc.y, { width: indentWidth, lineGap: 0.5 });

      imp.architecture[lang].forEach((arch) => {
        ensureSpace(14);
        doc.text(cleanText(`•  ${arch}`), indentX + 4, doc.y + 1, {
          width: indentWidth - 4,
          lineGap: 0.4,
        });
      });
    });

    // 5. OTROS PROYECTOS / OTHER PROJECTS (una línea por proyecto)
    drawSectionHeading(UI_LABELS[lang].sections.otherProjects);
    OTHER_PROJECTS.forEach((proj) => {
      ensureSpace(16);
      doc.font('Helvetica-Bold').fontSize(8.2).fillColor('#111111');
      doc.text(cleanText(`•  ${proj.title[lang]} — `), indentX + 4, doc.y, {
        width: indentWidth - 4,
        continued: true,
      });
      doc.font('Helvetica').fontSize(8.2).fillColor('#222222');
      doc.text(cleanText(proj.detail[lang]), { lineGap: 0.6 });
    });

    // 6. EDUCATION
    drawSectionHeading(UI_LABELS[lang].sections.education);
    EDUCATION.forEach((edu) => {
      ensureSpace(32);
      const rowY = doc.y;
      doc.font('Helvetica-Bold').fontSize(8.7).fillColor('#000000');
      doc.text(cleanText(edu.degree[lang]), indentX, rowY, { width: indentWidth - 80 });
      const nextY = doc.y;

      doc.font('Courier').fontSize(7.8).fillColor('#444444');
      doc.text(cleanText(edu.period[lang]), indentX, rowY, { width: indentWidth, align: 'right' });
      doc.y = Math.max(nextY, doc.y);

      doc.font('Helvetica').fontSize(8.2).fillColor('#222222');
      doc.text(cleanText(edu.institution[lang]), indentX, doc.y, { width: indentWidth });
      if (edu.notes) {
        doc.font('Helvetica').fontSize(7.9).fillColor('#444444');
        doc.text(cleanText(edu.notes[lang]), indentX, doc.y + 1, { width: indentWidth });
      }
    });

    // 7. LANGS
    if (LANGS_LINE) {
      drawSectionHeading('LANGS');
      doc.font('Courier').fontSize(7.8).fillColor('#1a1a1a');
      doc.text(cleanText(LANGS_LINE[lang]), indentX, doc.y, { width: indentWidth });
    }

    // Estampar encabezados y pies de página Unix man(1) sin disparar saltos de página extra
    const range = doc.bufferedPageRange();
    for (let i = 0; i < range.count; i++) {
      doc.switchToPage(range.start + i);
      const savedTop = doc.page.margins.top;
      const savedBottom = doc.page.margins.bottom;
      doc.page.margins.top = 0;
      doc.page.margins.bottom = 0;

      const headerY = 18;
      doc.font('Courier-Bold').fontSize(7.6).fillColor('#111111');
      doc.text(CONTACT.manualSection, leftX, headerY, { width: 100, align: 'left', lineBreak: false });
      doc.font('Courier').fontSize(7.6).fillColor('#444444');
      doc.text(cleanText(UI_LABELS[lang].manualCenterTitle), leftX, headerY, {
        width: pageWidth,
        align: 'center',
        lineBreak: false,
      });
      doc.font('Courier-Bold').fontSize(7.6).fillColor('#111111');
      doc.text(CONTACT.manualSection, leftX, headerY, {
        width: pageWidth,
        align: 'right',
        lineBreak: false,
      });
      doc
        .moveTo(leftX, headerY + 10)
        .lineTo(leftX + pageWidth, headerY + 10)
        .lineWidth(0.7)
        .strokeColor('#111111')
        .stroke();

      const footerY = doc.page.height - 21;
      doc
        .moveTo(leftX, footerY - 4)
        .lineTo(leftX + pageWidth, footerY - 4)
        .lineWidth(0.5)
        .strokeColor('#777777')
        .stroke();
      doc.font('Courier').fontSize(7.2).fillColor('#444444');
      doc.text(
        cleanText(`${CONTACT.osRelease}  ·  zaid@debian:~$ xdg-open ${CONTACT.websiteUrl}`),
        leftX,
        footerY,
        { width: pageWidth - 80, lineBreak: false }
      );
      doc.font('Courier-Bold').text(`${i + 1}/${range.count} · ${CONTACT.manualSection}`, leftX, footerY, {
        width: pageWidth,
        align: 'right',
        lineBreak: false,
      });

      doc.page.margins.top = savedTop;
      doc.page.margins.bottom = savedBottom;
    }

    doc.end();
    stream.on('finish', () => resolve(range.count));
    stream.on('error', reject);
  });
}

async function main() {
  const publicDir = path.resolve(process.cwd(), 'public');
  const pagesEs = await buildPdfForLang('es', path.join(publicDir, 'cv-zaid-es.pdf'));
  const pagesEn = await buildPdfForLang('en', path.join(publicDir, 'cv-zaid-en.pdf'));
  console.log(
    `✓ PDFs ATS generados: public/cv-zaid-es.pdf (${pagesEs} págs) y public/cv-zaid-en.pdf (${pagesEn} págs)`
  );
}

main().catch((err) => {
  console.error('Error generando PDFs ATS:', err);
  process.exit(1);
});
