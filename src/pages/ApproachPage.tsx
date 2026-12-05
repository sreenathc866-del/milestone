import { Link } from 'react-router-dom';
import { STAGES, GUIDING_PRINCIPLES } from '../data/siteData';
import MilestonePathway from '../components/MilestonePathway';

export default function ApproachPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-[#063B3A] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-medium text-white/70">Our Approach</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">
            Concept to Sustainability
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            We own the full institutional pathway, so planning, building and operating work as one
            continuous system rather than separate contracts.
          </p>
        </div>
      </section>

      {/* 11-Step Ascending Milestone Pathway */}
      <section className="border-b border-[#DDE4E5] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs font-semibold tracking-wider text-[#063B3A] uppercase">
            The Institutional Pathway
          </p>
          <div className="mt-8">
            <MilestonePathway />
          </div>
        </div>
      </section>

      {/* Six-Stage Development Model */}
      <section className="bg-[#F3F6F6] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#063B3A]">Development Model</p>
            <h2 className="mt-2 text-3xl font-bold text-[#0F1E22] sm:text-4xl">
              Six stages from idea to independent institution
            </h2>
            <p className="mt-3 text-base text-[#4A5D63]">
              Clients may commission the full lifecycle or any combination of stages.
            </p>
          </div>

          <div className="mt-12 divide-y divide-[#DDE4E5] border-y border-[#DDE4E5] bg-white">
            {STAGES.map((stage) => (
              <div
                key={stage.number}
                className="grid grid-cols-1 gap-6 p-7 sm:p-9 lg:grid-cols-12 lg:items-start"
              >
                <div className="flex items-start gap-4 lg:col-span-4">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                    style={{ backgroundColor: stage.accentColor }}
                  >
                    {stage.number}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-[#0F1E22]">{stage.title}</h3>
                    <p className="mt-1 text-sm font-medium text-[#4A5D63]">{stage.subtitle}</p>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-xs font-semibold tracking-wider text-[#4A5D63] uppercase">
                    Key Activities
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {stage.activities.map((activity) => (
                      <span
                        key={activity}
                        className="border border-[#DDE4E5] bg-[#F3F6F6] px-3.5 py-1.5 text-sm text-[#0F1E22]"
                      >
                        {activity}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-[#0F1E22] sm:text-3xl">Guiding Principles</h2>
          </div>

          <dl className="mt-10 divide-y divide-[#DDE4E5] border-y border-[#DDE4E5]">
            {GUIDING_PRINCIPLES.map((principle) => (
              <div
                key={principle.title}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
              >
                <dt className="text-base font-bold text-[#0F1E22] sm:col-span-4">
                  {principle.title}
                </dt>
                <dd className="text-sm leading-relaxed text-[#4A5D63] sm:col-span-8">
                  {principle.description}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-12">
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
