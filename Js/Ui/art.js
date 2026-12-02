/* رسومات SVG مضمّنة: جزر وسفن وخرائط ومرشد */
const LAND = ['#5d9a5b', '#7aa65a', '#4f8f6a', '#9aa95a'];
const isleSVG = n => `<svg viewBox="0 0 140 112" aria-hidden="true">
  <ellipse cx="70" cy="90" rx="66" ry="17" fill="#f0e2b4"/>
  <path d="M10 82C12 54 40 38 70 38s58 16 60 44c0 14-28 22-60 22S8 96 10 82Z" fill="${LAND[n % 4]}"/>
  <circle cx="40" cy="62" r="11" fill="#2f6b43"/><circle cx="102" cy="58" r="13" fill="#2f6b43"/>
  <rect x="61" y="24" width="18" height="42" fill="#f3e7c6"/><path d="M58 26h24L70 8Z" fill="#c8793a"/>
  <rect x="67" y="40" width="6" height="9" rx="3" fill="#ffcf6b"/></svg>`;
const shipSVG = () => `<svg viewBox="0 0 60 50" aria-hidden="true"><path d="M4 36h52l-8 10H12Z" fill="#7b4a22"/>
  <path d="M30 6v30" stroke="#5a3417" stroke-width="2"/><path d="M32 8c14 6 18 16 18 26H32Z" fill="#f8eed4"/>
  <path d="M28 12c-8 5-12 12-12 22h12Z" fill="#efe0b8"/></svg>`;
const compassSVG = () => `<svg class="compass" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" fill="none" stroke="#f4b73f" stroke-width="2"/>
  <path d="M30 6l6 24-6 24-6-24Z" fill="#f4b73f"/><path d="M6 30l24-6 24 6-24 6Z" fill="#ffe6a8" opacity=".8"/></svg>`;
const mapArt = (color, n) => `<svg viewBox="0 0 200 130" role="img" aria-hidden="true" style="display:block;width:100%">
  <rect width="200" height="130" fill="#f3e6c6"/><rect width="200" height="130" fill="${color}" opacity=".12"/>
  <path d="M20 100C50 60 80 110 110 70S160 40 182 24" fill="none" stroke="#7b6548" stroke-width="2.5" stroke-dasharray="6 6"/>
  <circle cx="50" cy="${70 + n * 3}" r="7" fill="${color}"/><circle cx="110" cy="70" r="7" fill="${color}"/><circle cx="170" cy="30" r="7" fill="${color}"/>
  <path d="M40 112h40v8H40zM130 100h50v8h-50z" fill="#cdb98c"/></svg>`;
const mascotSVG = () => `<svg viewBox="0 0 68 68" aria-hidden="true"><path d="M34 14c-2-7 3-10 8-10-1 6-4 9-8 10Z" fill="#4f9a4f"/>
  <circle cx="26" cy="34" r="7" fill="#fff"/><circle cx="42" cy="34" r="7" fill="#fff"/>
  <circle cx="27" cy="35" r="3.5" fill="#222"/><circle cx="43" cy="35" r="3.5" fill="#222"/>
  <path d="M28 48c4 4 8 4 12 0" fill="none" stroke="#7a2312" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const mapCard = (m, n, href) => `<article class="frame" style="--c:${m.c}">
  <div class="art">${mapArt(m.c, n)}</div><h3>${m.name}</h3><p>${m.blurb}</p>
  <a class="btn sm" href="${href}">انتقل إلى الخريطة</a></article>`;
