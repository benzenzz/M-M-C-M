/**
 * Vector "mâm cơm nhà" for the homepage hero: a wooden tray seen at a 3/4 angle with
 * canh, thịt kho tộ, rau muống xào, cơm, nước mắm and dưa. Illustration, not a photo.
 * shortcut: drawn in SVG because no licensed tray photo exists yet; swap for the owner's own photo when handed off.
 */
import styles from '../styles/App.module.css';

const BLUE = '#2F5D9E';

/** Porcelain or clay bowl in perspective; children render on top of its contents. */
function Bowl({ x, y, r, h, clay = false, fill, children }) {
  const ry = r * 0.36;
  return (
    <g>
      <ellipse cx={x} cy={y + h + 4} rx={r * 0.9} ry={ry * 0.7} fill="#000" opacity="0.32" filter="url(#mamSoft)" />
      <path
        d={`M${x - r},${y} Q${x - r * 0.96},${y + h} ${x - r * 0.38},${y + h} L${x + r * 0.38},${y + h} Q${x + r * 0.96},${y + h} ${x + r},${y} Z`}
        fill={clay ? 'url(#mamClay)' : 'url(#mamPorcelain)'}
      />
      {!clay && (
        <>
          <path
            d={`M${x - r * 0.97},${y + h * 0.22} Q${x},${y + ry + h * 0.32} ${x + r * 0.97},${y + h * 0.22}`}
            fill="none"
            stroke={BLUE}
            strokeWidth="3"
          />
          <path
            d={`M${x - r * 0.86},${y + h * 0.5} Q${x},${y + ry + h * 0.55} ${x + r * 0.86},${y + h * 0.5}`}
            fill="none"
            stroke={BLUE}
            strokeWidth="5"
            strokeDasharray="3 7"
            strokeLinecap="round"
          />
        </>
      )}
      <ellipse cx={x} cy={y} rx={r} ry={ry} fill={clay ? '#5E2A12' : '#F7F9FB'} stroke={clay ? '#3E1A09' : BLUE} strokeWidth="2" />
      <ellipse cx={x} cy={y + ry * 0.1} rx={r * 0.87} ry={ry * 0.8} fill={fill} />
      {children}
    </g>
  );
}

export function MamComIllustration({ className }) {
  return (
    <svg className={className} viewBox="0 0 640 380" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="mamWood" cx="50%" cy="38%" r="70%">
          <stop offset="0" stopColor="#B97A42" />
          <stop offset="0.55" stopColor="#8C5225" />
          <stop offset="1" stopColor="#5F3214" />
        </radialGradient>
        <linearGradient id="mamWoodSide" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5A2F12" />
          <stop offset="1" stopColor="#2E1608" />
        </linearGradient>
        <linearGradient id="mamPorcelain" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#C9D3DE" />
        </linearGradient>
        <linearGradient id="mamClay" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B4602F" />
          <stop offset="1" stopColor="#5E2A12" />
        </linearGradient>
        <radialGradient id="mamBroth" cx="45%" cy="40%" r="65%">
          <stop offset="0" stopColor="#D8C873" />
          <stop offset="1" stopColor="#8F8B3B" />
        </radialGradient>
        <radialGradient id="mamCaramel" cx="45%" cy="40%" r="65%">
          <stop offset="0" stopColor="#A4441A" />
          <stop offset="1" stopColor="#4E1C08" />
        </radialGradient>
        <radialGradient id="mamRice" cx="45%" cy="35%" r="70%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E6DFCF" />
        </radialGradient>
        <radialGradient id="mamSauce" cx="45%" cy="40%" r="65%">
          <stop offset="0" stopColor="#E09A35" />
          <stop offset="1" stopColor="#9A5410" />
        </radialGradient>
        <filter id="mamSoft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="mamShadow" x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* Tray */}
      <ellipse cx="320" cy="320" rx="300" ry="62" fill="#000" opacity="0.45" filter="url(#mamShadow)" />
      <ellipse cx="320" cy="266" rx="300" ry="112" fill="url(#mamWoodSide)" />
      <ellipse cx="320" cy="250" rx="300" ry="112" fill="url(#mamWood)" />
      <g fill="none" stroke="#FFD9A8" opacity="0.1" strokeWidth="1.5">
        <ellipse cx="320" cy="250" rx="240" ry="88" />
        <ellipse cx="318" cy="252" rx="180" ry="66" />
        <ellipse cx="322" cy="248" rx="120" ry="44" />
      </g>
      <ellipse cx="320" cy="250" rx="284" ry="104" fill="none" stroke="#3A1B09" strokeOpacity="0.45" strokeWidth="2" />

      {/* Steam */}
      <g className={styles.heroSteam} fill="none" stroke="#FFF6E6" strokeWidth="4" strokeLinecap="round" opacity="0.4">
        <path d="M200 150 q-12 -18 0 -36 q12 -18 0 -36" />
        <path d="M232 156 q-12 -18 0 -36 q12 -18 0 -30" />
        <path d="M162 214 q-10 -16 0 -32 q10 -16 0 -30" />
      </g>

      {/* Dưa cải (pickles) */}
      <Bowl x={510} y={196} r={34} h={18} fill="#C9B24A">
        <g stroke="#E8D77A" strokeWidth="3" strokeLinecap="round">
          <path d="M490 196 l14 -4" />
          <path d="M506 199 l16 -5" />
          <path d="M498 202 l18 -2" />
        </g>
      </Bowl>

      {/* Canh rau (soup) */}
      <Bowl x={215} y={192} r={72} h={52} fill="url(#mamBroth)">
        <g fill="#3F7A2A">
          <ellipse cx="190" cy="190" rx="16" ry="5" transform="rotate(-15 190 190)" />
          <ellipse cx="228" cy="186" rx="14" ry="4.5" transform="rotate(20 228 186)" />
          <ellipse cx="246" cy="198" rx="12" ry="4" transform="rotate(-8 246 198)" />
          <ellipse cx="206" cy="202" rx="13" ry="4" transform="rotate(12 206 202)" />
        </g>
        <g fill="#E8875A">
          <ellipse cx="172" cy="198" rx="7" ry="3.5" />
          <ellipse cx="258" cy="186" rx="6" ry="3" />
        </g>
      </Bowl>

      {/* Thịt kho trứng in a clay pot */}
      <Bowl x={405} y={198} r={62} h={56} clay fill="url(#mamCaramel)">
        <g>
          <rect x="370" y="186" width="30" height="20" rx="6" fill="#7A2E12" />
          <rect x="370" y="186" width="30" height="6" rx="3" fill="#E9C9A0" />
          <rect x="408" y="192" width="28" height="18" rx="6" fill="#6C2810" />
          <rect x="408" y="192" width="28" height="6" rx="3" fill="#E2BE92" />
          <ellipse cx="430" cy="186" rx="13" ry="8" fill="#C98A4B" />
          <ellipse cx="430" cy="186" rx="6" ry="4" fill="#C8954A" />
          <ellipse cx="392" cy="204" rx="11" ry="6.5" fill="#B8783C" />
          <ellipse cx="392" cy="204" rx="5" ry="3" fill="#E9A93A" />
          <path d="M384 181 q6 -3 12 0" stroke="#D93A20" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M418 201 l10 -3" stroke="#6FA54A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M402 184 l8 2" stroke="#6FA54A" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </Bowl>

      {/* Rau muống xào on an oval plate */}
      <ellipse cx="330" cy="292" rx="96" ry="30" fill="#000" opacity="0.3" filter="url(#mamSoft)" />
      <ellipse cx="330" cy="282" rx="100" ry="36" fill="#F7F9FB" stroke={BLUE} strokeWidth="2" />
      <ellipse cx="330" cy="282" rx="86" ry="29" fill="none" stroke={BLUE} strokeWidth="1.5" strokeDasharray="2 5" />
      <g fill="none" strokeLinecap="round" strokeWidth="4">
        <path d="M268 284 q30 -18 70 -6" stroke="#3E7426" />
        <path d="M282 292 q36 -20 80 -8" stroke="#5B963A" />
        <path d="M300 272 q34 -8 76 6" stroke="#4C8630" />
        <path d="M290 280 q20 10 64 2" stroke="#6FA84A" />
        <path d="M320 294 q28 -12 66 -4" stroke="#3E7426" />
        <path d="M306 266 q22 4 42 -2" stroke="#5B963A" />
      </g>
      <g fill="#F4E6C2">
        <circle cx="310" cy="278" r="2.6" />
        <circle cx="342" cy="284" r="2.6" />
        <circle cx="356" cy="274" r="2.2" />
        <circle cx="324" cy="290" r="2.2" />
      </g>

      {/* Cơm trắng */}
      <Bowl x={168} y={286} r={58} h={44} fill="url(#mamRice)">
        <path d="M118 288 Q134 254 168 252 Q202 254 218 288 Z" fill="url(#mamRice)" />
        <g stroke="#D8CFBC" strokeWidth="1.6" strokeLinecap="round">
          <path d="M150 268 l4 -2" />
          <path d="M170 262 l4 1" />
          <path d="M186 272 l3 -3" />
          <path d="M160 280 l4 1" />
          <path d="M196 284 l3 -2" />
        </g>
      </Bowl>

      {/* Nước mắm ớt */}
      <Bowl x={476} y={300} r={32} h={16} fill="url(#mamSauce)">
        <g fill="#D93A20" stroke="#8E1E0E" strokeWidth="1">
          <circle cx="466" cy="300" r="3.6" />
          <circle cx="482" cy="297" r="3.2" />
          <circle cx="488" cy="304" r="3" />
        </g>
      </Bowl>

      {/* Ớt + đũa */}
      <path d="M528 268 q14 -8 26 2" stroke="#C8301A" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M554 270 l6 -4" stroke="#4E8A2E" strokeWidth="3" strokeLinecap="round" />
      <g strokeLinecap="round">
        <path d="M430 352 L596 246" stroke="#2A160B" strokeWidth="6" />
        <path d="M444 358 L604 258" stroke="#3A2010" strokeWidth="6" />
        <path d="M430 352 L456 336" stroke="#D9B98A" strokeWidth="6" />
        <path d="M444 358 L470 342" stroke="#D9B98A" strokeWidth="6" />
      </g>
    </svg>
  );
}
