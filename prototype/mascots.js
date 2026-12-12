// Teacher animals for BYTE. Every one uses the same rig as the duck (d-bob, d-head, eyes, jaw, wingL, wingR),
// so duck.css animates them all: talking, happy, oops, dance, blink.
(function () {
  const O = '#2B2118';
  const phones = (p) => `
      <path d="M53 84C53 6 167 6 167 84" fill="none" stroke="${O}" stroke-width="13" stroke-linecap="round"/>
      <path d="M53 84C53 6 167 6 167 84" fill="none" stroke="#7B5CFF" stroke-width="7" stroke-linecap="round"/>
      <rect class="cup" x="42" y="68" width="22" height="38" rx="11" fill="url(#${p}Cup)" stroke="${O}" stroke-width="4"/>
      <rect class="cup" x="156" y="68" width="22" height="38" rx="11" fill="url(#${p}Cup)" stroke="${O}" stroke-width="4"/>`;
  const cupGrad = (p) => `<radialGradient id="${p}Cup" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#A48CFF"/><stop offset="1" stop-color="#5B3FE0"/></radialGradient>`;
  const radial = (id, a, b, c) => `<radialGradient id="${id}" cx="38%" cy="30%" r="78%"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
  const shell = (size, cls, name, defs, inner) => `
<svg class="duck ${cls || ''}" width="${size}" height="${size * 230 / 220}" viewBox="0 0 220 230" role="img" aria-label="BYTE the ${name}">
  <defs>${defs}</defs>
  <ellipse cx="110" cy="220" rx="60" ry="8" fill="rgba(43,33,24,.16)"/>
  <g class="d-bob">${inner}</g>
</svg>`;
  const cheeks = `<ellipse cx="70" cy="104" rx="10" ry="6.5" fill="#FF8FA3" opacity=".7"/><ellipse cx="150" cy="104" rx="10" ry="6.5" fill="#FF8FA3" opacity=".7"/>`;

  function panda(size, cls) {
    const ink = '#2D2A35';
    return shell(size, cls, 'panda', cupGrad('pa') + radial('paW', '#FFFFFF', '#F6F4FA', '#DEDAE6'), `
    <ellipse cx="86" cy="205" rx="19" ry="11" fill="${ink}" stroke="${O}" stroke-width="4"/>
    <ellipse cx="134" cy="205" rx="19" ry="11" fill="${ink}" stroke="${O}" stroke-width="4"/>
    <path d="M42 152c0-40 32-58 68-58s70 16 70 58c0 36-30 52-70 52s-68-16-68-52z" fill="url(#paW)" stroke="${O}" stroke-width="5"/>
    <path d="M62 112q48 22 96 0l4 22q-52 22-104 0z" fill="${ink}" opacity=".95"/>
    <g class="wingL"><path d="M54 128c-24 4-28 40-4 46 14-4 18-32 4-46z" fill="${ink}" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/></g>
    <g class="wingR"><path d="M166 128c24 4 28 40 4 46-14-4-18-32-4-46z" fill="${ink}" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/></g>
    <g class="d-head">
      <circle cx="62" cy="40" r="21" fill="${ink}" stroke="${O}" stroke-width="4.5"/><circle cx="62" cy="40" r="9" fill="#5C5668"/>
      <circle cx="158" cy="40" r="21" fill="${ink}" stroke="${O}" stroke-width="4.5"/><circle cx="158" cy="40" r="9" fill="#5C5668"/>
      <circle cx="110" cy="84" r="58" fill="url(#paW)" stroke="${O}" stroke-width="5"/>
      ${phones('pa')}
      <ellipse cx="86" cy="84" rx="16" ry="21" transform="rotate(28 86 84)" fill="${ink}"/>
      <ellipse cx="134" cy="84" rx="16" ry="21" transform="rotate(-28 134 84)" fill="${ink}"/>
      <g class="eyes">
        <circle cx="88" cy="81" r="9.5" fill="#FFFFFF"/><circle cx="132" cy="81" r="9.5" fill="#FFFFFF"/>
        <circle cx="89.5" cy="82.5" r="6" fill="#16131C"/><circle cx="130.5" cy="82.5" r="6" fill="#16131C"/>
        <circle cx="91.5" cy="79.5" r="2.4" fill="#FFFFFF"/><circle cx="132.5" cy="79.5" r="2.4" fill="#FFFFFF"/>
      </g>
      ${cheeks}
      <ellipse cx="110" cy="116" rx="12" ry="8" fill="#7A2E1E"/><ellipse cx="110" cy="121" rx="7" ry="3.5" fill="#FF6F7D"/>
      <g class="jaw"><path d="M96 111q14 4 28 0q-2 15-14 15t-14-15z" fill="#F6F4FA"/></g>
      <path d="M101 99q9-7 18 0q-3 8-9 9q-6-1-9-9z" fill="${ink}" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M99 109q5.5 6 11 0q5.5 6 11 0" fill="none" stroke="${O}" stroke-width="3.5" stroke-linecap="round"/>
    </g>`);
  }

  function penguin(size, cls) {
    return shell(size, cls, 'penguin', cupGrad('pe') + radial('peB', '#5671A8', '#3A4F80', '#22325A') + `<linearGradient id="peK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB25C"/><stop offset="1" stop-color="#FF8A2E"/></linearGradient>`, `
    <path d="M86 196c-16 8-14 17 2 17h24c5 0 6-6 0-9z" fill="#FF9A3D" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M134 196c16 8 14 17-2 17h-24c-5 0-6-6 0-9z" fill="#FF9A3D" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M44 150c0-42 30-62 66-62s66 20 66 62c0 38-28 56-66 56s-66-18-66-56z" fill="url(#peB)" stroke="${O}" stroke-width="5"/>
    <ellipse cx="110" cy="158" rx="42" ry="40" fill="#FFFFFF"/>
    <g class="wingL"><path d="M52 128c-26 10-30 44-8 50 12-8 16-34 8-50z" fill="#33477A" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/></g>
    <g class="wingR"><path d="M168 128c26 10 30 44 8 50-12-8-16-34-8-50z" fill="#33477A" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/></g>
    <g class="d-head">
      <path d="M104 28c-4-14 8-18 10-6" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="110" cy="84" r="58" fill="url(#peB)" stroke="${O}" stroke-width="5"/>
      <path d="M110 58c-12-16-50-12-50 20c0 28 22 46 50 46s50-18 50-46c0-32-38-36-50-20z" fill="#FFFFFF"/>
      ${phones('pe')}
      <g class="eyes">
        <ellipse cx="90" cy="80" rx="12" ry="15" fill="#FFFFFF" stroke="${O}" stroke-width="3.5"/>
        <ellipse cx="130" cy="80" rx="12" ry="15" fill="#FFFFFF" stroke="${O}" stroke-width="3.5"/>
        <circle cx="92" cy="83" r="7.5" fill="${O}"/><circle cx="128" cy="83" r="7.5" fill="${O}"/>
        <circle cx="94.5" cy="79.5" r="2.8" fill="#FFFFFF"/><circle cx="130.5" cy="79.5" r="2.8" fill="#FFFFFF"/>
      </g>
      ${cheeks}
      <ellipse cx="110" cy="109" rx="11" ry="7" fill="#7A2E1E"/>
      <g class="jaw"><path d="M98 105q12 13 24 0q-12 4-24 0z" fill="#E8762A" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/></g>
      <path d="M95 101q15-13 30 0q-6 8-15 8t-15-8z" fill="url(#peK)" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    </g>`);
  }

  function bunny(size, cls) {
    return shell(size, cls, 'bunny', cupGrad('bu') + radial('buW', '#FFFFFF', '#FFF6EC', '#EED9C4'), `
    <ellipse cx="84" cy="205" rx="22" ry="11" fill="url(#buW)" stroke="${O}" stroke-width="4"/>
    <ellipse cx="136" cy="205" rx="22" ry="11" fill="url(#buW)" stroke="${O}" stroke-width="4"/>
    <ellipse cx="80" cy="206" rx="6" ry="4" fill="#FFB3C1"/><ellipse cx="140" cy="206" rx="6" ry="4" fill="#FFB3C1"/>
    <path d="M42 152c0-40 32-58 68-58s70 16 70 58c0 36-30 52-70 52s-68-16-68-52z" fill="url(#buW)" stroke="${O}" stroke-width="5"/>
    <ellipse cx="110" cy="164" rx="40" ry="30" fill="#FFFFFF" opacity=".9"/>
    <g class="wingL"><path d="M52 136c-20 4-24 34-2 40 12-6 14-28 2-40z" fill="#FFF3E6" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/></g>
    <g class="wingR"><path d="M168 136c20 4 24 34 2 40-12-6-14-28-2-40z" fill="#FFF3E6" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/></g>
    <g class="d-head">
      <ellipse cx="82" cy="24" rx="16" ry="42" transform="rotate(-14 82 24)" fill="url(#buW)" stroke="${O}" stroke-width="4.5"/>
      <ellipse cx="82" cy="26" rx="7" ry="29" transform="rotate(-14 82 26)" fill="#FFB3C1"/>
      <ellipse cx="138" cy="24" rx="16" ry="42" transform="rotate(14 138 24)" fill="url(#buW)" stroke="${O}" stroke-width="4.5"/>
      <ellipse cx="138" cy="26" rx="7" ry="29" transform="rotate(14 138 26)" fill="#FFB3C1"/>
      <circle cx="110" cy="86" r="57" fill="url(#buW)" stroke="${O}" stroke-width="5"/>
      ${phones('bu')}
      <g class="eyes">
        <ellipse cx="88" cy="82" rx="10.5" ry="13.5" fill="${O}"/><ellipse cx="132" cy="82" rx="10.5" ry="13.5" fill="${O}"/>
        <circle cx="91.5" cy="77" r="4" fill="#FFFFFF"/><circle cx="135.5" cy="77" r="4" fill="#FFFFFF"/>
        <circle cx="86" cy="88" r="1.8" fill="#FFFFFF"/><circle cx="130" cy="88" r="1.8" fill="#FFFFFF"/>
      </g>
      ${cheeks}
      <ellipse cx="110" cy="117" rx="10" ry="7" fill="#7A2E1E"/>
      <g class="jaw"><path d="M98 113q12 3 24 0q-2 13-12 13t-12-13z" fill="#FFF6EC"/></g>
      <path d="M104.5 107h11v9q-5.5 3-11 0z" fill="#FFFFFF" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M110 107v8" stroke="${O}" stroke-width="2"/>
      <path d="M99 107q5.5 5 11 0q5.5 5 11 0" fill="none" stroke="${O}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M104 98q6-5 12 0q-2 5-6 6q-4-1-6-6z" fill="#FF8FA3" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>
    </g>`);
  }

  window.MASCOTS = {
    fox: { name: 'fox', svg: (s, c) => window.foxSvg(s, c), pitch: 1.35 },
    duck: { name: 'duck', svg: (s, c) => window.duckSvg(s, c), pitch: 1.6 },
    panda: { name: 'panda', svg: panda, pitch: 1.25 },
    penguin: { name: 'penguin', svg: penguin, pitch: 1.45 },
    bunny: { name: 'bunny', svg: bunny, pitch: 1.7 },
  };
  // which teacher: ?m=panda in the address, else the last one picked, else the duck
  const asked = new URLSearchParams(location.search).get('m');
  if (asked && window.MASCOTS[asked]) try { localStorage.setItem('tw-mascot', asked); } catch (e) {}
  let chosen = asked;
  try { chosen = chosen || localStorage.getItem('tw-mascot'); } catch (e) {}
  window.MASCOT = window.MASCOTS[chosen] || window.MASCOTS.fox;
  window.mascotSvg = (size, cls) => window.MASCOT.svg(size, cls);
})();
