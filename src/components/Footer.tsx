import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-[7] overflow-hidden border-t border-[#0E1A24]/15 bg-[#05080B] py-10 text-white">
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 6"
        className="pointer-events-none absolute top-0 right-0 left-0 h-1.5 w-full"
        preserveAspectRatio="none"
      >
        <line x1="0" y1="3" x2="1200" y2="3" stroke="#00B4F0" strokeWidth="2" className="animate-trace-flow" />
      </svg>

      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        {/* Top Row: Brand, Contact Quick Strip, Socials & Back to Top */}
        <div className="grid gap-8 border-b border-white/10 pb-8 md:grid-cols-12 md:items-center">
          <div className="space-y-2 md:col-span-4">
            <p className="font-display text-lg font-bold text-white">{PROFILE.name}</p>
            <p className="font-mono text-xs text-[#00B4F0]">{PROFILE.title}</p>
            <p className="font-mono text-[11px] text-white/60">{PROFILE.concept}</p>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-white/80 md:col-span-5">
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="inline-flex items-center gap-2 font-mono transition hover:text-[#00B4F0]"
            >
              <Mail className="h-3.5 w-3.5 text-[#00B4F0]" />
              <span>{PROFILE.contact.email}</span>
            </a>

            <a
              href={`tel:${PROFILE.contact.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 font-mono transition hover:text-[#00B4F0]"
            >
              <Phone className="h-3.5 w-3.5 text-[#00B4F0]" />
              <span>{PROFILE.contact.phone}</span>
            </a>

            <span className="inline-flex items-center gap-2 font-mono text-white/70">
              <MapPin className="h-3.5 w-3.5 text-[#00B4F0]" />
              <span>{PROFILE.contact.location}</span>
            </span>
          </div>

          <div className="flex items-center justify-start gap-2.5 md:col-span-3 md:justify-end">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0E1A24] text-white transition hover:border-[#00B4F0] hover:text-[#00B4F0]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0E1A24] text-white transition hover:border-[#00B4F0] hover:text-[#00B4F0]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#00B4F0]/40 bg-[#0E1A24] px-3 py-2 font-mono text-[11px] font-semibold text-[#00B4F0] transition hover:bg-[#00B4F0] hover:text-[#05080B]"
            >
              <span>PWR_RESET</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Row: Navigation & Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="font-mono text-xs font-medium text-white/70 transition hover:text-[#00B4F0]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="font-mono text-[11px] text-white/50">
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
