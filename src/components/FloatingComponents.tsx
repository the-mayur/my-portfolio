import { motion } from 'framer-motion';

export type FloatingPartKind =
  | 'resistor'
  | 'capacitor'
  | 'ic'
  | 'diode'
  | 'inductor'
  | 'crystal'
  | 'transistor';

function PartSvg({ kind, color }: { kind: FloatingPartKind; color: string }) {
  switch (kind) {
    case 'resistor':
      return (
        <svg viewBox="0 0 88 36" className="h-9 w-20" fill="none" aria-hidden="true">
          <path
            d="M4 18 H18 L23 7 L31 29 L39 7 L47 29 L55 7 L62 18 H84"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="5" cy="18" r="2.5" fill="#00B4F0" />
          <circle cx="83" cy="18" r="2.5" fill="#00B4F0" />
        </svg>
      );

    case 'capacitor':
      return (
        <svg viewBox="0 0 64 48" className="h-11 w-14" fill="none" aria-hidden="true">
          <path d="M6 24 H25" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M25 9 V39" stroke="#00B4F0" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M39 9 C35 18 35 30 39 39" stroke="#0E1A24" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M36 24 H58" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    case 'ic':
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
          <rect x="16" y="16" width="32" height="32" rx="5" fill="#FFFFFF" stroke={color} strokeWidth="2" />
          {[22, 32, 42].map((p) => (
            <g key={p}>
              <path d={`M8 ${p} H16 M48 ${p} H56 M${p} 8 V16 M${p} 48 V56`} stroke="#0E1A24" strokeWidth="1.9" strokeLinecap="round" />
            </g>
          ))}
          <circle cx="24" cy="24" r="2" fill="#00B4F0" />
        </svg>
      );

    case 'diode':
      return (
        <svg viewBox="0 0 72 40" className="h-9 w-16" fill="none" aria-hidden="true">
          <path d="M6 20 H26 M44 20 H66" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M26 10 L44 20 L26 30 Z" fill="#FFFFFF" stroke="#00B4F0" strokeWidth="2" />
          <path d="M44 10 V30" stroke="#05080B" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'inductor':
      return (
        <svg viewBox="0 0 84 36" className="h-8 w-20" fill="none" aria-hidden="true">
          <path
            d="M4 22 H16 C16 10, 28 10, 28 22 C28 10, 40 10, 40 22 C40 10, 52 10, 52 22 C52 10, 64 10, 64 22 H80"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'crystal':
      return (
        <svg viewBox="0 0 64 48" className="h-10 w-14" fill="none" aria-hidden="true">
          <path d="M4 24 H18 M46 24 H60" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M18 12 V36 M46 12 V36" stroke="#0E1A24" strokeWidth="2.1" strokeLinecap="round" />
          <rect x="24" y="10" width="16" height="28" rx="3" fill="#FFFFFF" stroke="#00B4F0" strokeWidth="1.9" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
          <circle cx="34" cy="32" r="20" stroke="#00B4F0" strokeOpacity="0.45" strokeWidth="1.6" strokeDasharray="4 4" />
          <path d="M8 32 H26 M26 20 V44" stroke="#00B4F0" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M26 25 L42 15 V6 M26 39 L42 49 V58" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export function FloatingPart({
  kind,
  color = '#0E1A24',
  className = '',
  duration = 6,
  delay = 0,
  label,
}: {
  kind: FloatingPartKind;
  color?: string;
  className?: string;
  duration?: number;
  delay?: number;
  label?: string;
}) {
  return (
    <motion.div
      aria-hidden="true"
      animate={{
        y: [0, -10, 0],
        rotate: [-2, 2, -2],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={`pointer-events-none select-none opacity-85 ${className}`}
    >
      <div className="flex flex-col items-center gap-1 rounded-2xl border border-[#0E1A24]/15 bg-white/95 p-2.5 shadow-sm backdrop-blur-xs">
        <PartSvg kind={kind} color={color} />
        {label && (
          <span className="font-mono text-[9px] font-semibold tracking-widest text-[#0E1A24]">
            {label}
          </span>
        )}
      </div>
    </motion.div>
  );
}
