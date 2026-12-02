import { motion } from 'motion/react';
import { EDUCATION_ITEMS } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="border-b border-slate-800/75 bg-[#0A1428]/55 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-cyan-300 tabular-nums">02 · Education</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Academic Background
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Academic progression from secondary schooling in Hindupur to undergraduate AIML studies in Bengaluru.
          </p>
        </div>

        <div className="mt-12 divide-y divide-slate-800/80 border-y border-slate-800/80">
          {EDUCATION_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group grid grid-cols-1 gap-4 py-7 transition-colors duration-150 hover:bg-[#0D1A33]/50 sm:px-4 md:grid-cols-12 md:items-start md:gap-8"
            >
              <div className="flex items-center gap-3 md:col-span-3">
                <span className="font-mono text-sm font-medium text-cyan-300 tabular-nums">
                  {item.index}
                </span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="text-sm text-slate-400">{item.level}</span>
              </div>

              <div className="md:col-span-5">
                <h3 className="font-display text-xl font-semibold text-slate-50 transition-colors duration-150 group-hover:text-cyan-200">
                  {item.qualification}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-blue-300">
                  {item.institution}
                  <span aria-hidden="true" className="mx-2 text-slate-600">
                    ·
                  </span>
                  <span className="font-normal text-slate-300">{item.location}</span>
                </p>
              </div>

              <p className="text-sm leading-relaxed text-slate-300/90 md:col-span-4">
                {item.focus}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
