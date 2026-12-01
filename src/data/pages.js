import { leadership } from './team';
import { brands } from './brands';
import { PILLARS } from './pillars';
import { COMPANY } from './company';

export const origin = COMPANY.origin;
export const organizationDescription =
  'Nexus Digital Services Pvt. Ltd. builds custom software, apps, and CRMs in Mumbai, India, and operates NexLock (EMI device lock) and NexWarranty (extended appliance warranty).';
const page = (path, label, description, view, extra = {}) => ({
  path,
  label,
  description,
  view,
  updatedAt: COMPANY.siteUpdatedAt,
  ...extra,
});

export const pages = [
  page(
    '/',
    'Nexus | IT Solutions, NexLock and NexWarranty',
    organizationDescription,
    'Home'
  ),
  page(
    '/about',
    'About Nexus',
    'Meet the industry operators and software engineers in Mumbai behind Nexus IT Solutions, NexLock, and NexWarranty.',
    'About',
    { type: 'AboutPage' }
  ),
  page(
    '/team',
    'Nexus team directory',
    'Explore the leadership roles and biographies of the operators and engineers building Nexus Digital in India.',
    'Team',
    { type: 'CollectionPage' }
  ),
  ...leadership.map(person =>
    page(
      `/team/${person.slug}`,
      person.name,
      `${person.name}, ${person.role} at Nexus. ${person.bio}`,
      'Team',
      { type: 'ProfilePage', person, image: person.photo, updatedAt: person.updatedAt || COMPANY.siteUpdatedAt, parent: '/team' }
    )
  ),
  page(
    '/careers',
    'Careers at Nexus',
    'Explore open engineering, data analysis, and ground sales positions at Nexus Digital in Mumbai and apply via careers@nexusdig.in.',
    'Careers'
  ),
  page(
    '/contact',
    'Contact Nexus',
    'Contact Nexus Digital in Andheri East, Mumbai at 7710070322 or info@nexusdig.in for software projects, NexLock, and NexWarranty.',
    'Contact',
    { type: 'ContactPage' }
  ),
  page(
    '/collaborate',
    'Partner with Nexus',
    'Partner with Nexus Digital for custom software or CRM engineering, NexLock EMI device financing integration, or NexWarranty retail distribution.',
    'Collaborate'
  ),
  page(
    '/brands',
    'Nexus brand partners',
    'Explore retail and distribution partnerships bringing NexLock and NexWarranty to stores and customers across India.',
    'Brands',
    { type: 'CollectionPage' }
  ),
  ...brands.map(brand =>
    page(
      `/brands/${brand.slug}`,
      `${brand.name} and ${brand.partner}`,
      brand.summary,
      'Brand',
      { parent: '/brands', updatedAt: brand.updatedAt || COMPANY.siteUpdatedAt, brand }
    )
  ),
  ...PILLARS.map(pillar =>
    page(pillar.to, pillar.name, pillar.summary, 'Pillar', {
      pillar,
      updatedAt: pillar.updatedAt || COMPANY.siteUpdatedAt,
    })
  ),
  ...PILLARS.filter(p => ['nexlock', 'nexwarranty'].includes(p.id)).flatMap(p => [
    page(
      p.to + '/privacy',
      p.name + ' Privacy Policy',
      `Read the privacy policy for ${p.name}, including personal data handling, security compliance, and contact information.`,
      p.id + '-privacy',
      { parent: p.to }
    ),
    page(
      p.to + '/terms',
      p.name + ' Terms of Use',
      `Read the terms governing access to and use of ${p.name} ${p.id === 'nexlock' ? 'by authorized finance agents, lenders, and retailers' : 'and the Nexus Digital website'}.`,
      p.id + '-terms',
      { parent: p.to }
    ),
  ]),
];

export const missing = page('/404', 'Page not found', 'Find your way back to the Nexus website.', 'Missing');
export const byPath = new Map(pages.map(record => [record.path, record]));
export const titleFor = record => /\bNexus\b/i.test(record.label) ? record.label : record.label + ' | Nexus';
export function breadcrumbs(record) {
  if (record === missing || record.path === '/') return [];
  return [{ path: '/', label: 'Home' }, ...(record.parent ? [byPath.get(record.parent)] : []), record];
}
