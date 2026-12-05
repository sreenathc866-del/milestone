import { Link } from 'react-router-dom';
import { SERVICES } from '../data/siteData';

export default function ServicesPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-[#063B3A] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-medium text-white/70">Service Portfolio</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">
            Eight integrated practice areas, engaged individually or as one mandate
          </h1>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-px bg-[#DDE4E5] md:grid-cols-2">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-white p-8 sm:p-10">
                <div className="flex items-center gap-3.5">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: service.accentColor }}
                  >
                    {service.number}
                  </span>
                  <h2 className="text-xl font-bold text-[#0F1E22]">{service.title}</h2>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#4A5D63]">{service.summary}</p>

                <ul className="mt-6 space-y-2 border-t border-[#DDE4E5] pt-5">
                  {service.activities.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0F1E22]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: service.accentColor }}
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Closing CTA */}
          <div className="mt-16 bg-[#063B3A] p-8 text-white sm:flex sm:items-center sm:justify-between sm:p-12">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Complete support. One accountable partner.
              </h2>
              <p className="mt-2 text-sm text-white/80">
                Commission a single practice area or an integrated end-to-end mandate.
              </p>
            </div>
            <div className="mt-6 sm:mt-0 sm:shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-white px-6 py-3.5 text-sm font-semibold text-[#063B3A] transition-colors hover:bg-[#F3F6F6]"
              >
                Discuss Your Project
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
