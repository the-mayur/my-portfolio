import { useEffect, useState } from 'react';
import { Cpu, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const closest = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, dist: Infinity };
        return { id: item.id, dist: Math.abs(el.getBoundingClientRect().top - 130) };
      }).reduce((a, b) => (b.dist < a.dist ? b : a));

      if (closest.dist < Infinity) setActiveId(closest.id);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setActiveId(id);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#0E1A24]/10 bg-white/92 backdrop-blur-lg shadow-xs'
          : 'bg-[#F4FAFF]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
          className="flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#05080B] text-[#00B4F0]">
            <Cpu className="h-4 w-4" />
          </span>
          <span className="font-display text-sm font-bold tracking-wide text-[#05080B]">
            {PROFILE.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#0E1A24] text-white shadow-xs'
                    : 'text-[#0E1A24]/75 hover:bg-[#00B4F0]/10 hover:text-[#05080B]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-[#00B4F0]/40 bg-[#00B4F0]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#0E1A24] sm:flex">
            <span className="h-2 w-2 rounded-full bg-[#00B4F0] animate-pulse" />
            <span>{PROFILE.status}</span>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#0E1A24]/15 bg-white text-[#05080B] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#0E1A24]/10 bg-white/95 px-4 py-3 backdrop-blur-lg md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`rounded-lg px-3 py-2 text-left text-xs font-semibold ${
                  activeId === item.id
                    ? 'bg-[#0E1A24] text-white'
                    : 'text-[#0E1A24] hover:bg-[#00B4F0]/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
