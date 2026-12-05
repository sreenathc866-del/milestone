import { Link } from 'react-router-dom';
import { COMPANY, SERVICES } from '../data/siteData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#063B3A] text-white">
      <div className="h-[3px] w-full milestone-ribbon" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Identity */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block bg-white px-4 py-2.5">
              <img
                src="/Milestones_Logo_PNG.png"
                alt={COMPANY.name}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 text-sm font-medium text-white/90">{COMPANY.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
              {COMPANY.heroSubtitle}
            </p>
            <p className="mt-6 text-xs tracking-wide text-white/60">
              {COMPANY.closingTagline}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-white/60 uppercase">
              Organisation
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/approach" className="transition-colors hover:text-white">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link to="/sectors" className="transition-colors hover:text-white">
                  Sectors of Expertise
                </Link>
              </li>
              <li>
                <Link to="/engagement-models" className="transition-colors hover:text-white">
                  Engagement Models
                </Link>
              </li>
              <li>
                <Link to="/work" className="transition-colors hover:text-white">
                  Our Work
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-white/60 uppercase">
              Practice Areas
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link to="/services" className="transition-colors hover:text-white">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-white/60 uppercase">
              Office &amp; Contact
            </h3>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-xs text-white/50">Office</dt>
                <dd className="mt-0.5 text-white/90">
                  {COMPANY.location} · {COMPANY.addressPlaceholder}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-white/50">Contact</dt>
                <dd className="mt-0.5 text-white/90">Mithun Mathew · Johns Augustine</dd>
              </div>
              <div>
                <dt className="text-xs text-white/50">Phone</dt>
                <dd className="mt-0.5 text-white/80">{COMPANY.phonePlaceholder}</dd>
              </div>
              <div>
                <dt className="text-xs text-white/50">Email</dt>
                <dd className="mt-0.5 text-white/80">{COMPANY.emailPlaceholder}</dd>
              </div>
              <div>
                <dt className="text-xs text-white/50">Web</dt>
                <dd className="mt-0.5 text-white/80">{COMPANY.websitePlaceholder}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>© {currentYear} {COMPANY.name}. All rights reserved.</p>
          <p>{COMPANY.location}</p>
        </div>
      </div>
    </footer>
  );
}
