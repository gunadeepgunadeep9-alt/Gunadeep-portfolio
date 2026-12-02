import { useState } from 'react';
import { motion } from 'motion/react';
import { TECHNICAL_SKILLS, type SkillItem } from '../data/portfolioData';

type SkillFilter = 'All' | SkillItem['category'];

const FILTER_OPTIONS: SkillFilter[] = ['All', 'Programming', 'Web Development', 'Core Domain'];

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('All');

  const visibleSkills =
    activeFilter === 'All'
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <section id="skills" className="border-b border-slate-800/75 bg-[#060D1B] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-cyan-300 tabular-nums">03 · Technical Skills</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Core Engineering &amp; AIML Toolkit
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Languages, web fundamentals, and domain foundations applied across coursework and projects.
            </p>
          </div>

          {/* Interactive filter segmented control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-slate-800/90 bg-[#0A1428] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-100'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill, index) => (
            <motion.article
              key={skill.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0A1428] p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-cyan-400/50"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-mono text-cyan-300 tabular-nums">
                    {String(TECHNICAL_SKILLS.findIndex((s) => s.id === skill.id) + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{skill.category}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-slate-50 transition-colors duration-150 group-hover:text-cyan-200">
                  {skill.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90">
                  {skill.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
