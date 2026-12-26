import { useState } from 'react';
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategory,
} from '../data/portfolioData';
import { filterSkills } from '../utils/portfolioLogic';

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');
  const visibleSkills = filterSkills(SKILLS, activeCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-white/[0.07] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-lg min-w-0">
            <p className="text-sm font-medium text-[#8B92AB]">02. Technical Skills</p>
            <h2
              id="skills-heading"
              className="mt-4 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.16] tracking-[-0.025em] text-[#F4F4F8] [text-wrap:balance]"
            >
              Core tools across AI engineering and web development.
            </h2>
          </div>

          {/* Interactive segmented filter buttons */}
          <div
            role="group"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 self-start rounded-xl border border-white/[0.08] bg-[#0F101A] p-1 lg:self-end lg:flex-nowrap lg:shrink-0"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:text-sm ${
                    isActive
                      ? 'gradient-surface text-white'
                      : 'text-[#A6ACC4] hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean hairline-divided skill index (zero static pills) */}
        <div
          className="mt-12 grid grid-cols-1 border-t border-white/[0.08] md:grid-cols-2"
          data-testid="skills-list"
        >
          {visibleSkills.map((skill, idx) => (
            <div
              key={skill.id}
              className={`group flex flex-col justify-between gap-2.5 border-b border-white/[0.08] py-6 transition-colors duration-200 hover:bg-white/[0.015] sm:flex-row sm:items-baseline sm:gap-6 ${
                idx % 2 === 0 ? 'md:pr-10' : 'md:pl-10 md:border-l md:border-l-white/[0.08]'
              }`}
            >
              <div className="shrink-0 sm:w-48">
                <h3 className="font-display text-lg font-medium tracking-[-0.01em] text-[#F4F4F8] transition-colors duration-200 group-hover:text-violet-200">
                  {skill.name}
                </h3>
                <p className="mt-1 text-xs text-[#8B92AB]">{skill.categoryLabel}</p>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#A6ACC4]">
                {skill.application}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs tabular-nums text-[#8B92AB]">
          Showing {visibleSkills.length} of {SKILLS.length} skills
        </p>
      </div>
    </section>
  );
}
