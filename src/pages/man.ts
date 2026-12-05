import type { APIRoute } from 'astro';
import {
  CONTACT,
  EXPERIENCES,
  HERO_CONTENT,
  IMPLEMENTATIONS,
  LANGUAGES_MATRIX,
} from '../data/cv';

const B = '\x1b[1m';
const R = '\x1b[0m';
const DIM = '\x1b[2m';
const ACC = '\x1b[38;5;167m';
const OK = '\x1b[38;5;72m';

export const GET: APIRoute = () => {
  const prodLangs = LANGUAGES_MATRIX.filter((l) => l.tier === 'production')
    .map((l) => `[${l.label}]`)
    .join(' ');
  const expLangs = LANGUAGES_MATRIX.filter((l) => l.tier === 'experimental')
    .map((l) => `[~ ${l.label}]`)
    .join(' ');

  const lines: string[] = [
    `${B}ZAID(1)${R}             Experimental Systems Engineering Manual             ${B}ZAID(1)${R}`,
    '',
    `${B}NAME${R}`,
    `      ${HERO_CONTENT.es.nameLine}`,
    '',
    `${B}SYNOPSIS${R}`,
    `      ${ACC}${B}${HERO_CONTENT.es.synopsisCommand}${R} ${HERO_CONTENT.es.synopsisArgs.join(' ')}`,
    '',
    `${B}POLYGLOT MATRIX${R}`,
    `      ${OK}PROD:${R} ${prodLangs}`,
    `      ${DIM}LAB : ${expLangs}${R}`,
    '',
    `${B}DESCRIPTION${R}`,
    ...HERO_CONTENT.es.descriptionParagraphs.map((p) => `      ${p}\n`),
    `${B}EXPERIENCE${R}`,
    ...EXPERIENCES.flatMap((e) => [
      `      ${B}${e.role.es}${R} — ${e.organization.es} (${e.period.es})`,
      ...e.bullets.es.map((b) => `        * ${b}`),
      '',
    ]),
    `${B}IMPLEMENTATIONS${R}`,
    ...IMPLEMENTATIONS.flatMap((imp) => [
      `      ${ACC}${B}${imp.manRef}${R} (${imp.year}) — ${imp.title.es}`,
      `        ${DIM}${imp.stack.join(' · ')}${R}`,
      `        ${imp.synopsis.es}`,
      '',
    ]),
    `${B}AUTHOR & LINKS${R}`,
    `      ${CONTACT.fullName} · ${CONTACT.location}`,
    `      Phone  : ${CONTACT.phone} (${CONTACT.phoneHref})`,
    `      GitHub : ${CONTACT.githubUrl}`,
    `      PyPI   : ${CONTACT.pypiUrl}`,
    CONTACT.linkedinUrl ? `      LinkedIn: ${CONTACT.linkedinUrl}` : '',
    CONTACT.email ? `      Email  : ${CONTACT.email}` : '',
    '',
    `${DIM}${CONTACT.osRelease}                                             ZAID(1)${R}`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
