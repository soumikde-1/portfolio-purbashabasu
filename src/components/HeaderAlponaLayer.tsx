import type { CSSProperties } from 'react';

type AlponaId =
  | 'padma'
  | 'surya'
  | 'kolka'
  | 'shankha'
  | 'beli'
  | 'chakri'
  | 'kadam'
  | 'dhau'
  | 'diamond'
  | 'shiuli'
  | 'pata'
  | 'trikon'
  | 'chand'
  | 'mayur'
  | 'jali'
  | 'pradip'
  | 'knot'
  | 'bindu'
  | 'machh'
  | 'mukut';

interface Placement {
  id: AlponaId;
  left: string;
  top: string;
  size: string;
  anim: string;
  delay: string;
  duration: string;
  color: string;
  accent: string;
  /** Hide alternate items on very small screens so mobile stays crisp and airy */
  mobileHidden?: boolean;
}

/**
 * 20 distinct miniature Bengali Alpona placements woven delicately across
 * the full width of the header backdrop, each with its own animation rhythm.
 */
const HEADER_ALPONAS: Placement[] = [
  { id: 'padma',   left: '1%',  top: '14%', size: 'h-9 w-9',   anim: 'ha-spin',    delay: '0s',   duration: '26s', color: '#B8860B', accent: '#9B1C31' },
  { id: 'kolka',   left: '6%',  top: '56%', size: 'h-7 w-7',   anim: 'ha-sway',    delay: '0.6s', duration: '6.8s', color: '#1E3A6D', accent: '#D4A017', mobileHidden: true },
  { id: 'surya',   left: '11%', top: '12%', size: 'h-8 w-8',   anim: 'ha-twinkle', delay: '1.1s', duration: '5.5s', color: '#C08A12', accent: '#0F6B75' },
  { id: 'beli',    left: '16%', top: '54%', size: 'h-7 w-7',   anim: 'ha-float',   delay: '0.3s', duration: '7.4s', color: '#9B1C31', accent: '#D4A017', mobileHidden: true },
  { id: 'shankha', left: '21%', top: '18%', size: 'h-8 w-8',   anim: 'ha-pulse',   delay: '1.7s', duration: '6.2s', color: '#0F6B75', accent: '#C08A12' },
  { id: 'chakri',  left: '26%', top: '56%', size: 'h-7 w-7',   anim: 'ha-spin-rev', delay: '0.9s', duration: '22s', color: '#B8860B', accent: '#1E3A6D', mobileHidden: true },
  { id: 'dhau',    left: '31%', top: '16%', size: 'h-8 w-10',  anim: 'ha-drift',   delay: '0.4s', duration: '8.2s', color: '#1D4E89', accent: '#D4A017' },
  { id: 'kadam',   left: '37%', top: '54%', size: 'h-7 w-7',   anim: 'ha-breathe', delay: '2.1s', duration: '6.6s', color: '#9B1C31', accent: '#0F6B75', mobileHidden: true },
  { id: 'diamond', left: '42%', top: '14%', size: 'h-8 w-8',   anim: 'ha-tilt',    delay: '1.3s', duration: '7.1s', color: '#B8860B', accent: '#9B1C31' },
  { id: 'shiuli',  left: '47%', top: '56%', size: 'h-7 w-7',   anim: 'ha-spin',    delay: '0.8s', duration: '28s', color: '#0F6B75', accent: '#D4A017' },
  { id: 'pata',    left: '52%', top: '14%', size: 'h-8 w-8',   anim: 'ha-sway',    delay: '1.9s', duration: '7.8s', color: '#1E3A6D', accent: '#B8860B', mobileHidden: true },
  { id: 'trikon',  left: '57%', top: '52%', size: 'h-8 w-8',   anim: 'ha-pulse',   delay: '0.2s', duration: '6.4s', color: '#C08A12', accent: '#9B1C31' },
  { id: 'chand',   left: '62%', top: '16%', size: 'h-7 w-7',   anim: 'ha-float',   delay: '2.4s', duration: '6.9s', color: '#1E3A6D', accent: '#D4A017', mobileHidden: true },
  { id: 'mayur',   left: '67%', top: '52%', size: 'h-8 w-8',   anim: 'ha-tilt',    delay: '1.0s', duration: '7.5s', color: '#0F6B75', accent: '#B8860B' },
  { id: 'jali',    left: '72%', top: '14%', size: 'h-8 w-8',   anim: 'ha-breathe', delay: '1.5s', duration: '6.3s', color: '#9B1C31', accent: '#D4A017', mobileHidden: true },
  { id: 'pradip',  left: '77%', top: '52%', size: 'h-7 w-7',   anim: 'ha-twinkle', delay: '0.5s', duration: '5.2s', color: '#B8860B', accent: '#9B1C31' },
  { id: 'knot',    left: '82%', top: '16%', size: 'h-7 w-7',   anim: 'ha-spin-rev', delay: '2.0s', duration: '24s', color: '#1D4E89', accent: '#D4A017', mobileHidden: true },
  { id: 'bindu',   left: '87%', top: '54%', size: 'h-7 w-7',   anim: 'ha-pulse',   delay: '1.2s', duration: '5.9s', color: '#0F6B75', accent: '#9B1C31' },
  { id: 'machh',   left: '91%', top: '14%', size: 'h-8 w-9',   anim: 'ha-drift',   delay: '0.7s', duration: '8.6s', color: '#9B1C31', accent: '#B8860B', mobileHidden: true },
  { id: 'mukut',   left: '95%', top: '46%', size: 'h-8 w-8',   anim: 'ha-float',   delay: '1.8s', duration: '6.7s', color: '#B8860B', accent: '#1E3A6D' },
];

function renderGlyph(id: AlponaId, color: string, accent: string) {
  switch (id) {
    case 'padma':
      return (
        <>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <ellipse
              key={a}
              cx="20"
              cy="9"
              rx="3"
              ry="7"
              transform={`rotate(${a} 20 20)`}
              stroke={color}
              strokeWidth="1.1"
              fill={color}
              fillOpacity="0.1"
            />
          ))}
          <circle cx="20" cy="20" r="3" fill={accent} fillOpacity="0.7" />
        </>
      );

    case 'surya':
      return (
        <>
          <circle cx="20" cy="20" r="6" stroke={color} strokeWidth="1.2" fill={accent} fillOpacity="0.15" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
            <line
              key={a}
              x1="20"
              y1="11"
              x2="20"
              y2={a % 60 === 0 ? '4' : '7'}
              transform={`rotate(${a} 20 20)`}
              stroke={a % 60 === 0 ? color : accent}
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          ))}
        </>
      );

    case 'kolka':
      return (
        <>
          <path
            d="M22 6 C32 8 34 22 24 30 C16 36 8 30 12 22 C15 16 23 18 21 24"
            stroke={color}
            strokeWidth="1.25"
            strokeLinecap="round"
            fill={color}
            fillOpacity="0.08"
          />
          <circle cx="19" cy="26" r="2" fill={accent} fillOpacity="0.8" />
        </>
      );

    case 'shankha':
      return (
        <>
          <path
            d="M20 7 C28 11 31 20 26 29 C22 35 12 33 10 24 C8 16 14 10 20 7 Z"
            stroke={color}
            strokeWidth="1.15"
            fill={color}
            fillOpacity="0.08"
          />
          <path
            d="M20 14 C24 16 25 22 21 25 C17 27 14 23 16 19 C17 17 20 18 20 20"
            stroke={accent}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </>
      );

    case 'beli':
      return (
        <>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              cx="20"
              cy="11"
              rx="4.2"
              ry="6"
              transform={`rotate(${a} 20 20)`}
              stroke={color}
              strokeWidth="1.1"
              fill={color}
              fillOpacity="0.1"
            />
          ))}
          <circle cx="20" cy="20" r="2.8" fill={accent} fillOpacity="0.85" />
        </>
      );

    case 'chakri':
      return (
        <>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <path
              key={a}
              d="M20 20 Q28 12 20 5"
              transform={`rotate(${a} 20 20)`}
              stroke={color}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          ))}
          <circle cx="20" cy="20" r="2.6" fill={accent} />
        </>
      );

    case 'kadam':
      return (
        <>
          <circle cx="20" cy="20" r="7" stroke={color} strokeWidth="1.1" fill={accent} fillOpacity="0.12" />
          {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => (
            <circle
              key={a}
              cx="20"
              cy="6"
              r="1.7"
              transform={`rotate(${a} 20 20)`}
              fill={a % 80 === 0 ? color : accent}
            />
          ))}
        </>
      );

    case 'dhau':
      return (
        <>
          <path d="M2 18 Q11 8 20 18 T38 18" stroke={color} strokeWidth="1.25" strokeLinecap="round" />
          <path d="M2 25 Q11 15 20 25 T38 25" stroke={accent} strokeWidth="1" strokeDasharray="2 2.5" strokeLinecap="round" />
          <circle cx="11" cy="13" r="1.6" fill={accent} />
          <circle cx="29" cy="13" r="1.6" fill={color} />
        </>
      );

    case 'diamond':
      return (
        <>
          <path d="M20 4 L36 20 L20 36 L4 20 Z" stroke={color} strokeWidth="1.15" fill={color} fillOpacity="0.06" />
          <path d="M20 11 L29 20 L20 29 L11 20 Z" stroke={accent} strokeWidth="1.05" />
          <circle cx="20" cy="20" r="2.3" fill={color} />
        </>
      );

    case 'shiuli':
      return (
        <>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <path
              key={a}
              d="M20 18 L24 8 L20 4 L16 8 Z"
              transform={`rotate(${a} 20 20)`}
              stroke={color}
              strokeWidth="1.05"
              fill={color}
              fillOpacity="0.1"
            />
          ))}
          <circle cx="20" cy="20" r="3" fill={accent} fillOpacity="0.85" />
        </>
      );

    case 'pata':
      return (
        <>
          <path
            d="M20 32 C10 26 8 14 20 6 C32 14 30 26 20 32 Z"
            stroke={color}
            strokeWidth="1.2"
            fill={color}
            fillOpacity="0.08"
          />
          <path d="M20 9 V32 M20 16 L14 21 M20 16 L26 21 M20 22 L15 26 M20 22 L25 26" stroke={accent} strokeWidth="0.95" strokeLinecap="round" />
        </>
      );

    case 'trikon':
      return (
        <>
          <path d="M20 6 L34 32 H6 Z" stroke={color} strokeWidth="1.15" fill={color} fillOpacity="0.07" />
          <path d="M20 14 L27 28 H13 Z" stroke={accent} strokeWidth="1" />
          <circle cx="20" cy="23" r="2" fill={color} />
        </>
      );

    case 'chand':
      return (
        <>
          <path
            d="M25 8 A12 12 0 1 0 25 32 A9 9 0 1 1 25 8 Z"
            stroke={color}
            strokeWidth="1.2"
            fill={color}
            fillOpacity="0.12"
          />
          <circle cx="27" cy="18" r="2.2" fill={accent} />
          <circle cx="31" cy="12" r="1.3" fill={color} />
        </>
      );

    case 'mayur':
      return (
        <>
          <path
            d="M20 35 C8 26 8 12 20 5 C32 12 32 26 20 35 Z"
            stroke={color}
            strokeWidth="1.15"
            fill={color}
            fillOpacity="0.06"
          />
          <ellipse cx="20" cy="18" rx="5.5" ry="7.5" stroke={accent} strokeWidth="1.1" />
          <circle cx="20" cy="17" r="2.8" fill={color} fillOpacity="0.7" />
        </>
      );

    case 'jali':
      return (
        <>
          {[0, 90, 180, 270].map((a) => (
            <circle
              key={a}
              cx="20"
              cy="12"
              r="6"
              transform={`rotate(${a} 20 20)`}
              stroke={color}
              strokeWidth="1.05"
            />
          ))}
          <circle cx="20" cy="20" r="2.5" fill={accent} />
        </>
      );

    case 'pradip':
      return (
        <>
          <path
            d="M20 6 C25 13 24 19 20 21 C16 19 15 13 20 6 Z"
            stroke={accent}
            strokeWidth="1.1"
            fill={accent}
            fillOpacity="0.22"
          />
          <path
            d="M8 23 H32 C30 31 10 31 8 23 Z"
            stroke={color}
            strokeWidth="1.2"
            fill={color}
            fillOpacity="0.1"
          />
          <line x1="14" y1="33" x2="26" y2="33" stroke={color} strokeWidth="1" strokeLinecap="round" />
        </>
      );

    case 'knot':
      return (
        <>
          <rect x="11" y="11" width="18" height="18" rx="9" stroke={color} strokeWidth="1.15" />
          <rect x="11" y="11" width="18" height="18" rx="4" transform="rotate(45 20 20)" stroke={accent} strokeWidth="1.05" />
          <circle cx="20" cy="20" r="2" fill={color} />
        </>
      );

    case 'bindu':
      return (
        <>
          <circle cx="20" cy="20" r="14" stroke={color} strokeWidth="1" strokeDasharray="2.5 3" />
          <circle cx="20" cy="20" r="9" stroke={accent} strokeWidth="1.1" />
          <circle cx="20" cy="20" r="3.2" fill={color} />
        </>
      );

    case 'machh':
      return (
        <>
          <path
            d="M7 20 C13 11 23 11 30 20 C23 29 13 29 7 20 Z"
            stroke={color}
            strokeWidth="1.2"
            fill={color}
            fillOpacity="0.08"
          />
          <path d="M30 20 L36 14 V26 Z" stroke={accent} strokeWidth="1.1" fill={accent} fillOpacity="0.12" />
          <circle cx="13" cy="18" r="1.4" fill={accent} />
        </>
      );

    case 'mukut':
      return (
        <>
          <path
            d="M6 28 L9 14 L15 21 L20 9 L25 21 L31 14 L34 28 Z"
            stroke={color}
            strokeWidth="1.2"
            strokeLinejoin="round"
            fill={color}
            fillOpacity="0.08"
          />
          <circle cx="20" cy="7" r="1.9" fill={accent} />
          <circle cx="9" cy="12" r="1.5" fill={accent} />
          <circle cx="31" cy="12" r="1.5" fill={accent} />
        </>
      );
  }
}

export function HeaderAlponaLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {HEADER_ALPONAS.map((item) => {
        const style: CSSProperties = {
          left: item.left,
          top: item.top,
          animationDelay: item.delay,
          animationDuration: item.duration,
        };
        return (
          <svg
            key={item.id}
            viewBox="0 0 40 40"
            fill="none"
            style={style}
            className={`absolute select-none opacity-[0.22] ${item.size} ${item.anim} ${
              item.mobileHidden ? 'hidden md:block' : 'block'
            }`}
          >
            {renderGlyph(item.id, item.color, item.accent)}
          </svg>
        );
      })}
    </div>
  );
}
