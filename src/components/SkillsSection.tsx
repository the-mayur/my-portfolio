import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu } from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/portfolioData';
import { FloatingPart } from './FloatingComponents';

const ACCENT_MAP: Record<
  SkillGroup['accent'],
  {
    text: string;
    border: string;
    pin: string;
    trace: string;
  }
> = {
  cyan: {
    text: 'text-[#00B4F0]',
    border: 'border-[#00B4F0]',
    pin: 'bg-[#00B4F0]',
    trace: '#00B4F0',
  },
  copper: {
    text: 'text-[#0E1A24]',
    border: 'border-[#0E1A24]',
    pin: 'bg-[#0E1A24]',
    trace: '#0E1A24',
  },
  blue: {
    text: 'text-[#05080B]',
    border: 'border-[#00B4F0]',
    pin: 'bg-[#00B4F0]',
    trace: '#00B4F0',
  },
  violet: {
    text: 'text-[#0E1A24]',
    border: 'border-[#00B4F0]',
    pin: 'bg-[#05080B]',
    trace: '#0E1A24',
  },
};

export function SkillsSection() {
  const [activeGroupId, setActiveGroupId] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<{
    group: string;
    name: string;
    description: string;
    accent: SkillGroup['accent'];
  }>({
    group: SKILL_GROUPS[0].title,
    name: SKILL_GROUPS[0].skills[0].name,
    description: SKILL_GROUPS[0].skills[0].description,
    accent: SKILL_GROUPS[0].accent,
  });

  const visibleGroups =
    activeGroupId === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeGroupId);

  const selectedTheme = ACCENT_MAP[selectedSkill.accent];

  return (
    <section
      id="skills"
      className="pcb-grid-bg relative z-[3] -mt-8 rounded-t-[2.5rem] border-t border-[#0E1A24]/10 bg-[#F4FAFF] pt-20 pb-24 shadow-[0_-18px_45px_rgba(14,26,36,0.08)] sm:-mt-12 sm:pt-24 sm:pb-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <FloatingPart
          kind="transistor"
          label="Q1 // MOSFET"
          color="#0E1A24"
          duration={6.8}
          className="absolute top-1/2 -left-24 hidden -translate-y-1/2 2xl:block"
        />
        <FloatingPart
          kind="inductor"
          label="L1 // 47uH"
          color="#00B4F0"
          duration={5.9}
          delay={0.5}
          className="absolute top-1/3 -right-24 hidden 2xl:block"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#00B4F0]">
              // TECHNICAL SKILLS MATRIX
            </span>
            <h2 className="font-display text-3xl font-bold text-[#05080B] sm:text-4xl">
              Electronic <span className="text-[#00B4F0]">Component Stack</span>
            </h2>
            <p className="max-w-xl text-sm text-[#0E1A24]/75">
              Hover or click any IC chip below to inspect its engineering role.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveGroupId('all')}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                activeGroupId === 'all'
                  ? 'border-[#05080B] bg-[#05080B] text-white'
                  : 'border-[#0E1A24]/15 bg-white text-[#0E1A24] hover:border-[#00B4F0]'
              }`}
            >
              All Modules
            </button>
            {SKILL_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveGroupId(g.id)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                  activeGroupId === g.id
                    ? 'border-[#05080B] bg-[#05080B] text-white'
                    : 'border-[#0E1A24]/15 bg-white text-[#0E1A24] hover:border-[#00B4F0]'
                }`}
              >
                {g.title}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Live Telemetry Inspector */}
        <div
          className={`mb-8 flex flex-col justify-between gap-4 rounded-2xl border bg-white p-4 shadow-sm transition-all sm:flex-row sm:items-center ${selectedTheme.border}`}
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0E1A24] text-[#00B4F0]">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] font-bold text-[#00B4F0]">
                  [{selectedSkill.group}]
                </span>
                <h3 className="font-display text-lg font-bold text-[#05080B]">
                  {selectedSkill.name}
                </h3>
              </div>
              <p className="mt-0.5 text-xs text-[#0E1A24]/80 sm:text-sm">
                {selectedSkill.description}
              </p>
            </div>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#00B4F0]/40 bg-[#00B4F0]/10 px-3 py-1 font-mono text-[11px] font-bold text-[#0E1A24] sm:self-center">
            <Activity className="h-3.5 w-3.5 text-[#00B4F0] animate-pulse" />
            <span>SIGNAL_LOCKED</span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, idx) => {
            const theme = ACCENT_MAP[group.accent];
            return (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="pcb-card relative overflow-hidden rounded-3xl p-6"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 14"
                  className="mb-3 h-3 w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 0 7 H 220 L 235 2 H 300"
                    fill="none"
                    stroke={theme.trace}
                    strokeOpacity="0.22"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 0 7 H 220 L 235 2 H 300"
                    fill="none"
                    stroke={theme.trace}
                    strokeWidth="2"
                    className="animate-trace-flow"
                  />
                  <circle cx="235" cy="2" r="2.2" fill={theme.trace} />
                </svg>

                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${theme.pin}`} />
                    <h3 className="font-display text-lg font-bold text-[#05080B]">
                      {group.title}
                    </h3>
                  </div>
                  {group.note && (
                    <span className="rounded border border-[#0E1A24]/15 bg-[#F4FAFF] px-2 py-0.5 font-mono text-[10px] text-[#0E1A24]/70">
                      Editable
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {group.skills.map((skill, sIdx) => {
                    const isActive = selectedSkill.name === skill.name;
                    return (
                      <motion.button
                        key={skill.name}
                        type="button"
                        whileHover={{ y: -4, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                        data-circuit-node="true"
                        onMouseEnter={() =>
                          setSelectedSkill({
                            group: group.title,
                            name: skill.name,
                            description: skill.description,
                            accent: group.accent,
                          })
                        }
                        onClick={() =>
                          setSelectedSkill({
                            group: group.title,
                            name: skill.name,
                            description: skill.description,
                            accent: group.accent,
                          })
                        }
                        className={`group relative flex flex-col justify-between rounded-xl border p-3 text-left transition-colors duration-200 ${
                          isActive
                            ? 'border-[#00B4F0] bg-[#0E1A24] text-white shadow-md'
                            : 'border-[#0E1A24]/12 bg-[#F4FAFF] text-[#05080B] hover:border-[#00B4F0] hover:bg-white'
                        }`}
                      >
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex gap-1">
                            {[0, 1, 2].map((p) => (
                              <span
                                key={p}
                                className={`h-1.5 w-1 rounded-xs ${
                                  isActive ? 'bg-[#00B4F0]' : 'bg-[#0E1A24]/35'
                                }`}
                              />
                            ))}
                          </div>
                          <span
                            className={`h-2 w-2 rounded-full transition-transform group-hover:scale-125 ${
                              isActive ? 'bg-[#00B4F0]' : 'bg-[#0E1A24]/25'
                            }`}
                          />
                        </div>

                        <span
                          className={`font-mono text-[10px] ${
                            isActive ? 'text-[#00B4F0]' : 'text-[#0E1A24]/55'
                          }`}
                        >
                          IC_0{sIdx + 1}
                        </span>
                        <span
                          className={`mt-0.5 font-display text-xs font-bold sm:text-[13px] ${
                            isActive ? 'text-white' : 'text-[#05080B]'
                          }`}
                        >
                          {skill.name}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
