import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Mail, Zap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { FloatingPart } from './FloatingComponents';
import { NeuralCircuitCanvas } from './NeuralCircuitCanvas';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const HeroMotherboard3D = lazy(() =>
  import('./HeroMotherboard3D').then((m) => ({ default: m.HeroMotherboard3D }))
);

const TYPING_ROLES = [
  'Embedded Systems Builder',
  'Custom PCB Designer',
  'IoT & Hardware Integrator',
  'Power Electronics Engineer',
  'FastAPI & GenAI Developer',
];

export function HeroSection() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCharIdx(TYPING_ROLES[0].length);
      return;
    }

    const current = TYPING_ROLES[roleIdx];
    const delay = deleting ? 36 : charIdx === current.length ? 1650 : 68;

    const timer = window.setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIdx((r) => (r + 1) % TYPING_ROLES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIdx, deleting, roleIdx]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.contact.email}`;
    }
  };

  return (
    <section
      id="home"
      className="pcb-grid-bg relative z-[1] flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F2FAFF] to-[#E1F4FF] pt-24 pb-24 sm:pb-28"
    >
      <NeuralCircuitCanvas />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#00B4F0]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-10 h-96 w-96 rounded-full bg-[#00B4F0]/15 blur-3xl"
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
      >
        <path
          d="M -20 180 H 220 L 280 240 H 540"
          fill="none"
          stroke="#00B4F0"
          strokeOpacity="0.4"
          strokeWidth="2"
          className="animate-trace-flow"
        />
        <path
          d="M 1460 640 H 1180 L 1120 580 H 840"
          fill="none"
          stroke="#0E1A24"
          strokeOpacity="0.25"
          strokeWidth="2"
          className="animate-trace-flow"
        />
      </svg>

      <FloatingPart
        kind="resistor"
        label="R1 // 10K"
        color="#0E1A24"
        duration={5.8}
        className="absolute top-28 left-6 hidden 2xl:block"
      />
      <FloatingPart
        kind="capacitor"
        label="C1 // 100uF"
        color="#00B4F0"
        duration={6.6}
        delay={0.8}
        className="absolute bottom-24 left-8 hidden 2xl:block"
      />
      <FloatingPart
        kind="crystal"
        label="16MHz"
        color="#0E1A24"
        duration={6.2}
        delay={0.4}
        className="absolute top-28 right-6 hidden 2xl:block"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="space-y-6 lg:col-span-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00B4F0]/45 bg-white px-3 py-1 font-mono text-xs font-semibold text-[#0E1A24] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#00B4F0] animate-pulse" />
              {PROFILE.status}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0E1A24] px-3 py-1 font-mono text-xs font-semibold text-white">
              <Zap className="h-3.5 w-3.5 text-[#00B4F0]" />
              {PROFILE.concept}
            </span>
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-xs font-bold tracking-[0.22em] text-[#00B4F0]">
              HI, I&apos;M
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#05080B] sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>
            <h2 className="font-display text-lg font-semibold text-[#0E1A24] sm:text-xl">
              {PROFILE.title}
            </h2>

            <div className="flex min-h-[28px] items-center font-mono text-sm font-semibold sm:text-base">
              <span className="text-[#0E1A24]">&gt;_&nbsp;</span>
              <span className="bg-gradient-to-r from-[#05080B] via-[#0E1A24] to-[#00B4F0] bg-clip-text text-transparent">
                {TYPING_ROLES[roleIdx].slice(0, charIdx)}
              </span>
              <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[#00B4F0]" />
            </div>
          </div>

          <p className="max-w-lg border-l-4 border-[#00B4F0] pl-4 text-base leading-relaxed text-[#0E1A24]/85 sm:text-lg">
            &ldquo;{PROFILE.tagline}&rdquo;
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#05080B] px-5 py-3 font-display text-sm font-bold text-white shadow-md transition hover:bg-[#00B4F0] hover:text-[#05080B]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#0E1A24]/25 bg-white px-5 py-3 font-display text-sm font-semibold text-[#05080B] shadow-xs transition hover:border-[#00B4F0] hover:text-[#00B4F0]"
            >
              <Mail className="h-4 w-4 text-[#00B4F0]" />
              <span>Let&apos;s Connect</span>
            </motion.button>

            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0E1A24]/15 bg-white text-[#0E1A24] shadow-xs transition hover:border-[#00B4F0] hover:text-[#00B4F0]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0E1A24]/15 bg-white text-[#0E1A24] shadow-xs transition hover:border-[#00B4F0] hover:text-[#00B4F0]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              title={copiedEmail ? 'Email copied!' : 'Copy email'}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0E1A24]/15 bg-white text-[#0E1A24] shadow-xs transition hover:border-[#00B4F0] hover:text-[#00B4F0]"
            >
              {copiedEmail ? <Check className="h-4 w-4 text-[#00B4F0]" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>

          <div className="flex max-w-md items-center gap-3 rounded-xl border border-[#0E1A24]/12 bg-white px-4 py-2.5 shadow-xs">
            <span className="font-mono text-[10px] font-bold tracking-wider text-[#0E1A24]">
              OSC_CH1
            </span>
            <svg viewBox="0 0 220 26" className="h-6 flex-1" aria-hidden="true">
              <path
                d="M 0 13 H 25 L 35 4 L 45 22 L 55 13 H 90 L 100 3 L 110 23 L 120 13 H 155 L 165 5 L 175 21 L 185 13 H 220"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="1.5"
              />
              <path
                d="M 0 13 H 25 L 35 4 L 45 22 L 55 13 H 90 L 100 3 L 110 23 L 120 13 H 155 L 165 5 L 175 21 L 185 13 H 220"
                fill="none"
                stroke="#00B4F0"
                strokeWidth="2"
                className="animate-trace-flow"
              />
            </svg>
            <span className="font-mono text-[10px] font-bold text-[#00B4F0]">ACTIVE</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:col-span-6"
        >
          <div className="pcb-card relative overflow-hidden rounded-3xl p-3">
            <div className="overflow-hidden rounded-2xl bg-[#0E1A24]">
              <Suspense
                fallback={
                  <div className="flex h-[320px] items-center justify-center font-mono text-xs text-[#00B4F0] sm:h-[400px]">
                    LOADING 3D PCB...
                  </div>
                }
              >
                <HeroMotherboard3D />
              </Suspense>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
