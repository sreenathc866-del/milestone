import { Link } from 'react-router-dom';
import { SECTORS, WHO_WE_PARTNER_WITH } from '../data/siteData';

export default function SectorsPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-[#063B3A] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-medium text-white/70">Sectors of Expertise</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">
            Five sectors, one goal: well-run institutions that serve with dignity
          </h1>
        </div>
      </section>

      {/* Five Sectors */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="divide-y divide-[#DDE4E5] border-y border-[#DDE4E5]">
            {SECTORS.map((sector) => (
              <div
                key={sector.id}
                id={sector.id}
                className="scroll-mt-24 grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-5">
                  <div
                    className="h-1.5 w-10"
                    style={{ backgroundColor: sector.accentColor }}
                  />
                  <h2 className="mt-4 text-2xl font-bold text-[#0F1E22]">{sector.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5D63] sm:text-base">
                    {sector.summary}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  {sector.image && (
                    <div className="mb-6 overflow-hidden bg-[#F3F6F6]">
                      <img
                        src={sector.image}
                        alt={sector.title}
                        className="aspect-[16/9] w-full object-cover"
                      />
                    </div>
                  )}
                  <p className="text-xs font-semibold tracking-wider text-[#063B3A] uppercase">
                    Services &amp; Institutional Formats
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {sector.services.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0F1E22]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: sector.accentColor }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Partner With */}
      <section className="border-t border-[#DDE4E5] bg-[#F3F6F6] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#063B3A]">Who We Partner With</p>
            <h2 className="mt-2 text-3xl font-bold text-[#0F1E22] sm:text-4xl">
              Any organisation committed to a purposeful, well-run institution
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {WHO_WE_PARTNER_WITH.map((partner) => (
              <div
                key={partner.title}
                className="border border-[#DDE4E5] border-t-4 bg-white p-7"
                style={{ borderTopColor: partner.color }}
              >
                <h3 className="text-lg font-bold text-[#0F1E22]">{partner.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D63]">
                  {partner.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-[#063B3A] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#094E4D]"
            >
              Discuss a Sector Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
