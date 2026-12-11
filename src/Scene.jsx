import React, { useMemo } from 'react'

// Height of the hanging garland at a given x (matches the path "M0 6 Q800 40 1600 6").
const garlandY = (x) => 6 + 17 * (1 - Math.pow((x - 800) / 800, 2))

function Sock({ x, y, delay, stripe }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="sock" style={{ animationDelay: `${delay}s` }}>
        <line x1="0" y1="0" x2="0" y2="18" stroke="#e8d9b0" strokeWidth="2" />
        <rect x="-20" y="18" width="40" height="16" rx="6" fill="#fff" />
        <path d="M-17 34 H17 V82 C17 96 30 98 38 106 C48 118 36 130 22 128 C4 126 -17 112 -17 94 Z" fill="#d11a2a" />
        <path d="M-17 34 H17 V44 H-17 Z" fill={stripe} opacity="0.55" />
        <path d="M-17 92 C-17 110 -2 122 10 126 L-17 126 Z" fill="#fff" opacity="0.9" />
        <path d="M28 108 C42 114 44 128 28 129 C34 122 32 114 28 108 Z" fill="#fff" opacity="0.9" />
        <circle cx="0" cy="62" r="4" fill="#fff" opacity="0.8" />
        <circle cx="8" cy="76" r="3" fill="#fff" opacity="0.8" />
      </g>
    </g>
  )
}

function Santa() {
  return (
    <svg className="santa" viewBox="0 0 220 300" aria-hidden="true">
      {/* sack of gifts */}
      <path d="M150 190 C190 170 215 200 205 250 C198 285 150 290 130 270 Z" fill="#8a5a2b" />
      <path d="M156 196 C170 188 186 188 196 198" stroke="#5e3a17" strokeWidth="5" fill="none" strokeLinecap="round" />
      <rect x="168" y="168" width="22" height="22" rx="3" fill="#2f7d3a" />
      <path d="M179 168 V190 M168 179 H190" stroke="#f5c542" strokeWidth="3" />

      {/* body */}
      <path d="M40 300 C30 220 55 160 110 160 C165 160 190 220 180 300 Z" fill="#d11a2a" />
      <path d="M96 160 H124 V300 H96 Z" fill="#fff" />
      <circle cx="110" cy="190" r="3" fill="#1b1b1b" />
      <circle cx="110" cy="206" r="3" fill="#1b1b1b" />
      {/* belt */}
      <rect x="40" y="228" width="140" height="22" fill="#1b1b1b" />
      <rect x="95" y="224" width="30" height="30" rx="4" fill="#f5c542" />
      <rect x="102" y="231" width="16" height="16" rx="2" fill="#1b1b1b" />

      {/* waving arm */}
      <g className="santa-arm">
        <path d="M52 190 C20 170 10 130 22 100 C28 86 46 90 44 106 C40 130 56 150 70 168 Z" fill="#d11a2a" />
        <circle cx="30" cy="92" r="16" fill="#fff" />
        <circle cx="30" cy="90" r="11" fill="#f9d3b0" />
      </g>

      {/* judge pose: arm holding the Nice / Naughty clipboard */}
      <g className="arm-clip">
        <path d="M58 188 C30 190 12 170 18 140 C20 130 36 132 36 142 C36 160 52 166 72 170 Z" fill="#d11a2a" />
        <g transform="rotate(-6 30 112)">
          <rect x="6" y="80" width="48" height="62" rx="5" fill="#8a5a2b" />
          <rect x="11" y="88" width="38" height="50" rx="2" fill="#fff8ea" />
          <rect x="20" y="76" width="20" height="9" rx="3" fill="#b9b9b9" />
          <path d="M15 100 H45 M15 112 H45 M15 124 H38" stroke="#bbb" strokeWidth="2" />
          <path d="M16 99 l4 4 l7 -8" stroke="#2f7d3a" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M16 119 l7 7 m0 -7 l-7 7" stroke="#d11a2a" strokeWidth="3" strokeLinecap="round" />
        </g>
        <circle cx="26" cy="142" r="12" fill="#fff" />
        <circle cx="26" cy="140" r="9" fill="#f9d3b0" />
      </g>

      {/* office pose: arm holding a coffee mug */}
      <g className="arm-mug">
        <path d="M58 188 C30 190 12 170 18 140 C20 130 36 132 36 142 C36 160 52 166 72 170 Z" fill="#d11a2a" />
        <rect x="12" y="104" width="30" height="30" rx="5" fill="#fff" />
        <path d="M42 112 C54 112 54 128 42 128" stroke="#fff" strokeWidth="5" fill="none" />
        <rect x="12" y="104" width="30" height="8" rx="3" fill="#7a4a21" />
        <path className="steam" d="M20 98 C16 90 24 86 20 78 M30 98 C26 90 34 86 30 78" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.7" />
        <circle cx="27" cy="140" r="12" fill="#fff" />
        <circle cx="27" cy="138" r="9" fill="#f9d3b0" />
      </g>

      {/* head */}
      <circle cx="110" cy="115" r="42" fill="#f9d3b0" />
      <circle cx="82" cy="122" r="8" fill="#f2907f" opacity="0.55" />
      <circle cx="138" cy="122" r="8" fill="#f2907f" opacity="0.55" />

      {/* beard */}
      <path d="M62 120 C60 190 160 190 158 120 C150 150 70 150 62 120 Z" fill="#fff" />
      <path d="M62 112 C70 150 150 150 158 112 C140 132 80 132 62 112 Z" fill="#fff" />

      {/* mouth: smile when idle, opens and closes while talking */}
      <path className="mouth-flat" d="M99 150 H121" stroke="#8e0f1c" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path className="mouth-idle" d="M96 147 Q110 158 124 147" stroke="#8e0f1c" strokeWidth="4" fill="none" strokeLinecap="round" />
      <g className="mouth-talk">
        <ellipse className="mouth-open" cx="110" cy="149" rx="11" ry="7" fill="#6e0a17" />
        <ellipse cx="110" cy="154" rx="6" ry="3" fill="#ee6b7a" />
      </g>

      {/* moustache + nose */}
      <path d="M110 128 C100 116 74 120 74 132 C86 140 104 138 110 128 Z" fill="#fff" />
      <path d="M110 128 C120 116 146 120 146 132 C134 140 116 138 110 128 Z" fill="#fff" />
      <circle cx="110" cy="122" r="8" fill="#f2a58d" />

      {/* eyes */}
      <g className="eye">
        <circle cx="94" cy="104" r="5" fill="#222" />
        <circle cx="95.5" cy="102.5" r="1.6" fill="#fff" />
      </g>
      <g className="eye">
        <circle cx="126" cy="104" r="5" fill="#222" />
        <circle cx="127.5" cy="102.5" r="1.6" fill="#fff" />
      </g>
      <path className="brow brow-l" d="M82 94 Q94 86 106 94" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path className="brow brow-r" d="M114 94 Q126 86 138 94" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />

      {/* accessories that appear with the mood */}
      <g className="acc-tie">
        <path d="M110 166 l-9 9 l9 8 l9 -8 Z" fill="#1d3f8f" />
        <path d="M110 183 l-10 40 l10 6 l10 -6 Z" fill="#2a56c2" />
      </g>
      <g className="acc-glasses" fill="none" stroke="#2a2a2a" strokeWidth="3">
        <circle cx="94" cy="104" r="12" fill="rgba(255,255,255,0.18)" />
        <circle cx="126" cy="104" r="12" fill="rgba(255,255,255,0.18)" />
        <path d="M106 104 H114 M82 102 L72 98 M138 102 L148 98" />
      </g>
      <g className="acc-shades">
        <path d="M78 98 H142 C142 118 126 118 122 110 C118 106 102 106 98 110 C94 118 78 118 78 98 Z" fill="#111" />
        <path d="M84 101 L96 101 M118 101 L130 101" stroke="#6b7bd6" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* hat */}
      <path d="M66 90 C66 40 110 20 150 50 C160 58 170 80 156 92 C130 80 90 80 66 90 Z" fill="#d11a2a" />
      <rect x="60" y="84" width="104" height="22" rx="11" fill="#fff" />
      <g className="pompom">
        <circle cx="158" cy="54" r="13" fill="#fff" />
      </g>
    </svg>
  )
}

function Jockey() {
  return (
    <svg className="jockey" viewBox="0 0 260 170" aria-hidden="true">
      <path d="M30 70 C10 70 6 100 14 112 C20 100 24 90 36 84 Z" fill="#5b3a1e" />
      <g className="leg leg-a"><path d="M52 98 L40 150 L50 152 L66 104 Z" fill="#7b4a22" /></g>
      <g className="leg leg-b"><path d="M70 100 L74 152 L84 152 L88 100 Z" fill="#7b4a22" /></g>
      <ellipse cx="100" cy="86" rx="62" ry="32" fill="#8d5a2b" />
      <g className="leg leg-b"><path d="M124 100 L136 152 L146 150 L142 98 Z" fill="#7b4a22" /></g>
      <g className="leg leg-a"><path d="M146 92 L172 140 L182 134 L160 84 Z" fill="#7b4a22" /></g>
      <path d="M142 70 C160 50 170 36 180 30 L204 58 C190 64 176 84 160 98 Z" fill="#8d5a2b" />
      <path d="M180 30 C196 24 224 46 232 70 C234 78 226 82 218 78 L204 60 Z" fill="#8d5a2b" />
      <circle cx="206" cy="48" r="3" fill="#111" />
      <circle cx="231" cy="73" r="6" fill="#ff2b3d" />
      <path d="M186 30 L180 6 M180 6 L170 12 M180 6 L188 0 M192 28 L202 6 M202 6 L212 10 M202 6 L198 -2" stroke="#e8d9b0" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="84" y="56" width="40" height="14" rx="6" fill="#1b4fa8" />
      <g className="rider">
        <path d="M92 58 C92 36 114 34 118 56 Z" fill="#d11a2a" />
        <circle cx="106" cy="28" r="11" fill="#f9d3b0" />
        <path d="M94 26 C94 8 118 6 120 26 Z" fill="#d11a2a" />
        <rect x="93" y="22" width="28" height="7" rx="3" fill="#fff" />
        <circle cx="124" cy="14" r="5" fill="#fff" />
        <rect x="108" y="26" width="10" height="6" rx="3" fill="#222" />
        <path d="M110 46 L136 34" stroke="#d11a2a" strokeWidth="6" strokeLinecap="round" />
        <path d="M136 34 L158 26" stroke="#222" strokeWidth="1.5" />
        <path d="M100 58 L108 80" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      </g>
      <path d="M150 74 C158 84 168 80 172 74" stroke="#f5c542" strokeWidth="4" fill="none" />
      <circle cx="162" cy="86" r="5" fill="#f5c542" />
    </svg>
  )
}

function Tree() {
  const bulbs = [
    [100, 70, '#ff3b4a'], [78, 110, '#ffd23f'], [124, 120, '#4db8ff'], [58, 160, '#3ddc84'],
    [100, 165, '#ff3b4a'], [142, 170, '#ffd23f'], [40, 210, '#4db8ff'], [80, 215, '#ff8c42'],
    [122, 218, '#3ddc84'], [160, 214, '#ff3b4a'],
  ]
  return (
    <svg className="tree" viewBox="0 0 200 300" aria-hidden="true">
      <rect x="88" y="236" width="24" height="30" fill="#6b3f1d" />
      <path d="M100 30 L150 110 H128 L172 180 H144 L190 245 H10 L56 180 H28 L72 110 H50 Z" fill="#1f7a3a" />
      <path d="M100 30 L128 78 L72 78 Z" fill="#2c9a4b" />
      {bulbs.map(([x, y, c], i) => (
        <circle key={i} className="bulb" cx={x} cy={y} r="6" fill={c} style={{ animationDelay: `${i * 0.23}s`, color: c }} />
      ))}
      <path className="star-top" d="M100 6 L106 22 L123 22 L110 32 L115 48 L100 38 L85 48 L90 32 L77 22 L94 22 Z" fill="#ffd23f" />
      {/* gifts */}
      <rect x="8" y="254" width="54" height="40" fill="#d11a2a" />
      <path d="M35 254 V294 M8 274 H62" stroke="#ffd23f" strokeWidth="6" />
      <rect x="66" y="266" width="44" height="28" fill="#3b7bd6" />
      <path d="M88 266 V294 M66 280 H110" stroke="#fff" strokeWidth="5" />
      <rect x="116" y="248" width="48" height="46" fill="#7e3fb8" />
      <path d="M140 248 V294 M116 271 H164" stroke="#ffd23f" strokeWidth="6" />
      <rect x="168" y="270" width="28" height="24" fill="#f5a623" />
      <path d="M182 270 V294 M168 282 H196" stroke="#d11a2a" strokeWidth="4" />
    </svg>
  )
}

function Reindeer() {
  return (
    <g fill="#0b0f2a">
      <ellipse cx="38" cy="30" rx="24" ry="10" />
      <path d="M52 26 C60 18 66 12 72 8 L80 16 C74 20 66 30 60 36 Z" />
      <path d="M72 8 C80 6 90 12 92 18 C92 22 86 22 82 20 L78 14 Z" />
      <path d="M76 8 L74 -4 M74 -4 L68 0 M74 -4 L80 -8 M80 8 L88 -4 M88 -4 L94 0" stroke="#0b0f2a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M20 34 L2 48 L6 52 L26 40 Z M52 36 L72 46 L70 52 L46 42 Z M30 38 L18 54 L24 56 L36 40 Z M44 38 L52 54 L58 52 L50 36 Z" />
      <path d="M14 26 C6 24 2 30 4 36 C8 32 12 30 18 30 Z" />
      <circle cx="92" cy="19" r="3.4" fill="#ff2b3d" />
    </g>
  )
}

function Sleigh() {
  return (
    <svg className="sleigh" viewBox="0 0 420 110" aria-hidden="true">
      {/* reins */}
      <path d="M118 52 L190 38 L270 40" stroke="#0b0f2a" strokeWidth="1.5" fill="none" />
      <g transform="translate(170 14) scale(0.9)"><Reindeer /></g>
      <g transform="translate(258 14) scale(0.9)"><Reindeer /></g>
      {/* sleigh body */}
      <g fill="#0b0f2a">
        <path d="M10 50 H112 C124 50 128 34 120 28 L112 38 H20 Z" />
        <path d="M20 38 H112 L106 66 H30 Z" />
        <path d="M4 74 C30 82 90 82 118 74" stroke="#0b0f2a" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M14 66 V76 M106 66 V76" stroke="#0b0f2a" strokeWidth="3" />
      </g>
      <path d="M20 38 H112 L108 52 H24 Z" fill="#d11a2a" />
      {/* santa */}
      <circle cx="60" cy="26" r="9" fill="#f9d3b0" />
      <path d="M50 24 C50 8 72 6 72 24 Z" fill="#d11a2a" />
      <circle cx="73" cy="12" r="3.5" fill="#fff" />
      <path d="M52 28 C56 42 66 42 70 28 Z" fill="#fff" />
      <path d="M48 40 H72 V52 H48 Z" fill="#d11a2a" />
      {/* sack */}
      <path d="M86 38 C98 30 108 38 104 52 L84 52 Z" fill="#8a5a2b" />
    </svg>
  )
}

function Pine({ x, y, s = 1, fill = '#0e3b2b' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4" y="0" width="8" height="14" fill="#4a2c14" />
      <path d="M0 -70 L24 -30 H10 L30 0 H-30 L-10 -30 H-24 Z" fill={fill} />
      <path d="M0 -70 L10 -52 L-10 -52 Z M0 -40 L9 -28 L-9 -28 Z" fill="#fff" opacity="0.9" />
    </g>
  )
}

function Hills() {
  return (
    <svg className="hills" viewBox="0 0 1600 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path className="hill-far" d="M0 150 C260 80 480 140 800 100 S1320 70 1600 130 V260 H0 Z" />
      {[120, 210, 330, 480, 640, 1380, 1480, 1560].map((x, i) => (
        <Pine key={x} x={x} y={150 - (i % 3) * 8} s={0.7 + (i % 3) * 0.12} fill="#12304a" />
      ))}

      {/* cottage */}
      <g transform="translate(1050 100)">
        <rect x="70" y="-20" width="16" height="36" fill="#6b3f1d" />
        <circle className="smoke s1" cx="78" cy="-30" r="8" fill="#fff" opacity="0.5" />
        <circle className="smoke s2" cx="78" cy="-30" r="8" fill="#fff" opacity="0.5" />
        <circle className="smoke s3" cx="78" cy="-30" r="8" fill="#fff" opacity="0.5" />
        <rect x="0" y="20" width="130" height="80" fill="#7a3b1c" />
        <path d="M-14 24 L65 -30 L144 24 Z" fill="#e9f1ff" />
        <path d="M-14 24 L65 -30 L144 24 L130 24 L65 -18 L0 24 Z" fill="#c9d8f2" />
        <rect className="window" x="18" y="44" width="30" height="30" rx="3" fill="#ffd66b" />
        <rect className="window" x="82" y="44" width="30" height="30" rx="3" fill="#ffd66b" />
        <path d="M33 44 V74 M18 59 H48 M97 44 V74 M82 59 H112" stroke="#7a3b1c" strokeWidth="3" />
        <rect x="56" y="58" width="22" height="42" rx="3" fill="#4a2410" />
      </g>

      <path className="hill-near" d="M0 215 C400 175 800 235 1200 195 S1500 205 1600 210 V260 H0 Z" />
      <path className="hill-front" d="M0 235 C300 215 700 250 1100 228 S1500 232 1600 236 V260 H0 Z" />
      <Pine x={260} y={214} s={1.1} />
      <Pine x={330} y={222} s={0.8} />
      <Pine x={1260} y={212} s={1} />
      <Pine x={1340} y={222} s={0.75} />
    </svg>
  )
}

export default function Scene({ talking, laughing, mood = 'night' }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 3 + Math.random() * 8,
        dur: 8 + Math.random() * 12,
        delay: -Math.random() * 20,
        drift: (Math.random() - 0.5) * 80,
        opacity: 0.4 + Math.random() * 0.6,
      })),
    [],
  )

  const stars = useMemo(
    () =>
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 50,
        delay: Math.random() * 4,
      })),
    [],
  )

  const sockXs = [90, 230, 370, 510, 650, 790, 930, 1070, 1210, 1350, 1490]
  const bulbXs = Array.from({ length: 22 }, (_, i) => 55 + i * 70)
  const colors = ['#ff3b4a', '#ffd23f', '#3ddc84', '#4db8ff', '#ff8c42']

  return (
    <div className={`scene mood-${mood}`} aria-hidden="true">
      <div className="sky s-night" />
      <div className="sky s-judge" />
      <div className="sky s-party" />
      <div className="sky s-office" />
      <div className="rays" />
      <div className="sun" />
      <div className="aurora a1" />
      <div className="aurora a2" />
      <div className="stars">
      {stars.map((s) => (
        <span key={s.id} className="star" style={{ left: `${s.left}%`, top: `${s.top}%`, animationDelay: `${s.delay}s` }} />
      ))}
      </div>
      <div className="moon" />
      <span className="cloud c1" />
      <span className="cloud c2" />
      <span className="cloud c3" />
      {['#ff4d6d', '#ffd23f', '#4dd0ff', '#7cff6b', '#c77dff'].map((c, i) => (
        <span key={i} className={`firework fw${i + 1}`} style={{ '--c': c }} />
      ))}
      <div className="office-sign">MONDAY · 9:00 AM ⏰</div>
      <div className="flicker" />
      <span className="shoot sh1" />
      <span className="shoot sh2" />

      <div className="sleigh-wrap">
        <Sleigh />
      </div>

      <Hills />

      {/* lights + red socks along a garland */}
      <svg className="socks" viewBox="0 0 1600 200" preserveAspectRatio="xMidYMin slice">
        <path d="M0 6 Q800 40 1600 6" stroke="#2f7d3a" strokeWidth="6" fill="none" />
        {bulbXs.map((x, i) => (
          <g key={x}>
            <rect x={x - 3} y={garlandY(x) + 1} width="6" height="6" fill="#2a2a2a" />
            <circle
              className="bulb"
              cx={x}
              cy={garlandY(x) + 14}
              r="7"
              fill={colors[i % colors.length]}
              style={{ color: colors[i % colors.length], animationDelay: `${(i % 5) * 0.3}s` }}
            />
          </g>
        ))}
        {sockXs.map((x, i) => (
          <Sock key={x} x={x} y={garlandY(x)} delay={i * 0.25} stripe={i % 2 ? '#2f7d3a' : '#f5c542'} />
        ))}
      </svg>

      <div className="jockey-wrap">
        <Jockey />
      </div>

      <div className="tree-wrap">
        <Tree />
      </div>

      <div className={`santa-wrap mood-${mood} ${talking || laughing ? 'talking' : ''} ${laughing ? 'laughing' : ''}`}>
        <div className="santa-glow" />
        {laughing && <div className="ho">HO HO HO!</div>}
        <Santa />
      </div>

      {flakes.map((f) => (
        <span
          key={f.id}
          className="flake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
            '--drift': `${f.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
