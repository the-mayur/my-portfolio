import { PROFILE } from '../data/portfolioData';

export function EngineerPortrait() {
  return (
    <div className="relative mx-auto max-w-sm">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#00B4F0]/20 via-transparent to-[#0E1A24]/15 blur-xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-[#0E1A24]/15 bg-white p-2 shadow-lg">
        <span className="pointer-events-none absolute top-3 left-3 z-20 h-3 w-3 border-t-2 border-l-2 border-[#00B4F0]" />
        <span className="pointer-events-none absolute top-3 right-3 z-20 h-3 w-3 border-t-2 border-r-2 border-[#0E1A24]" />
        <span className="pointer-events-none absolute bottom-3 left-3 z-20 h-3 w-3 border-b-2 border-l-2 border-[#0E1A24]" />
        <span className="pointer-events-none absolute bottom-3 right-3 z-20 h-3 w-3 border-b-2 border-r-2 border-[#00B4F0]" />

        <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-xl bg-[#0E1A24]">
          <img
            src="/images/mayur-portrait.jpg"
            alt="Mayur Mhaske"
            className="h-full w-full object-cover object-top"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#05080B]/80 via-[#05080B]/35 to-transparent"
          />

          <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2 rounded-xl border border-white/25 bg-white/95 px-3.5 py-2.5 shadow-sm backdrop-blur-md">
            <div>
              <p className="font-display text-sm font-bold text-[#05080B]">{PROFILE.name}</p>
              <p className="font-mono text-[10px] font-semibold text-[#00B4F0]">
                {PROFILE.education.school}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00B4F0]/40 bg-[#00B4F0]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0E1A24]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00B4F0] animate-pulse" />
              Available
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
