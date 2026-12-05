import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import {
  COMPANY,
  WHO_WE_ARE,
  PURPOSE,
  GOVERNANCE_PILLARS,
} from '../data/siteData';

export default function AboutPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#063B3A] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-medium text-white/70">About Us</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">
            {WHO_WE_ARE.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {COMPANY.tagline} — {COMPANY.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Who We Are & At a Glance */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="space-y-5 text-base leading-relaxed text-[#4A5D63] lg:col-span-6">
              <h2 className="text-2xl font-bold text-[#0F1E22] sm:text-3xl">Who We Are</h2>
              {WHO_WE_ARE.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="lg:col-span-6">
              <div className="border border-[#DDE4E5] bg-[#F3F6F6] p-7 sm:p-9">
                <h3 className="text-xs font-semibold tracking-wider text-[#063B3A] uppercase">
                  At a Glance
                </h3>
                <dl className="mt-5 divide-y divide-[#DDE4E5] text-sm">
                  {WHO_WE_ARE.atAGlance.map((item) => (
                    <div key={item.label} className="py-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                      <dt className="font-semibold text-[#0F1E22]">{item.label}</dt>
                      <dd className="mt-1 text-[#4A5D63] sm:col-span-2 sm:mt-0">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-[#DDE4E5] bg-[#F3F6F6] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-semibold text-[#063B3A]">Purpose</p>
          <h2 className="mt-2 text-3xl font-bold text-[#0F1E22] sm:text-4xl">
            Vision, Mission and Values
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="bg-[#123A4A] p-8 text-white sm:p-10">
              <p className="text-xs font-semibold tracking-wider text-white/70 uppercase">Vision</p>
              <p className="mt-4 text-lg font-medium leading-relaxed text-white sm:text-xl">
                {PURPOSE.vision}
              </p>
            </div>

            <div className="bg-[#5A287D] p-8 text-white sm:p-10">
              <p className="text-xs font-semibold tracking-wider text-white/75 uppercase">
                Mission
              </p>
              <p className="mt-4 text-lg font-medium leading-relaxed text-white sm:text-xl">
                {PURPOSE.mission}
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-16">
            <h3 className="text-xs font-semibold tracking-wider text-[#063B3A] uppercase">
              Core Values
            </h3>
            <dl className="mt-5 divide-y divide-[#DDE4E5] border-y border-[#DDE4E5] bg-white">
              {PURPOSE.coreValues.map((value) => (
                <div
                  key={value.title}
                  className="grid grid-cols-1 gap-3 px-6 py-5 sm:grid-cols-12 sm:items-center sm:px-8"
                >
                  <dt className="flex items-center gap-3.5 text-base font-bold text-[#0F1E22] sm:col-span-4">
                    <span
                      className="h-5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: value.color }}
                    />
                    {value.title}
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#4A5D63] sm:col-span-8">
                    {value.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Governance & Safeguarding */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#063B3A]">Governance &amp; Safeguarding</p>
            <h2 className="mt-2 text-3xl font-bold text-[#0F1E22] sm:text-4xl">
              Held to the standards boards, regulators and funders expect
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[#DDE4E5] border-y border-[#DDE4E5]">
            {GOVERNANCE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-start sm:gap-6"
              >
                <div className="flex items-center gap-3 sm:col-span-4">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2E6B34]" />
                  <h3 className="text-base font-bold text-[#0F1E22]">{pillar.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-[#4A5D63] sm:col-span-8">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* People & Practice */}
      <section className="border-t border-[#DDE4E5] bg-[#F3F6F6] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#063B3A]">People &amp; Practice</p>
            <h2 className="mt-2 text-3xl font-bold text-[#0F1E22] sm:text-4xl">Leadership</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {COMPANY.leaders.map((leader) => (
              <div
                key={leader.name}
                className="flex items-start gap-5 border border-[#DDE4E5] bg-white p-7"
              >
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-base font-bold text-white"
                  style={{ backgroundColor: leader.accentColor }}
                >
                  {leader.initials}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0F1E22]">{leader.name}</h3>
                  <p className="text-sm font-medium text-[#063B3A]">{leader.role}</p>
                  <p className="mt-2 text-xs text-[#4A5D63]">{leader.bioPlaceholder}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-4xl text-sm leading-relaxed text-[#4A5D63] sm:text-base">
            {COMPANY.advisoryBenchNote}
          </p>

          <div className="mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-[#063B3A] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#094E4D]"
            >
              Discuss Your Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
