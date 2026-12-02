import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-slate-800/75 bg-[#060D1B] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <p className="font-mono text-xs text-cyan-300 tabular-nums">01 · About Me</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Grounded in fundamentals, focused on real utility.
            </h2>
            <p className="mt-4 text-sm text-slate-400">{PERSONAL_INFO.location}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <div className="space-y-5 text-base leading-relaxed text-slate-300">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 divide-y divide-slate-800/80 border-y border-slate-800/80">
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-center sm:gap-4">
                <span className="text-xs font-medium text-slate-400 sm:col-span-4">Degree</span>
                <span className="text-sm font-medium text-slate-100 sm:col-span-8">
                  {PERSONAL_INFO.degree}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-center sm:gap-4">
                <span className="text-xs font-medium text-slate-400 sm:col-span-4">University</span>
                <span className="text-sm font-medium text-slate-100 sm:col-span-8">
                  {PERSONAL_INFO.university}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-center sm:gap-4">
                <span className="text-xs font-medium text-slate-400 sm:col-span-4">
                  Areas of Interest
                </span>
                <span className="text-sm font-medium text-slate-100 sm:col-span-8">
                  Artificial Intelligence · Machine Learning · IoT Monitoring · Responsive Web Apps
                </span>
              </div>

              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-center sm:gap-4">
                <span className="text-xs font-medium text-slate-400 sm:col-span-4">Profiles</span>
                <div className="flex flex-wrap items-center gap-6 text-sm sm:col-span-8">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-cyan-300 transition-colors duration-150 hover:text-cyan-200"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-cyan-300 transition-colors duration-150 hover:text-cyan-200"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-1 font-medium text-slate-200 transition-colors duration-150 hover:text-cyan-300"
                  >
                    <span>{PERSONAL_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
