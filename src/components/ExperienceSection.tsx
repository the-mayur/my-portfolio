import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import { FloatingPart } from './FloatingComponents';

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 70%'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="pcb-grid-bg relative z-[5] -mt-8 rounded-t-[2.5rem] border-t border-[#0E1A24]/10 bg-[#F4FAFF] pt-20 pb-24 shadow-[0_-18px_45px_rgba(14,26,36,0.08)] sm:-mt-12 sm:pt-24 sm:pb-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <FloatingPart
          kind="crystal"
          label="CLK_SYNC"
          color="#0E1A24"
          duration={6.3}
          className="absolute top-24 -right-24 hidden 2xl:block"
        />
        <FloatingPart
          kind="diode"
          label="SIG_D2"
          color="#00B4F0"
          duration={5.7}
          delay={0.5}
          className="absolute bottom-14 -right-24 hidden 2xl:block"
        />

        <div className="mb-10 flex items-center justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="space-y-2"
          >
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#00B4F0]">
              // EXPERIENCE
            </span>
            <h2 className="font-display text-3xl font-bold text-[#05080B] sm:text-4xl">
              Engineering <span className="text-[#00B4F0]">Pathway</span>
            </h2>
          </motion.div>

          <FloatingPart
            kind="ic"
            label="PATH_NODE"
            color="#0E1A24"
            duration={5.8}
            className="hidden sm:block"
          />
        </div>

        <div className="relative pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2.5 w-[2px] bg-[#0E1A24]/15 sm:left-4"
          />
          <motion.div
            aria-hidden="true"
            style={{ height: lineHeight }}
            className="absolute top-3 left-2.5 w-[2.5px] bg-gradient-to-b from-[#05080B] via-[#0E1A24] to-[#00B4F0] sm:left-4"
          />

          <div className="space-y-8">
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[25px] h-4 w-4 rounded-full border-2 border-[#00B4F0] bg-white shadow-xs sm:-left-[31px]"
                />

                <div data-circuit-node="true" className="pcb-card rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-col justify-between gap-3 border-b border-[#0E1A24]/10 pb-4 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#05080B]">
                        {item.role}
                      </h3>
                      <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#00B4F0]">
                        <Briefcase className="h-4 w-4 text-[#0E1A24]" />
                        <span>{item.organization}</span>
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-1 font-mono text-xs sm:items-end">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#05080B]">
                        <Calendar className="h-3.5 w-3.5 text-[#00B4F0]" />
                        {item.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#0E1A24]/70">
                        <MapPin className="h-3.5 w-3.5 text-[#00B4F0]" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#0E1A24]/80">{item.summary}</p>

                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {item.highlights.map((pt) => (
                      <div
                        key={pt}
                        className="flex items-start gap-2 rounded-xl border border-[#0E1A24]/12 bg-[#F4FAFF] p-3 text-xs font-medium text-[#0E1A24] sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00B4F0]" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
