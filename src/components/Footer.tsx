import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#060D1B] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-base font-semibold text-slate-100">
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            © {currentYear} {PERSONAL_INFO.name}. All rights reserved. · {PERSONAL_INFO.university}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-cyan-300 whitespace-nowrap shrink-0"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-cyan-300 whitespace-nowrap shrink-0"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="transition-colors duration-150 hover:text-cyan-300 whitespace-nowrap shrink-0"
          >
            Email
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-slate-300 transition-colors duration-150 hover:text-cyan-300 whitespace-nowrap shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
