import React from 'react';

export const CardArt: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'build-a-samsung':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <defs>
            <radialGradient id="sglow" cx="65%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#0b1936" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="320" height="180" fill="url(#sglow)" />
          {/* Orbit rings */}
          <ellipse cx="165" cy="94" rx="118" ry="38" fill="none" stroke="rgba(147,197,253,0.28)" strokeWidth="1.5" strokeDasharray="5 6" transform="rotate(-12 165 94)" />
          {/* Galaxy Ultra body */}
          <g transform="translate(120 18) rotate(-7 42 72)">
            <rect x="0" y="0" width="84" height="148" rx="10" fill="#1e293b" stroke="#93c5fd" strokeWidth="2.5" />
            <rect x="5" y="5" width="74" height="138" rx="7" fill="#0f172a" />
            {/* Vertical Quad Camera Rings */}
            <circle cx="22" cy="24" r="9.5" fill="#020617" stroke="#cbd5e1" strokeWidth="2.2" />
            <circle cx="22" cy="24" r="4.5" fill="#1d4ed8" />
            <circle cx="22" cy="48" r="9.5" fill="#020617" stroke="#cbd5e1" strokeWidth="2.2" />
            <circle cx="22" cy="48" r="4.5" fill="#0ea5e9" />
            <circle cx="22" cy="72" r="9.5" fill="#020617" stroke="#cbd5e1" strokeWidth="2.2" />
            <circle cx="22" cy="72" r="4" fill="#6366f1" />
            <rect x="39" y="18" width="11" height="11" rx="3" fill="#020617" stroke="#94a3b8" strokeWidth="1.5" />
            <circle cx="44.5" cy="39" r="3.5" fill="#fef08a" />
            <text x="42" y="122" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontWeight="700" letterSpacing="2">GALAXY</text>
          </g>
          {/* Floating S Pen */}
          <g transform="translate(218 42) rotate(18)">
            <rect x="0" y="0" width="10" height="92" rx="5" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.2" />
            <polygon points="1,92 9,92 5,104" fill="#f8fafc" />
            <rect x="1.5" y="-5" width="7" height="8" rx="2" fill="#e2e8f0" />
          </g>
          {/* Sparkles / AI stars */}
          <path d="M74 44 L78 56 L90 60 L78 64 L74 76 L70 64 L58 60 L70 56 Z" fill="#fef08a" />
          <path d="M262 34 L264 41 L271 43 L264 45 L262 52 L260 45 L253 43 L260 41 Z" fill="#93c5fd" />
          <rect x="44" y="114" width="60" height="22" rx="11" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.35)" />
          <text x="74" y="128" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">100× ZOOM</text>
        </svg>
      );

    case 'infinite-craft':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <g transform="translate(46 42)">
            <rect width="74" height="36" rx="12" fill="#fff" stroke="#111827" strokeWidth="2" />
            <text x="37" y="23" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">💧 Water</text>
          </g>
          <text x="148" y="68" textAnchor="middle" fontSize="22" fontWeight="800" fill="#92400e">+</text>
          <g transform="translate(174 42)">
            <rect width="74" height="36" rx="12" fill="#fff" stroke="#111827" strokeWidth="2" />
            <text x="37" y="23" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">🔥 Fire</text>
          </g>
          <path d="M160 88 L160 108" stroke="#92400e" strokeWidth="3" strokeDasharray="4 4" />
          <g transform="translate(106 112)">
            <rect width="108" height="40" rx="14" fill="#111827" />
            <text x="54" y="26" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fef08a">💨 Steam</text>
          </g>
          <circle cx="38" cy="138" r="7" fill="#fff" opacity="0.7" />
          <circle cx="276" cy="126" r="10" fill="#fff" opacity="0.6" />
        </svg>
      );

    case 'password-game':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <rect x="34" y="34" width="252" height="52" rx="12" fill="#fff" stroke="#0e7490" strokeWidth="2.5" />
          <text x="52" y="66" fontFamily="monospace" fontSize="16" fontWeight="700" fill="#111827">X•V•9•🥚•🔥</text>
          <rect x="44" y="102" width="232" height="46" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="2" />
          <text x="58" y="122" fontSize="11" fontWeight="700" fill="#b91c1c">Rule 14: Digits must sum to 25</text>
          <text x="58" y="138" fontSize="10.5" fontWeight="600" fill="#7f1d1d">Currently: 9 — Feed Paul! 🐛</text>
          <circle cx="270" cy="40" r="15" fill="#dc2626" />
          <text x="270" y="45" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">!</text>
        </svg>
      );

    case 'spend-money':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <rect x="42" y="54" width="236" height="68" rx="14" fill="#064e3b" stroke="#6ee7b7" strokeWidth="2.5" />
          <text x="160" y="99" textAnchor="middle" fontFamily="monospace" fontSize="27" fontWeight="800" fill="#ecfdf5">$100,000,000</text>
          <g transform="translate(52 20) rotate(-12)">
            <rect width="58" height="28" rx="5" fill="#a7f3d0" stroke="#047857" strokeWidth="1.8" />
            <text x="29" y="19" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">$</text>
          </g>
          <g transform="translate(216 126) rotate(10)">
            <rect width="58" height="28" rx="5" fill="#a7f3d0" stroke="#047857" strokeWidth="1.8" />
            <text x="29" y="19" textAnchor="middle" fontSize="12" fontWeight="800" fill="#065f46">$$$</text>
          </g>
          <text x="76" y="154" fontSize="22">🛥️</text>
          <text x="148" y="156" fontSize="22">🏰</text>
        </svg>
      );

    case 'perfect-circle':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <circle cx="160" cy="90" r="62" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" strokeDasharray="6 6" />
          <path d="M160 28 C197 26,225 56,221 91 C219 128,191 154,158 152 C123 151,96 121,100 88 C102 52,126 30,160 28" fill="none" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
          <circle cx="160" cy="90" r="4" fill="#fff" />
          <text x="160" y="96" textAnchor="middle" fontFamily="monospace" fontSize="20" fontWeight="800" fill="#ecfdf5" dy="-2">97.4%</text>
        </svg>
      );

    case 'phone-drop-test':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          {/* Motion lines */}
          <line x1="145" y1="18" x2="145" y2="56" stroke="rgba(255,255,255,0.45)" strokeWidth="3" strokeDasharray="6 5" />
          <line x1="175" y1="12" x2="175" y2="52" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" strokeDasharray="6 5" />
          {/* Falling phone */}
          <g transform="translate(132 42) rotate(22 28 45)">
            <rect width="56" height="90" rx="8" fill="#0f172a" stroke="#fb923c" strokeWidth="2.5" />
            <path d="M12 18 L28 44 L18 68 M28 44 L48 34 M28 44 L44 66" stroke="#fde68a" strokeWidth="1.8" fill="none" />
          </g>
          {/* Ground impact */}
          <rect x="0" y="148" width="320" height="32" fill="#292524" />
          <path d="M110 148 L128 128 L142 144 L160 122 L176 144 L192 128 L212 148" fill="none" stroke="#fdba74" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'trolley-problems':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <path d="M0 112 L120 112 Q170 112 200 72 L320 72" fill="none" stroke="#450a0a" strokeWidth="6" />
          <path d="M120 112 L320 132" fill="none" stroke="#7f1d1d" strokeWidth="5" />
          {/* Trolley */}
          <g transform="translate(36 68)">
            <rect width="68" height="38" rx="7" fill="#dc2626" stroke="#450a0a" strokeWidth="2.5" />
            <rect x="8" y="8" width="14" height="12" rx="2" fill="#fef2f2" />
            <rect x="27" y="8" width="14" height="12" rx="2" fill="#fef2f2" />
            <rect x="46" y="8" width="14" height="12" rx="2" fill="#fef2f2" />
            <circle cx="16" cy="40" r="6" fill="#1f2937" />
            <circle cx="52" cy="40" r="6" fill="#1f2937" />
          </g>
          {/* Stick figs */}
          <text x="234" y="64" fontSize="22">🧍</text>
          <text x="232" y="150" fontSize="20">🧍🧍🧍</text>
        </svg>
      );

    case 'stimulation-clicker':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <rect x="24" y="20" width="70" height="30" rx="8" fill="#111827" />
          <text x="59" y="39" textAnchor="middle" fontSize="11" fontWeight="800" fill="#22d3ee">DVD</text>
          <rect x="218" y="18" width="78" height="24" rx="12" fill="#ef4444" />
          <text x="257" y="34" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">BREAKING</text>
          <circle cx="160" cy="96" r="46" fill="#ec4899" stroke="#111827" strokeWidth="4" />
          <text x="160" y="102" textAnchor="middle" fontSize="15" fontWeight="900" fill="#fff">CLICK!</text>
          <text x="54" y="144" fontSize="24">✨</text>
          <text x="248" y="148" fontSize="26">🔔</text>
          <text x="116" y="42" fontSize="18">📈</text>
        </svg>
      );

    case 'not-a-robot':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <rect x="44" y="48" width="232" height="84" rx="12" fill="#fff" stroke="#93c5fd" strokeWidth="2.5" />
          <rect x="68" y="72" width="36" height="36" rx="6" fill="#fff" stroke="#2563eb" strokeWidth="3" />
          <path d="M76 90 L84 98 L98 80" stroke="#2563eb" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="120" y="96" fontSize="17" fontWeight="700" fill="#1e293b">I'm not a robot</text>
          <text x="248" y="88" fontSize="22">🤖</text>
          <text x="248" y="114" fontSize="9" fontWeight="700" fill="#64748b" textAnchor="middle">MAYBE?</text>
        </svg>
      );

    case 'falling-sand':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          {/* Sand pile */}
          <path d="M0 180 L0 120 Q80 95 160 135 Q240 165 320 110 L320 180 Z" fill="#f59e0b" />
          <path d="M100 180 Q180 120 270 180 Z" fill="#fbbf24" />
          {/* Lava stream */}
          <path d="M150 20 Q162 60 148 110 Q168 128 176 155" stroke="#ef4444" strokeWidth="14" strokeLinecap="round" fill="none" />
          <path d="M150 20 Q162 60 148 110" stroke="#fde047" strokeWidth="5" strokeLinecap="round" fill="none" />
          {/* Water pool */}
          <rect x="18" y="142" width="90" height="38" fill="#38bdf8" opacity="0.85" />
          {/* Particles */}
          <circle cx="88" cy="44" r="5" fill="#fbbf24" />
          <circle cx="102" cy="64" r="4" fill="#fbbf24" />
          <circle cx="242" cy="52" r="6" fill="#4ade80" />
          <circle cx="256" cy="70" r="5" fill="#4ade80" />
        </svg>
      );

    case 'asteroid-launcher':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <circle cx="220" cy="210" r="140" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="2.5" />
          <path d="M135 120 Q175 110 215 135 Q245 148 265 180 L110 180 Z" fill="#16a34a" opacity="0.8" />
          {/* Fireball */}
          <path d="M40 12 L138 92" stroke="#f97316" strokeWidth="26" strokeLinecap="round" opacity="0.7" />
          <path d="M62 30 L138 92" stroke="#fde047" strokeWidth="10" strokeLinecap="round" />
          <circle cx="142" cy="95" r="16" fill="#78716c" stroke="#fed7aa" strokeWidth="3" />
          <circle cx="142" cy="95" r="30" fill="none" stroke="#ef4444" strokeWidth="2" opacity="0.6" />
        </svg>
      );

    case 'deep-sea':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <path d="M0 30 Q40 18 80 30 T160 30 T240 30 T320 30" fill="none" stroke="#e0f2fe" strokeWidth="3" />
          <text x="58" y="68" fontSize="26">🐠</text>
          <text x="218" y="96" fontSize="30">🐋</text>
          <text x="118" y="138" fontSize="28">🦑</text>
          <text x="246" y="156" fontSize="18">🪼</text>
          <line x1="20" y1="26" x2="20" y2="162" stroke="#bae6fd" strokeWidth="2" strokeDasharray="4 4" />
          <text x="28" y="160" fontFamily="monospace" fontSize="11" fill="#93c5fd">10,928m</text>
        </svg>
      );

    case 'space-elevator':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <line x1="160" y1="0" x2="160" y2="180" stroke="#e0f2fe" strokeWidth="5" />
          <rect x="136" y="72" width="48" height="34" rx="7" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="144" y="80" width="32" height="14" rx="3" fill="#38bdf8" />
          <circle cx="62" cy="40" r="2.5" fill="#fff" />
          <circle cx="256" cy="30" r="2" fill="#fff" />
          <circle cx="222" cy="68" r="2.5" fill="#fff" />
          <text x="54" y="128" fontSize="28">☁️</text>
          <text x="234" y="142" fontSize="24">🛰️</text>
          <text x="72" y="54" fontSize="20">🚀</text>
        </svg>
      );

    case 'size-of-space':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <circle cx="52" cy="120" r="8" fill="#60a5fa" />
          <circle cx="96" cy="108" r="18" fill="#f59e0b" />
          <ellipse cx="164" cy="96" rx="46" ry="12" fill="none" stroke="#fde68a" strokeWidth="4" transform="rotate(-18 164 96)" />
          <circle cx="164" cy="96" r="26" fill="#d97706" />
          <circle cx="268" cy="74" r="56" fill="#fb7185" opacity="0.85" />
          <circle cx="268" cy="74" r="66" fill="#fda4af" opacity="0.22" />
          <circle cx="30" cy="36" r="2" fill="#fff" />
          <circle cx="122" cy="28" r="2" fill="#fff" />
        </svg>
      );

    case 'size-of-life':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <circle cx="60" cy="110" r="18" fill="#065f46" opacity="0.25" stroke="#065f46" strokeWidth="2" />
          <text x="60" y="116" textAnchor="middle" fontSize="20">🦠</text>
          <text x="122" y="118" fontSize="26">🐜</text>
          <text x="180" y="116" fontSize="40">🧍</text>
          <text x="236" y="110" fontSize="58">🐋</text>
          <line x1="28" y1="146" x2="292" y2="146" stroke="#064e3b" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'universe-forecast':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <circle cx="160" cy="90" r="32" fill="#000" stroke="#c084fc" strokeWidth="4" />
          <ellipse cx="160" cy="90" rx="76" ry="18" fill="none" stroke="#f0abfc" strokeWidth="3" opacity="0.7" transform="rotate(-14 160 90)" />
          <text x="160" y="156" textAnchor="middle" fontFamily="monospace" fontSize="13" fontWeight="700" fill="#e9d5ff">10¹⁰⁰ YEARS →</text>
          <circle cx="48" cy="42" r="2" fill="#fff" />
          <circle cx="272" cy="36" r="2.5" fill="#fde047" />
        </svg>
      );

    case 'auction-game':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <rect x="64" y="26" width="112" height="122" rx="6" fill="#fef3c7" stroke="#fde68a" strokeWidth="5" />
          <circle cx="118" cy="72" r="24" fill="#ea580c" />
          <polygon points="84,126 118,86 154,126" fill="#1d4ed8" />
          <g transform="translate(198 62) rotate(-25)">
            <rect x="0" y="10" width="70" height="14" rx="5" fill="#fde68a" />
            <rect x="46" y="-8" width="22" height="50" rx="6" fill="#fef3c7" stroke="#78350f" strokeWidth="2" />
          </g>
          <text x="236" y="142" textAnchor="middle" fontFamily="monospace" fontSize="16" fontWeight="800" fill="#fde68a">SOLD!</text>
        </svg>
      );

    case 'draw-logos':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <rect x="48" y="26" width="224" height="128" rx="14" fill="#fff" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="6 4" />
          <path d="M110 112 C110 52, 210 52, 210 112 C185 128, 135 128, 110 112 Z" fill="none" stroke="#1d4ed8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <text x="160" y="96" textAnchor="middle" fontSize="17" fontWeight="800" fill="#1e293b">?</text>
        </svg>
      );

    case 'internet-artifacts':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <rect x="48" y="28" width="224" height="124" rx="10" fill="#e5e7eb" stroke="#111827" strokeWidth="3" />
          <rect x="52" y="32" width="216" height="22" rx="6" fill="#1e3a8a" />
          <text x="64" y="47" fontFamily="monospace" fontSize="11" fontWeight="700" fill="#fff">dialup_1998.exe</text>
          <text x="160" y="102" textAnchor="middle" fontFamily="monospace" fontSize="16" fontWeight="800" fill="#0f172a">56.6 kbps</text>
          <text x="160" y="128" textAnchor="middle" fontFamily="monospace" fontSize="11" fill="#059669">Connecting... 🔊</text>
        </svg>
      );

    case 'street-view-wonders':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <rect x="34" y="22" width="252" height="136" rx="14" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
          <path d="M34 114 Q110 72 180 114 T286 96 L286 158 L34 158 Z" fill="#f59e0b" />
          <circle cx="160" cy="72" r="22" fill="#ef4444" stroke="#fff" strokeWidth="4" />
          <circle cx="160" cy="72" r="8" fill="#fff" />
          <path d="M148 86 L160 116 L172 86 Z" fill="#ef4444" />
        </svg>
      );

    case 'earth-reviews':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <text x="86" y="114" textAnchor="middle" fontSize="66">🌍</text>
          <rect x="140" y="46" width="148" height="86" rx="14" fill="#fff" stroke="#0369a1" strokeWidth="2.5" />
          <text x="156" y="72" fontSize="15">⭐⭐⭐⭐☆</text>
          <text x="156" y="96" fontSize="11.5" fontWeight="700" fill="#0f172a">"Nice oceans, weird</text>
          <text x="156" y="112" fontSize="11.5" fontWeight="700" fill="#0f172a">Wi-Fi & mosquitoes."</text>
        </svg>
      );

    case 'life-stats':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <path d="M32 104 L94 104 L118 52 L144 134 L172 68 L194 104 L288 104" fill="none" stroke="#e11d48" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="160" y="40" textAnchor="middle" fontFamily="monospace" fontSize="18" fontWeight="800" fill="#881337">1,042,884,119 ♥</text>
          <text x="160" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9f1239">HEARTBEATS & COUNTING</text>
        </svg>
      );

    case 'life-checklist':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <rect x="52" y="24" width="216" height="132" rx="14" fill="#fff" stroke="#16a34a" strokeWidth="2.5" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(76 ${48 + i * 34})`}>
              <rect width="20" height="20" rx="5" fill={i < 2 ? '#16a34a' : '#fff'} stroke="#16a34a" strokeWidth="2.2" />
              {i < 2 && <path d="M4 10 L8 14 L16 6" stroke="#fff" strokeWidth="2.8" fill="none" strokeLinecap="round" />}
              <rect x="32" y="4" width={120 - i * 18} height="12" rx="6" fill={i < 2 ? '#bbf7d0' : '#e2e8f0'} />
            </g>
          ))}
        </svg>
      );

    case 'dark-patterns':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <rect x="38" y="34" width="244" height="112" rx="14" fill="#27272a" stroke="#facc15" strokeWidth="2.5" />
          <text x="160" y="70" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">Cancel Free Trial?</text>
          <rect x="64" y="88" width="128" height="36" rx="8" fill="#22c55e" />
          <text x="128" y="110" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#052e16">KEEP PAYING!</text>
          <text x="234" y="110" textAnchor="middle" fontSize="7.5" fill="#71717a">no, i hate savings</text>
        </svg>
      );

    case 'printing-money':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={72 + i * 24} y={32 + (i % 2) * 14} width="96" height="48" rx="7" fill="#dcfce7" stroke="#14532d" strokeWidth="2.2" transform={`rotate(${-14 + i * 8} ${120 + i * 16} 64)`} />
          ))}
          <text x="160" y="148" textAnchor="middle" fontFamily="monospace" fontSize="22" fontWeight="800" fill="#fef08a">+$42,800/sec</text>
        </svg>
      );

    case 'who-was-alive':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <rect x="44" y="42" width="132" height="22" rx="11" fill="#7c3aed" />
          <text x="58" y="57" fontSize="10.5" fontWeight="700" fill="#fff">Da Vinci</text>
          <rect x="116" y="78" width="128" height="22" rx="11" fill="#2563eb" />
          <text x="130" y="93" fontSize="10.5" fontWeight="700" fill="#fff">Shakespeare</text>
          <rect x="150" y="114" width="122" height="22" rx="11" fill="#db2777" />
          <text x="164" y="129" fontSize="10.5" fontWeight="700" fill="#fff">Galileo</text>
          <line x1="168" y1="20" x2="168" y2="160" stroke="#ef4444" strokeWidth="3" strokeDasharray="5 4" />
        </svg>
      );

    case 'ambient-chaos':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          {[56, 98, 140, 182, 224, 266].map((x, idx) => {
            const h = [46, 92, 64, 108, 52, 82][idx];
            return (
              <g key={x}>
                <rect x={x - 10} y={144 - h} width="20" height={h} rx="10" fill="rgba(153,246,228,0.85)" />
                <circle cx={x} cy={144 - h} r="8" fill="#fff" />
              </g>
            );
          })}
        </svg>
      );

    case 'constellation-draw':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <polyline points="62,126 118,64 176,94 232,48 262,118" fill="none" stroke="#93c5fd" strokeWidth="2.5" strokeDasharray="4 4" />
          {[[62, 126], [118, 64], [176, 94], [232, 48], [262, 118]].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="10" fill="#fde047" opacity="0.25" />
              <circle cx={cx} cy={cy} r="4.5" fill="#fef08a" />
            </g>
          ))}
        </svg>
      );

    case 'paper-fold':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <rect x="64" y="102" width="192" height="14" rx="4" fill="#fff" stroke="#1e3a8a" strokeWidth="2" />
          <rect x="64" y="88" width="192" height="14" rx="4" fill="#f8fafc" stroke="#1e3a8a" strokeWidth="2" />
          <rect x="64" y="74" width="192" height="14" rx="4" fill="#e2e8f0" stroke="#1e3a8a" strokeWidth="2" />
          <circle cx="242" cy="36" r="18" fill="#fde047" stroke="#f59e0b" strokeWidth="2" />
          <path d="M160 72 L222 42" stroke="#1e3a8a" strokeWidth="2.5" strokeDasharray="4 4" />
          <text x="160" y="148" textAnchor="middle" fontFamily="monospace" fontSize="14" fontWeight="800" fill="#1e3a8a">42 FOLDS → MOON</text>
        </svg>
      );

    case 'days-since':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <rect x="34" y="24" width="252" height="132" rx="12" fill="#fff" stroke="#78350f" strokeWidth="4" />
          <rect x="122" y="42" width="76" height="68" rx="8" fill="#111827" />
          <text x="160" y="92" textAnchor="middle" fontFamily="monospace" fontSize="48" fontWeight="800" fill="#fef08a">0</text>
          <text x="160" y="136" textAnchor="middle" fontSize="12" fontWeight="900" fill="#78350f" letterSpacing="1.5">DAYS SINCE INCIDENT</text>
        </svg>
      );

    case 'sell-stocks':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <polyline points="24,132 76,104 114,124 166,54 214,82 252,38 296,68" fill="none" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="208" y="114" width="84" height="36" rx="8" fill="#ef4444" />
          <text x="250" y="137" textAnchor="middle" fontSize="14" fontWeight="900" fill="#fff">SELL!</text>
        </svg>
      );

    case 'ringtone-composer':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          {[0, 1, 2, 3, 4, 5].map((c) =>
            [0, 1, 2, 3].map((r) => {
              const on = (c + r) % 3 === 0 || (c === 2 && r === 1) || (c === 4 && r === 2);
              return (
                <rect key={`${c}-${r}`} x={42 + c * 40} y={32 + r * 30} width="32" height="22" rx="6" fill={on ? '#f472b6' : 'rgba(255,255,255,0.16)'} />
              );
            })
          )}
        </svg>
      );

    case 'emoji-orchestra':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <path d="M40 120 Q120 156 196 102" fill="none" stroke="#c2410c" strokeWidth="7" strokeLinecap="round" />
          <path d="M180 144 Q240 144 282 96" fill="none" stroke="#9d174d" strokeWidth="7" strokeLinecap="round" />
          <text x="72" y="84" fontSize="34">🎵</text>
          <text x="150" y="76" fontSize="32">🐸</text>
          <text x="234" y="114" fontSize="28">🔔</text>
        </svg>
      );

    case 'one-button-escape':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <ellipse cx="160" cy="116" rx="74" ry="26" fill="#450a0a" />
          <rect x="86" y="72" width="148" height="44" rx="22" fill="#991b1b" />
          <ellipse cx="160" cy="72" rx="74" ry="26" fill="#ef4444" stroke="#fecaca" strokeWidth="3" />
          <text x="160" y="77" textAnchor="middle" fontSize="14" fontWeight="900" fill="#fff">DON&apos;T PRESS</text>
        </svg>
      );

    case 'life-in-pixels':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          {Array.from({ length: 7 }).map((_, r) =>
            Array.from({ length: 18 }).map((__, c) => {
              const i = r * 18 + c;
              const fill = i < 32 ? '#38bdf8' : i < 46 ? '#facc15' : i < 62 ? '#f472b6' : 'rgba(255,255,255,0.18)';
              return <rect key={i} x={34 + c * 14} y={32 + r * 16} width="10" height="10" rx="3" fill={fill} />;
            })
          )}
        </svg>
      );

    case 'reflex-arena':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full">
          <circle cx="160" cy="90" r="54" fill="none" stroke="#bae6fd" strokeWidth="3" strokeDasharray="8 6" />
          <circle cx="160" cy="90" r="24" fill="#22c55e" stroke="#fff" strokeWidth="4" />
          <text x="160" y="96" textAnchor="middle" fontFamily="monospace" fontSize="13" fontWeight="900" fill="#fff">184ms</text>
          <text x="58" y="48" fontSize="22">⚡</text>
          <text x="242" y="140" fontSize="22">🎯</text>
        </svg>
      );

    default:
      return null;
  }
};
