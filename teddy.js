// Returns the full inline animated teddy SVG string
function getTeddySVG(size = 90) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">
  <style>
    .teddy-root { animation: teddyBob 2s ease-in-out infinite; transform-origin: 50px 60px; }
    @keyframes teddyBob { 0%,100%{transform:rotate(-4deg) scale(1)} 50%{transform:rotate(4deg) scale(1.06)} }
    .ear-l { animation: earWigL 2s ease-in-out infinite; transform-origin: 28px 22px; }
    .ear-r { animation: earWigR 2s ease-in-out infinite; transform-origin: 72px 22px; }
    @keyframes earWigL { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(-12deg)} }
    @keyframes earWigR { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(12deg)} }
    .eye-l, .eye-r { animation: blink 4s ease-in-out infinite; transform-box:fill-box; transform-origin:50% 50%; }
    @keyframes blink { 0%,90%,100%{transform:scaleY(1)} 95%{transform:scaleY(0.1)} }
    .arm-l { animation: armWaveL 2s ease-in-out infinite; transform-origin: 22px 55px; }
    .arm-r { animation: armWaveR 2s ease-in-out infinite; transform-origin: 78px 55px; }
    @keyframes armWaveL { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(20deg)} }
    @keyframes armWaveR { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(-20deg)} }
    .heart { animation: heartbeat 1.2s ease-in-out infinite; transform-origin: 50px 60px; }
    @keyframes heartbeat { 0%,100%{transform:scale(1)} 50%{transform:scale(1.25)} }
  </style>
  <g class="teddy-root">
    <!-- Ears -->
    <circle class="ear-l" cx="28" cy="22" r="13" fill="#c8916a"/>
    <circle class="ear-r" cx="72" cy="22" r="13" fill="#c8916a"/>
    <circle cx="28" cy="22" r="8" fill="#e8b494"/>
    <circle cx="72" cy="22" r="8" fill="#e8b494"/>
    <!-- Head -->
    <ellipse cx="50" cy="38" rx="28" ry="26" fill="#d4a574"/>
    <!-- Face highlight -->
    <ellipse cx="44" cy="32" rx="8" ry="6" fill="#e8c4a0" opacity="0.5"/>
    <!-- Eyes -->
    <ellipse class="eye-l" cx="40" cy="36" rx="4.5" ry="4.5" fill="#2d1a0e"/>
    <ellipse class="eye-r" cx="60" cy="36" rx="4.5" ry="4.5" fill="#2d1a0e"/>
    <circle cx="41.5" cy="34.5" r="1.5" fill="white"/>
    <circle cx="61.5" cy="34.5" r="1.5" fill="white"/>
    <!-- Snout -->
    <ellipse cx="50" cy="46" rx="11" ry="8" fill="#e8c4a0"/>
    <ellipse cx="50" cy="43" rx="4" ry="3" fill="#2d1a0e"/>
    <!-- Smile -->
    <path d="M44 49 Q50 56 56 49" stroke="#7a4a2a" stroke-width="2" fill="none" stroke-linecap="round"/>
    <!-- Cheeks -->
    <circle cx="34" cy="44" r="6" fill="#ffb3c6" opacity="0.6"/>
    <circle cx="66" cy="44" r="6" fill="#ffb3c6" opacity="0.6"/>
    <!-- Body -->
    <ellipse cx="50" cy="72" rx="24" ry="22" fill="#d4a574"/>
    <!-- Belly -->
    <ellipse cx="50" cy="73" rx="14" ry="13" fill="#e8c4a0"/>
    <!-- Arms -->
    <ellipse class="arm-l" cx="22" cy="63" rx="9" ry="14" fill="#c8916a" transform="rotate(-20,22,63)"/>
    <ellipse class="arm-r" cx="78" cy="63" rx="9" ry="14" fill="#c8916a" transform="rotate(20,78,63)"/>
    <!-- Legs -->
    <ellipse cx="38" cy="90" rx="10" ry="8" fill="#c8916a"/>
    <ellipse cx="62" cy="90" rx="10" ry="8" fill="#c8916a"/>
    <!-- Heart on belly -->
    <g class="heart">
      <path d="M50 68 C50 68 44 62 44 58 C44 55 47 53 50 56 C53 53 56 55 56 58 C56 62 50 68 50 68Z" fill="#ff4e8c" opacity="0.9"/>
    </g>
    <!-- Bow tie -->
    <path d="M42 53 L50 57 L58 53 L50 57Z" fill="#ff85b3"/>
    <path d="M42 53 L46 55 L42 57Z" fill="#ff4e8c"/>
    <path d="M58 53 L54 55 L58 57Z" fill="#ff4e8c"/>
    <circle cx="50" cy="55" r="2.5" fill="#ffb3d1"/>
  </g>
</svg>`;
}
