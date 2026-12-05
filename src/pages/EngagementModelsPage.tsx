import { Link } from 'react-router-dom';
import {
  ENGAGEMENT_MODELS,
  COMMERCIAL_STRUCTURES,
  NINE_DISCIPLINES,
  MILESTONES_ADVANTAGE,
} from '../data/siteData';

export default function EngagementModelsPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-[#063B3A] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-medium text-white/70">Engagement Models</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">
            Flexible engagement models
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Structured around your institutional stage—from defined-scope advisory to full turnkey
            implementation and managed handover.
          </p>
        </div>
      </section>

      {/* Engagement Models Table */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="border border-[#DDE4E5]">
            <div className="hidden bg-[#063B3A] px-7 py-4 text-xs font-semibold tracking-wider text-white uppercase md:grid md:grid-cols-12 md:gap-6">
              <div className="col-span-3">Model</div>
              <div className="col-span-5">Best Suited For</div>
              <div className="col-span-4">Our Role</div>
            </div>

            <div className="divide-y divide-[#DDE4E5] bg-white">
              {ENGAGEMENT_MODELS.map((item) => (
                <div
                  key={item.model}
                  className="grid grid-cols-1 gap-3 p-7 md:grid-cols-12 md:items-center md:gap-6"
                >
                  <div className="md:col-span-3">
                    <h2 className="text-lg font-bold text-[#0F1E22]">{item.model}</h2>
                  </div>
                  <div className="md:col-span-5">
                    <p className="text-xs font-semibold text-[#4A5D63] uppercase md:hidden">
                      Best Suited For
                    </p>
                    <p className="text-sm leading-relaxed text-[#4A5D63]">{item.bestSuitedFor}</p>
                  </div>
                  <div className="md:col-span-4">
                    <p className="text-xs font-semibold text-[#4A5D63] uppercase md:hidden">
                      Our Role
                    </p>
                    <p className="text-sm font-semibold text-[#063B3A]">{item.ourRole}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Commercial Structures */}
          <div className="mt-12 border border-[#DDE4E5] bg-[#F3F6F6] p-8 sm:p-10">
            <h2 className="text-lg font-bold text-[#0F1E22]">Commercial Structures</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#4A5D63]">
              Fees are set per engagement and may combine the structures below. Scope, duration,
              responsibilities, milestones and transition terms are defined in a formal engagement
              agreement for every project.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {COMMERCIAL_STRUCTURES.map((structure) => (
                <span
                  key={structure}
                  className="border border-[#DDE4E5] bg-white px-4 py-2 text-xs font-semibold text-[#0F1E22]"
                >
                  {structure}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Milestones / The Milestones Advantage */}
      <section className="bg-[#123A4A] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-white/70">The Milestones Advantage</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
                An implementation partner, not a report-writing consultancy
              </h2>

              <div className="mt-10 border-t border-white/15 pt-8">
                <p className="text-xs font-semibold tracking-wider text-white/60 uppercase">
                  Nine disciplines under one accountable mandate
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {NINE_DISCIPLINES.map((discipline) => (
                    <span
                      key={discipline.name}
                      className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-white"
                      style={{ backgroundColor: discipline.color }}
                    >
                      {discipline.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <dl className="divide-y divide-white/15 border-y border-white/15">
                {MILESTONES_ADVANTAGE.map((item) => (
                  <div
                    key={item.title}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <dt className="text-sm font-semibold text-white sm:col-span-5">
                      {item.title}
                    </dt>
                    <dd className="text-sm leading-relaxed text-white/75 sm:col-span-7">
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-10">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center bg-white px-6 py-3.5 text-sm font-semibold text-[#063B3A] transition-colors hover:bg-[#F3F6F6]"
                >
                  Discuss Engagement Options
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
