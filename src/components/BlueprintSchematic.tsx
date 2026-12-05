import React from 'react';
import { BlueprintInfo } from '../types/portfolio';

interface BlueprintSchematicProps {
  blueprint?: BlueprintInfo;
  caption?: string;
}

export const BlueprintSchematic: React.FC<BlueprintSchematicProps> = ({
  blueprint,
  caption,
}) => {
  const info: BlueprintInfo = blueprint || {
    sheet: 'Technical Asset',
    heading: caption || 'Project Documentation',
    meta: 'Klik "+ Upload" untuk memasang file JPG/PNG lokal',
    variant: 'panel',
  };

  const renderSchematicLines = () => {
    switch (info.variant) {
      case 'sld':
        return (
          <svg
            viewBox="0 0 320 96"
            className="h-16 w-full text-emeraldTech/55"
            fill="none"
            aria-hidden="true"
          >
            <rect x="12" y="14" width="64" height="28" rx="3" stroke="currentColor" strokeWidth="1.2" />
            <text x="44" y="31" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="monospace">
              PV 52.65 kWp
            </text>
            <line x1="76" y1="28" x2="120" y2="28" stroke="currentColor" strokeWidth="1.2" />
            <rect x="120" y="10" width="76" height="36" rx="3" stroke="currentColor" strokeWidth="1.4" />
            <text x="158" y="31" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="monospace">
              INVERTER 50kW
            </text>
            <line x1="158" y1="46" x2="158" y2="62" stroke="currentColor" strokeWidth="1.2" />
            <rect x="112" y="62" width="92" height="24" rx="3" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
            <text x="158" y="77" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="monospace">
              ESS 60 kWh · 600V
            </text>
            <line x1="196" y1="28" x2="240" y2="28" stroke="currentColor" strokeWidth="1.2" />
            <rect x="240" y="14" width="68" height="28" rx="3" stroke="currentColor" strokeWidth="1.2" />
            <text x="274" y="31" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="monospace">
              ATS 3-PHASE
            </text>
          </svg>
        );
      case 'busbar':
        return (
          <svg
            viewBox="0 0 320 96"
            className="h-16 w-full text-emeraldTech/55"
            fill="none"
            aria-hidden="true"
          >
            <rect x="28" y="20" width="264" height="12" rx="2" stroke="currentColor" strokeWidth="1.3" />
            <rect x="28" y="42" width="264" height="12" rx="2" stroke="currentColor" strokeWidth="1.3" />
            <rect x="28" y="64" width="264" height="12" rx="2" stroke="currentColor" strokeWidth="1.3" />
            <rect x="84" y="12" width="16" height="72" rx="2" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
            <rect x="220" y="12" width="16" height="72" rx="2" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx="92" cy="26" r="2.5" fill="currentColor" />
            <circle cx="92" cy="48" r="2.5" fill="currentColor" />
            <circle cx="92" cy="70" r="2.5" fill="currentColor" />
            <circle cx="228" cy="26" r="2.5" fill="currentColor" />
            <circle cx="228" cy="48" r="2.5" fill="currentColor" />
            <circle cx="228" cy="70" r="2.5" fill="currentColor" />
          </svg>
        );
      case 'canopy':
        return (
          <svg
            viewBox="0 0 320 96"
            className="h-16 w-full text-emeraldTech/55"
            fill="none"
            aria-hidden="true"
          >
            <line x1="24" y1="30" x2="296" y2="18" stroke="currentColor" strokeWidth="1.8" />
            <line x1="24" y1="36" x2="296" y2="24" stroke="currentColor" strokeWidth="1.1" />
            <line x1="60" y1="35" x2="60" y2="82" stroke="currentColor" strokeWidth="1.6" />
            <line x1="160" y1="30" x2="160" y2="82" stroke="currentColor" strokeWidth="1.6" />
            <line x1="260" y1="26" x2="260" y2="82" stroke="currentColor" strokeWidth="1.6" />
            <line x1="20" y1="82" x2="300" y2="82" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
            <text x="160" y="92" textAnchor="middle" fill="currentColor" fontSize="7.5" fontFamily="monospace">
              SPAN 750 cm · ELEVASI 288–344 cm · HOLLOW 40.80
            </text>
          </svg>
        );
      case 'siteplan':
        return (
          <svg
            viewBox="0 0 320 96"
            className="h-16 w-full text-emeraldTech/55"
            fill="none"
            aria-hidden="true"
          >
            {[0, 1, 2, 3, 4].map((col) => (
              <React.Fragment key={col}>
                <rect x={22 + col * 56} y="14" width="46" height="24" rx="2" stroke="currentColor" strokeWidth="1.1" />
                <rect x={22 + col * 56} y="46" width="46" height="24" rx="2" stroke="currentColor" strokeWidth="1.1" />
              </React.Fragment>
            ))}
            <line x1="16" y1="80" x2="304" y2="80" stroke="currentColor" strokeWidth="1.3" strokeDasharray="4 2" />
          </svg>
        );
      default:
        return (
          <svg
            viewBox="0 0 320 96"
            className="h-16 w-full text-emeraldTech/55"
            fill="none"
            aria-hidden="true"
          >
            <rect x="34" y="10" width="110" height="76" rx="3" stroke="currentColor" strokeWidth="1.2" />
            <rect x="44" y="20" width="90" height="22" rx="2" stroke="currentColor" strokeWidth="1" />
            <rect x="44" y="50" width="90" height="26" rx="2" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
            <rect x="176" y="10" width="110" height="76" rx="3" stroke="currentColor" strokeWidth="1.2" />
            <line x1="190" y1="28" x2="272" y2="28" stroke="currentColor" strokeWidth="1" />
            <line x1="190" y1="42" x2="272" y2="42" stroke="currentColor" strokeWidth="1" />
            <line x1="190" y1="56" x2="250" y2="56" stroke="currentColor" strokeWidth="1" />
          </svg>
        );
    }
  };

  return (
    <div className="blueprint-grid flex h-full w-full flex-col justify-between p-4 text-left select-none">
      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
        <span className="text-emeraldTech font-medium">{info.sheet}</span>
        <span className="text-textSecondary">CAD-3D Sheet</span>
      </div>

      <div className="my-auto py-1">
        {renderSchematicLines()}
        <p className="mt-1.5 font-mono text-xs font-semibold text-textPrimary leading-snug line-clamp-1">
          {info.heading}
        </p>
        <p className="mt-0.5 text-[11px] text-textSecondary leading-snug line-clamp-1">
          {info.meta}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-borderTech pt-2 font-mono text-[10px] text-textSecondary">
        <span>Technical Schematic</span>
        <span className="text-emeraldTech">+ Upload JPG/PNG</span>
      </div>
    </div>
  );
};
