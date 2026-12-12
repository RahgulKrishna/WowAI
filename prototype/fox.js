// BYTE the fox: Google Noto emoji fox, used as-is (nothing drawn on top).
// Quiet: the still fox. Talking, happy or dancing: Google's own laughing animation.
// Same class hooks as duck.css (.duck, .talking, .happy, .oops, .dance) so the app code is unchanged.
window.foxSvg = function (size, cls) {
  return `<svg class="duck fox ${cls || ''}" width="${size}" height="${Math.round(size * 1.08)}" viewBox="0 0 256 276" role="img" aria-label="BYTE the fox">
  <ellipse class="f-shadow" cx="128" cy="262" rx="74" ry="10" fill="#2B2118" opacity=".12"/>
  <g class="d-bob"><g class="d-head">
    <image class="f-still" href="img/teacher/fox_still.svg" x="8" y="8" width="240" height="240"/>
    <image class="f-anim" href="img/teacher/fox_talk.gif" x="8" y="8" width="240" height="240"/>
  </g></g>
</svg>`;
};
