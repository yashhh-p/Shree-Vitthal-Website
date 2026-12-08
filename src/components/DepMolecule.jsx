import React from "react";

/**
 * Di-ethyl phthalate (C12H14O4) skeletal structure that draws itself.
 * Bonds are plain <line>s using pathLength=1 so the stroke-dash draw-on
 * animation can be driven purely from CSS (see .mol-bond in index.css).
 */
const R = 46;
const C = { x: 200, y: 200 };
const ring = [0, 60, 120, 180, 240, 300].map((deg) => {
  const a = (deg * Math.PI) / 180;
  return { x: C.x + R * Math.cos(a), y: C.y + R * Math.sin(a) };
});

// [from, to, shortenFrom, shortenTo, double?]
const bonds = [
  // benzene ring
  [ring[0], ring[1]], [ring[1], ring[2]], [ring[2], ring[3]],
  [ring[3], ring[4]], [ring[4], ring[5]], [ring[5], ring[0]],
  // left ester   ring[4] -> C(=O) -> O -> CH2 -> CH3
  [ring[4], { x: 154, y: 120 }],
  [{ x: 154, y: 120 }, { x: 177, y: 80 }, 0, 10, true],
  [{ x: 154, y: 120 }, { x: 108, y: 120 }, 0, 10],
  [{ x: 108, y: 120 }, { x: 85, y: 80 }, 10, 0],
  [{ x: 85, y: 80 }, { x: 39, y: 80 }],
  // right ester  ring[5] -> C(=O) -> O -> CH2 -> CH3
  [ring[5], { x: 246, y: 120 }],
  [{ x: 246, y: 120 }, { x: 223, y: 80 }, 0, 10, true],
  [{ x: 246, y: 120 }, { x: 292, y: 120 }, 0, 10],
  [{ x: 292, y: 120 }, { x: 315, y: 80 }, 10, 0],
  [{ x: 315, y: 80 }, { x: 361, y: 80 }],
];
// inner double-bond lines of the aromatic ring
const inner = [[0, 1], [2, 3], [4, 5]].map(([i, j]) => {
  const a = ring[i], b = ring[j];
  const k = 0.16;
  const mx = C.x, my = C.y;
  return [
    { x: a.x + (mx - a.x) * k + (b.x - a.x) * 0.14, y: a.y + (my - a.y) * k + (b.y - a.y) * 0.14 },
    { x: b.x + (mx - b.x) * k - (b.x - a.x) * 0.14, y: b.y + (my - b.y) * k - (b.y - a.y) * 0.14 },
  ];
});

function shorten(a, b, sa = 0, sb = 0) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len;
  return [
    { x: a.x + ux * sa, y: a.y + uy * sa },
    { x: b.x - ux * sb, y: b.y - uy * sb },
  ];
}
function offset(a, b, d) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const nx = -dy / len, ny = dx / len;
  return [{ x: a.x + nx * d, y: a.y + ny * d }, { x: b.x + nx * d, y: b.y + ny * d }];
}

export default function DepMolecule() {
  let n = 0;
  const lines = [];
  const push = (a, b) => {
    lines.push(
      <line
        key={n}
        className="mol-bond"
        pathLength="1"
        style={{ "--i": n++ }}
        x1={a.x} y1={a.y} x2={b.x} y2={b.y}
      />
    );
  };
  bonds.forEach(([a, b, sa = 0, sb = 0, dbl]) => {
    const [s, e] = shorten(a, b, sa, sb);
    if (dbl) {
      const [s1, e1] = offset(s, e, 3.4);
      const [s2, e2] = offset(s, e, -3.4);
      push(s1, e1);
      push(s2, e2);
    } else push(s, e);
  });
  inner.forEach(([a, b]) => push(a, b));

  const atoms = [
    { x: 177, y: 80, t: "O" }, { x: 223, y: 80, t: "O" },
    { x: 108, y: 120, t: "O" }, { x: 292, y: 120, t: "O" },
  ];

  return (
    <figure className="mol" aria-label="Structure of di-ethyl phthalate, formula C12H14O4">
      <svg viewBox="20 52 360 214" role="img" aria-hidden="true">
        <g className="mol-lines">{lines}</g>
        {atoms.map((a, i) => (
          <text key={i} className="mol-atom" x={a.x} y={a.y + 5} textAnchor="middle" style={{ "--i": 16 + i }}>
            {a.t}
          </text>
        ))}
      </svg>
      <figcaption>
        <b>Di-ethyl phthalate</b>
        <span>C₁₂H₁₄O₄</span>
      </figcaption>
    </figure>
  );
}
