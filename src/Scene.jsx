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

// A row of fluffy fur bumps (used for the hat band, cuffs and coat trim).
function FurRow({ x0, x1, y, step = 11, r = 6.5 }) {
  const n = Math.round((x1 - x0) / step)
  return Array.from({ length: n + 1 }, (_, i) => (
    <circle key={i} cx={x0 + (i * (x1 - x0)) / n} cy={y + (i % 2 ? 1.2 : 0)} r={r + (i % 3) * 0.6} fill="url(#gFur)" />
  ))
}

function Santa() {
  return (
    <svg className="santa" viewBox="0 0 220 300" aria-hidden="true">
      <defs>
        <linearGradient id="gCoat" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#6e0a16" />
          <stop offset="0.3" stopColor="#c81d2d" />
          <stop offset="0.55" stopColor="#e0293a" />
          <stop offset="0.8" stopColor="#b0172a" />
          <stop offset="1" stopColor="#650912" />
        </linearGradient>
        <radialGradient id="gCoatShade" cx="0.5" cy="0.1" r="0.95">
          <stop offset="0.45" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.38" />
        </radialGradient>
        <radialGradient id="gSkin" cx="0.45" cy="0.38" r="0.72">
          <stop offset="0" stopColor="#fee4cc" />
          <stop offset="0.6" stopColor="#f3bb94" />
          <stop offset="1" stopColor="#d48a67" />
        </radialGradient>
        <radialGradient id="gFaceShade" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0.6" stopColor="#7a3a22" stopOpacity="0" />
          <stop offset="1" stopColor="#7a3a22" stopOpacity="0.35" />
        </radialGradient>
        <radialGradient id="gCheek" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ff6f73" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ff6f73" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gFur" cx="0.5" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.65" stopColor="#f1f4f9" />
          <stop offset="1" stopColor="#c3ccd9" />
        </radialGradient>
        <radialGradient id="gBeard" cx="0.5" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#f2f5f9" />
          <stop offset="1" stopColor="#bcc6d4" />
        </radialGradient>
        <linearGradient id="gHat" x1="0" x2="1" y1="0" y2="0.4">
          <stop offset="0" stopColor="#7a0c19" />
          <stop offset="0.35" stopColor="#dd2638" />
          <stop offset="0.7" stopColor="#b41428" />
          <stop offset="1" stopColor="#6b0914" />
        </linearGradient>
        <linearGradient id="gBelt" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#4a4a4a" />
          <stop offset="0.3" stopColor="#1a1a1a" />
          <stop offset="1" stopColor="#0a0a0a" />
        </linearGradient>
        <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset="0.5" stopColor="#e3ac22" />
          <stop offset="1" stopColor="#8a6208" />
        </linearGradient>
        <radialGradient id="gNose" cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#ffc9b0" />
          <stop offset="0.6" stopColor="#ee9179" />
          <stop offset="1" stopColor="#c45f4e" />
        </radialGradient>
        <linearGradient id="gSack" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#c08547" />
          <stop offset="1" stopColor="#6f431b" />
        </linearGradient>
        <radialGradient id="gGlove" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#c9d1de" />
        </radialGradient>
        <radialGradient id="gIris" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#a8d6f7" />
          <stop offset="0.6" stopColor="#3f86c8" />
          <stop offset="1" stopColor="#1b4a80" />
        </radialGradient>
        <filter id="fSoft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id="fWisp" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="4" />
        </filter>
      </defs>

      {/* ground shadow */}
      <ellipse cx="112" cy="298" rx="80" ry="6" fill="#000" opacity="0.3" filter="url(#fSoft)" />

      {/* sack of gifts */}
      <g>
        <path d="M150 192 C192 172 217 202 206 252 C199 286 150 291 130 272 Z" fill="url(#gSack)" />
        <path d="M168 200 C180 214 182 240 172 262 M190 214 C198 232 196 252 188 268 M152 222 C158 240 156 258 150 272" stroke="#4d2c0f" strokeWidth="2" fill="none" opacity="0.5" />
        <path d="M150 192 C165 184 182 184 196 194" stroke="#e6c27a" strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="166" y="166" width="24" height="24" rx="3" fill="#2a8a45" />
        <path d="M178 166 V190 M166 178 H190" stroke="#ffd23f" strokeWidth="3.5" />
        <path d="M178 166 C172 158 166 162 170 168 M178 166 C184 158 190 162 186 168" stroke="#ffd23f" strokeWidth="2.5" fill="none" />
        <path d="M196 176 V156 C196 150 204 150 204 156" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M196 170 V174 M196 163 V167 M197 156 L199 151" stroke="#d11a2a" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* body / coat */}
      <path d="M38 300 C28 220 55 160 110 160 C165 160 192 220 182 300 Z" fill="url(#gCoat)" />
      <path d="M38 300 C28 220 55 160 110 160 C165 160 192 220 182 300 Z" fill="url(#gCoatShade)" />
      <path d="M62 214 C70 232 66 262 58 292 M158 214 C150 232 154 262 162 292 M80 188 C88 204 88 220 84 230 M140 188 C132 204 132 220 136 230" stroke="#000" strokeOpacity="0.2" strokeWidth="2" fill="none" />
      {/* white fur front trim */}
      <rect x="95" y="160" width="30" height="140" fill="url(#gFur)" />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i}>
          <circle cx="96" cy={168 + i * 11.5} r="6.5" fill="url(#gFur)" />
          <circle cx="124" cy={171 + i * 11.5} r="6.5" fill="url(#gFur)" />
        </g>
      ))}
      <path d="M110 160 V300" stroke="#b9c3d1" strokeWidth="1.5" opacity="0.7" />
      {[262, 280].map((y) => (
        <g key={y}>
          <circle cx="110" cy={y} r="4" fill="#161616" />
          <circle cx="108.8" cy={y - 1.2} r="1.3" fill="#fff" opacity="0.7" />
        </g>
      ))}

      {/* tie (office mood). The beard is drawn over it */}
      <g className="acc-tie">
        <path d="M110 184 l-11 9 l11 8 l11 -8 Z" fill="#1d3f8f" />
        <path d="M110 199 l-15 31 l15 6 l15 -6 Z" fill="#2a56c2" />
        <path d="M110 199 l-6 30 M110 199 l6 30" stroke="#6f93ec" strokeWidth="1.4" opacity="0.6" />
      </g>

      {/* belt */}
      <rect x="38" y="228" width="144" height="22" fill="url(#gBelt)" />
      <path d="M38 231 H182" stroke="#6a6a6a" strokeWidth="1" opacity="0.7" />
      <path d="M38 245 H182" stroke="#8a8a8a" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
      <rect x="94" y="223" width="32" height="32" rx="5" fill="url(#gGold)" />
      <rect x="100" y="229" width="20" height="20" rx="3" fill="#161616" />
      <rect x="103" y="232" width="14" height="14" rx="2" fill="none" stroke="url(#gGold)" strokeWidth="2.2" />
      <path d="M97 226 L108 226" stroke="#fff" strokeWidth="1.6" opacity="0.7" strokeLinecap="round" />

      {/* waving arm */}
      <g className="santa-arm">
        <path d="M52 190 C20 170 10 130 22 100 C28 86 46 90 44 106 C40 130 56 150 70 168 Z" fill="url(#gCoat)" />
        <path d="M22 100 C14 130 24 160 52 190" stroke="#000" strokeOpacity="0.2" strokeWidth="3" fill="none" />
        <circle cx="30" cy="92" r="16" fill="url(#gFur)" />
        <circle cx="30" cy="89" r="11" fill="url(#gGlove)" stroke="#9fabbd" strokeWidth="1.2" />
        <ellipse cx="39" cy="85" rx="3.6" ry="6.4" fill="url(#gGlove)" stroke="#9fabbd" strokeWidth="1" transform="rotate(25 39 85)" />
        <path d="M24 94 l3 -4 M29 96 l3 -4 M34 95 l2 -4" stroke="#9fabbd" strokeWidth="1" strokeLinecap="round" />
      </g>

      {/* judge pose: arm holding the Nice / Naughty clipboard */}
      <g className="arm-clip">
        <path d="M58 188 C30 190 12 170 18 140 C20 130 36 132 36 142 C36 160 52 166 72 170 Z" fill="url(#gCoat)" />
        <g transform="rotate(-6 30 112)">
          <rect x="6" y="80" width="48" height="62" rx="5" fill="#8a5a2b" />
          <rect x="11" y="88" width="38" height="50" rx="2" fill="#fff8ea" />
          <rect x="20" y="76" width="20" height="9" rx="3" fill="#b9b9b9" />
          <path d="M15 100 H45 M15 112 H45 M15 124 H38" stroke="#bbb" strokeWidth="2" />
          <path d="M16 99 l4 4 l7 -8" stroke="#2f7d3a" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M16 119 l7 7 m0 -7 l-7 7" stroke="#d11a2a" strokeWidth="3" strokeLinecap="round" />
        </g>
        <circle cx="26" cy="142" r="12" fill="url(#gFur)" />
        <circle cx="26" cy="139" r="9" fill="url(#gGlove)" stroke="#9fabbd" strokeWidth="1.2" />
      </g>

      {/* office pose: arm holding a coffee mug */}
      <g className="arm-mug">
        <path d="M58 188 C30 190 12 170 18 140 C20 130 36 132 36 142 C36 160 52 166 72 170 Z" fill="url(#gCoat)" />
        <rect x="12" y="104" width="30" height="30" rx="5" fill="#fff" />
        <path d="M42 112 C54 112 54 128 42 128" stroke="#fff" strokeWidth="5" fill="none" />
        <rect x="12" y="104" width="30" height="8" rx="3" fill="#7a4a21" />
        <path className="steam" d="M20 98 C16 90 24 86 20 78 M30 98 C26 90 34 86 30 78" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.7" />
        <circle cx="27" cy="140" r="12" fill="url(#gFur)" />
        <circle cx="27" cy="137" r="9" fill="url(#gGlove)" stroke="#9fabbd" strokeWidth="1.2" />
      </g>

      {/* ears */}
      <ellipse cx="70" cy="114" rx="5.5" ry="9" fill="url(#gSkin)" />
      <ellipse cx="150" cy="114" rx="5.5" ry="9" fill="url(#gSkin)" />
      <path d="M69 108 C66 113 67 118 70 121 M151 108 C154 113 153 118 150 121" stroke="#b9694f" strokeWidth="1.3" fill="none" opacity="0.7" />

      {/* head + face shading */}
      <ellipse cx="110" cy="112" rx="40" ry="43" fill="url(#gSkin)" />
      <ellipse cx="110" cy="112" rx="40" ry="43" fill="url(#gFaceShade)" />
      <circle cx="79" cy="122" r="13" fill="url(#gCheek)" />
      <circle cx="141" cy="122" r="13" fill="url(#gCheek)" />
      {/* crow's feet + under-eye bags */}
      <path d="M72 106 l-6 -2 M72 110 l-6 2 M148 106 l6 -2 M148 110 l6 2" stroke="#9a5a44" strokeWidth="1" opacity="0.45" fill="none" strokeLinecap="round" />
      <ellipse cx="94" cy="113" rx="8" ry="2.4" fill="#b9694f" opacity="0.22" />
      <ellipse cx="126" cy="113" rx="8" ry="2.4" fill="#b9694f" opacity="0.22" />

      {/* soft shadow the beard casts on the coat */}
      <ellipse cx="110" cy="197" rx="40" ry="7" fill="#000" opacity="0.32" filter="url(#fSoft)" />

      {/* beard */}
      <g filter="url(#fWisp)">
        <path
          d="M57 106 C46 150 62 186 92 199 C102 204 118 204 128 199 C158 186 174 150 163 106 C157 128 149 134 140 132 C128 139 92 139 80 132 C71 134 63 128 57 106 Z"
          fill="url(#gBeard)"
        />
      </g>
      <path
        d="M72 140 C66 160 74 180 92 192 M90 142 C88 164 94 184 103 197 M110 143 C110 166 110 184 110 201 M130 142 C132 164 126 184 117 197 M148 140 C154 160 146 180 128 192 M62 124 C58 146 64 164 74 177 M158 124 C162 146 156 164 146 177"
        stroke="#bcc7d6" strokeWidth="1.4" fill="none" opacity="0.85" strokeLinecap="round"
      />
      <path d="M96 150 C94 170 99 186 106 196 M124 150 C126 170 121 186 114 196" stroke="#fff" strokeWidth="2" fill="none" opacity="0.9" strokeLinecap="round" />

      {/* dark pocket of shadow around the mouth */}
      <ellipse cx="110" cy="150" rx="17" ry="8" fill="#7a2a2a" opacity="0.28" filter="url(#fSoft)" />

      {/* mouth: smile when idle, opens and closes while talking */}
      <path className="mouth-flat" d="M100 150 H120" stroke="#6e121c" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <g className="mouth-idle">
        <path d="M98 148 Q110 160 122 148" stroke="#6e121c" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M102 151 Q110 158 118 151 Q110 155 102 151 Z" fill="#d9606a" />
      </g>
      <g className="mouth-talk">
        <ellipse className="mouth-open" cx="110" cy="151" rx="11" ry="7.5" fill="#5a0a14" />
        <rect x="102" y="144.5" width="16" height="3.6" rx="1.4" fill="#fff" />
        <ellipse cx="110" cy="156" rx="6" ry="3" fill="#e46a79" />
      </g>

      {/* moustache */}
      <path
        d="M110 127 C100 120 86 120 76 127 C68 132 65 141 69 147 C72 140 78 138 86 139 C96 141 106 138 110 133 Z"
        fill="url(#gBeard)" stroke="#d3dae5" strokeWidth="0.8"
      />
      <path
        d="M110 127 C120 120 134 120 144 127 C152 132 155 141 151 147 C148 140 142 138 134 139 C124 141 114 138 110 133 Z"
        fill="url(#gBeard)" stroke="#d3dae5" strokeWidth="0.8"
      />
      <path d="M106 129 C98 125 88 126 79 132 M106 133 C97 131 87 134 76 140 M114 129 C122 125 132 126 141 132 M114 133 C123 131 133 134 144 140" stroke="#c3cddb" strokeWidth="1.1" fill="none" strokeLinecap="round" />

      {/* nose */}
      <ellipse cx="110" cy="127.5" rx="7" ry="2" fill="#000" opacity="0.14" />
      <ellipse cx="110" cy="119" rx="9" ry="8" fill="url(#gNose)" />
      <ellipse cx="106.5" cy="115.5" rx="3" ry="2" fill="#fff" opacity="0.5" />

      {/* eyes */}
      <g className="eye">
        <ellipse cx="94" cy="106" rx="7.6" ry="4.7" fill="#fff" stroke="#c9a58f" strokeWidth="0.8" />
        <circle cx="94" cy="106" r="3.8" fill="url(#gIris)" />
        <circle cx="94" cy="106" r="1.8" fill="#0b0b0b" />
        <circle cx="95.4" cy="104.6" r="1.1" fill="#fff" />
        <path d="M86 105.5 Q94 99.6 102 105.5" stroke="#7b4a38" strokeWidth="1.7" fill="none" strokeLinecap="round" />
      </g>
      <g className="eye">
        <ellipse cx="126" cy="106" rx="7.6" ry="4.7" fill="#fff" stroke="#c9a58f" strokeWidth="0.8" />
        <circle cx="126" cy="106" r="3.8" fill="url(#gIris)" />
        <circle cx="126" cy="106" r="1.8" fill="#0b0b0b" />
        <circle cx="127.4" cy="104.6" r="1.1" fill="#fff" />
        <path d="M118 105.5 Q126 99.6 134 105.5" stroke="#7b4a38" strokeWidth="1.7" fill="none" strokeLinecap="round" />
      </g>

      {/* bushy white brows */}
      <g className="brow brow-l">
        <path d="M80 99 Q92 90 106 97" stroke="#cfd6e1" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M80 98 Q92 89 106 96" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M84 95 l-2 -3 M90 92 l-1 -4 M97 92 l0 -4 M103 94 l1 -3" stroke="#e8edf4" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <g className="brow brow-r">
        <path d="M114 97 Q128 90 140 99" stroke="#cfd6e1" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M114 96 Q128 89 140 98" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M136 95 l2 -3 M130 92 l1 -4 M123 92 l0 -4 M117 94 l-1 -3" stroke="#e8edf4" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* accessories that appear with the mood */}
      <g className="acc-glasses" fill="none" stroke="#2a2a2a" strokeWidth="3">
        <circle cx="94" cy="106" r="12" fill="rgba(255,255,255,0.18)" />
        <circle cx="126" cy="106" r="12" fill="rgba(255,255,255,0.18)" />
        <path d="M106 105 H114 M82 103 L72 99 M138 103 L148 99" />
      </g>
      <g className="acc-shades">
        <path d="M78 100 H142 C142 120 126 120 122 112 C118 108 102 108 98 112 C94 120 78 120 78 100 Z" fill="#111" />
        <path d="M84 103 L96 103 M118 103 L130 103" stroke="#6b7bd6" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* hat */}
      <ellipse cx="110" cy="88" rx="48" ry="4" fill="#000" opacity="0.25" filter="url(#fSoft)" />
      <path d="M64 70 C60 30 90 10 118 14 C146 18 166 30 168 52 C168 62 164 68 160 72 C130 62 92 62 64 70 Z" fill="url(#gHat)" />
      <path d="M72 62 C72 38 92 22 116 22" stroke="#ff7a86" strokeWidth="3" fill="none" opacity="0.45" strokeLinecap="round" />
      <path d="M130 30 C146 38 156 52 156 66 M100 40 C108 48 110 58 108 66" stroke="#000" strokeOpacity="0.2" strokeWidth="2" fill="none" />
      <rect x="58" y="62" width="104" height="23" rx="11.5" fill="url(#gFur)" />
      <FurRow x0="64" x1="156" y={63} r={6} />
      <FurRow x0="64" x1="156" y={84} r={6} />
      <path d="M66 74 Q110 80 154 74" stroke="#c3ccd9" strokeWidth="1.2" fill="none" opacity="0.8" />
      <g className="pompom">
        <circle cx="164" cy="52" r="13" fill="url(#gFur)" />
        <circle cx="159" cy="47" r="6" fill="#fff" />
        <circle cx="170" cy="56" r="6" fill="#e6ebf3" />
        <circle cx="164" cy="60" r="5" fill="#fff" />
        <circle cx="157" cy="55" r="5" fill="#f1f4f9" />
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
