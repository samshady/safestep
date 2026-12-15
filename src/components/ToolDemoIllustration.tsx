import React from 'react';
import type { ToolDemoKind } from '../data/tools';

export interface ToolDemoIllustrationProps {
  kind: ToolDemoKind;
  toolId: string;
  step: 0 | 1 | 2;
  paused: boolean;
  ariaLabel: string;
}

export const ToolDemoIllustration: React.FC<ToolDemoIllustrationProps> = ({
  kind,
  toolId,
  step,
  paused,
  ariaLabel,
}) => {
  return (
    <svg
      viewBox="0 0 360 190"
      role="img"
      aria-label={ariaLabel}
      className={`demo-svg w-full h-auto block select-none${paused ? ' demo-paused' : ''}`}
    >
      <defs>
        <pattern id={`grid-${toolId}`} width="18" height="18" patternUnits="userSpaceOnUse">
          <path
            d="M 18 0 L 0 0 0 18"
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="0.7"
            opacity="0.55"
          />
        </pattern>
      </defs>
      <rect width="360" height="190" rx="16" fill="var(--bg-sunken)" />
      <rect width="360" height="190" rx="16" fill={`url(#grid-${toolId})`} />
      <g transform="translate(0, 0)">
        {renderDemoScene(kind, toolId, step)}
      </g>
      <g transform="translate(14, 14)">
        <rect width="26" height="26" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text
          x="13"
          y="17.5"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fontFamily="monospace"
          fill="var(--accent-teal)"
        >
          {step + 1}
        </text>
      </g>
    </svg>
  );
};

function renderWendo(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {/* Boundary line */}
      <line x1="180" y1="30" x2="180" y2="165" stroke="var(--accent-teal)" strokeWidth="2" strokeDasharray="5 5" opacity={step >= 1 ? 0.9 : 0.4} />
      {/* Person on left (defender) */}
      <g className="demo-move" transform={step === 2 ? 'translate(-18, 0)' : 'translate(0, 0)'}>
        <circle cx="115" cy="66" r="14" fill="var(--bg-surface)" stroke="var(--accent-teal)" strokeWidth="2.5" />
        <path d="M96 140 C96 105, 134 105, 134 140" fill="var(--accent-teal)" opacity="0.2" stroke="var(--accent-teal)" strokeWidth="2.5" />
        {/* Raised open palm in step 1+ */}
        <path
          d={step >= 1 ? 'M132 104 L162 88 L166 76' : 'M132 112 L145 128'}
          fill="none"
          stroke="var(--accent-teal)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {step >= 1 && <circle cx="166" cy="74" r="6" fill="var(--accent-teal)" />}
      </g>
      {/* Voice waves in step 1 */}
      {step === 1 && (
        <g>
          <path d="M140 58 Q154 66 140 74" fill="none" stroke="var(--accent-amber)" strokeWidth="2.5" strokeLinecap="round" className="demo-ring" />
          <path d="M150 50 Q168 66 150 82" fill="none" stroke="var(--accent-amber)" strokeWidth="2.5" strokeLinecap="round" className="demo-ring demo-ring-delay" />
        </g>
      )}
      {/* Person on right / stepping back in step 2 */}
      <g className="demo-move" transform={step === 0 ? 'translate(-18, 0)' : step === 2 ? 'translate(28, 0)' : 'translate(0, 0)'}>
        <circle cx="242" cy="66" r="14" fill="var(--bg-surface)" stroke="var(--accent-rose)" strokeWidth="2.5" />
        <path d="M223 140 C223 105, 261 105, 261 140" fill="var(--accent-rose)" opacity="0.15" stroke="var(--accent-rose)" strokeWidth="2.5" />
      </g>
      {/* Exit arrow in step 2 */}
      {step === 2 && (
        <g>
          <path d="M76 110 L42 110 M52 100 L40 110 L52 120" fill="none" stroke="var(--accent-sage)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="demo-flow" />
          <circle cx="38" cy="65" r="11" fill="var(--accent-sage)" opacity="0.2" className="demo-ring" />
        </g>
      )}
    </g>
  );
}

function renderNora(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {/* Phone outline */}
      <rect x="135" y="22" width="90" height="148" rx="16" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
      <rect x="143" y="34" width="74" height="120" rx="10" fill="var(--bg-base)" stroke="var(--border-subtle)" strokeWidth="1" />
      {step === 0 && (
        <g>
          <circle cx="180" cy="76" r="18" fill="var(--accent-teal)" opacity="0.18" />
          <path d="M172 76 L178 82 L190 69" fill="none" stroke="var(--accent-teal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="155" y="106" width="50" height="10" rx="5" fill="var(--border-strong)" opacity="0.45" />
          <rect x="162" y="124" width="36" height="8" rx="4" fill="var(--border-subtle)" />
        </g>
      )}
      {step >= 1 && (
        <g>
          {/* 110 / 112 silent tiles */}
          <rect x="151" y="44" width="27" height="24" rx="6" fill="var(--accent-rose)" />
          <text x="164.5" y="60" textAnchor="middle" fontSize="10" fontWeight="800" fontFamily="monospace" fill="#fff">110</text>
          <rect x="182" y="44" width="27" height="24" rx="6" fill="var(--accent-amber)" opacity="0.85" />
          <text x="195.5" y="60" textAnchor="middle" fontSize="10" fontWeight="800" fontFamily="monospace" fill="#fff">112</text>
          {/* GPS signal */}
          <circle cx="256" cy="64" r="18" fill="none" stroke="var(--accent-sky)" strokeWidth="2" className="demo-ring" />
          <circle cx="256" cy="64" r="6" fill="var(--accent-sky)" />
          <path d="M225 64 L244 64" stroke="var(--accent-sky)" strokeWidth="2.5" className="demo-flow" />
        </g>
      )}
      {step === 2 && (
        <g>
          <rect x="151" y="78" width="46" height="14" rx="6" fill="var(--accent-sky)" opacity="0.22" />
          <rect x="165" y="98" width="44" height="14" rx="6" fill="var(--accent-teal)" />
          <rect x="151" y="118" width="40" height="14" rx="6" fill="var(--accent-sky)" opacity="0.22" />
        </g>
      )}
    </g>
  );
}

function renderKommGutHeim(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {/* Route path from point A to home */}
      <path d="M72 135 Q140 65 205 110 T288 78" fill="none" stroke="var(--border-strong)" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 6" />
      <path d="M72 135 Q140 65 205 110" fill="none" stroke="var(--accent-teal)" strokeWidth="4" strokeLinecap="round" opacity={step >= 1 ? 1 : 0.4} />
      {/* Start walker */}
      <circle cx="72" cy="135" r="11" fill="var(--accent-teal)" />
      <circle cx="72" cy="135" r="18" fill="none" stroke="var(--accent-teal)" strokeWidth="2" className="demo-ring" />
      {/* Home icon on right */}
      <g transform="translate(270, 56)">
        <path d="M4 22 L18 10 L32 22 V36 H4 Z" fill="var(--bg-surface)" stroke={step === 2 ? 'var(--accent-sage)' : 'var(--border-strong)'} strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="14" y="25" width="8" height="11" rx="1" fill={step === 2 ? 'var(--accent-sage)' : 'var(--border-strong)'} />
      </g>
      {/* Midpoint check-in timer */}
      <g transform="translate(168, 42)">
        <circle cx="24" cy="24" r="22" fill="var(--bg-surface)" stroke={step === 1 ? 'var(--accent-amber)' : 'var(--border-strong)'} strokeWidth="2.5" />
        <path d="M24 12 V24 L33 28" fill="none" stroke={step === 1 ? 'var(--accent-amber)' : 'var(--text-primary)'} strokeWidth="2.5" strokeLinecap="round" />
        {step === 1 && <circle cx="24" cy="24" r="28" fill="none" stroke="var(--accent-amber)" strokeWidth="2" className="demo-ring" />}
      </g>
      {/* Step 2 arrived checkmark */}
      {step === 2 && (
        <g transform="translate(274, 108)">
          <circle cx="14" cy="14" r="14" fill="var(--accent-sage)" />
          <path d="M8 14 L12.5 18.5 L20.5 10" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
}

function renderSafeNow(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {/* Sender phone */}
      <rect x="64" y="42" width="68" height="110" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
      <circle
        cx="98"
        cy="97"
        r={step >= 1 ? 21 : 17}
        fill={step >= 1 ? 'var(--accent-rose)' : 'var(--accent-teal)'}
        className="demo-move"
      />
      <text x="98" y="101" textAnchor="middle" fontSize="10" fontWeight="800" fontFamily="monospace" fill="#fff">SOS</text>
      {step === 1 && (
        <circle cx="98" cy="97" r="28" fill="none" stroke="var(--accent-rose)" strokeWidth="2.5" className="demo-ring" />
      )}
      {/* Signal beam to friends' phones */}
      {step >= 1 && (
        <g>
          <path d="M138 97 L212 64" stroke="var(--accent-rose)" strokeWidth="2.5" className="demo-flow" />
          <path d="M138 97 L212 130" stroke="var(--accent-rose)" strokeWidth="2.5" className="demo-flow" />
        </g>
      )}
      {/* Friend phone 1 & 2 */}
      <g transform="translate(218, 30)">
        <rect width="58" height="54" rx="10" fill="var(--bg-surface)" stroke={step === 2 ? 'var(--accent-rose)' : 'var(--border-strong)'} strokeWidth="2" />
        <path d="M29 14 L21 30 H37 Z" fill={step === 2 ? 'var(--accent-rose)' : 'var(--text-muted)'} opacity="0.25" />
        <circle cx="29" cy="24" r="6" fill={step === 2 ? 'var(--accent-rose)' : 'var(--text-muted)'} />
        {step === 2 && <circle cx="29" cy="24" r="16" fill="none" stroke="var(--accent-rose)" strokeWidth="2" className="demo-ring" />}
      </g>
      <g transform="translate(218, 104)">
        <rect width="58" height="54" rx="10" fill="var(--bg-surface)" stroke={step === 2 ? 'var(--accent-rose)' : 'var(--border-strong)'} strokeWidth="2" />
        <circle cx="29" cy="24" r="6" fill={step === 2 ? 'var(--accent-rose)' : 'var(--text-muted)'} />
        {step === 2 && <circle cx="29" cy="24" r="16" fill="none" stroke="var(--accent-rose)" strokeWidth="2" className="demo-ring demo-ring-delay" />}
      </g>
    </g>
  );
}

function renderPullPinAlarm(toolId: string, step: 0 | 1 | 2): React.ReactNode {
  const isVantamo = toolId === 'vantamo-alarm';
  return (
    <g>
      {/* Bag strap / clip hook on left */}
      <path d="M52 24 C52 60, 72 80, 128 80" fill="none" stroke="var(--border-strong)" strokeWidth="6" strokeLinecap="round" opacity="0.45" />
      {/* Pull pin & ring moves up on step 1, drops back on step 2 */}
      <g className="demo-move" transform={step === 1 ? 'translate(0, -26)' : 'translate(0, 0)'}>
        <circle cx="180" cy="40" r="11" fill="none" stroke="var(--accent-teal)" strokeWidth="3" />
        <rect x="177" y="51" width="6" height="26" rx="3" fill="var(--text-primary)" />
      </g>
      {step === 1 && (
        <path d="M204 60 L204 32 M198 38 L204 30 L210 38" fill="none" stroke="var(--accent-amber)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {/* Alarm body */}
      <rect x="148" y="74" width="64" height="86" rx="18" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
      {isVantamo ? (
        <g>
          <circle cx="168" cy="126" r="9" fill="var(--bg-sunken)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <circle cx="192" cy="126" r="9" fill="var(--bg-sunken)" stroke="var(--border-strong)" strokeWidth="1.5" />
        </g>
      ) : (
        <g>
          <circle cx="180" cy="126" r="14" fill="var(--bg-sunken)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <rect x="166" y="150" width="28" height="7" rx="3" fill="var(--accent-teal)" opacity="0.7" />
          <text x="180" y="174" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="monospace" fill="var(--text-muted)">USB-C</text>
        </g>
      )}
      {/* LED strobe */}
      <circle cx="180" cy="94" r="7" fill={step === 1 ? 'var(--accent-amber)' : 'var(--border-subtle)'} className={step === 1 ? 'demo-blink' : ''} />
      {/* Sound rings on step 1 */}
      {step === 1 && (
        <g>
          <circle cx="180" cy="120" r="46" fill="none" stroke="var(--accent-rose)" strokeWidth="2.5" className="demo-ring" />
          <circle cx="180" cy="120" r="64" fill="none" stroke="var(--accent-rose)" strokeWidth="2" className="demo-ring demo-ring-delay" />
        </g>
      )}
      {/* Re-inserted badge on step 2 */}
      {step === 2 && (
        <g transform="translate(232, 102)">
          <circle cx="16" cy="16" r="15" fill="var(--accent-sage)" />
          <path d="M9 16 L14 21 L23 11" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
}

function renderSwitchbotAlarm(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {/* SwitchBot unit */}
      <rect x="92" y="64" width="58" height="84" rx="16" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
      <g className="demo-move" transform={step === 2 ? 'translate(0, -22)' : 'translate(0, 0)'}>
        <circle cx="121" cy="40" r="10" fill="none" stroke="var(--accent-teal)" strokeWidth="3" />
        <rect x="118" y="50" width="6" height="16" rx="2" fill="var(--text-primary)" />
      </g>
      <circle cx="121" cy="106" r="13" fill={step === 1 ? 'var(--accent-amber)' : 'var(--accent-teal)'} opacity="0.22" stroke={step === 1 ? 'var(--accent-amber)' : 'var(--accent-teal)'} strokeWidth="2" />
      {step === 1 && <text x="121" y="110" textAnchor="middle" fontSize="10" fontWeight="800" fontFamily="monospace" fill="var(--accent-amber)">2x</text>}
      {/* Phone on right showing Find My (step 0) or fake call (step 1) */}
      <rect x="218" y="42" width="68" height="114" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" />
      {step === 0 && (
        <g>
          <circle cx="252" cy="96" r="18" fill="var(--accent-sky)" opacity="0.2" className="demo-ring" />
          <circle cx="252" cy="96" r="6" fill="var(--accent-sky)" />
          <path d="M156 96 L212 96" stroke="var(--accent-sky)" strokeWidth="2" className="demo-flow" />
        </g>
      )}
      {step === 1 && (
        <g>
          <circle cx="252" cy="84" r="14" fill="var(--accent-sage)" className="demo-float" />
          <path d="M245 84 C248 89, 255 89, 259 84" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="234" y="114" width="36" height="12" rx="6" fill="var(--accent-sage)" />
          <path d="M156 106 L212 96" stroke="var(--accent-amber)" strokeWidth="2" className="demo-flow" />
        </g>
      )}
      {step === 2 && (
        <g>
          <circle cx="121" cy="106" r="44" fill="none" stroke="var(--accent-rose)" strokeWidth="2.5" className="demo-ring" />
          <circle cx="121" cy="106" r="60" fill="none" stroke="var(--accent-rose)" strokeWidth="2" className="demo-ring demo-ring-delay" />
        </g>
      )}
    </g>
  );
}

function renderWhistle(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {/* Flat 3-chamber whistle silhouette */}
      <g transform="translate(86, 76)">
        <rect x="0" y="14" width="38" height="22" rx="4" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
        <path d="M38 6 H108 C122 6, 128 16, 128 25 C128 34, 122 44, 108 44 H38 Z" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
        {/* 3 chambers */}
        <rect x="50" y="13" width="14" height="24" rx="3" fill="var(--accent-teal)" opacity="0.22" />
        <rect x="70" y="13" width="14" height="24" rx="3" fill="var(--accent-teal)" opacity="0.36" />
        <rect x="90" y="13" width="14" height="24" rx="3" fill="var(--accent-teal)" opacity="0.5" />
        <circle cx="116" cy="25" r="4" fill="none" stroke="var(--border-strong)" strokeWidth="2" />
      </g>
      {/* Step 0: lanyard clip */}
      {step === 0 && (
        <path d="M202 101 C236 101, 250 75, 250 42" fill="none" stroke="var(--accent-teal)" strokeWidth="3" strokeDasharray="5 4" />
      )}
      {/* Step 1: 3 sharp bursts */}
      {step === 1 && (
        <g>
          <path d="M222 80 Q242 101 222 122" fill="none" stroke="var(--accent-rose)" strokeWidth="3" strokeLinecap="round" className="demo-ring" />
          <path d="M242 66 Q268 101 242 136" fill="none" stroke="var(--accent-rose)" strokeWidth="3" strokeLinecap="round" className="demo-ring demo-ring-delay" />
          <rect x="266" y="84" width="48" height="32" rx="8" fill="var(--accent-rose)" />
          <text x="290" y="104" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="monospace" fill="#fff">3x</text>
        </g>
      )}
      {/* Step 2: pause & listen wave */}
      {step === 2 && (
        <g>
          <circle cx="272" cy="100" r="24" fill="none" stroke="var(--accent-sky)" strokeWidth="2.5" className="demo-ring" />
          <circle cx="272" cy="100" r="8" fill="var(--accent-sky)" />
          <path d="M226 100 L256 100" stroke="var(--accent-sky)" strokeWidth="2" className="demo-flow" />
        </g>
      )}
    </g>
  );
}

function renderScrunchie(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {step === 0 && (
        <g transform="translate(180, 96)">
          {/* Scrunchie ring */}
          <circle cx="0" cy="0" r="42" fill="none" stroke="var(--accent-teal)" strokeWidth="20" strokeDasharray="10 4" opacity="0.85" className="demo-float" />
          <circle cx="0" cy="0" r="42" fill="none" stroke="var(--border-strong)" strokeWidth="2" />
          <rect x="-14" y="-49" width="28" height="8" rx="4" fill="var(--accent-amber)" />
        </g>
      )}
      {step >= 1 && (
        <g>
          {/* Cup silhouette */}
          <path d="M132 76 L144 156 H216 L228 76 Z" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M136 102 H224" stroke="var(--accent-sky)" strokeWidth="2" opacity="0.45" />
          {/* Elastic cover stretched over rim */}
          <ellipse
            cx="180"
            cy={step === 1 ? 74 : 76}
            rx="52"
            ry="11"
            fill="var(--accent-teal)"
            opacity="0.9"
            className="demo-move"
          />
          {/* Straw slot & straw in step 2 */}
          <circle cx="180" cy="76" r="5" fill="var(--bg-sunken)" />
          {step === 2 && (
            <path d="M180 144 L180 44 L208 30" fill="none" stroke="var(--accent-amber)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="demo-move" />
          )}
        </g>
      )}
    </g>
  );
}

function renderDoorWedge(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {/* Floor line */}
      <line x1="40" y1="152" x2="320" y2="152" stroke="var(--border-strong)" strokeWidth="2.5" />
      {/* Door leaf on left (hinged) */}
      <rect
        x={step === 0 ? 74 : 112}
        y="34"
        width="18"
        height="102"
        rx="3"
        fill="var(--bg-surface)"
        stroke="var(--border-strong)"
        strokeWidth="2.5"
        className="demo-move"
      />
      {/* Push arrow from outside in step 1+ */}
      {step >= 1 && (
        <path d="M56 84 L96 84 M88 76 L98 84 L88 92" fill="none" stroke="var(--accent-rose)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {/* Wedge unit sliding under door */}
      <g className="demo-move" transform={step === 0 ? 'translate(36, 0)' : 'translate(0, 0)'}>
        <polygon points="122,152 214,152 214,116 122,140" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Steel pressure plate */}
        <polygon points="122,140 162,130 162,136 122,144" fill={step >= 1 ? 'var(--accent-amber)' : 'var(--accent-teal)'} />
        {/* Power switch */}
        <circle cx="196" cy="136" r="4" fill={step >= 0 ? 'var(--accent-sage)' : 'var(--border-subtle)'} />
      </g>
      {/* Siren rings in step 2 */}
      {step === 2 && (
        <g>
          <circle cx="170" cy="132" r="36" fill="none" stroke="var(--accent-rose)" strokeWidth="2.5" className="demo-ring" />
          <circle cx="170" cy="132" r="54" fill="none" stroke="var(--accent-rose)" strokeWidth="2" className="demo-ring demo-ring-delay" />
        </g>
      )}
    </g>
  );
}

function renderAddalock(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {/* Door frame strike plate on right */}
      <rect x="248" y="34" width="26" height="122" rx="4" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
      <rect x="255" y="76" width="12" height="36" rx="2" fill="var(--bg-sunken)" stroke="var(--border-strong)" strokeWidth="1.5" />
      {/* Door edge (open on step 0, closed on step 1+) */}
      <rect
        x={step === 0 ? 84 : 210}
        y="34"
        width="30"
        height="122"
        rx="4"
        fill="var(--bg-surface)"
        stroke="var(--border-strong)"
        strokeWidth="2.5"
        className="demo-move"
      />
      {/* Silver claw plate hooked into strike plate */}
      <g className="demo-move" transform={step === 0 ? 'translate(-12, 0)' : 'translate(0, 0)'}>
        <rect x="166" y="88" width="96" height="12" rx="3" fill="#94a3b8" stroke="var(--border-strong)" strokeWidth="1.5" />
        <path d="M256 88 L264 82 V106 L256 100" fill="#94a3b8" stroke="var(--border-strong)" strokeWidth="1.5" />
        {/* Plate holes */}
        <circle cx="182" cy="94" r="3" fill="var(--bg-sunken)" />
        <circle cx="196" cy="94" r="3" fill="var(--bg-sunken)" />
      </g>
      {/* Red Addalock handle */}
      <g className="demo-move" transform={step === 2 ? 'translate(0, 0)' : 'translate(-44, 24)'}>
        <path d="M148 100 H198 V114 L182 114 V100 Z" fill="var(--accent-rose)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <rect x="122" y="96" width="38" height="22" rx="6" fill="var(--accent-rose)" />
      </g>
      {step === 2 && (
        <g transform="translate(86, 82)">
          <circle cx="14" cy="14" r="14" fill="var(--accent-sage)" />
          <path d="M8 14 L12.5 18.5 L20.5 10" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
}

function renderPeephole(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {/* Door cross-section vertical bar */}
      <rect x="164" y="28" width="24" height="134" rx="4" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
      {/* Optical barrel */}
      <rect x="158" y="84" width="36" height="22" rx="4" fill="var(--accent-teal)" opacity="0.3" stroke="var(--accent-teal)" strokeWidth="2" />
      {/* Privacy flap on left (inside): closed on step 0, rotated open on step 1+ */}
      <g
        className="demo-move"
        style={{ transformOrigin: '158px 80px' }}
        transform={step === 0 ? 'rotate(0)' : 'rotate(-68)'}
      >
        <rect x="150" y="80" width="8" height="32" rx="3" fill="var(--accent-amber)" stroke="var(--border-strong)" strokeWidth="1.5" />
      </g>
      {/* Eye inside on left */}
      <g transform="translate(106, 95)">
        <path d="M-16 0 Q0 -12 16 0 Q0 12 -16 0 Z" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="2" />
        <circle cx="0" cy="0" r="5" fill="var(--accent-teal)" />
      </g>
      {/* 200 degree wide-angle cone on right (outside hallway) in step 2 */}
      {step === 2 && (
        <g>
          <path d="M196 95 L292 34 V156 Z" fill="var(--accent-sky)" opacity="0.22" />
          <line x1="196" y1="95" x2="292" y2="34" stroke="var(--accent-sky)" strokeWidth="2" strokeDasharray="4 4" />
          <line x1="196" y1="95" x2="292" y2="156" stroke="var(--accent-sky)" strokeWidth="2" strokeDasharray="4 4" />
          <text x="272" y="99" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="monospace" fill="var(--accent-sky)">200°</text>
        </g>
      )}
    </g>
  );
}

function renderCarEscape(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {step === 0 && (
        <g>
          {/* Seatbelt diagonal strap */}
          <path d="M90 155 L250 35" stroke="var(--border-strong)" strokeWidth="18" strokeLinecap="round" opacity="0.5" />
          <path d="M90 155 L250 35" stroke="var(--accent-amber)" strokeWidth="2" strokeDasharray="6 5" />
          {/* resqme cutter hooked across belt */}
          <g transform="translate(148, 72)" className="demo-float">
            <rect x="0" y="0" width="54" height="28" rx="8" fill="var(--accent-rose)" stroke="var(--border-strong)" strokeWidth="2" />
            <path d="M14 28 V14 L26 22" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>
      )}
      {step >= 1 && (
        <g>
          {/* Tempered car window outline */}
          <path d="M96 150 L118 42 H268 V150 Z" fill="var(--accent-sky)" opacity="0.14" stroke="var(--border-strong)" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Corner target circle */}
          <circle cx="248" cy="132" r="14" fill="none" stroke="var(--accent-amber)" strokeWidth="2" strokeDasharray="4 3" />
          {/* resqme punch tool pressing corner */}
          <g className="demo-move" transform={step === 1 ? 'translate(248, 86)' : 'translate(248, 108)'}>
            <rect x="-12" y="0" width="24" height="34" rx="6" fill="var(--accent-rose)" stroke="var(--border-strong)" strokeWidth="2" />
            <rect x="-5" y="34" width="10" height="8" rx="2" fill="var(--text-primary)" />
          </g>
          {/* Shatter star on step 2 */}
          {step === 2 && (
            <g stroke="var(--accent-amber)" strokeWidth="2.2" strokeLinecap="round" className="demo-ring">
              <line x1="248" y1="132" x2="218" y2="108" />
              <line x1="248" y1="132" x2="206" y2="138" />
              <line x1="248" y1="132" x2="226" y2="148" />
              <line x1="248" y1="132" x2="262" y2="104" />
            </g>
          )}
        </g>
      )}
    </g>
  );
}

function renderTorch(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {/* Flashlight body */}
      <g transform="translate(66, 78)">
        <rect x="0" y="10" width="76" height="24" rx="5" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
        <rect x="76" y="4" width="24" height="36" rx="5" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
        {/* Side switch */}
        <circle cx="62" cy="14" r="5" fill={step === 0 ? 'var(--accent-amber)' : 'var(--accent-teal)'} />
      </g>
      {step === 0 && (
        <g transform="translate(116, 46)">
          <rect width="48" height="24" rx="8" fill="var(--bg-surface)" stroke="var(--accent-amber)" strokeWidth="2" />
          <text x="24" y="16" textAnchor="middle" fontSize="11" fontWeight="800" fontFamily="monospace" fill="var(--accent-amber)">4x</text>
        </g>
      )}
      {step >= 1 && (
        <g>
          {/* Regulated wide beam */}
          <path d="M168 84 L310 38 V152 L168 112 Z" fill="var(--accent-amber)" opacity={step === 1 ? 0.25 : 0.35} />
          <path d="M168 98 L296 98" stroke="var(--accent-amber)" strokeWidth="2" className="demo-flow" />
        </g>
      )}
      {step === 2 && (
        <g transform="translate(68, 128)">
          <rect width="52" height="22" rx="6" fill="var(--accent-teal)" />
          <text x="26" y="15" textAnchor="middle" fontSize="10" fontWeight="800" fontFamily="monospace" fill="#fff">USB-C</text>
        </g>
      )}
    </g>
  );
}

function renderOpenEar(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {/* Head profile + open ear */}
      <circle cx="164" cy="94" r="46" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
      {/* Open ear canal */}
      <path d="M158 84 C166 78, 172 90, 166 104 C162 110, 154 106, 156 96" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" />
      {/* Shokz band & cheekbone pad in front of ear */}
      <path d="M108 102 C112 128, 152 132, 172 110" fill="none" stroke="var(--accent-teal)" strokeWidth="5" strokeLinecap="round" />
      <rect x="172" y="88" width="14" height="20" rx="5" fill="var(--accent-teal)" />
      {/* Bone conduction waves on step 1 */}
      {step === 1 && (
        <circle cx="179" cy="98" r="16" fill="none" stroke="var(--accent-teal)" strokeWidth="2" className="demo-ring" />
      )}
      {/* Ambient street sounds reaching open ear on step 2 */}
      {step === 2 && (
        <g>
          <path d="M258 64 Q242 84 258 104" fill="none" stroke="var(--accent-sage)" strokeWidth="2.5" strokeLinecap="round" className="demo-ring" />
          <path d="M242 74 Q228 88 242 102" fill="none" stroke="var(--accent-sage)" strokeWidth="2.5" strokeLinecap="round" className="demo-ring demo-ring-delay" />
          <path d="M230 92 L182 92" stroke="var(--accent-sage)" strokeWidth="2.5" className="demo-flow" />
        </g>
      )}
    </g>
  );
}

function renderSatelliteSos(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {/* Satellite at top right */}
      <g transform="translate(248, 30)" className="demo-float">
        <rect x="10" y="6" width="16" height="14" rx="3" fill="var(--bg-surface)" stroke="var(--accent-sky)" strokeWidth="2" />
        <rect x="-6" y="8" width="14" height="10" rx="2" fill="var(--accent-sky)" opacity="0.5" />
        <rect x="28" y="8" width="14" height="10" rx="2" fill="var(--accent-sky)" opacity="0.5" />
      </g>
      {/* Garmin inReach unit */}
      <rect x="82" y="80" width="46" height="72" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
      {/* Stubby antenna */}
      <rect x="114" y="54" width="10" height="28" rx="4" fill="var(--border-strong)" />
      {/* SOS side button / cap */}
      <circle cx="128" cy="116" r="7" fill={step >= 1 ? 'var(--accent-rose)' : 'var(--accent-amber)'} />
      {/* Signal beam */}
      {step >= 1 && (
        <path d="M126 56 L246 42" stroke="var(--accent-sky)" strokeWidth="2.5" className="demo-flow" />
      )}
      {/* 2-way reply bubble on step 2 */}
      {step === 2 && (
        <g transform="translate(172, 108)">
          <rect width="104" height="38" rx="10" fill="var(--bg-surface)" stroke="var(--accent-sage)" strokeWidth="2" />
          <rect x="14" y="12" width="52" height="5" rx="2.5" fill="var(--accent-sage)" />
          <rect x="14" y="22" width="74" height="5" rx="2.5" fill="var(--border-strong)" opacity="0.5" />
        </g>
      )}
    </g>
  );
}

function renderJetSpray(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {/* Canister body */}
      <rect x="86" y="72" width="38" height="86" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
      <rect x="93" y="54" width="24" height="18" rx="4" fill="var(--accent-teal)" />
      {/* Flip-top safety cap */}
      <path
        d={step === 0 ? 'M92 54 H118' : 'M92 54 L84 36'}
        stroke="var(--accent-amber)"
        strokeWidth="4"
        strokeLinecap="round"
        className="demo-move"
      />
      {/* Narrow ballistic jet stream on step 1+ */}
      {step >= 1 && (
        <g>
          <path d="M124 62 L272 62" stroke="var(--accent-rose)" strokeWidth="4" className="demo-flow" />
          <text x="200" y="50" textAnchor="middle" fontSize="11" fontWeight="800" fontFamily="monospace" fill="var(--accent-rose)">2-4 m</text>
        </g>
      )}
      {/* Step off-line exit arrow on step 2 */}
      {step === 2 && (
        <path d="M105 162 L155 162 M146 155 L156 162 L146 169" fill="none" stroke="var(--accent-sage)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </g>
  );
}

function renderCsSpray(step: 0 | 1 | 2): React.ReactNode {
  return (
    <g>
      {/* Canister */}
      <rect x="82" y="74" width="38" height="84" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2.5" />
      <rect x="89" y="56" width="24" height="18" rx="4" fill="var(--accent-rose)" />
      {/* PTB stamp badge */}
      <g transform="translate(86, 102)">
        <rect width="30" height="16" rx="4" fill="var(--accent-amber)" opacity="0.25" />
        <text x="15" y="11.5" textAnchor="middle" fontSize="9" fontWeight="800" fontFamily="monospace" fill="var(--accent-amber)">PTB</text>
      </g>
      {/* Wide 2 m cone & wind warning in step 1+ */}
      {step >= 1 && (
        <g>
          <path d="M120 64 L252 30 V106 Z" fill="var(--accent-amber)" opacity="0.24" />
          <path d="M120 64 L244 46" stroke="var(--accent-amber)" strokeWidth="2" className="demo-flow" />
          <text x="202" y="72" textAnchor="middle" fontSize="11" fontWeight="800" fontFamily="monospace" fill="var(--accent-amber)">2 m</text>
        </g>
      )}
      {step === 2 && (
        <g transform="translate(246, 118)">
          <rect width="54" height="32" rx="10" fill="var(--accent-rose)" />
          <text x="27" y="21" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="monospace" fill="#fff">110</text>
        </g>
      )}
    </g>
  );
}

function renderDemoScene(kind: ToolDemoKind, toolId: string, step: 0 | 1 | 2): React.ReactNode {
  switch (kind) {
    case 'wendo':
      return renderWendo(step);
    case 'nora':
      return renderNora(step);
    case 'kommgutheim':
      return renderKommGutHeim(step);
    case 'safenow':
      return renderSafeNow(step);
    case 'pull-pin-alarm':
      return renderPullPinAlarm(toolId, step);
    case 'switchbot-alarm':
      return renderSwitchbotAlarm(step);
    case 'whistle':
      return renderWhistle(step);
    case 'scrunchie':
      return renderScrunchie(step);
    case 'door-wedge':
      return renderDoorWedge(step);
    case 'addalock':
      return renderAddalock(step);
    case 'peephole':
      return renderPeephole(step);
    case 'car-escape':
      return renderCarEscape(step);
    case 'torch':
      return renderTorch(step);
    case 'open-ear':
      return renderOpenEar(step);
    case 'satellite-sos':
      return renderSatelliteSos(step);
    case 'jet-spray':
      return renderJetSpray(step);
    case 'cs-spray':
      return renderCsSpray(step);
  }
}
