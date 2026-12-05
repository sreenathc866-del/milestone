import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, ArrowDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  COMPANY,
  WHO_WE_ARE,
  SECTORS,
  STAGES,
  SERVICES,
  NINE_DISCIPLINES,
  MILESTONES_ADVANTAGE,
  SELECT_ENGAGEMENTS,
} from '../data/siteData';
import MilestonePathway from '../components/MilestonePathway';
import Reveal from '../components/Reveal';
import Magnetic from '../components/Magnetic';

gsap.registerPlugin(ScrollTrigger);

const SECTOR_FALLBACK_IMAGE: Record<string, string> = {
  'child-development': '/images/child-development.jpg',
  'healthcare-rehabilitation': '/images/healthcare-rehab.jpg',
  'senior-care': '/images/healthcare-rehab.jpg',
  'education-capacity': '/images/child-development.jpg',
  'social-sector-csr': '/images/institutional-planning.jpg',
};

export default function HomePage() {
  const [activeSectorIndex, setActiveSectorIndex] = useState(0);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  const heroRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);
  const planningImgRef = useRef<HTMLDivElement>(null);

  const activeSector = SECTORS[activeSectorIndex];
  const activeStage = STAGES[activeStageIndex];
  const heroWords = COMPANY.heroHeadline.split(' ');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero word-by-word masked reveal
      gsap.from('.hero-word', {
        yPercent: 110,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: 'power3.out',
        delay: 0.08,
      });

      gsap.from('.hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power2.out',
        delay: 0.35,
      });

      // Selective subtle parallax on hero background
      if (heroBgRef.current && heroRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Image clip-path reveal on Who We Are
      if (planningImgRef.current) {
        gsap.fromTo(
          planningImgRef.current,
          { clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.6 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: planningImgRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div>
      {/* 1. Editorial Hero with GSAP Word Reveal, Ken Burns Motion & Parallax */}
      <section ref={heroRef} className="relative overflow-hidden bg-[#063B3A] text-white">
        <div className="absolute inset-0 overflow-hidden">
          <div ref={heroBgRef} className="h-[115%] w-full -translate-y-[5%] will-change-transform">
            <motion.img
              src="/images/hero-campus.jpg"
              alt="Modern institutional campus architecture in Kerala"
              animate={{ scale: [1, 1.07, 1] }}
              transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#063B3A]/95 via-[#063B3A]/82 to-[#063B3A]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#063B3A]/92 via-transparent to-transparent" />

          {/* Subtle drifting AI-inspired ambient light */}
          <motion.div
            aria-hidden="true"
            animate={{ x: [0, 35, 0], y: [0, -20, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#2B9CD8]/20 blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#2E6B34]/15 blur-3xl"
          />

          {/* Subtle AI-inspired architectural grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-16 lg:px-10 lg:pt-36 lg:pb-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-xs">
                <span className="h-2 w-2 rounded-full bg-[#2B9CD8]" />
                {COMPANY.tagline}
              </p>

              <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
                {heroWords.map((word, idx) => (
                  <span key={idx} className="mr-[0.26em] inline-block overflow-hidden align-bottom">
                    <span className="hero-word inline-block">{word}</span>
                  </span>
                ))}
              </h1>

              <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                {COMPANY.heroSubtitle}
              </p>

              <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4">
                <Magnetic>
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#063B3A] transition-all duration-200 hover:bg-[#F3F6F6] hover:shadow-lg"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </Magnetic>
                <Magnetic strength={0.15}>
                  <Link
                    to="/approach"
                    className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-xs transition-all duration-200 hover:border-white hover:bg-white/15"
                  >
                    Explore Our Approach
                  </Link>
                </Magnetic>
              </div>
            </div>

            {/* Right: Interactive Floating Glassmorphic Lifecycle Preview */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:col-span-5 lg:block"
            >
              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-md shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="text-xs font-semibold tracking-wider text-white/85 uppercase">
                    Concept to Sustainability
                  </span>
                  <span className="rounded-full bg-[#2B9CD8]/25 px-3 py-1 text-[11px] font-semibold text-white">
                    6-Stage Lifecycle
                  </span>
                </div>
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.07, delayChildren: 0.5 } },
                  }}
                  className="mt-4 space-y-2"
                >
                  {STAGES.map((stage) => (
                    <motion.div
                      key={stage.number}
                      variants={{
                        hidden: { opacity: 0, x: 16 },
                        visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
                      }}
                    >
                      <Link
                        to="/approach"
                        className="group flex items-center gap-3.5 rounded-2xl bg-white/5 px-3.5 py-2.5 transition-all duration-200 hover:translate-x-1 hover:bg-white/15"
                      >
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white transition-transform duration-200 group-hover:scale-110"
                          style={{ backgroundColor: stage.accentColor }}
                        >
                          {stage.number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-white">{stage.title}</p>
                          <p className="truncate text-xs text-white/70">{stage.subtitle}</p>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-white/40 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-white group-hover:opacity-100" />
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Institutional Strip + Interactive Scroll Cue */}
          <div className="hero-stagger mt-16 flex flex-col justify-between gap-4 border-t border-white/20 pt-6 text-xs text-white/80 sm:flex-row sm:items-center">
            <p className="leading-relaxed tracking-wide">{COMPANY.sectorStrip.join(' · ')}</p>
            <div className="flex items-center gap-5">
              <p className="shrink-0 font-semibold tracking-widest text-white uppercase">
                {COMPANY.location}
              </p>
              <a
                href="#who-we-are"
                aria-label="Scroll to Who We Are"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-all duration-200 hover:bg-white hover:text-[#063B3A]"
              >
                <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are — Asymmetric Editorial Band */}
      <section id="who-we-are" className="scroll-mt-20 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#063B3A]">Who We Are</p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-[#0F1E22] sm:text-4xl">
                {WHO_WE_ARE.headline}
              </h2>

              <div className="mt-8 space-y-5 text-base leading-relaxed text-[#4A5D63]">
                {WHO_WE_ARE.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 border-b-2 border-[#063B3A] pb-1.5 text-sm font-semibold text-[#063B3A] transition-colors hover:text-[#094E4D]"
                >
                  <span>Explore Vision, Mission &amp; Governance</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <div ref={planningImgRef} className="group overflow-hidden rounded-3xl bg-[#F3F6F6] shadow-lg">
                <img
                  src="/images/institutional-planning.jpg"
                  alt="Institutional planning and architectural blueprint review"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <Reveal delay={120} className="mt-8 border-t border-[#DDE4E5] pt-6">
                <h3 className="text-xs font-semibold tracking-wider text-[#063B3A] uppercase">
                  At a Glance
                </h3>
                <dl className="mt-4 divide-y divide-[#DDE4E5] text-sm">
                  {WHO_WE_ARE.atAGlance.slice(0, 4).map((item) => (
                    <div key={item.label} className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                      <dt className="font-semibold text-[#0F1E22]">{item.label}</dt>
                      <dd className="mt-1 text-[#4A5D63] sm:col-span-2 sm:mt-0">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Sector Explorer — Dark Band */}
      <section className="bg-[#0A2429] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#2B9CD8]">Sectors of Expertise</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Five sectors, one goal: well-run institutions that serve with dignity
              </h2>
            </div>
            <Link
              to="/sectors"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-white/85 hover:text-white hover:underline"
            >
              View All Sectors &amp; Partners
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>

          <Reveal delay={100} className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-2.5 lg:col-span-5">
              {SECTORS.map((sector, idx) => {
                const isSelected = idx === activeSectorIndex;
                return (
                  <button
                    key={sector.id}
                    type="button"
                    onClick={() => setActiveSectorIndex(idx)}
                    className={`group flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-white/25 bg-white/10 shadow-md'
                        : 'border-white/10 bg-transparent hover:border-white/20 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 pr-4">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-200"
                        style={{
                          backgroundColor: sector.accentColor,
                          transform: isSelected ? 'scale(1.35)' : 'scale(1)',
                        }}
                      />
                      <span
                        className={`text-base font-bold transition-colors ${
                          isSelected ? 'text-white' : 'text-white/75 group-hover:text-white'
                        }`}
                      >
                        {sector.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-all duration-200 ${
                        isSelected
                          ? 'translate-x-0 text-[#2B9CD8] opacity-100'
                          : '-translate-x-1 text-white/50 opacity-40 group-hover:translate-x-0 group-hover:opacity-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0F3138] shadow-xl lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSector.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                >
                  <div className="overflow-hidden">
                    <img
                      src={activeSector.image || SECTOR_FALLBACK_IMAGE[activeSector.id]}
                      alt={activeSector.title}
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>
                  <div className="p-7 sm:p-9">
                    <div
                      className="h-1 w-12"
                      style={{ backgroundColor: activeSector.accentColor }}
                    />
                    <h3 className="mt-4 text-2xl font-bold text-white">{activeSector.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                      {activeSector.summary}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/15 pt-6 sm:grid-cols-2">
                      {activeSector.services.map((service) => (
                        <li key={service} className="flex items-start gap-2.5 text-sm text-white/90">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: activeSector.accentColor }}
                          />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <Link
                        to={`/sectors#${activeSector.id}`}
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B9CD8] hover:underline"
                      >
                        Explore Sector Details
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Concept to Sustainability — Animated Pathway + Interactive 6-Stage Stepper */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#063B3A]">Our Approach</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-[#0F1E22] sm:text-4xl">
                Concept to Sustainability
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A5D63]">
                We own the full institutional pathway, so planning, building and operating work as
                one continuous system rather than separate contracts. Clients may commission the
                full lifecycle or any combination of stages.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                to="/approach"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#063B3A] hover:underline"
              >
                Full Development Model &amp; Guiding Principles
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 border-y border-[#DDE4E5] py-10">
            <MilestonePathway />
          </div>

          <Reveal delay={100} className="mt-12">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {STAGES.map((stage, idx) => {
                const isSelected = idx === activeStageIndex;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setActiveStageIndex(idx)}
                    className={`rounded-2xl border-t-2 px-4 py-4 text-left transition-all duration-200 ${
                      isSelected ? 'bg-[#F3F6F6] shadow-xs' : 'bg-white hover:bg-[#F3F6F6]/60'
                    }`}
                    style={{
                      borderColor: isSelected ? stage.accentColor : '#DDE4E5',
                    }}
                  >
                    <span
                      className="text-xs font-bold"
                      style={{ color: isSelected ? stage.accentColor : '#4A5D63' }}
                    >
                      {stage.number}
                    </span>
                    <span className="mt-1 block text-sm font-bold text-[#0F1E22]">
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-3xl border border-[#DDE4E5] bg-[#F3F6F6] p-7 sm:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.number}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-5">
                    <span
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                      style={{ backgroundColor: activeStage.accentColor }}
                    >
                      {activeStage.number}
                    </span>
                    <h3 className="mt-3 text-2xl font-bold text-[#0F1E22]">{activeStage.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5D63]">
                      {activeStage.subtitle}
                    </p>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-xs font-semibold tracking-wider text-[#063B3A] uppercase">
                      Stage Activities
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {activeStage.activities.map((activity) => (
                        <span
                          key={activity}
                          className="rounded-full border border-[#DDE4E5] bg-white px-4 py-2 text-sm font-medium text-[#0F1E22]"
                        >
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Service Portfolio — Dark Band */}
      <section className="bg-[#063B3A] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#2B9CD8]">Service Portfolio</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Eight integrated practice areas, engaged individually or as one mandate
              </h2>
            </div>
            <Magnetic>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#063B3A] transition-all duration-200 hover:bg-[#F3F6F6]"
              >
                <span>View All Services</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </Magnetic>
          </Reveal>

          <Reveal delay={100} className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="group rounded-2xl border border-white/15 bg-[#084443] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-[#0A5250] sm:p-9"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white transition-transform duration-200 group-hover:scale-110"
                    style={{ backgroundColor: service.accentColor }}
                  >
                    {service.number}
                  </span>
                  <h3 className="text-lg font-bold text-white">{service.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {service.activities.join(' · ')}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 6. The Milestones Advantage — Light Band */}
      <section className="border-b border-[#DDE4E5] bg-[#F3F6F6] py-20 text-[#0F1E22] lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#063B3A]">The Milestones Advantage</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-[#0F1E22] sm:text-4xl">
                An implementation partner, not a report-writing consultancy
              </h2>

              <div className="mt-10 border-t border-[#DDE4E5] pt-8">
                <p className="text-xs font-semibold tracking-wider text-[#4A5D63] uppercase">
                  Nine disciplines under one accountable mandate
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {NINE_DISCIPLINES.map((discipline) => (
                    <span
                      key={discipline.name}
                      className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
                      style={{ backgroundColor: discipline.color }}
                    >
                      {discipline.name}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-7">
              <dl className="divide-y divide-[#DDE4E5] overflow-hidden rounded-3xl border border-[#DDE4E5] bg-white shadow-xs">
                {MILESTONES_ADVANTAGE.map((item) => (
                  <div
                    key={item.title}
                    className="grid grid-cols-1 gap-2 px-5 py-5 transition-colors duration-200 hover:bg-[#F3F6F6]/60 sm:grid-cols-12 sm:gap-6 sm:px-6"
                  >
                    <dt className="text-sm font-bold text-[#0F1E22] sm:col-span-5">{item.title}</dt>
                    <dd className="text-sm leading-relaxed text-[#4A5D63] sm:col-span-7">
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Selected Engagements */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#063B3A]">Select Engagements</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-[#0F1E22] sm:text-4xl">
                Turning Potential into Meaningful Milestones
              </h2>
            </div>
            <Link
              to="/work"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#063B3A] hover:underline"
            >
              View Work &amp; CSR Alignment
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>

          <Reveal delay={100} className="mt-12 divide-y divide-[#DDE4E5] border-y border-[#DDE4E5]">
            {SELECT_ENGAGEMENTS.map((engagement) => (
              <div
                key={engagement.name}
                className="group grid grid-cols-1 gap-4 px-2 py-7 transition-colors duration-200 hover:bg-[#F3F6F6]/70 sm:px-4 lg:grid-cols-12 lg:items-start lg:gap-8"
              >
                <div className="lg:col-span-5">
                  <h3 className="text-lg font-bold text-[#0F1E22] transition-colors group-hover:text-[#063B3A]">
                    {engagement.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold tracking-wider text-[#7B135D] uppercase">
                    {engagement.location}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-sm leading-relaxed text-[#4A5D63] sm:text-base">
                    {engagement.description}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 8. Final Call to Action */}
      <section className="bg-[#063B3A] py-20 text-white lg:py-24">
        <Reveal className="mx-auto max-w-5xl px-6 text-center lg:px-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-white/70 uppercase">
            Let&apos;s Build Together
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            Vision · Structure · Action · Impact · Sustainability
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            We welcome conversations with any organisation seeking to build, strengthen or transform
            an institution.
          </p>
          <div className="mt-10">
            <Magnetic>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#063B3A] transition-all duration-200 hover:bg-[#F3F6F6] hover:shadow-lg"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
