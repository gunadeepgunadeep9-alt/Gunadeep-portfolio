import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Download, FileText } from 'lucide-react';
import {
  EDUCATION_ITEMS,
  PERSONAL_INFO,
  PROJECTS,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumePdf';

export function ResumeSection() {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    downloadResumePdf();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <section id="resume" className="border-b border-slate-800/75 bg-[#060D1B] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs text-cyan-300 tabular-nums">05 · Resume</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
                Curriculum Vitae &amp; Profile Summary
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Download a clean PDF version containing verified personal details, academic qualifications, technical skills, and project descriptions.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {downloaded ? (
                    <>
                      <Check className="h-4 w-4 text-cyan-200" aria-hidden="true" />
                      <span>PDF Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Resume (PDF)</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-10 border-t border-slate-800/80 pt-5 text-xs leading-relaxed text-slate-400">
              <div className="flex items-center gap-2 text-slate-300">
                <FileText className="h-4 w-4 text-cyan-300 shrink-0" aria-hidden="true" />
                <span className="font-medium">E_T_Gunadeep_Resume.pdf</span>
              </div>
              <p className="mt-2">
                Generated directly from the verified academic and project records shown on this page — no fabricated experience, grades, or certifications are included.
              </p>
            </div>
          </motion.div>

          {/* Clean single-elevation document summary sheet */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-slate-800/90 bg-[#0A1428] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="border-b border-slate-800/90 pb-5">
              <h3 className="font-display text-2xl font-bold text-slate-50">
                {PERSONAL_INFO.name}
              </h3>
              <p className="mt-1 text-sm text-cyan-300">
                {PERSONAL_INFO.degree} · {PERSONAL_INFO.university}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                {PERSONAL_INFO.email} · github.com/gunadeepgunadeep9-alt · linkedin.com/in/et-gunadeep-aa43
              </p>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="text-xs font-semibold text-slate-400">Education</h4>
                <div className="mt-2.5 space-y-2">
                  {EDUCATION_ITEMS.map((edu) => (
                    <div
                      key={edu.id}
                      className="flex flex-col justify-between gap-0.5 text-sm sm:flex-row sm:items-baseline"
                    >
                      <span className="font-medium text-slate-100">{edu.qualification}</span>
                      <span className="text-xs text-slate-400">
                        {edu.institution}, {edu.location}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-800/80 pt-5">
                <h4 className="text-xs font-semibold text-slate-400">Technical Skills</h4>
                <p className="mt-2 text-sm text-slate-200">
                  {TECHNICAL_SKILLS.map((skill) => skill.name).join(' · ')}
                </p>
              </div>

              <div className="border-t border-slate-800/80 pt-5">
                <h4 className="text-xs font-semibold text-slate-400">Projects</h4>
                <div className="mt-2.5 space-y-3">
                  {PROJECTS.map((project) => (
                    <div key={project.id}>
                      <p className="text-sm font-medium text-slate-100">
                        {project.title}
                        <span aria-hidden="true" className="mx-2 text-slate-600">
                          ·
                        </span>
                        <span className="font-normal text-slate-400">{project.tagline}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
