import type { ProjectItem } from '../data/portfolioData';

export function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'motorsense') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-[#0E1A24]/20 bg-[#05080B] p-3">
        <svg viewBox="0 0 420 165" className="relative z-10 h-full w-full">
          <rect x="12" y="10" width="396" height="145" rx="10" fill="#0E1A24" stroke="#00B4F0" strokeOpacity="0.45" />

          <rect x="28" y="34" width="84" height="96" rx="8" fill="#05080B" stroke="#00B4F0" strokeWidth="1.6" />
          <text x="70" y="64" textAnchor="middle" fill="#00B4F0" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
            MOTOR +
          </text>
          <text x="70" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace">
            SENSORS
          </text>
          <text x="70" y="102" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="monospace">
            Electrical Params
          </text>

          <path d="M 112 82 H 166" fill="none" stroke="#00B4F0" strokeWidth="2" className="animate-trace-flow" />

          <rect x="166" y="42" width="88" height="80" rx="8" fill="#05080B" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.6" />
          <text x="210" y="78" textAnchor="middle" fill="#00B4F0" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
            ESP32-S3
          </text>
          <text x="210" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontFamily="monospace">
            Telemetry Node
          </text>

          <path d="M 254 82 H 306" fill="none" stroke="#00B4F0" strokeWidth="2" className="animate-trace-flow" />

          <rect x="306" y="34" width="86" height="42" rx="7" fill="#05080B" stroke="#00B4F0" strokeWidth="1.5" />
          <text x="349" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace">
            FastAPI
          </text>
          <rect x="306" y="88" width="86" height="42" rx="7" fill="#05080B" stroke="#00B4F0" strokeWidth="1.5" />
          <text x="349" y="113" textAnchor="middle" fill="#00B4F0" fontSize="9.5" fontFamily="monospace">
            React UI
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'blind-stick') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-[#0E1A24]/20 bg-[#05080B] p-3">
        <svg viewBox="0 0 420 165" className="relative z-10 h-full w-full">
          <rect x="12" y="10" width="396" height="145" rx="10" fill="#0E1A24" stroke="#00B4F0" strokeOpacity="0.45" />

          <rect x="26" y="34" width="76" height="96" rx="8" fill="#05080B" stroke="#00B4F0" strokeWidth="1.6" />
          <circle cx="64" cy="60" r="13" fill="#0E1A24" stroke="#00B4F0" strokeWidth="1.5" />
          <circle cx="64" cy="100" r="13" fill="#0E1A24" stroke="#00B4F0" strokeWidth="1.5" />
          <text x="64" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontFamily="monospace">
            ULTRASONIC
          </text>

          <path d="M 102 82 H 164" fill="none" stroke="#00B4F0" strokeWidth="2" className="animate-trace-flow" />

          <rect x="164" y="42" width="92" height="80" rx="8" fill="#05080B" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.8" />
          <text x="210" y="76" textAnchor="middle" fill="#00B4F0" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
            ATmega328P
          </text>
          <text x="210" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontFamily="monospace">
            Custom PCB
          </text>

          <path d="M 256 64 H 314 M 256 100 H 314" fill="none" stroke="#00B4F0" strokeWidth="1.8" className="animate-trace-flow" />

          <rect x="314" y="36" width="80" height="38" rx="7" fill="#05080B" stroke="#00B4F0" strokeWidth="1.5" />
          <text x="354" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace">
            BUZZER
          </text>
          <rect x="314" y="88" width="80" height="38" rx="7" fill="#05080B" stroke="#00B4F0" strokeWidth="1.5" />
          <text x="354" y="111" textAnchor="middle" fill="#00B4F0" fontSize="8.5" fontFamily="monospace">
            VIBRATION
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'nirvacheforge') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-[#0E1A24]/20 bg-[#05080B] p-3">
        <svg viewBox="0 0 420 165" className="relative z-10 h-full w-full">
          <rect x="12" y="10" width="396" height="145" rx="10" fill="#0E1A24" stroke="#00B4F0" strokeOpacity="0.45" />
          <rect x="28" y="24" width="364" height="22" rx="6" fill="#05080B" stroke="#00B4F0" strokeOpacity="0.3" />
          <circle cx="42" cy="35" r="3" fill="#00B4F0" />
          <circle cx="53" cy="35" r="3" fill="#FFFFFF" fillOpacity="0.6" />
          <circle cx="64" cy="35" r="3" fill="#FFFFFF" fillOpacity="0.3" />
          <text x="210" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace">
            https://www.nirvacheforge.in/
          </text>

          <rect x="28" y="58" width="110" height="82" rx="8" fill="#05080B" stroke="#00B4F0" strokeWidth="1.5" />
          <text x="83" y="94" textAnchor="middle" fill="#00B4F0" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
            POSTERS &amp;
          </text>
          <text x="83" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace">
            WALL SETUP
          </text>

          <rect x="155" y="58" width="110" height="82" rx="8" fill="#05080B" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" />
          <text x="210" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
            3D PRINTED
          </text>
          <text x="210" y="109" textAnchor="middle" fill="#00B4F0" fontSize="8.5" fontFamily="monospace">
            ACCESSORIES
          </text>

          <rect x="282" y="58" width="110" height="82" rx="8" fill="#05080B" stroke="#00B4F0" strokeWidth="1.5" />
          <text x="337" y="94" textAnchor="middle" fill="#00B4F0" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
            ORDER
          </text>
          <text x="337" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace">
            TRACKING
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-xl border border-[#0E1A24]/20 bg-[#05080B] p-3">
      <svg viewBox="0 0 420 165" className="relative z-10 h-full w-full">
        <rect x="12" y="10" width="396" height="145" rx="10" fill="#0E1A24" stroke="#00B4F0" strokeOpacity="0.45" />
        <rect x="30" y="34" width="102" height="96" rx="8" fill="#05080B" stroke="#00B4F0" strokeWidth="1.5" />
        <text x="81" y="78" textAnchor="middle" fill="#00B4F0" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
          TECHPILOT
        </text>
        <text x="81" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontFamily="monospace">
          CLIENT UI
        </text>

        <path d="M 132 82 H 188" fill="none" stroke="#00B4F0" strokeWidth="2" className="animate-trace-flow" />

        <rect x="188" y="42" width="104" height="80" rx="8" fill="#05080B" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.6" />
        <text x="240" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
          CORE LOGIC
        </text>
        <text x="240" y="94" textAnchor="middle" fill="#00B4F0" fontSize="8" fontFamily="monospace">
          API / State
        </text>

        <path d="M 292 82 H 334" fill="none" stroke="#00B4F0" strokeWidth="2" className="animate-trace-flow" />

        <rect x="334" y="46" width="58" height="72" rx="8" fill="#05080B" stroke="#00B4F0" strokeWidth="1.5" />
        <text x="363" y="85" textAnchor="middle" fill="#00B4F0" fontSize="9" fontFamily="monospace">
          DATA
        </text>
      </svg>
    </div>
  );
}
