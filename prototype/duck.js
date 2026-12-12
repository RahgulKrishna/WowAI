// BYTE the AI duck: the teacher who reads every screen aloud.
// duckSvg(size) returns the character; add class "talking", "happy", "oops" or "dance" to the .duck element.
window.duckSvg = function (size, cls) {
  return `
<svg class="duck ${cls || ''}" width="${size}" height="${size * 230 / 220}" viewBox="0 0 220 230" role="img" aria-label="BYTE the duck">
  <defs>
    <radialGradient id="dBody" cx="40%" cy="30%" r="75%"><stop offset="0" stop-color="#FFE873"/><stop offset=".65" stop-color="#FFD23F"/><stop offset="1" stop-color="#F4B400"/></radialGradient>
    <radialGradient id="dHead" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="#FFEE8C"/><stop offset=".6" stop-color="#FFD647"/><stop offset="1" stop-color="#F2B100"/></radialGradient>
    <linearGradient id="dBeak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFA45C"/><stop offset="1" stop-color="#FF7A2E"/></linearGradient>
    <radialGradient id="dCup" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#A48CFF"/><stop offset="1" stop-color="#5B3FE0"/></radialGradient>
  </defs>
  <ellipse class="d-shadow" cx="110" cy="220" rx="60" ry="8" fill="rgba(43,33,24,.16)"/>
  <g class="d-bob">
    <path d="M86 196c-16 8-14 17 2 17h24c5 0 6-6 0-9z" fill="#FF8A3D" stroke="#2B2118" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M134 196c16 8 14 17-2 17h-24c-5 0-6-6 0-9z" fill="#FF8A3D" stroke="#2B2118" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M42 152c0-40 32-58 68-58s70 16 70 58c0 36-30 52-70 52s-68-16-68-52z" fill="url(#dBody)" stroke="#2B2118" stroke-width="5"/>
    <ellipse cx="110" cy="164" rx="42" ry="30" fill="#FFF1A8" opacity=".85"/>
    <g class="wingL"><path d="M50 138c-22 2-26 34 0 40 12-6 15-30 0-40z" fill="#F7BE12" stroke="#2B2118" stroke-width="4.5" stroke-linejoin="round"/></g>
    <g class="wingR"><path d="M170 138c22 2 26 34 0 40-12-6-15-30 0-40z" fill="#F7BE12" stroke="#2B2118" stroke-width="4.5" stroke-linejoin="round"/></g>
    <g class="d-head">
      <path d="M103 30c-9-18 9-24 10-8 4-15 22-10 11 8" fill="#FFD647" stroke="#2B2118" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="110" cy="84" r="58" fill="url(#dHead)" stroke="#2B2118" stroke-width="5"/>
      <path d="M53 84C53 6 167 6 167 84" fill="none" stroke="#2B2118" stroke-width="13" stroke-linecap="round"/>
      <path d="M53 84C53 6 167 6 167 84" fill="none" stroke="#7B5CFF" stroke-width="7" stroke-linecap="round"/>
      <rect class="cup" x="42" y="68" width="22" height="38" rx="11" fill="url(#dCup)" stroke="#2B2118" stroke-width="4"/>
      <rect class="cup" x="156" y="68" width="22" height="38" rx="11" fill="url(#dCup)" stroke="#2B2118" stroke-width="4"/>
      <g class="eyes">
        <ellipse cx="89" cy="78" rx="15" ry="18" fill="#FFFFFF" stroke="#2B2118" stroke-width="4"/>
        <ellipse cx="131" cy="78" rx="15" ry="18" fill="#FFFFFF" stroke="#2B2118" stroke-width="4"/>
        <circle class="pupil" cx="92" cy="82" r="9.5" fill="#2B2118"/>
        <circle class="pupil" cx="128" cy="82" r="9.5" fill="#2B2118"/>
        <circle cx="95.5" cy="77.5" r="3.6" fill="#FFFFFF"/><circle cx="131.5" cy="77.5" r="3.6" fill="#FFFFFF"/>
        <circle cx="89" cy="86" r="1.8" fill="#FFFFFF"/><circle cx="125" cy="86" r="1.8" fill="#FFFFFF"/>
      </g>
      <ellipse cx="72" cy="104" rx="10" ry="6.5" fill="#FF8FA3" opacity=".75"/>
      <ellipse cx="148" cy="104" rx="10" ry="6.5" fill="#FF8FA3" opacity=".75"/>
      <ellipse cx="110" cy="114" rx="15" ry="9" fill="#7A2E1E"/>
      <ellipse cx="110" cy="119" rx="8" ry="4" fill="#FF6F7D"/>
      <g class="jaw"><path d="M90 109q20 22 40 0q-20 6-40 0z" fill="#E8692A" stroke="#2B2118" stroke-width="4" stroke-linejoin="round"/></g>
      <path d="M84 104q26-18 52 0q-10 11-26 11t-26-11z" fill="url(#dBeak)" stroke="#2B2118" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M96 100q8-5 16-4" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    </g>
  </g>
</svg>`;
};
