import { breadcrumbs, missing, organizationDescription, origin, titleFor } from './pages';
import { COMPANY, CAREERS_OPENINGS } from './company';
import { FAQS_BY_PATH } from './faqs';

const absolute = path => new URL(path, origin).href;
const ref = id => ({ '@id': id });

const IT_HOWTO_STEPS = [
  { name: 'Understand', text: 'We learn the business goal — and for existing software, review the code, data and hosting before promising anything.' },
  { name: 'Scope', text: 'A clear plan of what will be built or fixed, in what order, and what it will take.' },
  { name: 'Build & fix', text: 'Work ships in small, reviewable increments so you see progress early.' },
  { name: 'Deploy', text: 'We release to your environment and make sure it runs as expected.' },
  { name: 'Maintain', text: 'Stay on with us for bug fixes, updates and new features over time.' },
];

const NEXLOCK_HOWTO_STEPS = [
  { name: 'Install NexLock', text: 'Install the NexLock Android app directly during device onboarding — no root access or device wipe required.' },
  { name: 'Grant Permissions', text: 'Enable overlay, accessibility, and device admin permissions during guided setup.' },
  { name: 'QR Scan & Link', text: 'Scan one QR code to link the device to your partner dashboard and customer account.' },
  { name: 'Set EMI Schedule', text: 'Configure payment dates, grace periods, and automated reminder sequences.' },
  { name: 'Monitor & Auto-Lock', text: 'NexLock automatically restricts device access when an EMI payment is overdue.' },
  { name: 'Restore Access', text: 'Unlock the device remotely from the dashboard once payment is confirmed.' },
];

export function metadata(record) {
  const title = titleFor(record);
  const { description } = record;
  const indexed = record !== missing;
  const url = absolute(record.path);
  const defaultImage = COMPANY.ogImage;
  const image = absolute(record.image || defaultImage);
  const imageAlt = record.person
    ? `${record.person.name}, ${record.person.role} at Nexus`
    : COMPANY.ogImageAlt;

  const tags = [
    ['title', {}, title],
    ['meta', { name: 'description', content: description }],
    ['meta', { name: 'robots', content: indexed ? 'index, follow' : 'noindex, follow' }],
  ];
  if (!indexed) return tags;

  tags.push(['link', { rel: 'canonical', href: url }]);
  const socialMeta = {
    'og:type': record.person ? 'profile' : 'website',
    'og:locale': COMPANY.locale,
    'og:site_name': COMPANY.name,
    'og:title': title,
    'og:description': description,
    'og:url': url,
    'og:image': image,
    'og:image:alt': imageAlt,
    ...(record.image ? {} : { 'og:image:width': COMPANY.ogImageWidth, 'og:image:height': COMPANY.ogImageHeight }),
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': image,
    'twitter:image:alt': imageAlt,
  };
  for (const [key, value] of Object.entries(socialMeta)) {
    tags.push(['meta', { [key.startsWith('og:') ? 'property' : 'name']: key, content: value }]);
  }

  const org = absolute('/#organization');
  const site = absolute('/#website');
  const page = {
    '@id': url + '#page',
    '@type': record.type || 'WebPage',
    url,
    name: title,
    description,
    inLanguage: COMPANY.inLanguage,
    isPartOf: ref(site),
    ...(record.updatedAt ? { dateModified: record.updatedAt } : {}),
  };

  const orgNode = {
    '@id': org,
    '@type': record.path === '/contact' ? ['Organization', 'LocalBusiness'] : 'Organization',
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    alternateName: COMPANY.alternateNames,
    url: absolute('/'),
    logo: absolute(COMPANY.logo),
    image: absolute(COMPANY.ogImage),
    description: organizationDescription,
    email: COMPANY.email,
    telephone: COMPANY.telephone,
    taxID: COMPANY.gstin,
    address: {
      '@type': 'PostalAddress',
      ...COMPANY.address,
    },
    areaServed: {
      '@type': 'Country',
      name: COMPANY.areaServed,
    },
    knowsAbout: [
      'Custom Software Development',
      'CRM Development',
      'Web and Mobile Application Development',
      'Android EMI Device Lock Platform',
      'Extended Warranty for Home Appliances and Electronics',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        telephone: COMPANY.telephone,
        email: COMPANY.email,
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'recruitment',
        email: COMPANY.careersEmail,
        areaServed: 'IN',
      },
    ],
  };

  const graph = [
    orgNode,
    {
      '@id': site,
      '@type': 'WebSite',
      name: COMPANY.name,
      alternateName: COMPANY.alternateNames,
      url: absolute('/'),
      inLanguage: COMPANY.inLanguage,
      publisher: ref(org),
    },
    page,
  ];

  const trail = breadcrumbs(record);
  if (trail.length) {
    page.breadcrumb = ref(url + '#breadcrumbs');
    graph.push({
      ...page.breadcrumb,
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.label,
        item: absolute(item.path),
      })),
    });
  }

  if (record.person) {
    const { name, role, bio } = record.person;
    page.mainEntity = ref(url + '#person');
    graph.push({
      ...page.mainEntity,
      '@type': 'Person',
      name,
      jobTitle: role,
      description: bio,
      image,
      url,
      worksFor: ref(org),
      affiliation: ref(org),
    });
  }

  if (record.pillar) {
    const product = record.pillar.kind === 'product';
    page.mainEntity = ref(url + (product ? '#product' : '#service'));
    if (record.pillar.id === 'nexlock') {
      graph.push({
        ...page.mainEntity,
        '@type': ['Product', 'SoftwareApplication'],
        name: record.pillar.name,
        url,
        description,
        operatingSystem: 'Android',
        applicationCategory: 'BusinessApplication',
        featureList: record.pillar.points,
        brand: ref(org),
        publisher: ref(org),
      });
    } else if (record.pillar.id === 'nexwarranty') {
      graph.push({
        ...page.mainEntity,
        '@type': 'Product',
        name: record.pillar.name,
        url,
        description,
        category: 'Extended Warranty Plan',
        brand: ref(org),
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'INR',
          lowPrice: '0',
          highPrice: '2000000',
          areaServed: 'IN',
        },
      });
    } else {
      graph.push({
        ...page.mainEntity,
        '@type': product ? 'Product' : 'Service',
        name: record.pillar.name,
        url,
        description,
        areaServed: 'IN',
        [product ? 'brand' : 'provider']: ref(org),
      });
    }
  }

  if (record.path === '/it-solutions') {
    graph.push({
      '@type': 'HowTo',
      '@id': url + '#howto',
      name: 'How Nexus IT Solutions builds and maintains business software',
      isPartOf: ref(page['@id']),
      step: IT_HOWTO_STEPS.map((s, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: s.name,
        text: s.text,
      })),
    });
  }

  if (record.path === '/nexlock') {
    graph.push({
      '@type': 'HowTo',
      '@id': url + '#howto',
      name: 'How NexLock device enrollment and EMI lock workflow works',
      isPartOf: ref(page['@id']),
      step: NEXLOCK_HOWTO_STEPS.map((s, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: s.name,
        text: s.text,
      })),
    });
  }

  if (record.path === '/careers') {
    for (const job of CAREERS_OPENINGS) {
      graph.push({
        '@type': 'JobPosting',
        '@id': `${url}#${job.code.toLowerCase()}`,
        title: job.title,
        description: job.description,
        employmentType: job.employmentType,
        datePosted: COMPANY.siteUpdatedAt,
        hiringOrganization: ref(org),
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            ...COMPANY.address,
          },
        },
      });
    }
  }

  const faqs = FAQS_BY_PATH[record.path];
  if (faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': url + '#questions',
      isPartOf: ref(page['@id']),
      mainEntity: faqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    });
  }

  tags.push([
    'script',
    { type: 'application/ld+json' },
    JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c'),
  ]);
  return tags;
}
