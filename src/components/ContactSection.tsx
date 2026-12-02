import { type FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatusMessage(`Email address: ${PERSONAL_INFO.email}`);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatusMessage('Please fill in your name, email address, and message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );

    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setStatusMessage('Opening your default email client with your drafted message.');
  };

  return (
    <section id="contact" className="bg-[#0A1428]/55 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs text-cyan-300 tabular-nums">06 · Contact</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Get in Touch
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-300">
              Feel free to connect regarding academic collaborations, internships, project discussions, or software engineering opportunities.
            </p>

            <div className="mt-9 divide-y divide-slate-800/80 border-y border-slate-800/80">
              {/* Email row */}
              <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 text-cyan-300 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400">Email</p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="mt-0.5 block text-sm font-medium text-slate-100 transition-colors duration-150 hover:text-cyan-300 break-all"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1.5 self-start rounded-lg border border-slate-700/90 bg-[#060D1B] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors duration-150 hover:border-cyan-400/60 hover:text-cyan-300 sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub row */}
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors duration-150 hover:text-cyan-300"
              >
                <div className="flex items-start gap-3.5">
                  <Github className="mt-0.5 h-5 w-5 text-cyan-300 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400">GitHub</p>
                    <p className="mt-0.5 text-sm font-medium text-slate-100 transition-colors duration-150 group-hover:text-cyan-300">
                      github.com/gunadeepgunadeep9-alt
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300 shrink-0"
                  aria-hidden="true"
                />
              </a>

              {/* LinkedIn row */}
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors duration-150 hover:text-cyan-300"
              >
                <div className="flex items-start gap-3.5">
                  <Linkedin className="mt-0.5 h-5 w-5 text-cyan-300 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400">LinkedIn</p>
                    <p className="mt-0.5 text-sm font-medium text-slate-100 transition-colors duration-150 group-hover:text-cyan-300">
                      linkedin.com/in/et-gunadeep-aa43
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300 shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Direct Email Composer */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-slate-800/90 bg-[#0A1428] p-6 sm:p-8 lg:col-span-6"
          >
            <h3 className="font-display text-xl font-semibold text-slate-50">
              Send a Direct Email
            </h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Compose a message below to open directly in your email application.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060D1B] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors duration-150 focus:border-cyan-400"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060D1B] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors duration-150 focus:border-cyan-400"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full resize-y rounded-lg border border-slate-800 bg-[#060D1B] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-colors duration-150 focus:border-cyan-400"
                />
              </div>

              {statusMessage && (
                <p role="status" className="text-xs font-medium text-cyan-300">
                  {statusMessage}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 sm:w-auto whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Compose Email</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
