// Deterministic seeded PRNG (xorshift32) — produces identical output on
// server and client, avoiding Next.js hydration mismatches.
function rng(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
}

// Viewport reference dimensions for the viewBox
const W = 1440, H = 900;
// More columns and rows = more cells, closer to the dense reference pattern
const COLS = 20, ROWS = 13;

// Build all triangle paths once at module load (shared across every instance).
// No state, no effects — purely deterministic at import time.
function buildPaths() {
  const rand = rng(431);

  // Jittered grid of (x, y) vertices
  const pts = Array.from({ length: ROWS + 1 }, (_, r) =>
    Array.from({ length: COLS + 1 }, (_, c) => {
      const bx = (c / COLS) * W;
      const by = (r / ROWS) * H;
      // Keep boundary edges pinned so the pattern fills to the edges cleanly
      const x = (c === 0 || c === COLS) ? bx : bx + (rand() - 0.5) * 68;
      const y = (r === 0 || r === ROWS) ? by : by + (rand() - 0.5) * 48;
      return [
        Math.max(0, Math.min(W, x)),
        Math.max(0, Math.min(H, y)),
      ];
    })
  );

  // Triangulate: each quad cell → two triangles.
  // Alternating diagonal direction (r+c parity) breaks up the visual rhythm
  // and produces the organic cracked-glass feel of the reference image.
  const paths = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const [ax, ay] = pts[r][c];
      const [bx, by] = pts[r][c + 1];
      const [cx, cy] = pts[r + 1][c];
      const [dx, dy] = pts[r + 1][c + 1];
      const f = (v) => v.toFixed(1);

      if ((r + c) % 2 === 0) {
        paths.push(`M${f(ax)},${f(ay)}L${f(bx)},${f(by)}L${f(dx)},${f(dy)}Z`);
        paths.push(`M${f(ax)},${f(ay)}L${f(dx)},${f(dy)}L${f(cx)},${f(cy)}Z`);
      } else {
        paths.push(`M${f(ax)},${f(ay)}L${f(bx)},${f(by)}L${f(cx)},${f(cy)}Z`);
        paths.push(`M${f(bx)},${f(by)}L${f(dx)},${f(dy)}L${f(cx)},${f(cy)}Z`);
      }
    }
  }
  return paths;
}

const PATHS = buildPaths(); // Computed once, reused by all section instances

// Rendered as position:absolute inside each section (section must be relative).
// z-index:0 keeps it above the section background-color but below z-10 content.
// opacity is tuned to be a whisper — visible on close inspection, invisible at
// a glance — never competing with text or photography.
export default function PatternOverlay() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 0 }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        style={{ opacity: 0.055 }}
        fill="none"
      >
        <g stroke="#c8a96e" strokeWidth="0.65">
          {PATHS.map((d, i) => <path key={i} d={d} />)}
        </g>
      </svg>
    </div>
  );
}
