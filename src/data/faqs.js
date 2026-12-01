import { serviceQuestions } from './serviceQuestions';

export const HOME_FAQS = [
  {
    question: 'What does Nexus Digital do?',
    answer:
      'Nexus (Nexus Digital Services Pvt. Ltd.), headquartered in Andheri East, Mumbai, operates three pillars: Nexus IT Solutions (custom websites, mobile apps, software, CRMs, and legacy system maintenance), NexLock (an Android EMI security and device lock platform for lenders and retailers), and NexWarranty (extended warranty plans for home appliances and electronics).',
  },
  {
    question: 'Does Nexus build new software or also maintain existing systems?',
    answer:
      'Both. Through Nexus IT Solutions, our engineering team builds new websites, web and mobile apps, custom software, and CRMs from scratch, and also takes over existing codebases to fix bugs, add features, modernize UI/UX, and handle ongoing maintenance.',
  },
  {
    question: 'Who is NexLock built for?',
    answer:
      'NexLock is built for NBFCs, fintech lenders, mobile retailers, and device distributors who finance Android smartphones on EMI. Authorized finance agents enroll devices via QR scan and manage overdue EMI lock/unlock actions remotely from a centralized dashboard.',
  },
  {
    question: 'How does NexWarranty extended warranty work?',
    answer:
      'NexWarranty starts after the manufacturer warranty ends, covering 100% of spare parts and labour for mechanical and electrical breakdowns with zero depreciation, free doorstep pickup and drop, and repairs at brand-authorized service centers for devices up to ₹20 lakh.',
  },
];

export const IT_SOLUTIONS_FAQS = [
  ...serviceQuestions,
  {
    question: 'Can Nexus take over an existing CRM or legacy application built by another team?',
    answer:
      'Yes. We audit your existing codebase, database, and hosting environment first, then provide a clear scope for bug fixing, performance optimization, new feature development, API integrations, and step-by-step legacy modernization.',
  },
  {
    question: 'What types of software does Nexus IT Solutions build?',
    answer:
      'We build company websites, browser-based web applications and internal portals, Android and iOS mobile apps, custom business software, tailored CRMs, REST APIs, and scalable backend databases.',
  },
  {
    question: 'How do I start a software project or maintenance engagement with Nexus?',
    answer:
      'Submit your requirements on our Collaborate page or email info@nexusdig.in. Whether you are starting from zero or need support for live production software, we reply with scoping questions and a recommended next step.',
  },
];

export const NEXLOCK_FAQS = [
  {
    question: 'What happens when a borrower misses an EMI with NexLock?',
    answer:
      'NexLock sends automated payment reminders before and after the due date. When an EMI remains overdue past the configured grace period, the finance partner can automatically or remotely restrict core device functions via an overlay lock screen until payment is confirmed.',
  },
  {
    question: 'Does NexLock require rooting the phone or enterprise factory reset?',
    answer:
      'No. NexLock installs like a standard Android application using built-in Android overlay, accessibility, and device admin permissions, with single-QR-code enrollment in under 60 seconds and no device wipe or root access required.',
  },
  {
    question: 'How is a locked device restored once the overdue EMI is paid?',
    answer:
      'Access is restored remotely from the lender dashboard as soon as payment is confirmed, or via secure time-limited offline unlock codes when the device has limited connectivity.',
  },
  {
    question: 'Can end customers download and activate NexLock themselves?',
    answer:
      'No. As stated in the NexLock Terms of Use, NexLock is restricted to authorized personnel acting on behalf of financing organizations, NBFCs, or mobile retailers. Enrollment happens at purchase with customer consent.',
  },
  {
    question: 'Does NexLock detect SIM removal or tampering attempts?',
    answer:
      'Yes. NexLock includes SIM swap and removal detection, uninstall prevention via device admin permissions, and real-time portfolio alerts for lenders and retailers.',
  },
];

export const NEXWARRANTY_FAQS = [
  {
    question: 'What does NexWarranty cover?',
    answer:
      'NexWarranty covers mechanical and electrical breakdowns after the manufacturer brand warranty expires, including 100% of spare parts and labour costs, zero depreciation deductions, unlimited breakdown support within the maximum liability limit, and free doorstep pickup and drop.',
  },
  {
    question: 'What is not covered under NexWarranty?',
    answer:
      'NexWarranty does not cover physical or accidental damage, liquid or water exposure, fire or explosion damage, voltage fluctuation or external wiring faults, rodent or insect damage, cosmetic wear, tampered serial numbers, unauthorized repairs, commercial usage, or consumables like cables, batteries, and chargers.',
  },
  {
    question: 'What is the maximum device price and plan duration for NexWarranty?',
    answer:
      'NexWarranty plans cover eligible home appliances and electronics priced up to ₹20,00,000 (₹20 lakh), with 1 to 4 year coverage options depending on the product category and a minimum 12-month valid Indian brand warranty.',
  },
  {
    question: 'How much does a NexWarranty extended warranty plan cost?',
    answer:
      'Plan pricing is calculated as a percentage of the device purchase price — starting from 7% for 1-year laptop or desktop plans and 8%–12% for 1-year home appliance and audio plans, with multi-year options up to 4 years.',
  },
  {
    question: 'How do I raise a NexWarranty service claim?',
    answer:
      'Call our service desk at 7710070322 or share your purchase invoice and IMEI/serial number. We arrange complimentary doorstep pickup and route your appliance to a brand-authorized service center for repair or replacement.',
  },
];

export const FAQS_BY_PATH = {
  '/': HOME_FAQS,
  '/it-solutions': IT_SOLUTIONS_FAQS,
  '/nexlock': NEXLOCK_FAQS,
  '/nexwarranty': NEXWARRANTY_FAQS,
};
