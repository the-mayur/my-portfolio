import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Globe } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';
import { ProjectModal } from './ProjectModal';
import { GitHubIcon } from './BrandIcons';
import { FloatingPart } from './FloatingComponents';

type ProjectFilter = 'All' | 'Hardware & IoT' | 'Software';

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [filter, setFilter] = useState<ProjectFilter>('All');

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const scrollToCard = (anchorId: string) => {
    document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="projects"
      className="relative z-[4] -mt-8 rounded-t-[2.5rem] border-t border-[#0E1A24]/10 bg-white pt-20 pb-28 shadow-[0_-18px_45px_rgba(14,26,36,0.08)] sm:-mt-12 sm:pt-24 sm:pb-32"
    >
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <FloatingPart
          kind="ic"
          label="ESP32"
          color="#0E1A24"
          duration={6.2}
          className="absolute top-44 -left-24 hidden xl:block"
        />
        <FloatingPart
          kind="capacitor"
          label="C_DECOUPLE"
          color="#00B4F0"
          duration={5.8}
          delay={0.7}
          className="absolute top-96 -right-24 hidden xl:block"
        />
        <FloatingPart
          kind="resistor"
          label="R_PULL"
          color="#05080B"
          duration={6.5}
          delay={0.3}
          className="absolute bottom-40 -left-24 hidden xl:block"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#00B4F0]">
              // PROJECTS (HARDWARE &amp; SOFTWARE)
            </span>
            <h2 className="font-display text-3xl font-bold text-[#05080B] sm:text-4xl">
              Featured <span className="text-[#00B4F0]">Builds &amp; Platforms</span>
            </h2>
            <p className="text-sm text-[#0E1A24]/75">
              Scroll to overlap cards — previous project tabs remain visible at the top.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', 'Hardware & IoT', 'Software'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                  filter === tab
                    ? 'border-[#05080B] bg-[#05080B] text-white'
                    : 'border-[#0E1A24]/15 bg-[#F4FAFF] text-[#0E1A24] hover:border-[#00B4F0]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="relative space-y-24 pb-16">
          {filteredProjects.map((project, idx) => {
            const total = filteredProjects.length;
            const slotWidth = 100 / Math.max(total, 1);
            const tabLeftPct = idx * slotWidth;
            const anchorId = `project-folder-${project.id}`;

            return (
              <article
                key={project.id}
                style={{ zIndex: idx + 1 }}
                className="sticky top-20 pt-9 sm:top-24 sm:pt-10"
              >
                <span id={anchorId} className="pointer-events-none absolute -top-4 left-0 h-0 w-0" />

                <button
                  type="button"
                  data-circuit-node="true"
                  onClick={() => scrollToCard(anchorId)}
                  style={{
                    left: `${tabLeftPct}%`,
                    width: `${Math.min(slotWidth - 1, 28)}%`,
                    minWidth: '86px',
                    borderColor: project.accentColor,
                  }}
                  className="absolute top-0 flex h-10 items-center justify-center gap-1.5 rounded-t-xl border-x border-t-2 bg-white px-2 font-mono text-[11px] font-bold tracking-tight text-[#05080B] shadow-[0_-6px_16px_rgba(14,26,36,0.08)] transition hover:bg-[#F4FAFF] sm:h-11 sm:text-xs"
                >
                  <span
                    style={{ backgroundColor: project.accentColor }}
                    className="h-2 w-2 shrink-0 rounded-full"
                  />
                  <span className="truncate">{project.tabLabel}</span>
                </button>

                <div
                  data-circuit-node="true"
                  style={{ borderTopColor: project.accentColor }}
                  className="relative rounded-b-3xl rounded-tr-3xl border border-[#0E1A24]/15 border-t-[3px] bg-white p-6 shadow-[0_-14px_40px_rgba(14,26,36,0.12)] sm:p-8"
                >
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#0E1A24]/10 pb-3">
                    <span className="font-mono text-xs font-bold text-[#0E1A24]">
                      {project.tag}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#00B4F0]">
                      {project.subtitle}
                    </span>
                  </div>

                  <div className="grid items-center gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <ProjectVisual type={project.visualType} />
                    </div>

                    <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#05080B] sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#0E1A24]/80">
                          {project.description}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#0E1A24]/12 bg-[#F4FAFF] p-3.5">
                        <p className="font-mono text-[10px] font-bold tracking-wider text-[#00B4F0]">
                          MY CONTRIBUTION
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#0E1A24]/85">
                          {project.contribution}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#0E1A24]/12 bg-[#F4FAFF] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0E1A24]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <div className="flex flex-wrap gap-2">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#00B4F0] px-3.5 py-2 font-mono text-xs font-bold text-[#05080B] transition hover:brightness-110"
                            >
                              <Globe className="h-3.5 w-3.5" />
                              <span>Live Site</span>
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0E1A24]/20 bg-white px-3.5 py-2 font-mono text-xs font-semibold text-[#0E1A24] transition hover:border-[#00B4F0] hover:text-[#00B4F0]"
                            >
                              <GitHubIcon className="h-4 w-4" />
                              <span>GitHub</span>
                            </a>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelected(project)}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#05080B] px-4 py-2 font-display text-xs font-bold text-white transition hover:bg-[#00B4F0] hover:text-[#05080B]"
                        >
                          <span>View Project</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
