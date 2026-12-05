/* World Games Atlas: drawings for entries with no free photo, picked from what the entry is. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    pad: h => `<path d="M58 70q0-20 20-20h64q20 0 20 20l8 30q4 18-12 18q-8 0-16-12H88q-8 12-16 12q-16 0-12-18z" fill="hsl(${h} 45% 30%)" stroke="hsl(${h} 50% 60%)" stroke-width="3"/><path d="M82 72v16M74 80h16" stroke="#f0efff" stroke-width="5" stroke-linecap="round"/>${[[138, 72, "#ff4f8b"], [148, 81, "#22d3a8"], [128, 81, "#5ab4ff"], [138, 90, "#ffd166"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`).join("")}`,
    board: h => `<rect x="62" y="30" width="96" height="96" fill="#f3e6c4" stroke="#7a5a2a" stroke-width="4"/>${Array.from({ length: 16 }, (_, i) => (i + Math.floor(i / 4)) % 2 ? `<rect x="${62 + (i % 4) * 24}" y="${30 + Math.floor(i / 4) * 24}" width="24" height="24" fill="#7a5a2a"/>` : "").join("")}<circle cx="86" cy="54" r="8" fill="hsl(${h} 70% 55%)" stroke="#fff" stroke-width="2"/><circle cx="134" cy="102" r="8" fill="#1d1d2c" stroke="#fff" stroke-width="2"/>`,
    dice: h => `<rect x="58" y="48" width="56" height="56" rx="10" fill="#fff" stroke="#30305a" stroke-width="3" transform="rotate(-12 86 76)"/>${[[72, 62], [86, 76], [100, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#1d1d2c" transform="rotate(-12 86 76)"/>`).join("")}<rect x="112" y="56" width="52" height="52" rx="10" fill="hsl(${h} 65% 55%)" stroke="#30305a" stroke-width="3" transform="rotate(14 138 82)"/>${[[126, 70], [150, 70], [126, 94], [150, 94]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#fff" transform="rotate(14 138 82)"/>`).join("")}`,
    dragon: h => `<path d="M110 30l40 24v44l-40 24-40-24V54z" fill="hsl(${h} 55% 45%)" stroke="hsl(${h} 50% 75%)" stroke-width="3" stroke-linejoin="round"/><path d="M110 30v92M70 54l80 44M150 54l-80 44" stroke="hsl(${h} 50% 75%)" stroke-width="1.5"/><text x="110" y="84" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" font-family="Inter, sans-serif">20</text>`,
    bear: h => `<circle cx="84" cy="44" r="12" fill="hsl(${h % 40 + 20} 50% 45%)"/><circle cx="136" cy="44" r="12" fill="hsl(${h % 40 + 20} 50% 45%)"/><circle cx="110" cy="64" r="28" fill="hsl(${h % 40 + 20} 50% 50%)"/><ellipse cx="110" cy="74" rx="12" ry="9" fill="#f3e0c4"/><circle cx="100" cy="58" r="3.5" fill="#1d1d2c"/><circle cx="120" cy="58" r="3.5" fill="#1d1d2c"/><circle cx="110" cy="71" r="3" fill="#1d1d2c"/><ellipse cx="110" cy="112" rx="26" ry="18" fill="hsl(${h % 40 + 20} 50% 50%)"/>`,
    cube: h => `<path d="M110 26l44 22v52l-44 22-44-22V48z" fill="#1d1d2c"/><path d="M110 26l44 22-44 22-44-22z" fill="#fff"/><path d="M66 48l44 22v52l-44-22z" fill="hsl(${h} 70% 55%)"/><path d="M154 48l-44 22v52l44-22z" fill="hsl(${(h + 120) % 360} 70% 55%)"/><path d="M80 41l44 22M95 33l44 22M80 55l44-22M95 63l44-22M66 65l44 22M66 82l44 22M80 55v52M95 63v52M154 65l-44 22M154 82l-44 22M140 55v52M125 63v52" stroke="#1d1d2c" stroke-width="2.5"/>`,
    invader: h => `${["0010000100", "0001001000", "0011111100", "0110110110", "1111111111", "1011111101", "1010000101", "0001101100"].map((row, y) => [...row].map((c, x) => c === "1" ? `<rect x="${60 + x * 10}" y="${34 + y * 10}" width="10" height="10" fill="hsl(${h} 70% 60%)"/>` : "").join("")).join("")}`,
    studio: h => `<rect x="62" y="40" width="96" height="80" rx="8" fill="hsl(${h} 30% 25%)" stroke="hsl(${h} 50% 60%)" stroke-width="3"/><path d="M62 58h96" stroke="hsl(${h} 50% 60%)" stroke-width="2"/><path d="M100 72l22 14-22 14z" fill="#22d3a8"/>`,
    gear: h => `<circle cx="110" cy="76" r="30" fill="none" stroke="hsl(${h} 30% 65%)" stroke-width="14" stroke-dasharray="11 7"/><circle cx="110" cy="76" r="22" fill="hsl(${h} 30% 45%)"/><circle cx="110" cy="76" r="9" fill="#171730"/>`,
    knight: h => `<path d="M84 120h52l-6-14H90z" fill="#e8edf3"/><path d="M92 106q-4-30 8-44l-14 6q-6-14 10-24l14-8q30 0 30 36q0 20-6 34z" fill="#e8edf3" stroke="#30305a" stroke-width="3" stroke-linejoin="round"/><circle cx="108" cy="50" r="3" fill="#1d1d2c"/>`,
    trophy: h => `<path d="M84 30h52v24q0 26-26 30q-26-4-26-30z" fill="#ffd166" stroke="#b8891f" stroke-width="3"/><path d="M84 38H68q0 22 18 24M136 38h16q0 22-18 24" fill="none" stroke="#b8891f" stroke-width="4"/><rect x="104" y="84" width="12" height="18" fill="#b8891f"/><rect x="88" y="102" width="44" height="14" rx="3" fill="hsl(${h} 50% 40%)"/>`,
    bulb: h => `<path d="M110 28a32 32 0 0 1 18 58v12H92V86a32 32 0 0 1 18-58z" fill="#ffd166" stroke="#c89b1a" stroke-width="3"/><path d="M98 98h24v8H98zM100 108h20v6h-20z" fill="#9aa4b2"/>`,
    puzzle: h => `<path d="M70 50h26q-4-14 14-14t14 14h26v26q-14-4-14 14t14 14v26h-26q4-14-14-14t-14 14H70V90q14 4 14-14t-14-14z" fill="hsl(${h} 60% 55%)" stroke="hsl(${h} 45% 28%)" stroke-width="3" stroke-linejoin="round"/>`
  };
  function pick(k, x) {
    const t = (String(x[0] || "") + " " + String(x[9] || "")).toLowerCase();
    if (k === "board") return /chess|shogi|xiangqi/.test(t) ? "knight" : "board";
    if (k === "rpg") return "dragon";
    if (k === "trad") return /dice|craps|yahtzee/.test(t) ? "dice" : "dice";
    if (k === "toy") return "bear";
    if (k === "puzzle") return /cube|rubik/.test(t) ? "cube" : "puzzle";
    if (k === "videogame" || k === "series" || k === "genre") return "pad";
    if (k === "character") return "invader";
    if (k === "studio") return "studio";
    if (k === "engine") return "gear";
    if (k === "designer") return "bulb";
    if (k === "chess") return "knight";
    if (k === "gamer") return "trophy";
    return "pad";
  }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k, x)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#f0efff" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.GamesArt = { draw, E };
})();