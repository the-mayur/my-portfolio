import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Briefcase, Zap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EngineerPortrait } from './EngineerPortrait';
import { FloatingPart } from './FloatingComponents';
import { TechMarquee } from './TechMarquee';

export function AboutSection() {
  const quickFacts = [
    { icon: GraduationCap, label: 'Education', value: 'VIIT Pune · B.Tech E&TC' },
    { icon: MapPin, label: 'Location', value: 'Pune, Maharashtra' },
    { icon: Briefcase, label: 'Status', value: 'Open to Opportunities' },
    { icon: Zap, label: 'Focus', value: 'Hardware · IoT · GenAI' },
  ];

  return (
    <section
      id="about"
      className="relative z-[2] -mt-8 rounded-t-[2.5rem] border-t border-[#0E1A24]/10 bg-white pt-16 pb-24 shadow-[0_-18px_45px_rgba(14,26,36,0.08)] sm:-mt-12 sm:pt-20 sm:pb-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <FloatingPart
          kind="ic"
          label="MCU"
          color="#0E1A24"
          duration={6.4}
          className="absolute -top-6 -left-24 hidden 2xl:block"
        />
        <FloatingPart
          kind="diode"
          label="LED_D1"
          color="#00B4F0"
          duration={5.6}
          delay={0.6}
          className="absolute -right-24 bottom-6 hidden 2xl:block"
        />

        <TechMarquee />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="pcb-card relative overflow-hidden rounded-3xl p-6 sm:p-10"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <EngineerPortrait />
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-3">
                <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#00B4F0]">
                  // ABOUT ME
                </span>
                <h2 className="font-display text-3xl font-bold text-[#05080B] sm:text-4xl">
                  Engineered for{' '}
                  <span className="bg-gradient-to-r from-[#05080B] via-[#0E1A24] to-[#00B4F0] bg-clip-text text-transparent">
                    Real-World Systems
                  </span>
                </h2>
                <p className="text-sm leading-relaxed text-[#0E1A24]/80 sm:text-base">
                  {PROFILE.aboutSummary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {PROFILE.focusAreas.map((area) => (
                  <span
                    key={area}
                    data-circuit-node="true"
                    className="rounded-lg border border-[#0E1A24]/15 bg-[#F4FAFF] px-3 py-1.5 font-mono text-xs font-semibold text-[#0E1A24] transition hover:border-[#00B4F0] hover:bg-[#00B4F0]/10"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {quickFacts.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={fact.label}
                      data-circuit-node="true"
                      className="flex items-center gap-3 rounded-2xl border border-[#0E1A24]/12 bg-[#F4FAFF] p-3.5 transition hover:border-[#00B4F0] hover:bg-white"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0E1A24] text-[#00B4F0]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] font-semibold tracking-wider text-[#0E1A24]/60">
                          {fact.label}
                        </p>
                        <p className="text-xs font-bold text-[#05080B] sm:text-sm">{fact.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
