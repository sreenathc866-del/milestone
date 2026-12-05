import { Link } from 'react-router-dom';
import { SELECT_ENGAGEMENTS, SOCIAL_IMPACT } from '../data/siteData';

export default function WorkPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-[#063B3A] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-medium text-white/70">Our Work</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">
            Select Engagements &amp; Social Impact
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Institutional development, strategic business cases, CSR submissions, and institutional
            advocacy across Kerala.
          </p>
        </div>
      </section>

      {/* Select Engagements */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="text-2xl font-bold text-[#0F1E22] sm:text-3xl">Select Engagements</h2>

          <div className="mt-10 divide-y divide-[#DDE4E5] border-y border-[#DDE4E5]">
            {SELECT_ENGAGEMENTS.map((project) => (
              <div
                key={project.name}
                className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:items-start lg:gap-8"
              >
                <div className="lg:col-span-5">
                  <h3 className="text-lg font-bold text-[#0F1E22]">{project.name}</h3>
                  <p className="mt-1.5 text-xs font-semibold tracking-wider text-[#7B135D] uppercase">
                    {project.location}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-sm leading-relaxed text-[#4A5D63] sm:text-base">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Impact & CSR */}
      <section className="border-t border-[#DDE4E5] bg-[#F3F6F6] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#063B3A]">Social Impact &amp; CSR</p>
            <h2 className="mt-2 text-3xl font-bold text-[#0F1E22] sm:text-4xl">
              Institutions aligned with national CSR priorities and the SDGs
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5D63]">
              The institutions we help build contribute directly to recognised development goals,
              making them strong candidates for corporate and philanthropic funding.
            </p>
          </div>

          {/* Four SDGs */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SOCIAL_IMPACT.sdgs.map((sdg) => (
              <div key={sdg.code} className="border border-[#DDE4E5] bg-white p-7">
                <div className="flex items-baseline gap-3">
                  <span className="text-xl font-extrabold" style={{ color: sdg.color }}>
                    {sdg.code}
                  </span>
                  <h3 className="text-base font-bold text-[#0F1E22]">{sdg.title}</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D63]">{sdg.description}</p>
              </div>
            ))}
          </div>

          {/* Statutory Frameworks */}
          <dl className="mt-12 divide-y divide-[#DDE4E5] border-y border-[#DDE4E5] bg-white">
            {SOCIAL_IMPACT.frameworks.map((fw) => (
              <div
                key={fw.title}
                className="grid grid-cols-1 gap-3 px-6 py-5 sm:grid-cols-12 sm:gap-6 sm:px-8"
              >
                <dt className="text-sm font-bold text-[#0F1E22] sm:col-span-4">{fw.title}</dt>
                <dd className="text-sm leading-relaxed text-[#4A5D63] sm:col-span-8">
                  {fw.description}
                </dd>
              </div>
            ))}
          </dl>

          {/* For CSR Sponsors */}
          <div className="mt-12 bg-[#063B3A] p-8 text-white sm:p-10">
            <p className="text-xs font-semibold tracking-wider text-white/70 uppercase">
              For CSR Sponsors
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {SOCIAL_IMPACT.forCsrSponsors.map((item) => (
                <span
                  key={item}
                  className="border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-[#063B3A] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#094E4D]"
            >
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
