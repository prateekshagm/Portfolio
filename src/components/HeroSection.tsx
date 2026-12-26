import { ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react';
import { HERO_VISUAL_URL, PROFILE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

const HERO_SUMMARY_ITEMS = [
  { label: 'Education', value: 'BE Final Year' },
  { label: 'Focus', value: 'AI & Deep Learning' },
  { label: 'Stack', value: 'Python · Firebase · Web' },
  { label: 'Target Role', value: 'AI Engineer Intern' },
];

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-white/[0.07]"
    >
      {/* Subtle atmospheric purple-blue radial glow behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at 38% 40%, rgba(124, 58, 237, 0.42), rgba(59, 130, 246, 0.24) 48%, rgba(7, 7, 12, 0) 75%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-12 pb-16 md:px-10 md:pt-16 md:pb-24">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Typographic hero */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="animate-fade-up text-sm font-medium tracking-[0.02em] text-[#B0B5CA]">
              {PROFILE.availability}
              <span aria-hidden="true" className="mx-2.5 text-white/25">
                ·
              </span>
              Portfolio
            </p>

            <h1
              id="hero-heading"
              className="animate-fade-up mt-6 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F4F4F8] [text-wrap:balance]"
            >
              {PROFILE.name}
              <span className="mt-2 block gradient-text font-semibold">
                {PROFILE.headline}
              </span>
            </h1>

            <p className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-[#B0B5CA] [text-wrap:pretty] sm:text-lg">
              {PROFILE.subtitle}
            </p>

            <div className="animate-fade-up mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg gradient-surface gradient-surface-hover px-6 py-2.5 text-sm font-medium text-white transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070C]"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.02] px-6 py-2.5 text-sm font-medium text-[#F4F4F8] transition-colors duration-200 hover:border-indigo-400/50 hover:bg-white/[0.05] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070C]"
              >
                Contact Me
                <ArrowRight className="h-4 w-4 text-[#B0B5CA]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Bespoke optical AI sculpture visual */}
          <div className="animate-fade-up lg:col-span-5">
            <div className="relative h-full min-h-[340px] max-h-[500px] w-full overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D0E18] sm:min-h-[420px] lg:max-h-[490px]">
              <SafeImage
                src={HERO_VISUAL_URL}
                alt="Sculptural smoked-glass optical prisms and brushed aluminum rings refracting soft violet and blue light"
                fallbackTitle="Prateeksha · AI Engineering"
                fallbackIcon={<Sparkles className="h-10 w-10" />}
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07070C]/65 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Full-width factual summary strip below the hero split */}
        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/[0.08] pt-8 md:mt-16 md:grid-cols-4">
          {HERO_SUMMARY_ITEMS.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <p className="text-xs font-medium text-[#8B92AB]">{item.label}</p>
              <p className="font-display text-sm font-medium text-[#F4F4F8] sm:text-base">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
