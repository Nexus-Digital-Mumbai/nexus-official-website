import GlassButton from '../components/GlassButton';
import GradientText from '../components/GradientText';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import PhotoBand from '../components/PhotoBand';
import Container from '../components/Container';
import Eyebrow from '../components/Eyebrow';
import useScrollReveal from '../hooks/useScrollReveal';
import useTiltEffect from '../hooks/useTiltEffect';

const partnershipTypes = [
  'IT Solutions — New Website, App or Software Project',
  'IT Solutions — Existing Software / CRM Maintenance',
  'NexLock — EMI Security & Device Lock Integration',
  'NexWarranty — Extended Warranty Retail Partner',
  'Corporate IT Hardware & Infrastructure',
  'Brand / Manufacturer Alliance',
  'Other Corporate Collaboration',
];

// ?type=… lets pages across the site open this form pre-set to the right enquiry.
const typeFromParam = {
  'it-new': partnershipTypes[0],
  'it-existing': partnershipTypes[1],
  nexlock: partnershipTypes[2],
  nexwarranty: partnershipTypes[3],
};

export default function Collaborate() {
  useScrollReveal();
  useTiltEffect();
  const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    designation: '',
    email: '',
    phone: '',
    partnershipType: partnershipTypes[0],
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  // Follow ?type= when a link elsewhere re-targets this already-open page.
  const typeParam = searchParams.get('type');
  useEffect(() => {
    if (typeFromParam[typeParam]) {
      setFormData((prev) => ({ ...prev, partnershipType: typeFromParam[typeParam] }));
    }
  }, [typeParam]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const subject = encodeURIComponent(`Collaboration Request from ${formData.companyName}`);
    const body = encodeURIComponent(
      `Company Name: ${formData.companyName}\n` +
      `Contact Person: ${formData.contactName} (${formData.designation || 'N/A'})\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Partnership Type: ${formData.partnershipType}\n\n` +
      `Message / Details:\n${formData.message}`
    );

    window.location.href = `mailto:info@nexusdig.in?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <HeroSection
        compact={true}
        eyebrow="B2B & CORPORATE ALLIANCES"
        title={<><span className="text-gradient-brand">Partner & Collaborate</span> With Nexus</>}
        lede="Work with Nexus on a software project, bring NexLock to your device-finance business, or offer NexWarranty to your customers."
        style={{ minHeight: '42vh', paddingTop: '120px', paddingBottom: '2.5rem' }}
      />

      <PhotoBand
        backgroundImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?fm=jpg&q=80&w=1800&auto=format&fit=crop"
        stamp="NX · PARTNERSHIPS"
        eyebrow="GROW WITH US"
        heading="Software for businesses. Products for retailers, lenders and OEMs."
        style={{ minHeight: '34vh' }}
      />

      <section className="py-20">
        <Container>
          <div className="mb-14 text-center">
            <Eyebrow>WHY PARTNER WITH NEXUS?</Eyebrow>
            <h2 className="mt-2 text-[clamp(1.9rem,3vw,2.6rem)] text-slate-900"><GradientText>Ways to work with Nexus</GradientText></h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div data-reveal data-tilt className="glass-panel translate-y-6 rounded-2xl p-7 opacity-0 shadow-glass transition-all duration-500 ease-out hover:-translate-y-1.5 data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100">
              <div className="mb-4 text-3xl" aria-hidden="true">🛡️</div>
              <h3 className="mb-2 text-lg text-navy">NexWarranty for Retailers</h3>
              <p className="text-[0.88rem] leading-relaxed text-slate-600">
                Offer NexWarranty extended warranty plans directly at your checkout or retail counter.
              </p>
            </div>

            <div data-reveal data-tilt className="glass-panel translate-y-6 rounded-2xl p-7 opacity-0 shadow-glass transition-all delay-100 duration-500 ease-out hover:-translate-y-1.5 data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100">
              <div className="mb-4 text-3xl" aria-hidden="true">🔒</div>
              <h3 className="mb-2 text-lg text-navy">NexLock for Lenders</h3>
              <p className="text-[0.88rem] leading-relaxed text-slate-600">
                Protect EMI payments and finance risk with NexLock remote device locking for retailers and lenders.
              </p>
            </div>

            <div data-reveal data-tilt className="glass-panel translate-y-6 rounded-2xl p-7 opacity-0 shadow-glass transition-all delay-200 duration-500 ease-out hover:-translate-y-1.5 data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100">
              <div className="mb-4 text-3xl" aria-hidden="true">💻</div>
              <h3 className="mb-2 text-lg text-navy">Nexus IT Solutions</h3>
              <p className="text-[0.88rem] leading-relaxed text-slate-600">
                Websites, apps, custom software and CRMs — built new, or maintained and modernized when they already exist.
              </p>
            </div>

            <div data-reveal data-tilt className="glass-panel translate-y-6 rounded-2xl p-7 opacity-0 shadow-glass transition-all delay-300 duration-500 ease-out hover:-translate-y-1.5 data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100">
              <div className="mb-4 text-3xl" aria-hidden="true">📈</div>
              <h3 className="mb-2 text-lg text-navy">High Margin Share</h3>
              <p className="text-[0.88rem] leading-relaxed text-slate-600">
                Maximize revenue per unit with transparent commission structures and zero setup overhead.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 border-y border-white/60">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div data-reveal className="glass-panel translate-y-6 rounded-2xl p-8 sm:p-12 opacity-0 shadow-glass-lg transition-all duration-700 ease-out data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100">
              <div className="mb-8 text-center">
                <Eyebrow>DIRECT COLLABORATION FORM</Eyebrow>
                <h2 className="mt-2 text-2xl sm:text-3xl text-navy">Submit Your Proposal</h2>
                <p className="mt-2 text-slate-600 text-sm">
                  Fill out the form below. Your request will be sent straight to our corporate desk at{' '}
                  <a href="mailto:info@nexusdig.in" className="font-semibold text-navy hover:text-cyan-500">
                    info@nexusdig.in
                  </a>.
                </p>
              </div>

              {submitted && (
                <div role="status" className="glass-notice mb-8 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-5 text-center text-slate-800">
                  <span className="text-2xl" aria-hidden="true">✅</span>
                  <h3 className="mt-2 font-semibold text-navy">Proposal Prepared!</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    If your email app didn't open automatically, click below to send your details directly:
                  </p>
                  <GlassButton
                    href={`mailto:info@nexusdig.in?subject=${encodeURIComponent(`Collaboration Request from ${formData.companyName}`)}&body=${encodeURIComponent(
                      `Company Name: ${formData.companyName}\nContact Person: ${formData.contactName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nPartnership Type: ${formData.partnershipType}\n\nMessage:\n${formData.message}`
                    )}`}
                    className="mt-3 text-sm">
                    <span aria-hidden="true">✉️ </span>Send Email to info@nexusdig.in
                  </GlassButton>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="collab-company" className="block mb-2 text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Company / Business Name *
                    </label>
                    <input
                      id="collab-company"
                      type="text"
                      name="companyName"
                      autoComplete="organization"
                      required
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="e.g. Acme Retail Pvt Ltd"
                      className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/10"
                    />
                  </div>

                  <div>
                    <label htmlFor="collab-contact" className="block mb-2 text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Contact Person Name *
                    </label>
                    <input
                      id="collab-contact"
                      type="text"
                      name="contactName"
                      autoComplete="name"
                      required
                      value={formData.contactName}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/10"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <div>
                    <label htmlFor="collab-designation" className="block mb-2 text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Designation
                    </label>
                    <input
                      id="collab-designation"
                      type="text"
                      name="designation"
                      autoComplete="organization-title"
                      value={formData.designation}
                      onChange={handleChange}
                      placeholder="e.g. Business Manager"
                      className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/10"
                    />
                  </div>

                  <div>
                    <label htmlFor="collab-email" className="block mb-2 text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Business Email *
                    </label>
                    <input
                      id="collab-email"
                      type="email"
                      inputMode="email"
                      name="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. rahul@acmeretail.com"
                      className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/10"
                    />
                  </div>

                  <div>
                    <label htmlFor="collab-phone" className="block mb-2 text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Phone Number *
                    </label>
                    <input
                      id="collab-phone"
                      type="tel"
                      inputMode="tel"
                      name="phone"
                      autoComplete="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 9876543210"
                      className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/10"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="collab-type" className="block mb-2 text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Partnership Category *
                  </label>
                  <select
                    id="collab-type"
                    name="partnershipType"
                    value={formData.partnershipType}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/10"
                  >
                    {partnershipTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="collab-message" className="block mb-2 text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Collaboration Details / Proposal *
                  </label>
                  <textarea
                    id="collab-message"
                    name="message"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your business and what you need — a new project, the software you already have, expected volumes, or collaboration goals..."
                    className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/10"
                  ></textarea>
                </div>

                <div className="pt-2 text-center">
                  <GlassButton
                    type="submit"
                    className="w-full sm:w-auto">
                    <span><span aria-hidden="true">🤝 </span>Submit Collaboration Proposal</span>
                  </GlassButton>
                  <p className="mt-3 text-xs text-slate-500">
                    Submitting will open your mail client to send structured details to{' '}
                    <strong className="text-navy">info@nexusdig.in</strong>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
