import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Check, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumePdf';
import { ResilientImage } from './ResilientImage';

const MARQUEE_TERMS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Python',
  'C Programming',
  'JavaScript',
  'HTML & CSS',
  'REVA University, Bengaluru',
];

export function HeroSection() {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadResume = () => {
    downloadResumePdf();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <section id="home" className="relative overflow-hidden bg-architectural-grid">
      {/* Subtle top atmospheric radiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-1/4 h-96 w-96 rounded-full bg-blue-600/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-24 h-80 w-80 rounded-full bg-cyan-500/8 blur-[120px]"
      />

      <div className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 sm:pt-20 lg:pt-24 lg:pb-20">
        {/* Split-screen hero with matched column stretch */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-cyan-300/95">
              <span>{PERSONAL_INFO.degree}</span>
              <span aria-hidden="true" className="text-slate-600">
                /
              </span>
              <span className="text-slate-300">{PERSONAL_INFO.university}</span>
            </div>

            <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.06] font-bold tracking-tight text-slate-50">
              {PERSONAL_INFO.name}
            </h1>

            <p className="mt-4 max-w-2xl font-display text-xl leading-snug font-medium text-slate-200 sm:text-2xl">
              Designing practical AI concepts and responsive web experiences.
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/95">
              {PERSONAL_INFO.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleDownloadResume}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-700/90 bg-[#0A1428] px-6 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-cyan-400/70 hover:text-cyan-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {downloaded ? (
                  <>
                    <Check className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                    <span>Resume Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0A1428]">
              <ResilientImage
                src={PERSONAL_INFO.heroImage}
                alt={PERSONAL_INFO.heroImageAlt}
                fallbackTitle={PERSONAL_INFO.name}
                className="h-full w-full object-cover object-center lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D1B]/85 via-[#060D1B]/20 to-transparent"
              />
              <div className="absolute right-0 bottom-0 left-0 p-5 sm:p-6">
                <p className="text-xs font-medium text-cyan-300">B.Tech AIML Undergraduate</p>
                <p className="mt-1 text-sm text-slate-200">{PERSONAL_INFO.university}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width factual summary row below hero split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-8 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium text-slate-400">Specialization</p>
            <p className="mt-1.5 text-sm font-medium text-slate-100">
              Artificial Intelligence &amp; Machine Learning
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">University</p>
            <p className="mt-1.5 text-sm font-medium text-slate-100">
              {PERSONAL_INFO.university}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Core Technologies</p>
            <p className="mt-1.5 text-sm font-medium text-slate-100">
              Python · C · JavaScript · HTML · CSS
            </p>
          </div>
        </div>
      </div>

      {/* Subtle editorial marquee section divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-slate-800/75 bg-[#0A1428]/70 py-3.5"
      >
        <div className="animate-marquee flex items-center gap-8 text-xs font-medium text-slate-400">
          {[...MARQUEE_TERMS, ...MARQUEE_TERMS].map((term, idx) => (
            <span key={`${term}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{term}</span>
              <span className="text-cyan-400/60">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
