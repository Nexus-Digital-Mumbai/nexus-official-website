import { COMPANY, CAREERS_OPENINGS } from './company';
import { PILLARS } from './pillars';
import { FAQS_BY_PATH } from './faqs';
import { brands } from './brands';
import { leadership } from './team';
import { origin, organizationDescription } from './pages';

export function buildLlmsFiles() {
  const urlFor = path => new URL(path, origin).href;

  const llmsTxt = [
    `# ${COMPANY.name} (${COMPANY.legalName})`,
    '',
    `> ${organizationDescription}`,
    '',
    `- Website: ${origin}/`,
    `- Headquarters: ${COMPANY.address.streetAddress}, ${COMPANY.address.addressLocality}, ${COMPANY.address.addressRegion} ${COMPANY.address.postalCode}, ${COMPANY.address.addressCountry}`,
    `- Contact Email: ${COMPANY.email}`,
    `- Support Phone: ${COMPANY.telephone}`,
    `- GSTIN: ${COMPANY.gstin}`,
    `- Full Markdown Reference: ${urlFor('/llms-full.txt')}`,
    '',
    '## Core Services & Products',
    ...PILLARS.map(p => `- [${p.name}](${urlFor(p.to)}): ${p.summary}`),
    '',
    '## Brand Partnerships',
    ...brands.map(b => `- [${b.name} (${b.partner})](${urlFor('/brands/' + b.slug)}): ${b.summary}`),
    `- [All Brand Partners](${urlFor('/brands')}): Retail and distribution partnerships across India.`,
    '',
    '## Company & Team',
    `- [About Nexus](${urlFor('/about')}): Leadership background in warranty & device protection (Onsitego, OnAssist) and in-house software engineering.`,
    `- [Team Directory](${urlFor('/team')}): ${leadership.map(m => `${m.name} (${m.role})`).join(', ')}.`,
    `- [Careers](${urlFor('/careers')}): Open roles (${CAREERS_OPENINGS.map(j => j.title).join(', ')}). Apply at ${COMPANY.careersEmail}.`,
    `- [Collaborate / Partner](${urlFor('/collaborate')}): Enquire about software projects, NexLock onboarding, or NexWarranty retail partnerships.`,
    `- [Contact](${urlFor('/contact')}): Office address in Andheri East, Mumbai, phone, email, and GSTIN.`,
    '',
    '## Legal',
    `- [NexLock Privacy Policy](${urlFor('/nexlock/privacy')})`,
    `- [NexLock Terms of Use](${urlFor('/nexlock/terms')})`,
    `- [NexWarranty Privacy Policy](${urlFor('/nexwarranty/privacy')})`,
    `- [NexWarranty Terms of Use](${urlFor('/nexwarranty/terms')})`,
    '',
  ].join('\n');

  const llmsFullTxt = [
    llmsTxt,
    '---',
    '',
    '## Detailed Pillar Breakdown',
    '',
    ...PILLARS.flatMap(p => [
      `### ${p.name} (${p.code})`,
      `- Canonical URL: ${urlFor(p.to)}`,
      `- Type: ${p.kindLabel}`,
      `- Summary: ${p.summary}`,
      '- Key Capabilities:',
      ...p.points.map(pt => `  - ${pt}`),
      '',
    ]),
    '## Frequently Asked Questions',
    '',
    ...Object.entries(FAQS_BY_PATH).flatMap(([path, list]) => [
      `### FAQs for ${urlFor(path)}`,
      ...list.flatMap(item => [`**Q: ${item.question}**`, `A: ${item.answer}`, '']),
    ]),
    '## Leadership Directory',
    '',
    ...leadership.map(m => `- **${m.name}** — ${m.role} (${urlFor('/team/' + m.slug)}): ${m.bio}`),
    '',
  ].join('\n');

  return { llmsTxt, llmsFullTxt };
}
