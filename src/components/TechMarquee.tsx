const MARQUEE_TECHS = [
  'ESP32-S3',
  'ATmega328P',
  'KiCad PCB',
  'Embedded C / C++',
  'IoT Telemetry',
  'FastAPI',
  'Generative AI',
  'React & Vite',
  'Python',
  'UART · I2C · SPI',
  'Circuit Debugging',
  'Power Electronics',
];

export function TechMarquee() {
  const items = [...MARQUEE_TECHS, ...MARQUEE_TECHS];

  return (
    <div
      aria-label="Technology highlights"
      className="mb-10 overflow-hidden rounded-2xl border border-[#0E1A24]/15 bg-[#0E1A24] py-3 shadow-sm"
    >
      <div className="animate-marquee items-center">
        {items.map((tech, idx) => (
          <div key={`${tech}-${idx}`} className="flex items-center gap-3 px-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00B4F0]" />
            <span className="font-mono text-xs font-semibold tracking-wide whitespace-nowrap text-white">
              {tech}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
